export const strategies = ['baseline', 'three', 'five', 'fallback']

// Sort only a prefix of the list. Equal scores retain the retrieval order.
export function rerank(ids, scores, strategy, requested) {
  if (!strategies.includes(strategy)) throw Error('Unbekannte Sortierung')
  const skip = strategy === 'baseline' || (strategy === 'fallback' && !requested) || ids.length < 2
  const pairs = skip ? 0 : Math.min(strategy === 'three' ? 3 : 5, ids.length)
  const head = ids.slice(0, pairs)
  if (head.some((id) => !Number.isFinite(scores[id]))) throw Error('Fehlender Modellwert')
  head.sort((a, b) => scores[b] - scores[a])
  return { ids: head.concat(ids.slice(pairs)), pairs }
}
