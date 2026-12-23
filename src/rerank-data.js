import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { documents, loadCases, parseCases } from './data.js'
import { loadVectors } from './vectors.js'
import { readVectors } from './semantic.js'
import { hybridSearch } from './hybrid.js'
import { buildKeywordIndex } from './keyword.js'

const read = (p) => readFileSync(new URL('../' + p, import.meta.url))
const json = (p) => JSON.parse(read(p))
const gemma = json('results/hybrid.json').models.gemma.strict
const engine = buildKeywordIndex(documents)
const vectors = loadVectors('gemma', loadCases('dev'))

export function retrieve(query, vector) {
  let requested = false
  const rank = () => {
    requested = true
    return vectors.rank(vector())
  }
  const { ids } = hybridSearch(engine, query, rank, { method: 'fallback', threshold: gemma.threshold })
  return { query, ids, requested }
}

export function inputs() {
  const probe = parseCases(read('data/probe.tsv').toString('utf8'))
  const splits = { dev: loadCases('dev'), holdout: loadCases('holdout'), probe }
  const prior = json('results/holdout.json').full.runs['gemma.strict.fallback']
  const words = json('results/keyword.json').full.ranked.results
  const rows = []
  for (const [split, cases] of Object.entries(splits)) {
    const width = vectors.meta.dimensions
    const bytes = read('data/vectors/gemma/' + split + '.f32')
    const matrix = readVectors(bytes, cases.length, width)
    const manifest = split === 'dev' ? vectors.meta : json('data/vectors/' + split + '.json')
    const hash = split === 'dev' ? manifest.sha256['dev.f32'] : manifest.sha256.gemma
    if (
      createHash('sha256').update(bytes).digest('hex') !== hash ||
      JSON.stringify(cases.map((c) => c.id)) !== JSON.stringify(manifest.queries)
    )
      throw Error('Anfragevektoren passen nicht')
    if (
      split === 'probe' &&
      createHash('sha256').update(read('data/probe.tsv')).digest('hex') !== manifest.source
    )
      throw Error('Geänderte Gegenprobe')
    for (const [i, { id, query }] of cases.entries()) {
      const result = retrieve(query, () => matrix.subarray(i * width, (i + 1) * width))
      const expected = split === 'dev' ? (gemma.full.fallback.changed[id] ?? words[id]) : prior.results[id]
      if (split !== 'probe' && JSON.stringify(result.ids) !== JSON.stringify(expected))
        throw Error('Andere Kandidaten bei ' + id)
      rows.push({ id, ...result })
    }
  }
  return { splits, rows }
}
