import { performance } from 'node:perf_hooks'
import { loadRetrieval } from '../src/retrieval-data.js'
import { search, variants } from '../src/retrieval.js'
const { engine, rank, splits } = loadRetrieval()
const queries = Object.values(splits).flat()
const times = Object.fromEntries(Object.keys(variants).map((k) => [k, []]))
const keys = Object.keys(variants)
for (let round = 0; round <= keys.length; round++) {
  for (const { id, query } of queries) {
    const lookup = (index) => rank(id, index)
    for (let i = 0; i < keys.length; i++) {
      const method = keys[(i + round) % keys.length]
      const start = performance.now()
      search(engine, query, lookup, variants[method])
      const end = performance.now()
      if (round) times[method].push(end - start)
    }
  }
}
console.log(process.platform, process.version, 'ms je Suche mit fertigem Fragevektor')
for (const [key, values] of Object.entries(times)) {
  values.sort((a, b) => a - b)
  const quantile = (q) => values[Math.ceil(q * values.length) - 1].toFixed(3)
  console.log(key, values.length, quantile(0.5), quantile(0.95))
}
