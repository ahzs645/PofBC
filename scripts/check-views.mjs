// Runs every server-side render check, two at a time, and reports them together. These need no
// browser, no Helvetica and no built assets, so pull requests run them (.github/workflows/pull-request.yml).
import { spawn } from 'node:child_process'

const CHECKS = [
  'check-identity-render.mjs',
  'check-police-render.mjs',
  'check-parties-render.mjs',
  'check-school-district-render.mjs',
  'check-fire-departments-render.mjs',
  'check-first-nations-render.mjs',
  'check-courts-render.mjs',
  'check-grants-render.mjs',
  'check-flags-render.mjs',
  'check-publications-render.mjs',
  'check-bc-electric-railway-render.mjs',
  'check-record-links.mjs'
]

const run = (script) => new Promise((resolve) => {
  const output = []
  const child = spawn(process.execPath, [new URL(script, import.meta.url).pathname], { stdio: ['ignore', 'pipe', 'pipe'] })
  child.stdout.on('data', (chunk) => output.push(chunk))
  child.stderr.on('data', (chunk) => output.push(chunk))
  child.on('error', (error) => resolve({ script, code: 1, output: String(error) }))
  child.on('close', (code) => resolve({ script, code, output: Buffer.concat(output).toString() }))
})

const waiting = [...CHECKS]
const failed = []
const worker = async () => {
  while (waiting.length) {
    const { script, code, output } = await run(waiting.shift())
    if (code === 0) console.log(`ok      ${script}`)
    else {
      failed.push(script)
      console.log(`FAILED  ${script}\n${output}`)
    }
  }
}
await Promise.all([worker(), worker()])

if (failed.length) {
  console.error(`${failed.length} of ${CHECKS.length} render checks failed: ${failed.join(', ')}`)
  process.exit(1)
}
console.log(`${CHECKS.length} render checks passed`)
