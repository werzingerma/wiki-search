import { readFileSync } from 'node:fs'

export const documents = JSON.parse(readFileSync(new URL('../data/corpus.json', import.meta.url), 'utf8'))
const ids = new Set(documents.map((d) => d.id))
if (ids.size !== documents.length || ids.has(undefined)) throw new Error('Ungültige Dokument-IDs')

export const categories = {
  term: 'Fachbegriffe',
  question: 'Fragen',
  paraphrase: 'Umschreibungen',
  typo: 'Tippfehler',
  mixed: 'Deutsch und Englisch',
  ambiguous: 'Mehrdeutige Begriffe',
  absent: 'Ohne Antwort',
}

export function parseCases(text) {
  const [header, ...lines] = text.trimEnd().split(/\r?\n/)
  if (header !== 'id\tcategory\tquery\trelevance') throw new Error('Unerwartete Spalten')
  return lines.map((line) => {
    const [id, category, query, grades, ...extra] = line.split('\t')
    if (!id || !query?.trim() || !Object.hasOwn(categories, category) || !grades || extra.length)
      throw new Error('Ungültige Zeile: ' + line)
    const relevance = {}
    if (grades !== '-') {
      for (const pair of grades.split(' ')) {
        const [doc, grade, ...rest] = pair.split(':')
        if (!ids.has(doc) || !/^[123]$/.test(grade) || Object.hasOwn(relevance, doc) || rest.length)
          throw new Error('Ungültiges Urteil bei ' + id + ': ' + pair)
        relevance[doc] = Number(grade)
      }
    }
    if (
      (category === 'absent') !== (grades === '-') ||
      (grades !== '-' && !Object.values(relevance).some((r) => r >= 2))
    )
      throw new Error('Unpassende Relevanz bei ' + id)
    return { id, category, query, relevance }
  })
}

export function loadCases(split) {
  if (!['dev', 'holdout'].includes(split)) throw new Error('Unbekannter Datensatz')
  return parseCases(readFileSync(new URL('../data/' + split + '.tsv', import.meta.url), 'utf8'))
}
