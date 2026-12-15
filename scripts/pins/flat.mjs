// Render the vector masters directly so the flat edition has no lighting,
// background, texture, or hardware from the interactive model viewer.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const output = process.argv[2] || 'tmp/pins/Flat artwork'
const { items } = JSON.parse(readFileSync('public/pins/catalogue.json'))
const entries = [
  ...items.map((d) => ({ id: d.id, file: 'svg/' + d.id + '.svg', group: 'Collection' })),
  ...items.flatMap((d) => d.comparisons.map((c) => ({ ...c, group: 'Listing studies' })))
]
for (const { id, file, group } of entries) {
  const art = readFileSync(join('public/pins', file), 'utf8')
  const dim = new Resvg(art, { font: { loadSystemFonts: false } })
  const png = new Resvg(art, {
    font: { loadSystemFonts: false },
    fitTo: { mode: dim.width >= dim.height ? 'width' : 'height', value: 2400 }
  }).render()
  if (Math.max(png.width, png.height) !== 2400) throw Error(id)
  for (const [folder, ext, data] of [
    ['PNG', 'png', png.asPng()],
    ['SVG', 'svg', art]
  ]) {
    const dir = join(output, group, folder)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, id + '.' + ext), data)
  }
}
console.log(entries.length + ' SVG and PNG pairs')
