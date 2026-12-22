import { categories } from './data.js'
const names = { e5: 'E5 Small', minilm: 'MiniLM', gemma: 'EmbeddingGemma' }
const row = (cells) => '| ' + cells.join(' | ') + ' |'
const decimal = (n) => n.toFixed(3).replace('.', ',')
const percent = (n) => (n * 100).toFixed(1).replace('.', ',') + ' %'
const link = (id) => (id ? '[' + id + '](https://werzingerma.github.io/#' + id + ')' : '–')

function table(runs, keyword, view, k) {
  function line(label, s) {
    return row([
      label,
      s.correctFirst + '/' + s.answerable,
      percent(s.hit1),
      percent(s.recall),
      decimal(s.mrr),
      decimal(s.ndcg),
      s.emptyOnAnswerable,
      s.falsePositives + '/' + s.absent,
    ])
  }
  return [
    row([
      'Verfahren',
      'Erste Treffer',
      'Hit@1',
      'Recall@' + k,
      'MRR@' + k,
      'nDCG@' + k,
      'Leer',
      'Fehlalarme',
    ]),
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    line('Wortsuche', keyword[view].ranked.summary),
    ...Object.entries(runs).flatMap(([name, model]) => [
      line(names[name] + ' ohne Filter', model[view].raw.summary),
      line(names[name] + ' ab ' + decimal(model.threshold), model[view].filtered.summary),
    ]),
    '',
  ]
}

export function semanticMarkdown({ models: runs }, keyword, cases) {
  const items = Object.entries(runs)
  const word = keyword.full.ranked
  const headers = items.map(([name]) => names[name])
  return [
    '# Wann hilft die Suche nach Bedeutung?',
    '',
    'Alle Verfahren durchsuchen dieselben 113 Dokumente. Die 100 Entwicklungsanfragen sind fest. Bei 87 gibt es eine passende Antwort, bei 13 erwarte ich eine leere Liste. „Leer“ zählt nur die 87 beantwortbaren Fälle.',
    '',
    'Ohne Filter liefert jede Vektorsuche immer Treffer. Die zweite Zeile pro Modell zeigt den Effekt eines Grenzwerts pro Fundstelle. Er wurde auf denselben 13 Negativfällen so gewählt, dass höchstens so viele Fehlalarme wie in Phase 02 vorkommen. [Wie die Messung funktioniert](../README.md#phase-03) · [Einzelwerte](semantic.json)',
    '',
    '## Vollsuche',
    '',
    ...table(runs, keyword, 'full', 5),
    '## Startseite',
    '',
    ...table(runs, keyword, 'home', 3),
    '## Welche Fragen lösen die Modelle?',
    '',
    'Anzahl passender erster Treffer ohne Filter. Die Spalte „Fragen“ gibt die Gruppengröße an.',
    '',
    row(['Gruppe', 'Fragen', 'Wortsuche', ...headers]),
    '| --- | ---: | ---: | ---: | ---: | ---: |',
    ...Object.entries(categories)
      .filter(([id]) => id !== 'absent')
      .map(([id, label]) =>
        row([
          label,
          word.groups[id].total,
          word.groups[id].correctFirst,
          ...items.map(([, model]) => model.full.raw.groups[id].correctFirst),
        ]),
      ),
    '',
    '## Wo ändert sich der erste Treffer gegenüber der Wortsuche?',
    '',
    'Ein Gewinn bedeutet, dass nur die Vektorsuche einen passenden ersten Treffer liefert. Ein Verlust bedeutet das Gegenteil. Die IDs verweisen auf die Zeilen der [Entwicklungsfragen](../data/dev.tsv).',
    '',
    '| Modell | Gewinne | Verluste | Neu richtig auf Platz eins |',
    '| --- | ---: | ---: | --- |',
    ...items.flatMap(([name, m]) =>
      ['raw', 'filtered'].map((mode) => {
        const { wins, losses } = m.full[mode]
        return row([
          names[name] + (mode === 'raw' ? ' ohne Filter' : ' mit Filter'),
          wins.length,
          losses.length,
          wins.join(', ') || '–',
        ])
      }),
    ),
    '',
    '## Alle ersten Treffer',
    '',
    'Ein Haken kennzeichnet einen passenden Abschnitt. Die Zahl ist die Kosinusähnlichkeit. Ein Pfeil nach unten bedeutet, dass die Schwelle den Treffer aussortiert. Bei den letzten 13 Fragen ist eine leere Liste das gewünschte Ergebnis.',
    '',
    row(['ID', 'Anfrage', 'Wortsuche', ...headers]),
    '| --- | --- | --- | --- | --- | --- |',
    ...cases.map(({ id, query, relevance }) => {
      const render = (doc) => link(doc) + (relevance[doc] >= 2 ? ' ✓' : '')
      return row([
        id,
        query.replaceAll('|', '\\|'),
        render(word.results[id][0]),
        ...items.map(([, m]) => {
          const hit = m.results[id][0]
          return render(hit.id) + ' ' + decimal(hit.score) + (hit.accepted ? '' : ' ↓')
        }),
      ])
    }),
    '',
  ].join('\n')
}
