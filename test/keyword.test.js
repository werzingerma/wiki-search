import test from 'node:test'
import assert from 'node:assert/strict'
import { buildKeywordIndex, keywordSearch, keywordTerms, stages } from '../src/keyword.js'
import { documents, loadCases } from '../src/data.js'
import { evaluate } from '../src/evaluation.js'
import { buildIndex, search } from '../src/search.js'

function mini(texts, stage) {
  return buildKeywordIndex(
    texts.map((body, i) => ({ id: String(i), body })),
    stage,
  )
}

test('Großschreibung, Unicode, Stoppwörter und wiederholte Wörter', () => {
  const engine = mini(['größer als fünf', 'Modell lernt auswendig'], 'normalized')
  assert.deepEqual(keywordSearch(engine, 'GRO\u0308SSER'), ['0'])
  assert.deepEqual(keywordSearch(engine, 'Mein Modell lernt auswendig'), ['1'])
  assert.deepEqual(keywordTerms(engine, 'Modell modell nicht ohne'), ['modell', 'nicht', 'ohne'])
  for (const q of ['', '...', 'wie kann ich das']) assert.deepEqual(keywordSearch(engine, q), [])
  assert.deepEqual(keywordTerms(engine, 'C++ C#'), ['c++', 'c#'])
})

test('Unbekannte Wörter erlauben eine Änderung oder eine eindeutige Vertauschung', () => {
  const texts = ['Kraftwerk', 'Frage', 'Trage', 'SQL', 'E17']
  const engine = mini(texts, 'fuzzy')
  assert.deepEqual(keywordSearch(mini(texts, 'normalized'), 'Krafwerk'), [])
  assert.deepEqual(keywordSearch(engine, 'Krafwerk'), ['0'])
  assert.deepEqual(keywordSearch(engine, 'Kraftwrek'), ['0'])
  assert.deepEqual(keywordSearch(engine, 'Frage'), ['1'])
  assert.deepEqual(keywordSearch(engine, 'SGL'), [])
  assert.deepEqual(keywordSearch(engine, 'E18'), [])
  assert.deepEqual(keywordTerms(mini(['bacde', 'acbde'], 'fuzzy'), 'abcde'), ['abcde'])
})

test('Wortstämme verbinden deutsche Formen und bewahren Fachbegriffe', () => {
  const engine = mini(['Häuser', 'Random Forest', 'Transfer'], 'stems')
  assert.deepEqual(keywordSearch(engine, 'Haus'), ['0'])
  assert.deepEqual(keywordTerms(engine, 'Forest'), ['forest'])
  assert.deepEqual(keywordSearch(engine, 'Random Fo'), ['1'])
})

test('Mehrwortbegriffe werden in beiden Richtungen erkannt und bleiben einzeln auffindbar', () => {
  const engine = mini(['Learning Rate', 'Lernrate', 'Kreuzvalidierung', 'GPU'], 'synonyms')
  assert.deepEqual(keywordSearch(engine, 'Lernrate').sort(), ['0', '1'])
  assert.deepEqual(keywordSearch(engine, 'Learning Rate').sort(), ['0', '1'])
  assert.deepEqual(keywordSearch(engine, 'Learning'), ['0'])
  assert.deepEqual(keywordSearch(engine, 'cross-validation'), ['2'])
  assert.deepEqual(keywordSearch(engine, 'Grafikkarte'), ['3'])
  assert.equal(keywordTerms(engine, 'large language model').length, 1)
})

test('Eine unbekannte Kennung darf bei gelockerter Wortsuche nicht untergehen', () => {
  const engine = mini(['Export gesperrt E17', 'Export gesperrt E170', 'Export gesperrt'])
  assert.deepEqual(keywordSearch(engine, 'Export gesperrt E17'), ['0'])
  assert.deepEqual(keywordSearch(engine, 'Export gesperrt E18'), [])
})

test('Teiltreffer brauchen zusammenhängende Textstellen und verschiedene Begriffe', () => {
  const gap = 'Beispiel '.repeat(60)
  const engine = mini([
    'Export gesperrt',
    'Export ' + gap + 'gesperrt',
    'Exportieren Exportformat',
    'Export gesperrt gestern',
  ])
  assert.deepEqual(keywordSearch(engine, 'Export gesperrt').sort(), ['0', '3'])
  assert.deepEqual(keywordSearch(engine, 'Export gesperrt heute').sort(), ['0', '3'])
  assert.equal(keywordSearch(engine, 'Export gesperrt gestern')[0], '3')
})

test('Stufen und Ansichten sind explizit, Abfragen verändern das Wörterbuch nicht', () => {
  const engine = mini(['ABC', 'ABC', 'ABC', 'ABC'])
  const initial = [...engine.vocabulary]
  assert.throws(() => mini(['ABC'], 'oops'))
  assert.throws(() => keywordSearch(engine, 'ABC', 'bad-profile'))
  assert.equal(keywordSearch(engine, 'ABC', 'full').length, 4)
  assert.equal(keywordSearch(engine, 'ABC', 'home').length, 3)
  keywordSearch(engine, 'unbekannt')
  assert.deepEqual([...engine.vocabulary], initial)
})

test('Beide Ansichten gewinnen Treffer und erzeugen keine zusätzlichen Fehlalarme gegenüber Phase 01', () => {
  const base = buildIndex(documents)
  const current = buildKeywordIndex(documents)
  const dev = loadCases('dev')
  for (const [profile, k] of [
    ['home', 3],
    ['full', 5],
  ]) {
    const before = evaluate(dev, (q) => search(base, q, profile), k)
    const after = evaluate(dev, (q) => keywordSearch(current, q, profile), k)
    assert.ok(after.summary.hit1 > before.summary.hit1)
    assert.ok(after.summary.recall > before.summary.recall)
    assert.ok(after.summary.ndcg > before.summary.ndcg)
    assert.ok(after.summary.falsePositives <= before.summary.falsePositives)
    assert.equal(after.groups.typo.correctFirst, after.groups.typo.total)
    for (const [i, row] of before.rows.entries()) {
      if (row.metrics.hit1) assert.equal(after.rows[i].metrics.hit1, 1, row.id)
      if (row.metrics.falsePositive === 0) assert.equal(after.rows[i].metrics.falsePositive, 0, row.id)
    }
  }
})

test('Alle Stufen lassen die Quelldokumente unverändert', () => {
  const sample = [Object.freeze({ id: 'B', title: 'Beispiel', body: 'Inhalt' })]
  for (const stage of stages) {
    const engine = buildKeywordIndex(sample, stage)
    assert.deepEqual(keywordSearch(engine, 'Beispiel'), ['B'])
  }
})

test('Titel und abweichende Themennamen finden ihr eigenes Dokument auf Platz eins', () => {
  const index = buildKeywordIndex(documents)
  for (const { id, title, name } of documents) {
    for (const query of new Set([title, name].filter(Boolean))) {
      for (const view of ['full', 'home']) assert.equal(keywordSearch(index, query, view)[0], id, query)
    }
  }
  assert.equal(keywordSearch(index, 'Event Cameras')[0], 'gesten')
})

test('Eine passende Kapitelüberschrift reicht nur für die vollständige Anfrage', () => {
  const index = buildKeywordIndex([
    { id: 'a', title: 'Tickets', topic: 'Machine Learning', body: 'Tickets verteilen' },
  ])
  assert.deepEqual(keywordSearch(index, 'Machine Learning'), ['a'])
  assert.deepEqual(keywordSearch(index, 'Machine Learning Warteschlange'), [])
})
