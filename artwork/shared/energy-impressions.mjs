// Obtain the three earlier printings from their published PDFs. Give a
// directory containing 77168.pdf, 77166.pdf and 77163.pdf to work offline.
// The default checks all three without changing the catalogue. --write
// installs the impressions only when the measured crops still match.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import records from './energy-impressions.json' with { type: 'json' }

const directory = process.argv.slice(2).find(arg => !arg.startsWith('--'))
const root = fileURLToPath(new URL('../../', import.meta.url))
const path = join(root, 'src/gallery/publicationArtwork.json')
const catalogue = JSON.parse(readFileSync(path, 'utf8'))
const commission = catalogue.find(item => item.id === 'bc-energy-commission')
const original = commission.assets.find(asset => asset.id === 'energy-commission-seal')
const work = mkdtempSync(join(tmpdir(), 'pofbc-impressions-'))
const hash = buffer => createHash('sha256').update(buffer).digest('hex')
const downloads = []
try {
  for (const { crop, dpi, page, ...asset } of records) {
    const file = asset.sourcePage.split('/').at(-1) + '.pdf'
    const source = join(directory ?? work, file)
    if (!directory) {
      const response = await fetch(asset.sourceUrl, { signal: AbortSignal.timeout(90000) })
      if (!response.ok) throw Error(file + ' HTTP ' + response.status)
      writeFileSync(source, Buffer.from(await response.arrayBuffer()))
    }
    const [x, y, width, height] = crop
    const png = execFileSync('pdftoppm', [
      '-f', page, '-l', page, '-singlefile', '-png', '-r', dpi,
      '-x', x, '-y', y, '-W', width, '-H', height, source,
    ].map(String), { maxBuffer: 8 * 1024 * 1024 })
    if (asset.variantOf !== original.id || hash(png) !== asset.sha256) {
      throw Error('Inspect the scan and Poppler version before replacing ' + file)
    }
    const target = join(root, 'public', asset.file)
    if (existsSync(target) && hash(readFileSync(target)) !== asset.sha256) {
      throw Error('Different impression already held at ' + target)
    }
    downloads.push({ target, png, asset })
    console.log(asset.id, png.length, asset.sha256)
  }
  if (process.argv.includes('--write')) {
    original.versionLabel = 'Forecast cover · September 1978'
    for (const { target, png, asset } of downloads) {
      if (!existsSync(target)) writeFileSync(target, png, { flag: 'wx' })
      const present = commission.assets.find(item => item.id === asset.id)
      if (present) Object.assign(present, asset)
      else commission.assets.push(asset)
    }
    writeFileSync(path, JSON.stringify(catalogue, null, 2) + '\n')
  }
} finally {
  rmSync(work, { force: true, recursive: true })
}
