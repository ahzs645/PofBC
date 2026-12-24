// Writes the artwork an event shows that is drawn by code: the 1987 royal visit's licence plate, from
// PlateForge's reconstruction. The Events list needs a file it can show without loading the plates.
//
//   node scripts/build-event-artwork.mjs          write artwork/events/royal-tours/royal-plate-1987.svg
//   node scripts/build-event-artwork.mjs --check  fail if the drawing has changed since
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const FILE = resolve(root, 'artwork/events/royal-tours/royal-plate-1987.svg')
const PLATE = 'events-royal-1987'

const cacheDir = mkdtempSync(join(tmpdir(), 'event-artwork-'))
const server = await createServer({
  root, cacheDir, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true }
})
try {
  const { BRITISH_COLUMBIA } = await server.ssrLoadModule('plateforge/bc')
  const { PlateView, samplePlate } = await server.ssrLoadModule('plateforge')
  const format = BRITISH_COLUMBIA.formats.find(({ id }) => id === PLATE)
  const html = renderToStaticMarkup(createElement(PlateView, { plate: samplePlate(BRITISH_COLUMBIA, format) }))
  const svg = html.slice(html.indexOf('<svg'), html.lastIndexOf('</svg>') + '</svg>'.length) + '\n'
  if (/<(text|image)\b/.test(svg)) throw new Error(`${PLATE} is no longer drawn in outlines alone`)
  if (!process.argv.includes('--check')) writeFileSync(FILE, svg)
  else if (readFileSync(FILE, 'utf8') !== svg) {
    console.error('artwork/events/royal-tours/royal-plate-1987.svg is out of date: run npm run build:event-artwork')
    process.exitCode = 1
  }
} finally {
  await server.close()
  rmSync(cacheDir, { recursive: true, force: true })
}
