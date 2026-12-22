import { buildIndex, profiles, search } from '../src/search.js'
import { documents } from '../src/data.js'

const query = process.argv.slice(2).join(' ').trim()
if (!query) throw new Error('Bitte eine Suchanfrage angeben, z. B. npm run query -- Lernrate')
const index = buildIndex(documents)
const titles = new Map(documents.map((d) => [d.id, d.title]))
for (const profile of Object.keys(profiles)) {
  const ids = search(index, query, profile)
  console.log(profile, ids.length, 'Treffer')
  ids.slice(0, 5).forEach((id, i) => {
    console.log(i + 1, titles.get(id), 'https://werzingerma.github.io/#' + id)
  })
}
