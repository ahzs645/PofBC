// Rebuild the committed survey-cap paths and geometry/provenance manifests with bundled OFL
// fonts. --check compares bytes without changing the checkout. No reference photos are needed.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = join(root, 'artwork/survey-markers/source')
const temporary = mkdtempSync(join(tmpdir(), 'pofbc-survey-markers-'))
const check = process.argv.includes('--check')
const python = process.env.PYTHON ?? 'python3'
const files = []
try {
  for (const name of ['historic', 'modern']) {
    const output = join(temporary, name)
    const manifest = join(output, 'manifest.json')
    const generator = name === 'historic' ? 'generate_historic.py' : 'generate_modern_markers.py'
    execFileSync(python, [join(source, generator), '--font-dir', join(source, 'source-fonts'), '--output', output,
      ...(name === 'modern' ? ['--manifest', manifest] : [])], { stdio: 'inherit' })
    for (const file of readdirSync(output).filter((file) => file.endsWith('.svg'))) {
      files.push([join(output, file), join(root, 'public/survey-markers', file)])
    }
    files.push([manifest, join(root, `artwork/survey-markers/${name}-manifest.json`)])
  }
  if (!check) mkdirSync(join(root, 'public/survey-markers'), { recursive: true })
  for (const [generated, committed] of files) {
    if (check) {
      assert.ok(existsSync(committed), `Missing ${committed}`)
      assert.ok(readFileSync(generated).equals(readFileSync(committed)), `Rebuild differs: ${committed}`)
    } else copyFileSync(generated, committed)
  }
  console.log(`${check ? 'Verified' : 'Wrote'} ${files.filter(([file]) => file.endsWith('.svg')).length} SVGs and two manifests.`)
} finally {
  rmSync(temporary, { recursive: true, force: true })
}
