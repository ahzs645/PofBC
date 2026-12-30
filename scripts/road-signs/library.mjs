// Use the same TypeScript entry and the same face renderer as Vite.
import { build } from 'esbuild'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

export const vendor = resolve('vendor/sheetmetalsigns')
export const cache = resolve(process.env.ROAD_CACHE || vendor + '/.cache/roads')
export const art = resolve('src/road-signs/artwork')
export const boxes = JSON.parse(readFileSync(vendor + '/references/roads.json'))
// Some tab crops include several pixels of page margin, asymmetric even
// between adjacent examples. Register both drawings to the blue blank.
export const circleBoxes = JSON.parse(readFileSync(new URL('./circle-boxes.json', import.meta.url)))
export async function library() {
  const { outputFiles: [file] } = await build({
    stdin: { contents: `
      export * from 'sheetmetalsigns/roads'
      export { loadArtwork } from './src/road-signs/loadArtwork.js'
      export { faceSVG } from './src/road-signs/face.js'`, resolveDir: process.cwd() },
    alias: { 'sheetmetalsigns/roads': vendor + '/src/roads.ts' },
    loader: { '.svg': 'text' }, write: false, bundle: true, format: 'esm'
  })
  return import('data:text/javascript;base64,' + Buffer.from(file.contents).toString('base64'))
}

if (process.argv[1] === import.meta.filename) {
  const { roadSections } = await library()
  mkdirSync(cache, { recursive: true })
  writeFileSync(cache + '/signs.json', JSON.stringify(roadSections))
}
