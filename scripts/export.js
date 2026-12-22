import { readFileSync } from 'node:fs'

// Read the serialized data only. Do not execute code from the portfolio checkout.
const path = process.argv[2]
if (!path) throw new Error('Pfad zu _engineering/src/generated.ts angeben')
const line = readFileSync(path, 'utf8')
  .split(/\r?\n/)
  .find((s) => s.startsWith('export const docs = '))
if (!line) throw new Error('Dokumente fehlen im Portfolio-Export')
const docs = JSON.parse(line.slice(line.indexOf('=') + 1))
const corpus = docs.map(({ id, title, topic, summary, body, name }) => ({
  id,
  title,
  topic,
  summary,
  body,
  name,
}))
process.stdout.write(JSON.stringify(corpus, null, 2) + '\n')
