// A 1 is related background. Only a 2 or 3 answers the question.
const dcg = (grades) => grades.reduce((sum, grade, i) => sum + (2 ** grade - 1) / Math.log2(i + 2), 0)

export function score(relevance, rankedIds, k) {
  if (new Set(rankedIds).size !== rankedIds.length) throw new Error('Doppelter Treffer')
  const grades = Object.values(relevance).sort((a, b) => b - a)
  if (!grades.length) return { falsePositive: Number(rankedIds.length > 0) }
  const hits = rankedIds.slice(0, k).map((id) => relevance[id] ?? 0)
  const relevant = (g) => g >= 2
  const first = hits.findIndex(relevant)
  return {
    hit1: Number(first === 0),
    recall: hits.filter(relevant).length / grades.filter(relevant).length,
    reciprocalRank: first < 0 ? 0 : 1 / (first + 1),
    ndcg: dcg(hits) / dcg(grades.slice(0, k)),
  }
}

export function summarize(rows) {
  const positive = rows.filter((r) => 'hit1' in r.metrics)
  const negative = rows.filter((r) => 'falsePositive' in r.metrics)
  const mean = (items, key) =>
    items.length ? items.reduce((sum, item) => sum + item.metrics[key], 0) / items.length : null
  return {
    total: rows.length,
    answerable: positive.length,
    absent: negative.length,
    correctFirst: positive.filter((r) => r.metrics.hit1).length,
    emptyOnAnswerable: positive.filter((r) => !r.results.length).length,
    noRelevant: positive.filter((r) => r.metrics.recall === 0).length,
    hit1: mean(positive, 'hit1'),
    recall: mean(positive, 'recall'),
    mrr: mean(positive, 'reciprocalRank'),
    ndcg: mean(positive, 'ndcg'),
    falsePositives: negative.filter((r) => r.metrics.falsePositive).length,
    falsePositiveRate: mean(negative, 'falsePositive'),
  }
}
