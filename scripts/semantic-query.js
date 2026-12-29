import { documentUrl } from './archive-links.js'
import { readFileSync } from 'node:fs'
import { encode } from './encode-query.js'
import { documents, loadCases } from '../src/data.js'
import { loadVectors, models } from '../src/vectors.js'
import { selectHits } from '../src/semantic.js'

const [name, ...args] = process.argv.slice(2)
const query = args.join(' ').trim()
if (!Object.hasOwn(models, name) || !query) {
  console.error('npm run semantic -- <' + Object.keys(models).join('|') + '> "Suchfrage"')
  process.exit(1)
}
const vectors = loadVectors(name, loadCases('dev'))
const stored = vectors.byQuery.get(query)
let vector = stored
try {
  vector ??= encode(name, query)
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
const ranked = vectors.rank(vector)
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
    documentUrl(hit.id),
  )
}
