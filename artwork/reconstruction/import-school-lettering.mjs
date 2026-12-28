// Extract lettering from the four SVGs made by redraw_from_raster.py.
// Pass the input directory to run this on a copy of the repair batch.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const input = resolve(process.argv[2] ?? 'public/identity-collected/reconstructions')
const out = new URL('./gallery/lettering/', import.meta.url)
mkdirSync(out, { recursive: true })
for (const [year, group, start, expected] of [
  ['2022', 1, 453, 41], ['2023-banner', 0, 303, 42],
  ['2024', 1, 262, 34], ['large', 1, 1020, 41]
]) {
  const id = `sd50-primary-${year}`
  const file = readFileSync(resolve(input, id + '.svg'), 'utf8')
  const paths = [...file.matchAll(/<path[^>]* d="([^"]+)"/g)]
  const parts = paths[group][1].split(/(?=M)/).filter(d => {
    const coords = d.match(/-?[\d.]+/g).map(Number)
    const x = coords.filter((_, i) => !(i % 2))
    const y = coords.filter((_, i) => i % 2)
    const extent = v => Math.ceil(Math.max(...v)) - Math.floor(Math.min(...v))
    return Math.min(...x) >= start && extent(x) * extent(y) > 20
  })
  if (parts.length !== expected) throw Error(`Use the original repair batch for ${id}`)
  writeFileSync(new URL(id + '.svgfrag', out), `<path d="${parts.join('')}"/>\n`)
}
