// Build the pinned editor as its own page: it owns React 19 and Tailwind,
// while the PofBC host imports only its framework-independent laminate API.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const checkout = `${root}vendor/template-printer/`
const frontend = `${checkout}frontend/`
const out = `${root}public/identification-editor/`
const read = (path) => existsSync(path) ? readFileSync(path, 'utf8') : null
if (!existsSync(`${frontend}package.json`)) throw new Error('Template Printer is missing. Run: git submodule update --init vendor/template-printer')
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: checkout, encoding: 'utf8' }).trim()
const lock = createHash('sha256').update(read(`${frontend}pnpm-lock.yaml`) ?? '').digest('hex')
const stamp = JSON.stringify({ revision, lock, builder: 1 })
if (read(`${out}.pofbc-build`) === stamp && existsSync(`${out}index.html`)) {
  console.log(`  identification editor  ${revision.slice(0, 7)} already built`)
  process.exit(0)
}

const packageManager = (() => {
  try { execFileSync('pnpm', ['--version'], { stdio: 'ignore' }); return ['pnpm', []] } catch {
    return [process.platform === 'win32' ? 'npx.cmd' : 'npx', ['--yes', JSON.parse(read(`${frontend}package.json`)).packageManager]]
  }
})()
const run = (args) => execFileSync(packageManager[0], [...packageManager[1], ...args], {
  cwd: frontend, stdio: ['ignore', 'ignore', 'inherit'],
  env: { ...process.env, VITE_STORAGE_MODE: 'local' },
})
if (read(`${frontend}node_modules/.pofbc-install`) !== lock) {
  run(['install', '--frozen-lockfile', '--ignore-scripts'])
  writeFileSync(`${frontend}node_modules/.pofbc-install`, lock)
}
run(['exec', 'vite', 'build', '--base', './', '--outDir', out, '--emptyOutDir', '--logLevel', 'error'])
writeFileSync(`${out}.pofbc-build`, stamp)
console.log(`  identification editor  built ${revision.slice(0, 7)}`)
