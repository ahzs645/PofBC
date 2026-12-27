// Draw each extracted SVG with resvg, eight pixels to the PDF point, for compare.py.
// node research/identity/bc-rail-group-2026-12-27/compare.mjs OUT_DIR
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const root = new URL('../../../', import.meta.url)
const records = JSON.parse(readFileSync(new URL('extraction.json', import.meta.url), 'utf8'))
for (const [id, { file }] of Object.entries(records)) {
  const svg = readFileSync(new URL(`public/${file}`, root), 'utf8')
  writeFileSync(`${process.argv[2]}/${id}.svg.png`, new Resvg(svg, { fitTo: { mode: 'zoom', value: 8 }, background: 'rgba(0,0,0,0)' }).render().asPng())
}
