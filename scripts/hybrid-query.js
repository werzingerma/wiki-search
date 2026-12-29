import { documentUrl } from './archive-links.js'
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { documents, loadCases } from '../src/data.js'
import { loadVectors, models } from '../src/vectors.js'
import { buildKeywordIndex } from '../src/keyword.js'
import { hybridSearch, variants } from '../src/hybrid.js'
import { encode } from './encode-query.js'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    model: { type: 'string', default: 'gemma' },
    method: { type: 'string', default: 'fallback' },
    standard: { type: 'boolean' },
    home: { type: 'boolean' },
  },
})
const { model, method } = values
const query = positionals.join(' ').trim()
if (!Object.hasOwn(models, model) || !Object.hasOwn(variants, method) || !query) {
  console.error(
    'npm run hybrid -- [--model ' +
      Object.keys(models).join('|') +
      '] [--method ' +
      Object.keys(variants).join('|') +
      '] [--home] [--standard] "Suchfrage"',
  )
  process.exit(1)
}
const mode = values.standard ? 'standard' : 'strict'
const profile = values.home ? 'home' : 'full'
const threshold = JSON.parse(readFileSync('results/hybrid.json')).models[model][mode].threshold
let source = 'nicht benötigt'
function rank(text) {
  const vectors = loadVectors(model, loadCases('dev'))
  const stored = vectors.byQuery.get(text)
  let vector = stored
  try {
    vector ??= encode(model, text)
  } catch (error) {
    console.error(error.message)
    source = 'nicht verfügbar, nur Wortsuche'
    return []
  }
  source = stored ? 'gespeicherter Anfragevektor' : 'lokal berechnet'
  return vectors.rank(vector)
}

const result = hybridSearch(buildKeywordIndex(documents), query, rank, {
  ...variants[method],
  threshold,
  profile,
})
console.log(method, '·', profile, '·', model, '· Schwelle', threshold, '·', source)
const first = result.keywords[0]
if (first) console.log('Abdeckung des ersten Worttreffers', Math.round(first.coverage * 100) + ' %')
if (!result.ids.length) console.log('Kein Treffer.')
for (const [i, id] of result.ids.entries()) {
  const title = documents.find((d) => d.id === id).title
  const word = result.keywords.findIndex((h) => h.id === id) + 1
  const semantic = result.semantic?.find((h) => h.id === id)
  console.log(
    i + 1 + '.',
    title,
    '· Wortrang',
    word || '–',
    '· Kosinus',
    semantic?.score.toFixed(4) ?? '–',
    documentUrl(id),
  )
}
