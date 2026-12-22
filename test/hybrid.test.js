import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import { documents, loadCases } from '../src/data.js'
import { buildKeywordIndex, keywordSearch } from '../src/keyword.js'
import { fuse, hybridSearch, variants } from '../src/hybrid.js'
import { compareHybrid } from '../src/hybrid-evaluation.js'
import { rankCases } from '../src/semantic-evaluation.js'
import { loadVectors } from '../src/vectors.js'

const engine = buildKeywordIndex(documents)
const options = { method: 'fallback', threshold: 0.5 }
const hits = (scores) => Object.entries(scores).map(([id, score]) => ({ id, score }))
const unused = () => assert.fail('Kein Modell erwartet')
const partial = 'Warum ist mein Modell nur auf den Trainingsdaten gut?'

test('RRF belohnt gemeinsame Treffer und löst Gleichstände in Wortreihenfolge auf', () => {
  const words = hits({ a: 100, b: 1, c: 0.1 })
  const model = hits({ d: 0.9, b: 0.8, e: 0.7 })
  assert.deepEqual(fuse(words, model, variants.rrf), ['b', 'a', 'd', 'c', 'e'])
  assert.deepEqual(fuse(words, [], variants.rrf), ['a', 'b', 'c'])
})

test('Gewichte gelten relativ zum jeweiligen Spitzenwert', () => {
  const words = hits({ a: 100, b: 80 })
  const model = hits({ c: 0.8, b: 0.64 })
  assert.deepEqual(fuse(words, model, variants.weighted25), ['b', 'c', 'a'])
  assert.deepEqual(fuse(words, model, variants.weighted75), ['b', 'a', 'c'])
  assert.deepEqual(fuse(words, model, variants.weighted50), ['b', 'a', 'c'])
  assert.throws(() => fuse(words, model, { method: 'weighted', weight: 2 }))
})

test('Leere Eingaben und technische Kennungen bleiben bei allen Verfahren in der Wortsuche', () => {
  for (const variant of Object.values(variants)) {
    for (const query of ['', 'und die', 'E17', 'Fehler E18']) {
      const result = hybridSearch(engine, query, unused, { ...options, ...variant })
      assert.equal(result.semantic, null)
      assert.deepEqual(result.ids, keywordSearch(engine, query).slice(0, 5))
    }
  }
})

test('Fallback überspringt vollständige Worttreffer und schützt Teiltreffer bei schwacher Semantik', () => {
  const strong = hybridSearch(engine, 'Random Forest', unused, options)
  assert.equal(strong.keywords[0].coverage, 1)
  const words = keywordSearch(engine, partial).slice(0, 5)
  assert.deepEqual(hybridSearch(engine, partial, unused, { ...options, method: 'empty' }).ids, words)
  let calls = 0
  const weak = hybridSearch(
    engine,
    partial,
    (q) => {
      calls++
      assert.equal(q, partial)
      return hits({ abc: 0.499 })
    },
    options,
  )
  assert.equal(calls, 1)
  assert.deepEqual(weak.semantic, [])
  assert.deepEqual(weak.ids, words)
})

test('Grenzwert zählt mit, Fallback füllt mit eindeutigen Worttreffern auf', () => {
  const words = keywordSearch(engine, partial)
  const result = hybridSearch(
    engine,
    partial,
    () => hits({ first: 0.65, [words[0]]: 0.5, third: 0.4 }),
    options,
  )
  assert.deepEqual(result.ids, ['first', ...words].slice(0, 5))
  const blank = hybridSearch(engine, 'Learning Rate zu hoch', () => hits({ a: 1, b: 0.9, c: 0.8, d: 0.7 }), {
    ...options,
    method: 'empty',
    profile: 'home',
  })
  assert.equal(blank.keywords.length, 0)
  assert.deepEqual(blank.ids, ['a', 'b', 'c'])
})

test('Beide Ansichten lassen sich aus Worttreffern und geänderten Listen rekonstruieren', () => {
  const cases = loadCases('dev')
  const baseline = {}
  for (const view of ['full', 'home']) {
    const results = Object.fromEntries(
      cases.map((c) => [c.id, keywordSearch(engine, c.query, view).slice(0, 5)]),
    )
    baseline[view] = { ranked: { results } }
  }
  const rankings = rankCases(cases, loadVectors('gemma', cases))
  const { standard, strict } = compareHybrid(engine, cases, rankings, 0.41, baseline)
  assert.equal(strict.threshold, 0.422)
  for (const view of ['full', 'home']) {
    const fallback = strict[view].fallback
    assert.deepEqual(fallback.losses, [])
    assert.equal(fallback.wins.length, 5)
    assert.equal(fallback.requests.length, 39)
    assert.equal(standard[view].fallback.falsePositives.length, 2)
    for (const run of Object.values(strict[view])) {
      assert.deepEqual(run.falsePositives, ['dev-093'])
      let correct = 0
      for (const c of cases) {
        const ids = run.changed[c.id] ?? baseline[view].ranked.results[c.id]
        assert.ok(ids.length <= (view === 'home' ? 3 : 5))
        assert.equal(new Set(ids).size, ids.length)
        if (c.relevance[ids[0]] >= 2) correct++
      }
      assert.equal(correct, run.summary.correctFirst)
    }
  }
})

test('Ohne Python bleiben eigene Worttreffer nutzbar und gespeicherte Fragen auswertbar', () => {
  const query = (text) =>
    spawnSync(process.execPath, ['scripts/hybrid-query.js', text], {
      encoding: 'utf8',
      env: { ...process.env, WIKI_PYTHON: 'nonexistent-wiki-python' },
    })
  const stored = query(partial)
  assert.equal(stored.status, 0)
  assert.match(stored.stdout, /1\. Underfitting, Overfitting/)
  const custom = query(partial + '?')
  assert.equal(custom.status, 0)
  assert.match(custom.stderr, /Lokale Einbettung fehlgeschlagen/)
  assert.match(custom.stdout, /nur Wortsuche/)
  assert.match(custom.stdout, /1\. Kleine Modelle/)
})
