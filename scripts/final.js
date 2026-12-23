import { readFileSync, writeFileSync } from 'node:fs'
import { compareFinal, gate } from '../src/final-evaluation.js'
const sets = compareFinal()
const decisions = {}
const methods = {
  baseline: 'Bisher',
  narrow: 'Nur leere Listen',
  expanded: 'Wörterbuch',
  combined: 'Kombiniert',
  relaxed: 'Schwelle 0,350',
}
const groups = {
  final: 'Externe Begriffe',
  dev: 'Entwicklung',
  holdout: 'Abschlusstest',
  probe: 'Gegenprobe',
  transfer: 'Fachfragen',
}
const views = {
  full: 'Vollsuche mit Modell',
  home: 'Startseite mit Modell',
  words: 'Vollsuche ohne Modell',
  suggest: 'Startseite ohne Modell',
}
const out = [
  '# Phase 10 · Freigabe der Suche',
  '',
  '[Versuchsplan](../final-plan.md) · [Externe Eingaben](../data/final.tsv) · [Alle Listen und Entscheidungen](final.json)',
  '',
  'Die Startseite zeigt drei Plätze, die Vollsuche im Test fünf. Ein passender Treffer hat mindestens zwei Relevanzpunkte. Die Spalte „Gefunden“ zählt Fragen mit mindestens einem passenden Treffer.',
  '',
  '## Entscheidung',
  '',
]
for (const key of ['narrow', 'expanded', 'combined', 'relaxed']) {
  const decision = (decisions[key] = gate(sets, key))
  const reasons = [...new Set(decision.problems.map((p) => p.reason))]
  out.push('- **' + methods[key] + '** · ' + (decision.passed ? 'Freigegeben' : reasons.join(', ')))
  console.log(
    key,
    decision.passed,
    reasons,
    decision.wins.filter((w) => w.mode === 'full').map((w) => w.id),
  )
}
for (const [split, name] of Object.entries(groups)) {
  out.push(
    '',
    '## ' + name,
    '',
    '| Ansicht | Verfahren | Platz 1 | Gefunden | Fehlalarme | Modellanfragen |',
    '| --- | --- | ---: | ---: | ---: | ---: |',
  )
  for (const [mode, runs] of Object.entries(sets[split].summary)) {
    for (const [method, s] of Object.entries(runs)) {
      const line =
        '| ' +
        [
          views[mode],
          methods[method],
          s.correctFirst + '/' + s.answerable,
          s.hitK + '/' + s.answerable,
          s.falsePositives + '/' + s.absent,
          s.requests + '/' + s.total,
        ].join(' | ') +
        ' |'
      out.push(line)
      if (split === 'final') console.log(line)
    }
  }
}
if (!decisions.narrow.passed) throw Error(JSON.stringify(decisions.narrow.problems.slice(0, 10)))
for (const [name, body] of Object.entries({
  'final.md': out.join('\n'),
  'final.json': JSON.stringify({ sets, decisions }),
})) {
  const path = 'results/' + name
  if (process.argv.includes('--check')) {
    if (name === 'final.json') {
      const prior = JSON.parse(readFileSync(path, 'utf8'))
      for (const [split, { rows }] of Object.entries(sets)) {
        for (const [i, row] of rows.entries()) {
          if (JSON.stringify(prior.sets[split].rows[i]) !== JSON.stringify(row))
            throw Error('Geänderte Messung ' + row.id)
        }
      }
    }
    if (readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== body + '\n') throw Error('Abweichung ' + path)
  } else writeFileSync(path, body + '\n')
}
