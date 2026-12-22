import assert from 'node:assert/strict'
import test from 'node:test'
import { documents, loadCases } from '../src/data.js'
import { createSemanticIndex, readVectors, selectHits } from '../src/semantic.js'
import { calibrate, measure } from '../src/semantic-evaluation.js'
import { loadVectors, models } from '../src/vectors.js'

function bytes(numbers) {
  const b = Buffer.alloc(numbers.length * 4)
  numbers.forEach((v, i) => b.writeFloatLE(v, i * 4))
  return b
}

test('Kosinus, bester Abschnitt, stabile Gleichstände und negative Ähnlichkeit', () => {
  const rank = createSemanticIndex(
    { documents: { a: 2, b: 1, c: 1, d: 1 }, dimensions: 2 },
    bytes([0, 1, 1, 0, -1, 0, 0, 1, 0, -1]),
  )
  const hits = rank([1, 0])
  assert.deepEqual(
    hits.map((h) => h.id),
    ['a', 'c', 'd', 'b'],
  )
  assert.deepEqual(
    hits.map((h) => h.score),
    [1, 0, 0, -1],
  )
  assert.equal(hits[0].passage, 2)
  assert.equal(rank([0, 1])[0].passage, 1)
  assert.equal(selectHits(hits, 0, 5).length, 3)
  assert.equal(selectHits(hits, -1, 2).length, 2)
})

test('Unpassende Dimensionen, Datenlängen und nicht normierte Vektoren werden abgewiesen', () => {
  const rank = createSemanticIndex({ documents: { a: 1 }, dimensions: 2 }, bytes([1, 0]))
  for (const vector of [[1], [0, 0], [1, 1], [NaN, 1], [1, Infinity]]) assert.throws(() => rank(vector))
  for (const vector of [[1], [0, 0], [NaN, 1], [1, 0, 0]])
    assert.throws(() => readVectors(bytes(vector), 1, 2))
  assert.throws(() => createSemanticIndex({ documents: { a: 0 }, dimensions: 2 }, bytes([])))
  assert.throws(() => loadVectors('../unknown', []))
})

test('Schwelle verwendet nur Negativbeispiele und behandelt gleiche Werte gemeinsam', () => {
  const queries = [
    { query: 'a', category: 'absent' },
    { query: 'b', category: 'absent' },
    { query: 'c', category: 'term' },
  ]
  const ranks = new Map([
    ['a', [{ score: 0.6 }]],
    ['b', [{ score: 0.6 }]],
    ['c', [{ score: 0.1 }]],
  ])
  assert.equal(calibrate(queries, ranks, 1), 0.601)
  assert.throws(() => calibrate(queries, ranks, 2))
  ranks.set('b', [{ score: 0.2744 }])
  assert.equal(calibrate(queries, ranks, 1), 0.275)
  assert.equal(calibrate(queries, ranks, 0), 0.601)
})

test('Filter gilt pro Treffer, Gewinne und Verluste zählen nur beantwortbare Fragen', () => {
  const cases = [
    { id: 'd1', category: 'term', query: 'a', relevance: { x: 3, y: 2 } },
    { id: 'd2', category: 'term', query: 'b', relevance: { z: 3 } },
    { id: 'd3', category: 'absent', query: 'c', relevance: {} },
  ]
  const ranks = new Map([
    [
      'a',
      [
        { id: 'y', score: 0.6 },
        { id: 'x', score: 0.45 },
      ],
    ],
    ['b', [{ id: 'z', score: 0.2 }]],
    ['c', [{ id: 'z', score: 0.6 }]],
  ])
  const m = measure(cases, ranks, 0.6, 5, { results: { d1: [], d2: ['z'], d3: [] } })
  assert.deepEqual(m.wins, ['d1'])
  assert.deepEqual(m.losses, ['d2'])
  assert.equal(m.summary.falsePositives, 1)
  assert.equal(m.summary.recall, 0.25)
})

for (const name of Object.keys(models)) {
  test(name + ' hat für jedes Dokument mindestens einen Abschnitt und genau 100 Entwicklungsvektoren', () => {
    const cases = loadCases('dev')
    const vectors = loadVectors(name, cases)
    assert.equal(vectors.byQuery.size, 100)
    assert.equal(vectors.meta.queries.length, 100)
    assert.throws(() => loadVectors(name, cases.slice().reverse()))
    for (const [q, queryVector] of vectors.byQuery) {
      const hits = vectors.rank(queryVector)
      assert.equal(hits.length, documents.length, q)
      assert.equal(new Set(hits.map((h) => h.id)).size, hits.length)
      assert.ok(
        hits.every(
          (h, i) =>
            h.passage >= 1 &&
            h.passage <= vectors.meta.documents[h.id] &&
            Number.isFinite(h.score) &&
            h.score >= -1 &&
            h.score <= 1 &&
            (!i || hits[i - 1].score >= h.score),
        ),
      )
    }
  })
}
