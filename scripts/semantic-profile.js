import { readFileSync, existsSync } from 'node:fs'
import { cpus } from 'node:os'
import { performance } from 'node:perf_hooks'
import { loadCases } from '../src/data.js'
import { loadVectors, models } from '../src/vectors.js'

const cases = loadCases('dev')
const profile = { node: process.version, cpu: cpus()[0]?.model, models: {} }
for (const name of Object.keys(models)) {
  const local = '.local/' + name + '-profile.json'
  const { byQuery, rank, bytes } = loadVectors(name, cases)
  const elapsed = []
  for (let round = 0; round < 12; round++) {
    for (const vector of byQuery.values()) {
      const start = performance.now()
      rank(vector)
      if (round >= 2) elapsed.push(performance.now() - start)
    }
  }
  elapsed.sort((a, b) => a - b)
  const percentile = (p) => Number(elapsed[Math.ceil(p * elapsed.length) - 1].toFixed(3))
  profile.models[name] = {
    embedding: existsSync(local) ? JSON.parse(readFileSync(local)) : null,
    ranking: { indexBytes: bytes, queries: elapsed.length, p50Ms: percentile(0.5), p95Ms: percentile(0.95) },
  }
}
process.stdout.write(JSON.stringify(profile, null, 2) + '\n')
