import { categories } from './data.js'

const percent = (score) => (score == null ? '–' : (100 * score).toFixed(1).replace('.', ',') + ' %')
const ratio = (value) => (value == null ? '–' : value.toFixed(3).replace('.', ','))
const link = (id) => '[' + id + '](https://werzingerma.github.io/#' + id + ')'
const escapeCell = (text) => text.replaceAll('|', '\\|')

function section({ summary: s, k, groups, rows }, title) {
  function row(name, value) {
    return (
      '| ' +
      [
        name,
        value.total,
        percent(value.hit1),
        percent(value.recall),
        ratio(value.mrr),
        ratio(value.ndcg),
        percent(value.falsePositiveRate),
      ].join(' | ') +
      ' |'
    )
  }

  return [
    '## ' + title,
    '',
    'Bei ' +
      s.correctFirst +
      ' von ' +
      s.answerable +
      ' beantwortbaren Anfragen steht ein passender Abschnitt ganz oben. ' +
      'Bei ' +
      s.noRelevant +
      ' fehlt ein passender Treffer unter den ersten ' +
      k +
      '. ' +
      'Davon haben ' +
      s.emptyOnAnswerable +
      ' eine leere Trefferliste.',
    '',
    'Für ' +
      s.falsePositives +
      ' von ' +
      s.absent +
      ' Fragen ohne Antwort liefert die Suche trotzdem einen Vorschlag.',
    '',
    '| Gruppe | Anzahl | Hit@1 | Recall@' + k + ' | MRR@' + k + ' | nDCG@' + k + ' | Fehlalarme |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...Object.entries(groups).map(([key, group]) => row(categories[key], group)),
    row('Gesamt', s),
    '',
    '### Einzelne Suchanfragen',
    '',
    'Bei mehreren passenden Abschnitten zählt der erste relevante Treffer für den Rang. ' +
      'Die Spalte „Ziele“ enthält alle Urteile mit mindestens zwei Punkten. Die Links führen ins aktuelle Wiki.',
    '',
    '| ID | Anfrage | Ziele | Gefunden | Erster relevanter Rang |',
    '| --- | --- | --- | --- | --- |',
    ...rows.map(({ id, query, relevance, results, metrics }) => {
      const expected = Object.keys(relevance)
        .filter((id) => relevance[id] >= 2)
        .map(link)
        .join(', ')
      const rank = metrics.reciprocalRank ? Math.round(1 / metrics.reciprocalRank) : 'verfehlt'
      const verdict = expected ? rank : results.length ? 'Fehlalarm' : 'korrekt leer'
      return (
        '| ' +
        [id, escapeCell(query), expected || '–', results.map(link).join(', ') || '–', verdict].join(' | ') +
        ' |'
      )
    }),
    '',
  ]
}

export function markdown({ full, home, documents }) {
  return [
    '# Wie gut funktioniert die bisherige Wiki-Suche?',
    '',
    'Der Vergleich umfasst ' +
      documents +
      ' Dokumente und ' +
      full.rows.length +
      ' Entwicklungsfragen. ' +
      'Die [Methodik](../README.md#auswertung) erklärt die Relevanzstufen und die unterschiedlichen Nenner.',
    '',
    ...section(full, 'Vollsuche'),
    ...section(home, 'Startseite'),
  ].join('\n')
}
