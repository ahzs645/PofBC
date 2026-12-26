// Copy the shared First Nations registry from ahzs645/bcdatamapper, pinned to one commit, then rebuild
// the view's data. Names, languages, websites and acknowledgement wording are corrected there, not here.
//   npm run sync:first-nations                  the latest on main
//   npm run sync:first-nations -- <ref>         a branch, tag or full commit hash
//   npm run sync:first-nations -- --from <dir>  a local checkout's HEAD
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPOSITORY = 'https://github.com/ahzs645/bcdatamapper'
const FOLDER = 'datascrapers/manual/output/acknowledgement'
const FILES = ['nation-registry.json', 'federal-first-nations.json']
const target = resolve(dirname(fileURLToPath(import.meta.url)), '../research/first-nations/registry')

const args = process.argv.slice(2)
const local = args[0] === '--from' ? resolve(args[1] ?? '.') : null
const ref = local ? 'HEAD' : args[0] ?? 'main'
const checkout = local ?? mkdtempSync(join(tmpdir(), 'nation-registry-'))
const git = (...command) => execFileSync('git', ['-C', checkout, ...command], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'inherit'] })

try {
  if (!local) {
    // Only the commit and the files read below are downloaded, not the repository's gigabyte of data.
    git('init', '--quiet')
    git('remote', 'add', 'origin', REPOSITORY)
    git('fetch', '--quiet', '--depth', '1', '--filter=blob:none', 'origin', ref)
  }
  const commit = git('rev-parse', local ? 'HEAD' : 'FETCH_HEAD').trim()
  const texts = FILES.map((name) => git('show', `${commit}:${FOLDER}/${name}`))
  const entries = JSON.parse(texts[0])
  if (!entries.length || entries.some(({ id }) => !id)) throw new Error(`The registry at ${ref} (${commit.slice(0, 8)}) has entries without an id`)

  const file = join(target, FILES[0])
  const before = new Map((existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : []).map((entry) => [entry.id, entry]))
  const ids = new Set(entries.map(({ id }) => id))
  const added = entries.filter(({ id }) => !before.has(id))
  const removed = [...before.values()].filter(({ id }) => !ids.has(id))
  const changed = entries.filter((entry) => before.has(entry.id) && JSON.stringify(before.get(entry.id)) !== JSON.stringify(entry))

  mkdirSync(target, { recursive: true })
  FILES.forEach((name, at) => writeFileSync(join(target, name), texts[at]))
  writeFileSync(join(target, 'pin.json'), `${JSON.stringify({
    repository: REPOSITORY, commit, folder: FOLDER,
    files: Object.fromEntries(FILES.map((name, at) => [name, createHash('sha256').update(texts[at]).digest('hex')]))
  }, null, 2)}\n`)
  console.log(`Registry at ${commit.slice(0, 8)}: ${entries.length} entries; ${added.length} added, ${changed.length} changed, ${removed.length} removed.`)
  if (before.size) {
    for (const [word, list] of [['Added', added], ['Changed', changed], ['Removed', removed]]) for (const { id, canonical } of list) console.log(`  ${word}: ${canonical} (${id})`)
  }
} finally {
  if (!local) rmSync(checkout, { recursive: true, force: true })
}
execFileSync('npm', ['run', '--silent', 'build:first-nations'], { cwd: resolve(target, '../../..'), stdio: 'inherit' })
