import { performance } from 'node:perf_hooks'
import { cpus } from 'node:os'
import { buildIndex, search } from '../src/search.js'
import { documents, loadCases } from '../src/data.js'

const cases = loadCases('dev')
const start = performance.now()
const index = buildIndex(documents)
const buildMs = performance.now() - start
const serializedBytes = Buffer.byteLength(JSON.stringify(index))
const heapAfterBuild = process.memoryUsage().heapUsed

function runRound() {
  return cases.map(({ query }) => {
    const start = performance.now()
    search(index, query, 'full')
    return performance.now() - start
  })
}
for (let round = 0; round < 5; round++) runRound()
const samples = Array.from({ length: 30 }, runRound)
  .flat()
  .sort((a, b) => a - b)
const percentile = (p) => samples[Math.ceil(samples.length * p) - 1]

console.log(
  JSON.stringify(
    {
      node: process.version,
      os: process.platform,
      cpu: cpus()[0]?.model,
      profile: 'full',
      buildMs,
      serializedBytes,
      heapAfterBuild,
      queries: samples.length,
      p50Ms: percentile(0.5),
      p95Ms: percentile(0.95),
    },
    null,
    2,
  ),
)
