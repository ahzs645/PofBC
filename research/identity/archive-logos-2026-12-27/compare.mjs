// Draw each extracted SVG with resvg, eight pixels to the PDF point and in the same whole-point frame
// as extract.py's page region, for compare.py.
// node research/identity/archive-logos-2026-12-27/compare.mjs OUT_DIR
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const root = new URL('../../../', import.meta.url)
const records = JSON.parse(readFileSync(new URL('extraction.json', import.meta.url), 'utf8'))
for (const [id, { file, pdfBounds }] of Object.entries(records)) {
  if (!file.endsWith('.svg')) continue
  const [x, y, w, h] = pdfBounds
  const [left, top] = [Math.floor(x) - 2, Math.floor(y) - 2]
  const [width, height] = [Math.ceil(x + w) + 2 - left, Math.ceil(y + h) + 2 - top]
  const svg = readFileSync(new URL(`public/${file}`, root), 'utf8')
    .replace(/viewBox="[^"]*" width="[^"]*" height="[^"]*"/, `viewBox="${left} ${top} ${width} ${height}" width="${width}" height="${height}"`)
  writeFileSync(`${process.argv[2]}/${id}.svg.png`, new Resvg(svg, { fitTo: { mode: 'zoom', value: 8 }, background: 'rgba(0,0,0,0)' }).render().asPng())
}
