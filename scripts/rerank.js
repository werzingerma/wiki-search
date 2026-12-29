import { documentUrl } from './archive-links.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { compareReranking } from '../src/rerank-evaluation.js'
import { documents } from '../src/data.js'
const args = process.argv.slice(2)
if (args.length && (args.length !== 1 || args[0] !== '--check')) throw Error('Nur --check ist zulässig')
const data = compareReranking()
const labels = {
  baseline: 'Bisherige Liste',
  three: 'Erste drei',
  five: 'Erste fünf',
  fallback: 'Nur bei Fallback-Anfrage',
}
const sets = {
  dev: 'Entwicklungsfragen',
  holdout: 'Regression aus Phase 07',
  probe: 'Neue synthetische Gegenprobe',
}
const row = (cells) => '| ' + cells.join(' | ') + ' |'
const decimal = (n) => n.toFixed(3).replace('.', ',')
const out = [
  '# Phase 08 · Re-Ranking',
  '',
  'Die [Regeln](../reranking-plan.md) stehen vor der Auswertung fest. Eine Änderung zählt als Gewinn oder Verlust, wenn sich die Bewertung des ersten Treffers über die Grenze von zwei Relevanzpunkten bewegt. „Fragen“ zählt die Anfragen mit mindestens einem neu bewerteten Paar. Der Rechenaufwand der ersten Suche ist darin nicht enthalten.',
  '',
  'Die Tabellen darunter zeigen jeden Wechsel auf Platz eins beim Sortieren der ersten fünf Treffer. Ein Strich in der letzten Spalte bedeutet, dass die Bewertung gleich bleibt. Die [Ranglisten und Einzelwerte](rerank.json) enthalten auch die unveränderten Fälle.',
]
const link = (id) =>
  '[' + documents.find((d) => d.id === id).title + '](' + documentUrl(id) + ')'
for (const [split, { runs, ceiling, details }] of Object.entries(data)) {
  const { answerable, noRelevant, total } = runs.baseline.summary
  out.push(
    '',
    '## ' + sets[split],
    '',
    total +
      ' Anfragen. Bei ' +
      noRelevant +
      ' der ' +
      answerable +
      ' beantwortbaren Fragen fehlt eine passende Antwort unter den ersten fünf. Durch Umsortieren sind höchstens ' +
      ceiling +
      ' richtige erste Treffer möglich.',
    '',
    row([
      'Variante',
      'Platz 1',
      'Neu / verloren',
      'MRR@5',
      'nDCG@5',
      'Recall@5',
      'Fehlalarme',
      'Fragen',
      'Paare',
    ]),
    row(['---', ...Array(8).fill('---:')]),
  )
  for (const [name, { summary: s, pairs, queries, wins, losses }] of Object.entries(runs)) {
    out.push(
      row([
        labels[name],
        s.correctFirst + '/' + s.answerable,
        '+' + wins.length + ' / −' + losses.length,
        decimal(s.mrr),
        decimal(s.ndcg),
        decimal(s.recall),
        s.falsePositives + '/' + s.absent,
        queries,
        pairs,
      ]),
    )
  }
  out.push('', row(['Frage', 'Vorher', 'Nachher', 'Änderung']), row(Array(4).fill('---')))
  for (const d of details.filter((d) => runs.five.changed.includes(d.id))) {
    out.push(
      row([
        d.query,
        link(d.ids[0]),
        link(runs.five.results[d.id][0]),
        runs.five.wins.includes(d.id) ? 'Gewinn' : runs.five.losses.includes(d.id) ? 'Verlust' : '–',
      ]),
    )
  }
  console.log(
    sets[split],
    runs.baseline.summary.correctFirst,
    '→',
    runs.five.summary.correctFirst,
    'von',
    answerable,
  )
}
for (const [file, body] of Object.entries({
  'rerank.json': JSON.stringify(data),
  'rerank.md': out.join('\n'),
})) {
  const path = 'results/' + file
  if (!args.length) writeFileSync(path, body + '\n')
  else if (readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== body + '\n')
    throw Error(path + ' weicht ab')
}
