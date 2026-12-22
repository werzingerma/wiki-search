import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { categories, documents, loadCases, parseCases } from '../src/data.js'
import { score, summarize } from '../src/metrics.js'
import { buildIndex, search } from '../src/search.js'
import { evaluate } from '../src/evaluation.js'

test('Der feste Korpus entspricht dem exportierten Portfolio', () => {
  assert.equal(documents.length, 113)
  assert.equal(documents.filter((d) => d.name).length, 100)
  for (const doc of documents) {
    for (const key of ['id', 'title', 'topic', 'body', 'summary']) assert.ok(doc[key]?.trim())
  }
  const bytes = readFileSync('data/corpus.json', 'utf8').replaceAll('\r\n', '\n')
  assert.equal(
    createHash('sha256').update(bytes).digest('hex'),
    '2e3fd105479392585aee5c52b1e9b5fdc1b0c46f9ad6478d7344b8d268a28ec5',
  )
})

test('150 eindeutige Anfragen mit gültigen Zielen und getrennter Aufteilung', () => {
  const seen = new Set()
  for (const [split, expected] of [
    ['dev', [17, 23, 17, 10, 10, 10, 13]],
    ['holdout', [8, 12, 8, 5, 5, 5, 7]],
  ]) {
    const rows = loadCases(split)
    assert.deepEqual(
      Object.keys(categories).map((c) => rows.filter((r) => r.category === c).length),
      expected,
    )
    rows.forEach(({ id, query }, i) => {
      assert.equal(id, split + '-' + String(i + 1).padStart(3, '0'))
      const key = query
        .toLowerCase()
        .normalize('NFC')
        .replace(/[^\p{L}\p{N}]/gu, '')
      assert.ok(key && !seen.has(key), id)
      seen.add(key)
    })
  }
  assert.equal(seen.size, 150)
})

test('Fehler in den Relevanzurteilen bleiben sichtbar', () => {
  const row = (category, grades) =>
    parseCases('id\tcategory\tquery\trelevance\n1\t' + category + '\tTest\t' + grades)
  for (const invalid of ['n999:3', 'n1:2 n1:3', 'n1:1', 'n1:0', 'n1:4', '-'])
    assert.throws(() => row('term', invalid))
  assert.throws(() => row('absent', 'n1:3'))
})

test('Ideal sortiert, komplett leer und nur Hintergrundwissen', () => {
  const grades = { a: 3, b: 2, c: 1 }
  assert.deepEqual(score(grades, ['a', 'b', 'c'], 3), { hit1: 1, recall: 1, reciprocalRank: 1, ndcg: 1 })
  assert.deepEqual(score(grades, [], 3), { hit1: 0, recall: 0, reciprocalRank: 0, ndcg: 0 })
  const background = score(grades, ['c'], 3)
  assert.equal(background.hit1, 0)
  assert.ok(background.ndcg > 0 && background.ndcg < 1)
  assert.throws(() => score(grades, ['a', 'a'], 3))
})

test('Rang zwei, zwei Ziele und ein Treffer außerhalb des Fensters', () => {
  const result = score({ a: 3, b: 2 }, ['x', 'b', 'a'], 2)
  assert.equal(result.hit1, 0)
  assert.equal(result.recall, 0.5)
  assert.equal(result.reciprocalRank, 0.5)
  const expected = 3 / Math.log2(3) / (7 + 3 / Math.log2(3))
  assert.ok(Math.abs(result.ndcg - expected) < 1e-12)
})

test('Fragen ohne Antwort bekommen eine eigene Fehlerquote', () => {
  const cases = [
    { query: 'A', relevance: { a: 3 } },
    { query: 'B', relevance: {} },
    { query: 'C', relevance: {} },
  ]
  const { summary } = evaluate(cases, (q) => (q === 'C' ? [] : ['a']), 5)
  assert.equal(summary.hit1, 1)
  assert.equal(summary.falsePositiveRate, 0.5)
  assert.equal(summary.absent, 2)
  assert.equal(summarize([]).recall, null)
})

test('MiniSearch nutzt Präfixe, UND und höchstens drei Startseitenvorschläge', () => {
  const index = buildIndex(documents)
  assert.equal(search(index, ' Random For ')[0], 'n28')
  assert.deepEqual(search(index, 'Random nichtimindexxyz'), [])
  assert.ok(search(index, 'Modell').length > 3)
  assert.equal(search(index, 'Modell', 'home').length, 3)
  assert.throws(() => search(index, 'Modell', 'unknown'))
})
