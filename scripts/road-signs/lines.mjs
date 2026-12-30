// Nominal ink boxes of typeset characters. Only these dimensions and the
// positions of the typeset lines enter the spacing check in lettering.py.
import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
import { cache, vendor } from './library.mjs'

const { outputFiles: [file] } = await build({
  stdin: { contents: `
    export { roadColors, roadSign } from './src/road.ts'
    export { roadSections } from './src/roads.ts'
  `, resolveDir: vendor },
  write: false, bundle: true, format: 'esm'
})
const { roadSign, roadSections, roadColors } = await import('data:text/javascript;base64,' + Buffer.from(file.contents).toString('base64'))
const lines = {}
for (const section of roadSections) for (const sign of section.signs) {
  const items = {}
  sign.items.forEach((item,i) => {
    if (!item.f) return
    const row = roadSign({ ...sign, blank:'set', items:[item] }).items
    items[i] = row.map(({ x, y, scale, d }) => {
      const pts = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)]
      const xs = pts.map(m => x+Number(m[1])*scale)
      const ys = pts.map(m => y+Number(m[2])*scale)
      return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]
    })
  })
  if (Object.keys(items).length) lines[sign.id] = items
}
writeFileSync(cache + '/lines.json', JSON.stringify({ lines, roadColors }))
