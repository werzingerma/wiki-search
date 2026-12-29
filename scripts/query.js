import { documentUrl } from './archive-links.js'
import { buildIndex, profiles, search } from '../src/search.js'
import { buildKeywordIndex, keywordSearch, keywordTerms, stages } from '../src/keyword.js'
import { documents } from '../src/data.js'

const args = process.argv.slice(2)
const compare = args[0] === '--compare'
const query = args
  .slice(compare ? 1 : 0)
  .join(' ')
  .trim()
if (!query) throw new Error('Bitte eine Suchanfrage angeben, z. B. npm run query -- Lernrate')
const titles = new Map(documents.map((d) => [d.id, d.title]))
for (const name of compare ? ['baseline', ...stages] : ['ranked']) {
  const baseline = name === 'baseline'
  const index = baseline ? buildIndex(documents) : buildKeywordIndex(documents, name)
  console.log(name, baseline ? query : keywordTerms(index, query).join(' · '))
  for (const profile of Object.keys(profiles)) {
    const ids = baseline ? search(index, query, profile) : keywordSearch(index, query, profile)
    console.log(profile, ids.length, 'Treffer')
    ids.slice(0, 5).forEach((id, i) => {
      console.log(i + 1, titles.get(id), documentUrl(id))
    })
  }
}
