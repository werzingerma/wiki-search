import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { buildIndex, search } from '../src/search.js'
import { loadCases, documents } from '../src/data.js'
import { evaluate } from '../src/evaluation.js'
import { markdown } from '../src/report.js'
import { compare, comparisonMarkdown } from '../src/compare.js'

const args = process.argv.slice(2)
const check = args.length === 1 && args[0] === '--check'
if (args.length && !check)
  throw new Error('Zulässig ist nur --check. Der Abschlussdatensatz bleibt außen vor.')
const cases = loadCases('dev')
const index = buildIndex(documents)
const results = {
  split: 'dev',
  documents: documents.length,
  full: evaluate(cases, (query) => search(index, query, 'full'), 5),
  home: evaluate(cases, (query) => search(index, query, 'home'), 3),
}
const keyword = compare(documents, cases, results)
for (const name of ['full', 'home']) {
  console.log(name)
  for (const [stage, { summary: s }] of Object.entries({ baseline: results[name], ...keyword[name] })) {
    console.log(
      stage,
      s.correctFirst + '/' + s.answerable,
      'auf Platz eins,',
      s.falsePositives,
      s.falsePositives === 1 ? 'Fehlalarm' : 'Fehlalarme',
    )
  }
}

const reports = {
  'baseline.json': JSON.stringify(results, null, 2) + '\n',
  'baseline.md': markdown(results),
  'keyword.json': JSON.stringify(keyword, null, 2) + '\n',
  'keyword.md': comparisonMarkdown(results, keyword),
}
if (!check) mkdirSync('results', { recursive: true })
for (const [file, text] of Object.entries(reports)) {
  const path = 'results/' + file
  if (check) {
    if (text !== readFileSync(path, 'utf8').replaceAll('\r\n', '\n'))
      throw new Error(path + ' weicht ab. Änderungen prüfen und mit npm run benchmark neu erzeugen.')
  } else {
    writeFileSync(path, text)
  }
}
