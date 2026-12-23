import test from 'node:test'
import assert from 'node:assert/strict'
import { documents } from '../src/data.js'
import { buildKeywordIndex, keywordSearch } from '../src/keyword.js'
import { completeEmpty } from '../src/release.js'
import { gate, compareFinal } from '../src/final-evaluation.js'

const engine = buildKeywordIndex(documents)
test('Nur ganze alternative Schreibweisen bei leeren Listen', () => {
  const existing = ['n1']
  assert.equal(completeEmpty(engine, 'F1-Score', 'home', existing).ids, existing)
  for (const query of ['E18', 'F1-Score E17', 'kein Faltungsnetz', 'kNN-Test', '   ', 'constructor']) {
    assert.deepEqual(completeEmpty(engine, query, 'full', []), { ids: [], alternative: null })
  }
  assert.deepEqual(completeEmpty(engine, '  f1-SCORE  ', 'full', []), { ids: ['n36'], alternative: 'F1' })
  assert.equal(completeEmpty(engine, 'E2E Test', 'home', []).ids.length, 3)
  assert.deepEqual(completeEmpty(engine, 'kNN', 'full', []).ids, keywordSearch(engine, 'k-NN'))
})

const data = compareFinal()
test('Freigabe auf fünf getrennten Gruppen und allen vier Suchansichten', () => {
  assert.equal(Object.values(data).flatMap((s) => s.rows).length, 298)
  assert.equal(data.final.rows.length, 88)
  assert.equal(data.final.summary.full.narrow.answerable, 68)
  assert.equal(gate(data, 'narrow').passed, true)
  for (const method of ['expanded', 'combined', 'relaxed']) assert.equal(gate(data, method).passed, false)
  for (const [mode, min, max] of [
    ['full', 196, 7],
    ['words', 159, 6],
    ['home', 196, 7],
    ['suggest', 159, 6],
  ]) {
    const runs = Object.values(data).map((s) => s.summary[mode].narrow)
    assert.ok(runs.reduce((n, r) => n + r.correctFirst, 0) >= min)
    assert.ok(runs.reduce((n, r) => n + r.falsePositives, 0) <= max)
  }
})
test('Auch einzelne Verschlechterungen blockieren die Freigabe mit Fragen-ID', () => {
  const altered = structuredClone(data)
  const hit = altered.dev.rows[0]
  hit.results.home.narrow.ids = []
  const empty = altered.final.rows.find(
    (r) => !Object.keys(r.relevance).length && !r.results.words.baseline.ids.length,
  )
  empty.results.words.narrow.ids = ['n1']
  empty.results.words.narrow.requested = true
  const { passed, problems } = gate(altered, 'narrow')
  assert.equal(passed, false)
  for (const [id, reason] of [
    [hit.id, 'Erster Treffer verloren'],
    [hit.id, 'Letzter passender Treffer verloren'],
    [empty.id, 'Neuer Fehlalarm'],
    [empty.id, 'Zusätzliche Modellanfrage'],
  ]) {
    assert.ok(problems.some((p) => p.id === id && p.reason === reason))
  }
})
