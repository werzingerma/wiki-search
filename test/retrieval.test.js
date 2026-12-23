import test from 'node:test'
import assert from 'node:assert/strict'
import { documents } from '../src/data.js'
import { buildKeywordIndex } from '../src/keyword.js'
import { rewrite, search, variants } from '../src/retrieval.js'
import { compare } from '../src/retrieval-evaluation.js'

const engine = buildKeywordIndex(documents)
test('Mehrwortbegriffe nur vollständig ersetzen, Kennungen und Verneinung erhalten', () => {
  assert.equal(rewrite('Kein f1-SCORE bei kNN'), 'Kein F1 bei k-NN')
  assert.equal(rewrite('KF1-Score E17 E18 E2E-Testfall'), 'KF1-Score E17 E18 E2E-Testfall')
  assert.equal(rewrite('Was ist eine Support Vector Machine?'), 'Was ist eine SVM?')
  assert.equal(rewrite('95x Perzentil'), '95x Perzentil')
  for (const config of Object.values(variants)) {
    for (const text of ['', 'E17', 'E18', 'F1-Score']) {
      const r = search(engine, text, () => assert.fail('Kennung oder leere Anfrage'), config)
      assert.equal(r.requested, false)
      if (!text || text === 'E18') assert.deepEqual(r.ids, [])
    }
  }
})
test('Grenzwert ist inklusive, RRF kombiniert erst nach dem Filter', () => {
  const rank = () => [
    { id: 'n28', score: 0.422 },
    { id: 'n67', score: 0.421 },
  ]
  const r = search(engine, 'Random Forest', rank, variants.rrf)
  assert.equal(r.ids[0], 'n28')
  assert.deepEqual(r.semantic, ['n28'])
  assert.deepEqual(search(engine, 'Random Forest', rank, variants.baseline).semantic, [])
})
test('Sieben Verfahren auf denselben 210 Fragen, ohne doppelte Artikel', () => {
  const { sets, sizes } = compare()
  const rows = Object.values(sets).flatMap((s) => s.rows)
  assert.equal(new Set(rows.map((r) => r.id)).size, 210)
  assert.equal(new Set(rows.map((r) => r.query)).size, 210)
  assert.equal(sets.probe.summary.baseline.hit5, 20)
  assert.equal(sets.holdout.summary.baseline.correctFirst, 32)
  assert.equal(sets.dev.summary.baseline.correctFirst, 77)
  for (const index of Object.values(sizes)) assert.equal(index.count * 768 * 4, index.bytes)
  for (const row of rows) {
    assert.equal(Object.keys(row.runs).length, 7)
    for (const { ids, words, semantic } of Object.values(row.runs)) {
      assert.ok(ids.length <= 5)
      assert.equal(new Set(ids).size, ids.length)
      assert.ok(ids.every((id) => words.includes(id) || semantic.includes(id)))
    }
    const { baseline, expanded } = row.runs
    assert.deepEqual(expanded.ids.slice(0, baseline.ids.length), baseline.ids)
    if (row.alternative === row.query) assert.deepEqual(expanded, baseline)
  }
})
