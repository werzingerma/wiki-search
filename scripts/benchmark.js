import { archiveLinks } from './archive-links.js'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { buildIndex, search } from '../src/search.js'
import { loadCases, documents } from '../src/data.js'
import { evaluate } from '../src/evaluation.js'
import { markdown } from '../src/report.js'
import { compare, comparisonMarkdown } from '../src/compare.js'
import { models, loadVectors } from '../src/vectors.js'
import { compareModel, rankCases } from '../src/semantic-evaluation.js'
import { semanticMarkdown } from '../src/semantic-report.js'
import { buildKeywordIndex } from '../src/keyword.js'
import { compareHybrid } from '../src/hybrid-evaluation.js'
import { hybridMarkdown } from '../src/hybrid-report.js'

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

const semantic = { split: 'dev', documents: documents.length, models: {} }
const hybrid = { split: 'dev', documents: documents.length, models: {} }
const engine = buildKeywordIndex(documents)
for (const name of Object.keys(models)) {
  const vectors = loadVectors(name, cases)
  const rankings = rankCases(cases, vectors)
  const result = compareModel(cases, vectors, keyword, rankings)
  semantic.models[name] = result
  hybrid.models[name] = compareHybrid(engine, cases, rankings, result.threshold, keyword)
  console.log(
    name,
    'auf Platz eins ohne Filter',
    result.full.raw.summary.correctFirst,
    'mit Filter',
    result.full.filtered.summary.correctFirst,
    'ab',
    result.threshold,
  )
  const fallback = hybrid.models[name].strict.full.fallback
  console.log(
    name,
    'strenger Fallback',
    fallback.summary.correctFirst,
    'auf Platz eins bei',
    fallback.requests.length,
    'Modellanfragen',
  )
}

const reports = {
  'baseline.json': JSON.stringify(results, null, 2) + '\n',
  'baseline.md': markdown(results),
  'keyword.json': JSON.stringify(keyword, null, 2) + '\n',
  'keyword.md': comparisonMarkdown(results, keyword),
  'semantic.json': JSON.stringify(semantic, null, 2) + '\n',
  'semantic.md': semanticMarkdown(semantic, keyword, cases),
  'hybrid.json': JSON.stringify(hybrid, null, 2) + '\n',
  'hybrid.md': hybridMarkdown(hybrid, keyword, cases),
}
if (!check) mkdirSync('results', { recursive: true })
for (const [file, raw] of Object.entries(reports)) {
  const text = file.endsWith('.md') ? archiveLinks(raw) : raw
  const path = 'results/' + file
  if (check) {
    if (text !== readFileSync(path, 'utf8').replaceAll('\r\n', '\n'))
      throw new Error(path + ' weicht ab. Änderungen prüfen und mit npm run benchmark neu erzeugen.')
  } else {
    writeFileSync(path, text)
  }
}
