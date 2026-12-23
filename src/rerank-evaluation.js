import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { evaluate } from './evaluation.js'
import { inputs } from './rerank-data.js'
import { rerank, strategies } from './rerank.js'

const read = (p) => readFileSync(new URL('../' + p, import.meta.url))
const hash = (data) => createHash('sha256').update(data).digest('hex')

export function compareReranking() {
  const { splits, rows } = inputs()
  const file = JSON.parse(read('data/rerank-scores.json'))
  if (
    hash(read('semantic/reranker.json')) !== file.config ||
    hash(read('data/corpus.json')) !== file.corpus ||
    hash(JSON.stringify(rows)) !== file.inputs ||
    file.maxTokens !== 256
  )
    throw Error('Modellwerte passen nicht zum Versuch')
  const candidates = new Map(rows.map((row) => [row.id, row]))
  const output = {}
  for (const [split, cases] of Object.entries(splits)) {
    const details = cases.map(({ id, relevance }) => {
      const row = candidates.get(id)
      const scores = file.scores[id]
      if (JSON.stringify(Object.keys(scores)) !== JSON.stringify(row.ids.length > 1 ? row.ids : []))
        throw Error('Falsche Kandidaten für ' + id)
      return { ...row, relevance, scores }
    })
    const byQuery = new Map(details.map((d) => [d.query, d]))
    const runs = {}
    for (const strategy of strategies) {
      let pairs = 0,
        queries = 0
      const { summary, rows: results } = evaluate(
        cases,
        (query) => {
          const row = byQuery.get(query)
          const run = rerank(row.ids, row.scores, strategy, row.requested)
          pairs += run.pairs
          if (run.pairs) queries++
          return run.ids
        },
        5,
      )
      const wins = [],
        losses = [],
        changed = []
      for (const row of results) {
        const [before] = candidates.get(row.id).ids
        const correct = row.relevance[before] >= 2
        if (row.results[0] !== before) changed.push(row.id)
        if (!correct && row.metrics.hit1) wins.push(row.id)
        if (correct && row.metrics.hit1 === 0) losses.push(row.id)
      }
      runs[strategy] = {
        summary,
        pairs,
        queries,
        wins,
        losses,
        changed,
        results: Object.fromEntries(results.map((r) => [r.id, r.results])),
      }
    }
    const { answerable, noRelevant } = runs.baseline.summary
    output[split] = { ceiling: answerable - noRelevant, runs, details }
  }
  return output
}
