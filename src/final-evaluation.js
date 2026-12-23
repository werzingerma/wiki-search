import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { parseCases } from './data.js'
import { keywordSearch } from './keyword.js'
import { hybridSearch } from './hybrid.js'
import { score, summarize } from './metrics.js'
import { loadRetrieval } from './retrieval-data.js'
import { rewrite, search, variants } from './retrieval.js'
import { readVectors } from './semantic.js'
import { completeEmpty } from './release.js'

const read = (path) => readFileSync(new URL('../data/' + path, import.meta.url))
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')

function external(index) {
  const source = read('final.tsv')
  const cases = parseCases(source.toString('utf8'))
  const meta = JSON.parse(read('vectors/final.json'))
  const bytes = read('vectors/gemma/final.f32')
  if (
    meta.revision !== index.meta.revision ||
    hash(source) !== meta.source ||
    hash(bytes) !== meta.sha256 ||
    JSON.stringify(meta.queries) !== JSON.stringify(cases.map((c) => c.id))
  )
    throw Error('Geänderte Schlussprobe')
  const width = index.meta.dimensions
  const matrix = readVectors(bytes, cases.length, width)
  return { cases, queries: new Map(cases.map((c, i) => [c.id, matrix.subarray(i * width, (i + 1) * width)])) }
}

export const modes = {
  full: ['full', true],
  home: ['home', true],
  words: ['full', false],
  suggest: ['home', false],
}

export function compareFinal() {
  const { engine, indexes, rank, splits, reference } = loadRetrieval()
  const { cases, queries } = external(indexes.original)
  const result = {}
  for (const [split, items] of Object.entries({ ...splits, final: cases })) {
    const rows = items.map(({ id, query, relevance }) => {
      const cache = {}
      const lookup = (key) =>
        (cache[key] ??= split === 'final' ? indexes[key].rank(queries.get(id)) : rank(id, key))
      const results = {}
      for (const [mode, [profile, model]] of Object.entries(modes)) {
        const k = profile === 'home' ? 3 : 5
        const base = model
          ? hybridSearch(engine, query, () => lookup('original'), {
              profile,
              method: 'fallback',
              threshold: 0.422,
            })
          : null
        const requested = !!base?.semantic
        const ids = base?.ids ?? keywordSearch(engine, query, profile).slice(0, k)
        if (mode === 'full' && reference.has(id) && JSON.stringify(ids) !== JSON.stringify(reference.get(id)))
          throw Error('Anderer Ausgangspunkt ' + id)
        const narrow = completeEmpty(engine, query, profile, ids)
        const alternative = rewrite(query)
        const more = alternative === query ? [] : keywordSearch(engine, alternative, profile)
        const runs = {
          baseline: { ids, requested },
          narrow: { ...narrow, ids: narrow.ids.slice(0, k), requested },
          expanded: { ids: [...new Set([...ids, ...more])].slice(0, k), requested },
        }
        if (mode === 'full') {
          for (const method of ['expanded', 'combined', 'relaxed']) {
            const run = search(engine, query, lookup, variants[method])
            runs[method] = { ids: run.ids, requested: run.requested }
          }
        }
        results[mode] = runs
      }
      return { id, query, relevance, results }
    })
    const summary = {}
    for (const mode of Object.keys(modes)) {
      summary[mode] = {}
      const k = modes[mode][0] === 'home' ? 3 : 5
      for (const method of Object.keys(rows[0].results[mode])) {
        const values = rows.map((row) => {
          const { ids, requested } = row.results[mode][method]
          return { id: row.id, metrics: score(row.relevance, ids, k), results: ids, requested }
        })
        const stats = summarize(values)
        summary[mode][method] = {
          ...stats,
          hitK: stats.answerable - stats.noRelevant,
          requests: values.filter((r) => r.requested).length,
        }
      }
    }
    result[split] = { rows, summary }
  }
  return result
}

export function gate(data, method) {
  const problems = [],
    wins = [],
    changes = []
  for (const [split, { rows }] of Object.entries(data)) {
    for (const { id, relevance, results } of rows) {
      for (const [mode, runs] of Object.entries(results)) {
        const next = runs[method]
        if (!next) continue
        const before = runs.baseline
        const hit = (id) => relevance[id] >= 2
        const issue = (reason) => problems.push({ id, mode, reason })
        const changed = JSON.stringify(before.ids) !== JSON.stringify(next.ids)
        if (changed) changes.push({ id, mode })
        if (method === 'narrow' && before.ids.length && changed) issue('Bestehende Liste verändert')
        if (hit(before.ids[0]) && !hit(next.ids[0])) issue('Erster Treffer verloren')
        if (before.ids.some(hit) && !next.ids.some(hit)) issue('Letzter passender Treffer verloren')
        if (!Object.keys(relevance).length && !before.ids.length && next.ids.length) issue('Neuer Fehlalarm')
        if (next.requested && !before.requested) issue('Zusätzliche Modellanfrage')
        if (!hit(before.ids[0]) && hit(next.ids[0])) wins.push({ split, mode, id })
      }
    }
  }
  for (const mode of method === 'narrow' || method === 'expanded' ? ['full', 'words'] : ['full']) {
    if (!wins.some((w) => w.split !== 'transfer' && w.mode === mode))
      problems.push({ mode, reason: 'Kein Gewinn außerhalb der Fachfragen' })
  }
  if (method !== 'narrow' && !wins.some((w) => w.split === 'final' && w.mode === 'full'))
    problems.push({ mode: 'full', reason: 'Kein externer Gewinn auf Platz eins' })
  return { passed: problems.length === 0, wins, changes, problems }
}
