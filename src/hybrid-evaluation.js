import { evaluate } from './evaluation.js'
import { hybridSearch, variants } from './hybrid.js'
import { calibrate } from './semantic-evaluation.js'

export function compareHybrid(engine, cases, rankings, threshold, keyword) {
  const strictThreshold = calibrate(cases, rankings, 0)
  function compare(profile, k, cutoff) {
    const baseline = keyword[profile].ranked.results
    const reports = {}
    for (const [name, variant] of Object.entries(variants)) {
      const options = { ...variant, profile, threshold: cutoff }
      const requested = new Set()
      const rank = (q) => {
        requested.add(q)
        return rankings.get(q)
      }
      const { summary, rows } = evaluate(cases, (q) => hybridSearch(engine, q, rank, options).ids, k)
      const wins = [],
        losses = [],
        falsePositives = [],
        requests = []
      const changed = {}
      for (const { id, query, relevance, results, metrics } of rows) {
        const previous = baseline[id]
        if (requested.has(query)) requests.push(id)
        if (metrics.falsePositive) falsePositives.push(id)
        if ('hit1' in metrics) {
          const correct = relevance[previous[0]] >= 2
          if (!correct && metrics.hit1) wins.push(id)
          if (correct && !metrics.hit1) losses.push(id)
        }
        if (previous.join() !== results.join()) changed[id] = results
      }
      reports[name] = { summary, wins, losses, falsePositives, requests, changed }
    }
    return reports
  }
  function run(cutoff) {
    return { threshold: cutoff, full: compare('full', 5, cutoff), home: compare('home', 3, cutoff) }
  }
  return { standard: run(threshold), strict: run(strictThreshold) }
}
