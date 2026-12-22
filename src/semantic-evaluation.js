import { evaluate } from './evaluation.js'
import { selectHits } from './semantic.js'

// Pick the smallest 0.001 step that allows at most the specified number of false positives.
// This is calibration on the development set, not an estimate of out-of-sample precision.
export function calibrate(cases, rankings, allowance) {
  const scores = cases
    .filter((c) => c.category === 'absent')
    .map((c) => rankings.get(c.query)[0].score)
    .sort((a, b) => b - a)
  if (!Number.isInteger(allowance) || allowance < 0 || allowance >= scores.length)
    throw new Error('Ungültige Zahl erlaubter Fehlalarme')
  return (Math.floor(scores[allowance] * 1000) + 1) / 1000
}

export function measure(cases, rankings, threshold, k, keyword) {
  const { summary, groups, rows } = evaluate(
    cases,
    (q) => selectHits(rankings.get(q), threshold, k).map((h) => h.id),
    k,
  )
  const wins = [],
    losses = []
  for (const r of rows) {
    if (!('hit1' in r.metrics)) continue
    const wasRelevant = r.relevance[keyword.results[r.id][0]] >= 2
    if (!wasRelevant && r.metrics.hit1) wins.push(r.id)
    if (wasRelevant && !r.metrics.hit1) losses.push(r.id)
  }
  return { summary, groups, wins, losses }
}

export function rankCases(cases, vectors) {
  return new Map(cases.map((c) => [c.query, vectors.rank(vectors.byQuery.get(c.query)).slice(0, 5)]))
}

export function compareModel(cases, vectors, keyword, rankings = rankCases(cases, vectors)) {
  const threshold = calibrate(cases, rankings, keyword.full.ranked.summary.falsePositives)
  function compare(view, k) {
    return {
      raw: measure(cases, rankings, -1, k, keyword[view].ranked),
      filtered: measure(cases, rankings, threshold, k, keyword[view].ranked),
    }
  }
  return {
    revision: vectors.meta.revision,
    dimensions: vectors.meta.dimensions,
    passages: vectors.bytes / (4 * vectors.meta.dimensions),
    indexBytes: vectors.bytes,
    threshold,
    full: compare('full', 5),
    home: compare('home', 3),
    results: Object.fromEntries(
      cases.map((c) => [
        c.id,
        rankings.get(c.query).map(({ id, score, passage }) => ({
          id,
          passage,
          score: Number(score.toFixed(7)),
          accepted: score >= threshold,
        })),
      ]),
    ),
  }
}
