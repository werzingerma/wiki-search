import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { documents } from '../src/data.js'
import { compareReranking } from '../src/rerank-evaluation.js'
import { retrieve } from '../src/rerank-data.js'
import { rerank } from '../src/rerank.js'
import { encode } from './encode-query.js'

function local(query) {
  const row = retrieve(query, () => encode('gemma', query))
  if (row.ids.length < 2) return { ...row, scores: {} }
  const venv =
    process.platform === 'win32' ? '.local/semantic/Scripts/python.exe' : '.local/semantic/bin/python'
  const python = process.env.WIKI_PYTHON || (existsSync(venv) ? venv : 'python')
  const result = spawnSync(
    python,
    [fileURLToPath(new URL('../semantic/rerank.py', import.meta.url)), '--query'],
    { input: JSON.stringify(row), encoding: 'utf8' },
  )
  if (result.status !== 0) throw Error(result.error?.message ?? result.stderr.trim().split('\n').at(-1))
  return { ...row, scores: JSON.parse(result.stdout) }
}

const query = process.argv.slice(2).join(' ').trim()
if (!query) {
  console.error('npm run rerank -- holdout-019 oder npm run rerank -- "Eigene Frage"')
  process.exit(1)
}
const stored = Object.values(compareReranking())
  .flatMap((s) => s.details)
  .find((d) => d.id === query || d.query === query)
try {
  const c = stored ?? local(query)
  console.log(c.query, '·', stored ? 'gespeicherte Messung' : 'lokale Berechnung')
  const three = rerank(c.ids, c.scores, 'three', c.requested).ids
  const five = rerank(c.ids, c.scores, 'five', c.requested).ids
  if (!c.ids.length) console.log('Kein Kandidat. Die zweite Stufe kann nichts ergänzen.')
  else
    console.table(
      c.ids.map((id, i) => ({
        Artikel: documents.find((d) => d.id === id).title,
        vorher: i + 1,
        drei: three.indexOf(id) + 1,
        fünf: five.indexOf(id) + 1,
        Modellwert: c.scores[id]?.toFixed(3) ?? '–',
        Bewertung: c.relevance ? (c.relevance[id] ?? 0) : '–',
      })),
    )
} catch (error) {
  console.error('Lokale Modelle und Python prüfen. Siehe Phase 08 im README.', error.message)
  process.exit(1)
}
