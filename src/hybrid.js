import { isIdentifier, keywordTerms, rankTerms } from './keyword.js'
import { selectHits } from './semantic.js'

export const variants = {
  rrf: { method: 'rrf' },
  weighted25: { method: 'weighted', weight: 0.25 },
  weighted50: { method: 'weighted', weight: 0.5 },
  weighted75: { method: 'weighted', weight: 0.75 },
  empty: { method: 'empty' },
  fallback: { method: 'fallback' },
}

// Inputs are already ranked, one hit per document. Stable ties favor keyword order.
export function fuse(keywords, semantic, { method, weight = 0.5 }) {
  if (!['weighted', 'rrf'].includes(method)) throw new Error('Unbekannte Fusion')
  if (method === 'weighted' && !(weight > 0 && weight < 1))
    throw new Error('Das Wortgewicht muss zwischen 0 und 1 liegen')
  const scores = new Map()
  function add(hits, factor) {
    hits.forEach(({ id, score }, i) => {
      const contribution = method === 'rrf' ? 1 / (60 + i + 1) : factor * (score / hits[0].score)
      scores.set(id, (scores.get(id) ?? 0) + contribution)
    })
  }
  add(keywords, weight)
  add(semantic, 1 - weight)
  return [...scores].sort((a, b) => b[1] - a[1]).map(([id]) => id)
}

// A callback keeps vector loading and query encoding out of the keyword-only path.
export function hybridSearch(engine, query, rank, { method, weight, threshold, profile = 'full' }) {
  if (!['empty', 'fallback', 'rrf', 'weighted'].includes(method)) throw new Error('Unbekanntes Verfahren')
  if (!(threshold > 0 && threshold <= 1)) throw new Error('Ungültige Modellschwelle')
  const k = profile === 'home' ? 3 : 5
  const terms = keywordTerms(engine, query)
  const keywords = rankTerms(engine, terms, profile).slice(0, k)
  const ids = keywords.map((hit) => hit.id)
  if (
    !terms.length ||
    terms.some(isIdentifier) ||
    (method === 'empty' && keywords.length) ||
    (method === 'fallback' && keywords[0]?.coverage === 1)
  ) {
    return { ids, keywords, semantic: null }
  }
  const semantic = selectHits(rank(query), threshold, k)
  const combined =
    method === 'empty' || method === 'fallback'
      ? [...new Set([...semantic.map((hit) => hit.id), ...ids])]
      : fuse(keywords, semantic, { method, weight })
  return { ids: combined.slice(0, k), keywords, semantic }
}
