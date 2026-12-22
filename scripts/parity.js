import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import { documents, loadCases } from '../src/data.js'
import { buildIndex, search } from '../src/search.js'

const path = process.argv[2]
if (!path) throw new Error('Pfad zur lokal gebauten preview.html des Portfolios fehlt.')
const url = pathToFileURL(path).href
const cases = loadCases('dev')
const index = buildIndex(documents)
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const [profile, hash, input, links] of [
    ['home', '#start', '.lookup input', '.suggestion'],
    ['full', '#suche', '.query', 'main a.row'],
  ]) {
    await page.goto(url + hash)
    await page.locator(input).waitFor()
    for (const { id, query } of cases) {
      await page.locator(input).fill(query)
      // Let Angular render even if the previous query returned the same number of items.
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
      )
      const actual = await page.locator(links).evaluateAll((items) => items.map((el) => el.hash.slice(1)))
      assert.deepEqual(actual, search(index, query, profile), profile + ' ' + id + ' ' + query)
    }
    console.log(profile, cases.length, 'Ranglisten stimmen mit der Oberfläche überein.')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
