import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { documents, loadCases, parseCases } from './data.js'
import { buildKeywordIndex } from './keyword.js'
import { loadVectors } from './vectors.js'
import { createSemanticIndex, readVectors } from './semantic.js'
import { inputs } from './rerank-data.js'

const read = (p) => readFileSync(new URL('../data/' + p, import.meta.url))
const json = (p) => JSON.parse(read(p))
const root = 'vectors/retrieval/'

export function loadRetrieval() {
  const { splits, rows } = inputs()
  const reference = new Map(rows.map((r) => [r.id, r.ids]))
  const manifest = json(root + 'index.json')
  const original = loadVectors('gemma', loadCases('dev'))
  const { revision, dimensions } = original.meta
  if (revision !== manifest.revision || dimensions !== manifest.dimensions) throw Error('Modellversion')
  function checked(file, base = root) {
    const bytes = read(base + file)
    if (createHash('sha256').update(bytes).digest('hex') !== manifest.sha256[file])
      throw Error('Abweichende Datei ' + file)
    return bytes
  }
  checked('corpus.json', '')
  splits.transfer = parseCases(checked('transfer.tsv', '').toString('utf8'))
  if (JSON.stringify(splits.transfer.map((c) => c.id)) !== JSON.stringify(manifest.queries))
    throw Error('Reihenfolge der Fragen')
  const vectors = new Map()
  for (const [split, cases] of Object.entries(splits)) {
    const bytes = split === 'transfer' ? checked('transfer.f32') : read('vectors/gemma/' + split + '.f32')
    const matrix = readVectors(bytes, cases.length, dimensions)
    for (const [i, c] of cases.entries())
      vectors.set(c.id, matrix.subarray(i * dimensions, (i + 1) * dimensions))
  }
  const indexes = { original }
  for (const [key, window, overlap] of [
    ['w48o8', 48, 8],
    ['w96o0', 96, 0],
  ]) {
    const meta = manifest[key]
    if (
      meta.window !== window ||
      meta.overlap !== overlap ||
      JSON.stringify(Object.keys(meta.documents)) !== JSON.stringify(documents.map((d) => d.id))
    )
      throw Error('Abschnittsindex ' + key)
    const bytes = checked(key + '.f32')
    indexes[key] = {
      meta,
      bytes: bytes.byteLength,
      rank: createSemanticIndex({ ...meta, dimensions }, bytes),
    }
  }
  const engine = buildKeywordIndex(documents)
  const rank = (id, key) => indexes[key].rank(vectors.get(id))
  return { engine, rank, indexes, splits, reference }
}
