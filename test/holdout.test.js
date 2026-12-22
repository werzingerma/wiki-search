import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadCases, documents } from '../src/data.js'
import { primary } from '../src/holdout.js'
import { score, summarize } from '../src/metrics.js'

const read = (path) => JSON.parse(readFileSync(path))
const data = read('results/holdout.json')
const cases = loadCases('holdout')

test('Schwellen stammen aus Phase 04, die Ranglisten nur aus dem Abschlusssatz', () => {
  const models = read('results/hybrid.json').models
  for (const [name, model] of Object.entries(models)) {
    for (const mode of ['standard', 'strict']) assert.equal(data.cutoffs[name][mode], model[mode].threshold)
  }
  const ids = new Set(documents.map((d) => d.id))
  for (const view of ['full', 'home']) {
    const { runs, k } = data[view]
    assert.equal(k, view === 'full' ? 5 : 3)
    assert.equal(Object.keys(runs).length, 51)
    for (const { results, summary } of Object.values(runs)) {
      assert.deepEqual(
        Object.keys(results),
        cases.map((c) => c.id),
      )
      const rows = cases.map((c) => {
        const hits = results[c.id]
        assert.ok(hits.length <= k && hits.every((id) => ids.has(id)))
        return { results: hits, metrics: score(c.relevance, hits, k) }
      })
      assert.deepEqual(summarize(rows), summary)
    }
  }
})

test('Paare auf Platz eins und Fehlalarme entsprechen dem Projektbericht', () => {
  const { runs } = data.full
  assert.deepEqual(
    primary.map((m) => runs[m].summary.correctFirst),
    [11, 29, 29, 32],
  )
  assert.deepEqual(
    primary.map((m) => runs[m].summary.falsePositives),
    [0, 2, 1, 3],
  )
  const fallback = runs[primary[3]]
  assert.equal(fallback.requests, 31)
  assert.equal(fallback.requested.length, fallback.requests)
  const correct = (c, m) => c.relevance[runs[m].results[c.id][0]] >= 2
  for (const c of cases) {
    const d = data.details.find((d) => d.id === c.id)
    assert.equal(d.win, !correct(c, 'ranked') && correct(c, primary[3]))
    assert.equal(d.loss, correct(c, 'ranked') && !correct(c, primary[3]))
    if (!fallback.requested.includes(c.id))
      assert.deepEqual(fallback.results[c.id], runs.ranked.results[c.id])
  }
  assert.equal(data.details.filter((d) => d.win).length, 4)
  assert.equal(data.details.filter((d) => d.loss).length, 1)
})
