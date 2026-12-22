// Pure JS. Each row represents one L2-normalized passage, in document order.
function unitLength(values, start, size) {
  let squared = 0
  for (let i = 0; i < size; i++) squared += values[start + i] ** 2
  if (!Number.isFinite(squared) || Math.abs(squared - 1) > 1e-4)
    throw new Error('Ungültiger oder nicht normierter Vektor')
}

export function readVectors(bytes, rows, dimensions) {
  if (
    !Number.isSafeInteger(rows) ||
    rows < 1 ||
    !Number.isSafeInteger(dimensions) ||
    dimensions < 1 ||
    bytes.byteLength !== rows * dimensions * 4
  )
    throw new Error('Falsche Vektorgröße')
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const data = new Float32Array(rows * dimensions)
  for (let i = 0; i < data.length; i++) data[i] = view.getFloat32(i * 4, true)
  for (let i = 0; i < rows; i++) unitLength(data, i * dimensions, dimensions)
  return data
}

export function createSemanticIndex({ documents, dimensions }, bytes) {
  const entries = Object.entries(documents)
  if (entries.some(([, n]) => !Number.isSafeInteger(n) || n < 1)) throw new Error('Ungültige Abschnittszahl')
  const rows = entries.reduce((sum, [, n]) => sum + n, 0)
  const data = readVectors(bytes, rows, dimensions)
  return function rank(query) {
    if (query.length !== dimensions) throw new Error('Falsche Anfragedimension')
    unitLength(query, 0, dimensions)
    let offset = 0
    const hits = []
    for (const [id, count] of entries) {
      let score = -Infinity,
        passage = 0
      for (let j = 0; j < count; j++) {
        let dot = 0
        for (let i = 0; i < dimensions; i++) dot += query[i] * data[offset++]
        if (dot > score) {
          score = dot
          passage = j + 1
        }
      }
      hits.push({ id, score: Math.max(-1, Math.min(1, score)), passage })
    }
    return hits.sort((a, b) => b.score - a.score)
  }
}

export function selectHits(hits, threshold, limit) {
  return hits.slice(0, limit).filter((hit) => hit.score >= threshold)
}
