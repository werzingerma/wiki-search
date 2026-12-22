import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { documents, loadCases } from '../src/data.js'
import { loadVectors, models } from '../src/vectors.js'
import { selectHits } from '../src/semantic.js'

function encode(name, query) {
  const localPython =
    process.platform === 'win32' ? '.local/semantic/Scripts/python.exe' : '.local/semantic/bin/python'
  const python = process.env.WIKI_PYTHON || (existsSync(localPython) ? localPython : 'python')
  const script = fileURLToPath(new URL('../semantic/encode.py', import.meta.url))
  const result = spawnSync(python, [script, name, '--query'], { input: query, encoding: 'utf8' })
  if (result.status !== 0) {
    console.error(
      'Für eigene Fragen brauche ich Python und die lokalen Modellgewichte. Anleitung im README unter „Eigene Fragen“.',
    )
    console.error(result.error?.message ?? result.stderr.trim().split('\n').at(-1))
    process.exit(1)
  }
  return JSON.parse(result.stdout)
}

const [name, ...args] = process.argv.slice(2)
const query = args.join(' ').trim()
if (!Object.hasOwn(models, name) || !query) {
  console.error('npm run semantic -- <' + Object.keys(models).join('|') + '> "Suchfrage"')
  process.exit(1)
}
const vectors = loadVectors(name, loadCases('dev'))
const stored = vectors.byQuery.get(query)
const ranked = vectors.rank(stored ?? encode(name, query))
const threshold = JSON.parse(readFileSync('results/semantic.json')).models[name].threshold
const selected = selectHits(ranked, threshold, 5)
console.log(name, stored ? '· gespeicherter Anfragevektor' : '· lokal berechnet', '· Schwelle', threshold)
console.log(selected.length ? selected.length + ' über der Schwelle' : 'Kein Treffer über der Schwelle.')
console.log('Die fünf ähnlichsten Abschnitte vor dem Filtern (* übernommen)')
for (const hit of ranked.slice(0, 5)) {
  const title = documents.find((d) => d.id === hit.id).title
  console.log(
    selected.includes(hit) ? '*' : ' ',
    hit.score.toFixed(4),
    title,
    'https://werzingerma.github.io/#' + hit.id,
  )
}
