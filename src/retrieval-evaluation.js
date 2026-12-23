import { score, summarize } from './metrics.js'
import { search, variants, rewrite } from './retrieval.js'
import { loadRetrieval } from './retrieval-data.js'

export const groups = {
  probe: 'Gegenprobe aus Phase 08',
  transfer: 'Neue Fachfragen',
  holdout: 'Abschlusstest aus Phase 07',
  dev: 'Entwicklungsfragen',
}

export function compare() {
  const { engine, rank, indexes, splits, reference } = loadRetrieval()
  const sizes = Object.fromEntries(
    Object.entries(indexes).map(([key, { meta, bytes }]) => [
      key,
      {
        window: meta.window,
        overlap: meta.overlap,
        bytes,
        count: Object.values(meta.documents).reduce((a, b) => a + b, 0),
      },
    ]),
  )
  const sets = {}
  for (const [key, name] of Object.entries(groups)) {
    const rows = splits[key].map(({ id, query, relevance }) => {
      const expected = Object.keys(relevance).filter((k) => relevance[k] >= 2)
      const lists = Object.fromEntries(Object.keys(indexes).map((k) => [k, rank(id, k)]))
      // This diagnostic is deliberately separate from model requests by the search policy.
      const raw = {}
      for (const [index, list] of Object.entries(lists)) {
        const position = list.findIndex((h) => expected.includes(h.id))
        if (position >= 0)
          raw[index] = { position: position + 1, id: list[position].id, score: list[position].score }
      }
      const runs = {}
      for (const [method, config] of Object.entries(variants)) {
        const { ids, requested, words, semantic } = search(engine, query, (k) => lists[k], config)
        runs[method] = { ids, requested, words, semantic }
      }
      if (reference.has(id) && JSON.stringify(reference.get(id)) !== JSON.stringify(runs.baseline.ids))
        throw Error('Abweichender Fallback ' + id)
      return { id, query, relevance, expected, raw, runs, alternative: rewrite(query) }
    })
    const summary = {}
    for (const method of Object.keys(variants)) {
      const results = rows.map((row) => ({
        results: row.runs[method].ids,
        metrics: score(row.relevance, row.runs[method].ids, 5),
      }))
      const stats = summarize(results)
      const changes = { gained: [], lost: [] }
      for (const [i, row] of rows.entries()) {
        if (!row.expected.length) continue
        const before = row.runs.baseline.ids.some((id) => row.expected.includes(id))
        const now = results[i].metrics.recall > 0
        if (now !== before) changes[now ? 'gained' : 'lost'].push(row.id)
      }
      summary[method] = {
        ...stats,
        hit5: stats.answerable - stats.noRelevant,
        requests: rows.filter((r) => r.runs[method].requested).length,
        ...changes,
      }
    }
    sets[key] = { name, rows, summary }
  }
  return { variants, sizes, sets }
}
