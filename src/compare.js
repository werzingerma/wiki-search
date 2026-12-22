import { buildKeywordIndex, keywordSearch, stages } from './keyword.js'
import { evaluate } from './evaluation.js'
import { categories } from './data.js'

const labels = {
  baseline: 'Phase 01',
  normalized: 'Normalisierung und Stoppwörter',
  fuzzy: 'Tippfehler',
  stems: 'Wortstämme',
  synonyms: 'Synonyme',
  ranked: 'Gewichtung und Teiltreffer',
}

function changes(previous, current) {
  const wins = [],
    losses = [],
    added = [],
    removed = []
  for (const [i, row] of current.entries()) {
    const before = previous[i]
    if (before.id !== row.id) throw new Error('Andere Reihenfolge der Anfragen')
    if (row.metrics.hit1 > before.metrics.hit1) wins.push(row.id)
    if (row.metrics.hit1 < before.metrics.hit1) losses.push(row.id)
    if (row.metrics.falsePositive > before.metrics.falsePositive) added.push(row.id)
    if (row.metrics.falsePositive < before.metrics.falsePositive) removed.push(row.id)
  }
  return { wins, losses, added, removed }
}

export function compare(documents, cases, baseline) {
  const views = ['full', 'home']
  const history = { full: {}, home: {} }
  const previous = { full: baseline.full.rows, home: baseline.home.rows }
  for (const name of stages) {
    const engine = buildKeywordIndex(documents, name)
    for (const view of views) {
      const { k } = baseline[view]
      const { summary, groups, rows } = evaluate(cases, (q) => keywordSearch(engine, q, view), k)
      history[view][name] = {
        summary,
        groups,
        changes: changes(previous[view], rows),
        results: Object.fromEntries(rows.map((row) => [row.id, row.results])),
      }
      previous[view] = rows
    }
  }
  return { split: baseline.split, documents: documents.length, ...history }
}

const percent = (n) => (n * 100).toFixed(1).replace('.', ',') + ' %'
const ratio = (n) => n.toFixed(3).replace('.', ',')
const row = (cells) => '| ' + cells.join(' | ') + ' |'
const link = (id) => (id ? '[' + id + '](https://werzingerma.github.io/#' + id + ')' : '–')

function table({ k, summary }, runs) {
  const metrics = (name, s) =>
    row([
      labels[name],
      s.correctFirst + '/' + s.answerable,
      percent(s.hit1),
      percent(s.recall),
      ratio(s.mrr),
      ratio(s.ndcg),
      s.emptyOnAnswerable,
      s.falsePositives + '/' + s.absent,
    ])
  return [
    row(['Stufe', 'Erste Treffer', 'Hit@1', 'Recall@' + k, 'MRR@' + k, 'nDCG@' + k, 'Leer', 'Fehlalarme']),
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    metrics('baseline', summary),
    ...stages.map((name) => metrics(name, runs[name].summary)),
    '',
    'Die folgenden Änderungen beziehen sich jeweils auf die vorige Zeile. Die IDs sind im [Fragenkatalog](../data/dev.tsv) nachzulesen.',
    '',
    '| Stufe | Neu richtig auf Platz eins | Nicht mehr richtig auf Platz eins | Neue Fehlalarme | Behobene Fehlalarme |',
    '| --- | --- | --- | --- | --- |',
    ...stages.map((name) => {
      const { wins, losses, added, removed } = runs[name].changes
      return row([labels[name], ...[wins, losses, added, removed].map((ids) => ids.join(', ') || '–')])
    }),
    '',
  ]
}

function outcome(ids, relevance) {
  if (!Object.keys(relevance).length) return ids.length ? 'Fehlalarm' : 'korrekt leer'
  if (!ids.length) return 'leer'
  const first = ids.findIndex((id) => relevance[id] >= 2)
  return first === -1 ? 'verfehlt' : 'Rang ' + (first + 1)
}

export function comparisonMarkdown(baseline, runs) {
  return [
    '# Was ändert sich durch die klassische Wortsuche?',
    '',
    'Jede Zeile baut auf der vorherigen auf. Alle Stufen sehen dieselben ' +
      runs.documents +
      ' Dokumente und ' +
      baseline.full.rows.length +
      ' Entwicklungsanfragen. „Leer“ zählt beantwortbare Anfragen ohne Treffer. Die [Auswertung](../README.md#auswertung) erklärt die Messwerte.',
    '',
    '## Vollsuche',
    '',
    ...table(baseline.full, runs.full),
    '## Startseite',
    '',
    ...table(baseline.home, runs.home),
    '## Welche Anfragen profitieren?',
    '',
    'Die Zahlen zählen passende erste Treffer in der Vollsuche. Für Fragen ohne Antwort stehen die Fehlalarme in den Tabellen oben.',
    '',
    '| Gruppe | Anzahl | Phase 01 | Phase 02 |',
    '| --- | ---: | ---: | ---: |',
    ...Object.entries(categories)
      .filter(([id]) => id !== 'absent')
      .map(([id, label]) => {
        const before = baseline.full.groups[id]
        return row([label, before.total, before.correctFirst, runs.full.ranked.groups[id].correctFirst])
      }),
    '',
    '## Einzelvergleich der Vollsuche',
    '',
    'Die Links zeigen auf den jeweiligen ersten Treffer im Wiki. Der Rang gibt die erste passende Position unter den ersten fünf Treffern an. Alle Stufen und beide Ansichten stehen in den [Ranglisten](keyword.json).',
    '',
    '| ID | Anfrage | Bisher | Neuer erster Treffer | Vorher | Nachher |',
    '| --- | --- | --- | --- | --- | --- |',
    ...baseline.full.rows.map(({ id, query, results, relevance }) => {
      const current = runs.full.ranked.results[id]
      return row([
        id,
        query.replaceAll('|', '\\|'),
        link(results[0]),
        link(current[0]),
        outcome(results, relevance),
        outcome(current, relevance),
      ])
    }),
    '',
  ].join('\n')
}
