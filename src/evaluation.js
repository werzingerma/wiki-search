import { categories } from './data.js'
import { score, summarize } from './metrics.js'

export function evaluate(cases, retrieve, k) {
  const rows = cases.map(({ id, query, category, relevance }) => {
    const results = retrieve(query).slice(0, k)
    return { id, query, category, relevance, results, metrics: score(relevance, results, k) }
  })
  const groups = Object.fromEntries(
    Object.keys(categories).map((category) => [
      category,
      summarize(rows.filter((r) => r.category === category)),
    ]),
  )
  return { k, summary: summarize(rows), groups, rows }
}
