import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { documents } from '../src/data.js'
import { documentUrl } from '../scripts/archive-links.js'

const targets = new Set(documents.map(({ id }) => documentUrl(id)))
const archive = 'https://github.com/werzingerma/werzingerma.github.io/blob/00ecd085692bdfea921e9bda6e9b44dbc21974a8/_engineering/content/'

// Die verlinkten Überschriften enthalten nur Buchstaben, Zahlen, Leer- und Satzzeichen.
const fragment = (title) => title.toLowerCase().replace(/[^\p{L}\d -]/gu, '').replaceAll(' ', '-')

test('Jeder Treffer hat eine eigene Fundstelle im archivierten Korpus', () => {
  assert.equal(targets.size, documents.length)
  for (const { id, name } of documents) {
    const url = documentUrl(id)
    assert.ok(url.startsWith(archive), url)
    const path = url.slice(archive.length)
    if (name) {
      assert.match(path, /^wissen\/\d{2}\.md#\d+-[a-z]-/)
      assert.ok(path.endsWith('-' + fragment(name)), path)
      if (/^n\d+$/.test(id)) assert.ok(path.includes('#' + id.slice(1) + '-'), path)
    } else {
      assert.equal(path, id + '.md')
    }
  }
  assert.throws(() => documentUrl('unknown'), /Unbekannte Dokument-ID/)
})

test('Berichte verlinken gültige Dateien, Überschriften und archivierte Treffer', () => {
  const retired = new Set(['suche', 'suchlabor', 'wiki-search', 'reranking', 'kandidaten', 'suchprojekt',
    ...documents.map(({ id }) => id)])
  const pages = new Map()
  for (const dir of ['.', 'results']) {
    for (const file of readdirSync(dir).filter((name) => name.endsWith('.md'))) {
      pages.set(resolve(dir, file), readFileSync(resolve(dir, file), 'utf8'))
    }
  }
  for (const [file, text] of pages) {
    for (const [, route] of text.matchAll(/https:\/\/werzingerma\.github\.io\/#([\w-]+)/g))
      assert.ok(!retired.has(route), file + ' → #' + route)
    for (const [, link] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (link.startsWith(archive)) assert.ok(targets.has(link), file + ' → ' + link)
      if (/^https?:/.test(link)) continue
      const [path, anchor] = link.split('#')
      const target = path ? resolve(dirname(file), path) : file
      if (!pages.has(target)) {
        assert.ok(!anchor && statSync(target).isFile(), file + ' → ' + link)
        continue
      }
      if (!anchor) continue
      const headings = [...pages.get(target).matchAll(/^#+ (.+)$/gm)]
      assert.ok(headings.some(([, title]) => fragment(title) === anchor),
        file + ' → ' + link)
    }
  }
})

test('Alle drei Suchbefehle verlinken den Originalabschnitt zu Overfitting', () => {
  const question = 'Warum ist mein Modell nur auf den Trainingsdaten gut?'
  for (const args of [
    ['scripts/query.js', 'Overfitting'],
    ['scripts/hybrid-query.js', question],
    ['scripts/semantic-query.js', 'gemma', question],
  ]) {
    const output = execFileSync(process.execPath, args, { encoding: 'utf8' })
    assert.ok(output.includes(documentUrl('n34')), args[0])
    assert.ok(!output.includes('https://werzingerma.github.io/#'), args[0])
  }
})
