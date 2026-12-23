import { keywordTerms, rankTerms, isIdentifier } from './keyword.js'
import { selectHits } from './semantic.js'
import { fuse } from './hybrid.js'
import dictionary from '../data/expansion.json' with { type: 'json' }

export const variants = {
  baseline: { name: 'Bisher' },
  expanded: { name: 'Wörterbuch', expand: true },
  short: { name: 'Kurze Abschnitte', index: 'w48o8' },
  separate: { name: 'Ohne Überlappung', index: 'w96o0' },
  rrf: { name: 'RRF', fusion: true },
  combined: { name: 'Kombiniert', expand: true, index: 'w48o8', fusion: true },
  relaxed: { name: 'Schwelle 0,350', threshold: 0.35 },
}

const aliases = new Map(
  dictionary.flatMap(([term, ...names]) => names.map((name) => [name.toLowerCase(), term])),
)
const pattern = new RegExp(
  '(?<![\\p{L}\\p{N}])(?:' +
    [...aliases.keys()]
      .sort((a, b) => b.length - a.length)
      .map((s) => s.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&'))
      .join('|') +
    ')(?![\\p{L}\\p{N}])',
  'giu',
)

export function rewrite(query) {
  return query.replace(pattern, (name) => aliases.get(name.toLowerCase()))
}

export function search(engine, query, rank, options) {
  const { expand, index = 'original', fusion, threshold = 0.422 } = options
  const terms = keywordTerms(engine, query)
  const words = rankTerms(engine, terms).slice(0, 5)
  const alternative = expand ? rewrite(query) : query
  const requested = terms.length > 0 && !terms.some(isIdentifier) && (fusion || words[0]?.coverage !== 1)
  if (alternative !== query && words.length < 5) {
    for (const hit of rankTerms(engine, keywordTerms(engine, alternative))) {
      if (!words.some((w) => w.id === hit.id)) words.push(hit)
      if (words.length === 5) break
    }
  }
  const semantic = requested ? selectHits(rank(index), threshold, 5) : []
  const ids = fusion
    ? fuse(words, semantic, { method: 'rrf' })
    : [...new Set([...semantic, ...words].map((h) => h.id))]
  return {
    ids: ids.slice(0, 5),
    requested,
    alternative,
    words: words.map((h) => h.id),
    semantic: semantic.map((h) => h.id),
  }
}
