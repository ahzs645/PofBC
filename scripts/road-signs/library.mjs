// Use the same TypeScript entry and the same face renderer as Vite.
import { build } from 'esbuild'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

export const vendor = resolve('vendor/sheetmetalsigns')
export const cache = resolve(process.env.ROAD_CACHE || vendor + '/.cache/roads')
export const art = resolve('src/road-signs/artwork')
export const boxes = JSON.parse(readFileSync(vendor + '/references/roads.json'))
export async function library() {
  const { outputFiles: [file] } = await build({
    stdin: { contents: `
      export * from 'sheetmetalsigns/roads'
      export { FIELD_BOUNDS } from './src/road-signs/fieldBounds.js'
      export { faceSVG } from './src/road-signs/face.js'`, resolveDir: process.cwd() },
    alias: { 'sheetmetalsigns/roads': vendor + '/src/roads.ts' },
    write: false, bundle: true, format: 'esm'
  })
  return import('data:text/javascript;base64,' + Buffer.from(file.contents).toString('base64'))
}

if (process.argv[1] === import.meta.filename) {
  const { roadColors, roadSections, roadSignSVG, FIELD_BOUNDS } = await library()
  const m = {}
  for (const { signs } of roadSections) for (const sign of signs) {
    m[sign.id] = {
      sample: Object.values(FIELD_BOUNDS[sign.id] ?? {})[0],
      arrow: sign.id === 'SA-100-4 (3)' ? roadSignSVG({ ...sign, blank: 'set' }).replace(/^<svg[^>]+>|<\/svg>$/g, '') : undefined,
      colors: [...new Set(roadSignSVG(sign).match(/#[a-f0-9]{6}/g))],
      blank: roadSignSVG({ ...sign, items: [] }).match(/<path d="([^"]+)/)?.[1]
    }
  }
  mkdirSync(cache, { recursive: true })
  writeFileSync(cache + '/signs.json', JSON.stringify(roadSections))
  writeFileSync(cache + '/palette.json', JSON.stringify({ roadColors, m }))
}
