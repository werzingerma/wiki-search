import { readFileSync, writeFileSync } from 'node:fs'
import { compare } from '../src/retrieval-evaluation.js'
const data = compare()
const table = (cols) => '| ' + cols.join(' | ') + ' |'
const out = [
  '# Phase 09 · Welche Artikel kommen überhaupt in die Auswahl?',
  '',
  'Top 5 zählt Fragen mit mindestens einem passenden Treffer. Recall@5 misst je Frage den Anteil aller passenden Artikel und mittelt diese Anteile. Gewinne und Verluste beziehen sich auf Top 5. Alle Varianten verwenden denselben Korpus.',
  '',
  '[Versuchsplan](../retrieval-plan.md) · [Interaktiver Vergleich](https://werzingerma.github.io/#kandidaten)',
  '',
  '| Tokens | Überlappung | Abschnitte | Vektorbytes |',
  '| ---: | ---: | ---: | ---: |',
]
for (const s of Object.values(data.sizes)) out.push(table([s.window, s.overlap, s.count, s.bytes]))
for (const { name, summary, rows } of Object.values(data.sets)) {
  out.push(
    '',
    '## ' + name,
    '',
    '| Variante | Top 5 | Platz 1 | Fehlalarme | Recall@5 | MRR@5 | Anfragen ans Modell |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
  )
  console.log(name)
  for (const [key, s] of Object.entries(summary)) {
    const line = table([
      data.variants[key].name,
      s.hit5 + '/' + s.answerable,
      s.correctFirst + '/' + s.answerable,
      s.falsePositives + '/' + s.absent,
      ...[s.recall, s.mrr].map((n) => n.toFixed(3).replace('.', ',')),
      s.requests + '/' + s.total,
    ])
    out.push(line)
    console.log(line)
  }
  out.push('', '| Variante | Neu in den Top 5 | Aus den Top 5 gefallen |', '| --- | --- | --- |')
  const questions = (ids) => ids.map((id) => rows.find((r) => r.id === id).query).join(' · ') || '–'
  for (const [key, s] of Object.entries(summary).slice(1))
    out.push(table([data.variants[key].name, questions(s.gained), questions(s.lost)]))
}
for (const [file, body] of Object.entries({
  'retrieval.json': JSON.stringify(data),
  'retrieval.md': out.join('\n'),
})) {
  const path = 'results/' + file
  if (process.argv.includes('--check')) {
    if (readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== body + '\n') throw Error('Abweichung ' + path)
  } else writeFileSync(path, body + '\n')
}
