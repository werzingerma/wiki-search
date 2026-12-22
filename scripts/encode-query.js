import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export function encode(name, query) {
  const localPython =
    process.platform === 'win32' ? '.local/semantic/Scripts/python.exe' : '.local/semantic/bin/python'
  const python = process.env.WIKI_PYTHON || (existsSync(localPython) ? localPython : 'python')
  const script = fileURLToPath(new URL('../semantic/encode.py', import.meta.url))
  const result = spawnSync(python, [script, name, '--query'], { input: query, encoding: 'utf8' })
  if (result.status !== 0) {
    const reason = result.error?.message ?? result.stderr.trim().split('\n').at(-1)
    throw new Error('Lokale Einbettung fehlgeschlagen. Siehe README unter „Eigene Fragen“.\n' + reason)
  }
  return JSON.parse(result.stdout)
}
