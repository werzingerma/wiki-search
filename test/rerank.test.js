import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { rerank } from '../src/rerank.js'
import { compareReranking } from '../src/rerank-evaluation.js'

test('Nur den ausgewählten Präfix sortieren, stabile Gleichstände und keine Mutation', () => {
  const ids = ['a', 'b', 'c', 'd', 'e', 'f']
  const scores = { a: -3, b: -3, c: 0, d: 1, e: -1, f: 100 }
  assert.deepEqual(rerank(ids, scores, 'three', true), { ids: ['c', 'a', 'b', 'd', 'e', 'f'], pairs: 3 })
  assert.deepEqual(rerank(ids, scores, 'five', true).ids, ['d', 'c', 'e', 'a', 'b', 'f'])
  assert.deepEqual(ids, ['a', 'b', 'c', 'd', 'e', 'f'])
  assert.throws(() => rerank(ids, { ...scores, a: NaN }, 'five', true))
  assert.throws(() => rerank(ids, {}, 'three', true))
  assert.throws(() => rerank(ids, scores, 'none', true))
})

test('Keine unnötige Paarbewertung und keine neuen Treffer', () => {
  for (const ids of [[], ['a']]) assert.deepEqual(rerank(ids, {}, 'five', true), { ids, pairs: 0 })
  assert.equal(rerank(['a', 'b'], {}, 'fallback', false).pairs, 0)
})

test('Alle drei Datensätze bleiben getrennt. Nur die Reihenfolge darf sich ändern.', () => {
  const data = compareReranking()
  const all = Object.values(data).flatMap((s) => s.details)
  assert.deepEqual(
    Object.values(data).map((s) => s.details.length),
    [100, 50, 30],
  )
  assert.equal(new Set(all.map((c) => c.query.trim().toLowerCase())).size, 180)
  assert.equal(new Set(all.map((c) => c.id)).size, 180)
  for (const { runs, details, ceiling } of Object.values(data)) {
    for (const run of Object.values(runs)) {
      assert.equal(
        run.summary.correctFirst,
        runs.baseline.summary.correctFirst + run.wins.length - run.losses.length,
      )
      assert.ok(run.summary.correctFirst <= ceiling)
      assert.equal(run.summary.recall, runs.baseline.summary.recall)
      assert.equal(run.summary.falsePositives, runs.baseline.summary.falsePositives)
      for (const row of details) assert.deepEqual([...run.results[row.id]].sort(), [...row.ids].sort())
    }
  }
  assert.equal(data.holdout.runs.three.results['holdout-019'][0], 'n72')
  assert.equal(data.holdout.runs.five.results['holdout-019'][1], 'n72')
  assert.deepEqual(data, JSON.parse(readFileSync('results/rerank.json')))
})
