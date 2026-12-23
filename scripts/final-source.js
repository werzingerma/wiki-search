// Optional network step. Normal benchmarks use the committed snapshot.
import { readFileSync, writeFileSync } from 'node:fs'

async function request(host, params) {
  const url = new URL('https://' + host + '/w/api.php')
  url.search = new URLSearchParams({ ...params, format: 'json', formatversion: 2 })
  const result = await fetch(url, {
    headers: { 'User-Agent': 'WikiSearchEvaluation/1.0 (https://github.com/werzingerma/wiki-search)' },
  })
  if (!result.ok) throw Error('HTTP ' + result.status)
  const data = await result.json()
  if (data.error) throw Error(data.error.info)
  return data
}
const topics = readFileSync('data/final-topics.tsv', 'utf8')
  .trim()
  .split(/\r?\n/)
  .map((line) => line.split('\t')[0])
const snapshot = []
for (let i = 0; i < topics.length; i += 20) {
  const batch = topics.slice(i, i + 20)
  const { query } = await request('en.wikipedia.org', {
    action: 'query',
    prop: 'pageprops',
    ppprop: 'wikibase_item',
    redirects: 1,
    titles: batch.join('|'),
  })
  const ids = batch.map((title) => {
    const redirect = query.redirects?.find((r) => r.from === title)
    const page = query.pages.find((p) => p.title === (redirect?.to ?? title))
    if (!page?.pageprops?.wikibase_item) throw Error('Fehlender Eintrag ' + title)
    return page.pageprops.wikibase_item
  })
  const { entities } = await request('www.wikidata.org', {
    action: 'wbgetentities',
    ids: ids.join('|'),
    languages: 'de|en',
    props: 'labels|info',
  })
  for (const [j, id] of ids.entries()) {
    const item = entities[id]
    snapshot.push({
      topic: batch[j],
      id,
      revision: item.lastrevid,
      de: item.labels.de?.value,
      en: item.labels.en?.value,
    })
    console.log(id, batch[j])
  }
}
writeFileSync('data/wikidata.json', JSON.stringify(snapshot, null, 2) + '\n')
