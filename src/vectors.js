import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { documents } from './data.js'
import { createSemanticIndex, readVectors } from './semantic.js'

const read = (path) => readFileSync(new URL('../' + path, import.meta.url))
export const models = JSON.parse(read('semantic/models.json'))

export function loadVectors(name, cases) {
  if (!Object.hasOwn(models, name)) throw new Error('Unbekanntes Modell: ' + name)
  const path = 'data/vectors/' + name + '/'
  const meta = JSON.parse(read(path + 'index.json'))
  const { revision, dimensions } = models[name]
  if (meta.revision !== revision || meta.dimensions !== dimensions || meta.model !== name)
    throw new Error('Modell passt nicht zum Index')
  if (
    JSON.stringify(Object.keys(meta.documents)) !== JSON.stringify(documents.map((d) => d.id)) ||
    JSON.stringify(meta.queries) !== JSON.stringify(cases.map((q) => q.id))
  )
    throw new Error('Reihenfolge der Dokumente oder Anfragen stimmt nicht')
  function checked(file, root = path) {
    const bytes = read(root + file)
    if (createHash('sha256').update(bytes).digest('hex') !== meta.sha256[file])
      throw new Error('Geänderte Daten: ' + file)
    return bytes
  }
  checked('corpus.json', 'data/')
  checked('dev.tsv', 'data/')
  const data = checked('documents.f32')
  const queries = readVectors(checked('dev.f32'), cases.length, dimensions)
  const byQuery = new Map(
    cases.map((q, i) => [q.query, queries.subarray(i * dimensions, (i + 1) * dimensions)]),
  )
  return { meta, bytes: data.byteLength, rank: createSemanticIndex(meta, data), byQuery }
}
