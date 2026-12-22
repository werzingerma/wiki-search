import { documents } from './data.js'

const labels = {
  rrf: 'Reciprocal Rank Fusion',
  weighted25: '25 % Wortgewicht',
  weighted50: '50 % Wortgewicht',
  weighted75: '75 % Wortgewicht',
  empty: 'Nur bei leerer Liste',
  fallback: 'Bei Lücke oder leerer Liste',
}

const number = (n) => n.toFixed(3).replace('.', ',')
const row = (cells) => '| ' + cells.join(' | ') + ' |'
const link = (id) =>
  id ? '[' + documents.find((d) => d.id === id).title + '](https://werzingerma.github.io/#' + id + ')' : '–'

function table(runs, baseline, k) {
  function line(name, { summary: s, wins, losses, requests }) {
    return row([
      name,
      s.correctFirst + '/' + s.answerable,
      '+' + wins.length + ' / −' + losses.length,
      s.falsePositives + '/' + s.absent,
      requests.length,
      number(s.recall),
      number(s.mrr),
      number(s.ndcg),
    ])
  }
  return [
    row([
      'Verfahren',
      'Platz 1',
      'Neu / verloren',
      'Fehlalarme',
      'Anfragen ans Modell',
      'Recall@' + k,
      'MRR@' + k,
      'nDCG@' + k,
    ]),
    row(['---', ...Array(7).fill('---:')]),
    line('Wortsuche', { summary: baseline.summary, wins: [], losses: [], requests: [] }),
    ...Object.entries(runs).map(([name, run]) => line(labels[name], run)),
  ].join('\n')
}

function examples(model, baseline, cases) {
  const { fallback, weighted75 } = model.strict.full
  const standard = model.standard.full.fallback
  const ids = new Set(
    [fallback, weighted75, standard].flatMap((run) => [...run.wins, ...run.losses, ...run.falsePositives]),
  )
  return [
    '## Welche Fragen machen den Unterschied?',
    '',
    'Hier vergleiche ich die ersten Treffer in der Vollsuche mit EmbeddingGemma. Ich nehme jede Frage auf, bei der eine der drei Varianten einen richtigen ersten Treffer gewinnt, verliert oder einen Fehlalarm auslöst. Ein Strich bedeutet, dass die Liste leer bleibt.',
    '',
    row([
      'Frage',
      'Wortsuche',
      'Fallback ab ' + number(model.standard.threshold),
      'Fallback ab ' + number(model.strict.threshold),
      '75 % Wortgewicht ab ' + number(model.strict.threshold),
    ]),
    row(Array(5).fill('---')),
    ...cases
      .filter((c) => ids.has(c.id))
      .map((c) => {
        const first = (run) => {
          const [id] = run?.changed[c.id] ?? baseline.results[c.id]
          return c.relevance[id] >= 2 ? '**' + link(id) + '**' : link(id)
        }
        return row([c.query, first(), first(standard), first(fallback), first(weighted75)])
      }),
    '',
    'Fett markierte Treffer beantworten die Frage laut [meinen Bewertungen](../data/dev.tsv). Ein Artikel, der nur Hintergrundwissen liefert, zählt hier nicht.',
  ].join('\n')
}

export function hybridMarkdown(hybrid, keyword, cases) {
  const lines = [
    '# Phase 04 · Hybride Suche',
    '',
    hybrid.documents +
      ' Dokumente, ' +
      cases.length +
      ' Entwicklungsfragen. Mit [diesen Regeln](../README.md#phase-04) kombiniere ich die Treffer. Alle Veränderungen beziehen sich auf die [Wortsuche](keyword.md) aus Phase 02.',
    '',
    'Die Modellspalte zählt Fragen, bei denen ich einen Vektor für die Anfrage brauche. Im Versuch liegen alle Vektoren schon vor. Daraus kann ich weder die Zahl der Downloads noch die Wartezeit im Browser ablesen.',
    '',
    'Die erste Schwelle stammt aus [Phase 03](semantic.md). Die strengere liegt über dem höchsten Modellwert der Fragen ohne Antwort. Beide wurden mit denselben Entwicklungsfragen bestimmt, die ich hier auswerte. Der Abschlusstest steht noch aus.',
    '',
    examples(hybrid.models.gemma, keyword.full.ranked, cases),
  ]
  for (const [view, title, k] of [
    ['full', 'Vollsuche', 5],
    ['home', 'Startseite', 3],
  ]) {
    lines.push('', '## ' + title)
    for (const [name, label] of [
      ['gemma', 'EmbeddingGemma'],
      ['e5', 'E5 Small'],
      ['minilm', 'MiniLM'],
    ]) {
      const model = hybrid.models[name]
      lines.push('', '### ' + label)
      for (const [run, description] of [
        [model.standard, 'Phase 03'],
        [model.strict, 'Strenger Filter'],
      ]) {
        lines.push(
          '',
          '**' + description + ' ab ' + number(run.threshold) + '**',
          '',
          table(run[view], keyword[view].ranked, k),
        )
      }
    }
  }
  lines.push(
    '',
    'In den [Rohdaten](hybrid.json) stehen pro Variante alle Anfragen ans Modell, Änderungen auf Platz eins, Fehlalarme und die geänderten Listen. Fehlt eine ID unter `changed`, gilt die Liste unter `ranked.results` der jeweiligen Ansicht in [keyword.json](keyword.json).',
  )
  return lines.join('\n') + '\n'
}
