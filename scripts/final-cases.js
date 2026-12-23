import { readFileSync, writeFileSync } from 'node:fs'
import { parseCases } from '../src/data.js'
const read = (name) => readFileSync('data/' + name, 'utf8').replaceAll('\r\n', '\n')
const topics = read('final-topics.tsv')
  .trim()
  .split('\n')
  .map((line) => line.split('\t'))
const source = JSON.parse(read('wikidata.json'))
const normalize = (q) =>
  q
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '')
const seen = new Set(
  ['dev', 'holdout', 'probe', 'transfer'].flatMap((s) =>
    parseCases(read(s + '.tsv')).map((c) => normalize(c.query)),
  ),
)
const lines = ['id\tcategory\tquery\trelevance']
if (source.length !== topics.length) throw Error('Anzahl der Themen')
for (const [i, { topic, id, de, en }] of source.entries()) {
  const [name, grades] = topics[i]
  if (name !== topic) throw Error('Zuordnung ' + topic)
  for (const [lang, q] of Object.entries({ de, en })) {
    if (!q || seen.has(normalize(q))) continue
    seen.add(normalize(q))
    lines.push(['final-' + id + '-' + lang, grades === '-' ? 'absent' : 'term', q, grades].join('\t'))
  }
}
const text = lines.join('\n') + '\n'
const cases = parseCases(text)
console.log(
  cases.length,
  'Begriffe, davon',
  cases.filter((c) => c.category === 'absent').length,
  'ohne Antwort',
)
if (process.argv.includes('--check')) {
  if (text !== read('final.tsv')) throw Error('Geänderte Schlussprobe')
} else writeFileSync('data/final.tsv', text)
