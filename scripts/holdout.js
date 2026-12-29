import { documentUrl } from './archive-links.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { finalEvaluation, primary } from '../src/holdout.js'
import { categories, documents } from '../src/data.js'

const args = process.argv.slice(2)
if (args.length && (args.length !== 1 || args[0] !== '--check')) throw Error('Nur --check ist zulässig')
const data = finalEvaluation()
const { details, cutoffs } = data
const names = ['Ursprüngliche Suche', 'Wortsuche', 'EmbeddingGemma', 'Hybrid mit Fallback']
const title = (id) => documents.find((d) => d.id === id)?.title
const link = (id) => (id ? '[' + title(id) + '](' + documentUrl(id) + ')' : '–')
const row = (cells) => '| ' + cells.join(' | ') + ' |'
const decimal = (n) => n.toFixed(3).replace('.', ',')
const out = [
  '# Phase 07 · Abschlussmessung',
  '',
  'Es gelten der [vorher festgelegte Plan](../evaluation-plan.md) und die [Bewertungen](../data/holdout.tsv) für ' +
    data.documents +
    ' Dokumente. Die [Rohdaten](holdout.json) enthalten die Ranglisten beider Ansichten. Der [Projektbericht](../report.md) erklärt die wichtigsten Änderungen.',
  '',
  '## Hauptvergleich in der Vollsuche',
  '',
  'Für die reine Modellsuche und den Fallback verwende ich EmbeddingGemma ab ' +
    decimal(cutoffs.gemma.strict) +
    '. Die Spalte „Modell“ zählt die Anfragen, für die das Verfahren eine Einbettung benötigt. Für die Messung liegen alle Vektoren vor.',
  '',
]
function table(view, entries) {
  const { k, runs } = data[view]
  out.push(
    row(['Verfahren', 'Platz 1', 'Fehlalarme', 'Modell', 'Recall@' + k, 'MRR@' + k, 'nDCG@' + k]),
    row(['---', ...Array(6).fill('---:')]),
  )
  for (const name of entries) {
    const { summary: s, requests } = runs[name]
    out.push(
      row([
        names[primary.indexOf(name)] ?? name,
        s.correctFirst + '/' + s.answerable,
        s.falsePositives + '/' + s.absent,
        requests + '/' + s.total,
        decimal(s.recall),
        decimal(s.mrr),
        decimal(s.ndcg),
      ]),
    )
  }
}
table('full', primary)
const count = (key) => details.filter((d) => d[key]).length
out.push(
  '',
  'Der Fallback gewinnt gegenüber der Wortsuche ' +
    count('win') +
    ' richtige erste Treffer und verliert ' +
    count('loss') +
    '.',
  '',
  '## Erster Treffer nach Kategorie',
  '',
  row(['Gruppe', ...names]),
  row(['---', ...names.map(() => '---:')]),
)
for (const [id, label] of Object.entries(categories)) {
  out.push(
    row([
      label + (id === 'absent' ? ' (Fehlalarme)' : ''),
      ...primary.map((m) => {
        const g = data.full.runs[m].groups[id]
        return id === 'absent' ? g.falsePositives + '/' + g.absent : g.correctFirst + '/' + g.answerable
      }),
    ]),
  )
}
out.push(
  '',
  '## Alle 50 Fragen in der Vollsuche',
  '',
  'Fett markierte Treffer erreichen mindestens zwei Relevanzpunkte. Ein Strich steht für eine leere Liste. „Aufruf“ gilt für den Fallback.',
  '',
  row(['Frage', 'Wortsuche', 'Fallback', 'Aufruf']),
  row(['---', '---', '---', '---']),
)
for (const { id, query, relevance } of details) {
  const first = (m) => {
    const [doc] = data.full.runs[m].results[id]
    return relevance[doc] >= 2 ? '**' + link(doc) + '**' : link(doc)
  }
  out.push(
    row([
      query,
      first(primary[1]),
      first(primary[3]),
      data.full.runs[primary[3]].requested.includes(id) ? 'ja' : 'nein',
    ]),
  )
}
out.push(
  '',
  '## Weitere Vergleiche',
  '',
  'Die Namen entsprechen den Schlüsseln in der JSON-Datei. raw lässt jeden Modelltreffer zu. standard verwendet die Grenze aus Phase 03, strict die strengere aus Phase 04. Die Prozentzahl bei weighted gibt das Wortgewicht an. empty ruft das Modell nur bei leerer Wortliste auf.',
  '',
  row(['Modell', 'standard', 'strict']),
  row(['---', '---:', '---:']),
)
for (const [name, v] of Object.entries(cutoffs)) out.push(row([name, decimal(v.standard), decimal(v.strict)]))
for (const [view, label] of [
  ['full', 'Vollsuche'],
  ['home', 'Startseite'],
]) {
  out.push('', '### ' + label, '')
  table(view, Object.keys(data[view].runs))
}
for (const [file, body] of Object.entries({
  'holdout.json': JSON.stringify(data),
  'holdout.md': out.join('\n'),
})) {
  const path = 'results/' + file
  if (!args.length) writeFileSync(path, body + '\n')
  else if (readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== body + '\n')
    throw Error(path + ' weicht ab')
}
console.log(out.slice(7, 14).join('\n'))
