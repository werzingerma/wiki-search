import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { buildIndex, search } from '../src/search.js'
import { loadCases, documents } from '../src/data.js'
import { evaluate } from '../src/evaluation.js'
import { markdown } from '../src/report.js'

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
for (const name of ['full', 'home']) console.log(name, results[name].summary)

const reports = {
  'baseline.json': JSON.stringify(results, null, 2) + '\n',
  'baseline.md': markdown(results),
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
