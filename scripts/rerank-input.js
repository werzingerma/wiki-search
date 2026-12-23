import { inputs } from '../src/rerank-data.js'
// Only questions and candidates, no relevance judgments.
process.stdout.write(JSON.stringify(inputs().rows))
