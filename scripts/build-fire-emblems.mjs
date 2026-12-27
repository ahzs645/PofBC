// Install the standalone studio's output beside the published files, never into logos/.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { zipSync } from 'fflate'

const built = new URL('../artwork/bc-fire-emblems/dist/', import.meta.url)
const target = new URL('../public/fire-departments/', import.meta.url)
const specs = JSON.parse(readFileSync(new URL('emblem-specs.json', built), 'utf8'))
const files = {}
mkdirSync(new URL('redraws/', target), { recursive: true })
for (const key of Object.keys(specs).sort()) {
  const file = `svg/${key}.svg`
  files[file] = readFileSync(new URL(file, built))
  writeFileSync(new URL(`redraws/${key}.svg`, target), files[file])
}
for (const file of ['bc-fire-emblems-studio.html', 'emblem-specs.json']) {
  copyFileSync(new URL(file, built), new URL(file, target))
}
// Use a fixed ZIP timestamp so that rebuilding identical drawings leaves the archive unchanged.
writeFileSync(new URL('bc-fire-emblems-svg.zip', target), zipSync(files, { mtime: new Date(1980, 0, 1) }))
