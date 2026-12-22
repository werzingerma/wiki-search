import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { documents, loadCases } from './data.js'
import { evaluate } from './evaluation.js'
import { buildIndex, search } from './search.js'
import { buildKeywordIndex, keywordSearch, stages } from './keyword.js'
import { hybridSearch, variants } from './hybrid.js'
import { loadVectors, models } from './vectors.js'
import { readVectors, selectHits } from './semantic.js'

const read = (path) => readFileSync(new URL('../' + path, import.meta.url))
const frozen = JSON.parse(read('data/freeze.json'))
export const primary = ['baseline', 'ranked', 'gemma.strict.semantic', 'gemma.strict.fallback']

function checked(path, expected) {
  const bytes = read(path)
  if (createHash('sha256').update(bytes).digest('hex') !== expected) throw Error('Geänderte Eingabe: ' + path)
  return bytes
}

// The same ranking function as in Phase 03, with a different query matrix.
function heldBack(name, cases, manifest) {
  const { rank, meta } = loadVectors(name, loadCases('dev'))
  const bytes = checked('data/vectors/' + name + '/holdout.f32', manifest.sha256[name])
  const width = meta.dimensions
  const queries = readVectors(bytes, cases.length, width)
  return new Map(
    cases.map(({ query }, i) => [query, rank(queries.subarray(i * width, (i + 1) * width)).slice(0, 5)]),
  )
}

function compare(cases, profile, k, rankings) {
  const runs = {}
  function measure(name, retrieve, requests = 0) {
    const { summary, groups, rows } = evaluate(cases, retrieve, k)
    runs[name] = {
      summary,
      requests: typeof requests === 'number' ? requests : requests.size,
      ...(name === primary[3]
        ? { requested: cases.filter((c) => requests.has(c.query)).map((c) => c.id) }
        : {}),
      ...(primary.includes(name) ? { groups } : {}),
      results: Object.fromEntries(rows.map((row) => [row.id, row.results])),
    }
  }
  const original = buildIndex(documents)
  measure('baseline', (q) => search(original, q, profile))
  const engine = buildKeywordIndex(documents)
  for (const stage of stages) {
    const index = stage === 'ranked' ? engine : buildKeywordIndex(documents, stage)
    measure(stage, (q) => keywordSearch(index, q, profile))
  }
  for (const [name, ranked] of Object.entries(rankings)) {
    measure(name + '.raw', (q) => ranked.get(q).map((hit) => hit.id), cases.length)
    for (const [mode, threshold] of Object.entries(frozen.cutoffs[name])) {
      const prefix = name + '.' + mode + '.'
      measure(
        prefix + 'semantic',
        (q) => selectHits(ranked.get(q), threshold, k).map((hit) => hit.id),
        cases.length,
      )
      for (const [variant, options] of Object.entries(variants)) {
        const requests = new Set()
        const rank = (q) => {
          requests.add(q)
          return ranked.get(q)
        }
        measure(
          prefix + variant,
          (q) => hybridSearch(engine, q, rank, { ...options, threshold, profile }).ids,
          requests,
        )
      }
    }
  }
  return { k, runs }
}

export function finalEvaluation() {
  for (const [path, digest] of Object.entries(frozen.sha256)) checked(path, digest)
  const cases = loadCases('holdout')
  const manifest = JSON.parse(read('data/vectors/holdout.json'))
  if (cases.length !== 50 || JSON.stringify(manifest.queries) !== JSON.stringify(cases.map((c) => c.id)))
    throw Error('Abweichende Abschlussfragen')
  const rankings = Object.fromEntries(
    Object.keys(models).map((name) => [name, heldBack(name, cases, manifest)]),
  )
  const full = compare(cases, 'full', 5, rankings)
  const home = compare(cases, 'home', 3, rankings)
  const details = cases.map(({ id, category, query, relevance }) => {
    const before = full.runs.ranked.results[id][0]
    const after = full.runs[primary[3]].results[id][0]
    const win = !(relevance[before] >= 2) && relevance[after] >= 2
    const loss = relevance[before] >= 2 && !(relevance[after] >= 2)
    const best = rankings.gemma.get(query)[0]
    return { id, category, query, relevance, win, loss, best: { id: best.id, score: best.score } }
  })
  return {
    split: 'holdout',
    commit: frozen.commit,
    cutoffs: frozen.cutoffs,
    documents: documents.length,
    full,
    home,
    details,
  }
}
