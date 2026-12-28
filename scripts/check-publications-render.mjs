// Exercise the real Vite glob, shared grid URLs and download controls, then check the
// composite with the same no-font renderer as scripts/export-handbooks.mjs.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { strFromU8, unzipSync } from 'fflate'
import { Resvg } from '@resvg/resvg-js'
import { handbookArchive } from '../src/publications/handbookArchive.js'
import { surfacesOf, worksOf } from '../src/publications/catalogue.js'
import { BINDING_ORDER, HANDBOOK_SERIES, handbookFile, unfoldHandbook } from '../src/publications/handbook.js'

const base = '/PofBC/'
const previousLocation = globalThis.location
const server = await createServer({
  root: fileURLToPath(new URL('../', import.meta.url)),
  configFile: false, plugins: [react()], base,
  optimizeDeps: { noDiscovery: true, entries: [] },
  server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom'
})
try {
  const load = file => server.ssrLoadModule('/src/publications/' + file)
  const { PublicationsView } = await load('PublicationsView.jsx')
  const { ArtworkDialog } = await load('Artwork.jsx')
  const { LISTED } = await load('records.js')
  const { assetUrl } = await load('assets.js')
  const books = LISTED.filter(book => book.series?.id === HANDBOOK_SERIES)
  const render = (params) => {
    const query = new URLSearchParams({ view: 'publications', ...params })
    globalThis.location = new URL('https://projects.ahmadjalil.com' + base + '?' + query)
    return renderToStaticMarkup(React.createElement(PublicationsView))
  }

  for (const part of ['front', 'spine', 'back', 'binding', 'margins']) {
    const html = render({ q: 'HB', part, printings: 'all' })
    assert.equal(html.match(/class="pubs__card"/g)?.length, books.length, part)
    assert.ok(html.includes('Download ' + books.length + ' printings'), part)
    if (part !== 'front') assert.ok(html.includes('data-part="' + part + '"'))
    for (const book of books) assert.ok(html.includes(book.artworkCode), book.id)
  }
  // By default a book is one card, one spine and one entry in its series, however many printings it has.
  const works = worksOf(books)
  for (const part of ['front', 'spine', 'back', 'binding', 'margins']) {
    const html = render({ q: 'HB', part })
    assert.equal(html.match(/class="pubs__card"/g)?.length, works.length, part)
    assert.ok(html.includes('Download ' + books.length + ' printings'), part)
  }
  const shelf = render({})
  assert.equal(shelf.match(/data-book="/g)?.length, worksOf(LISTED).length)
  // Any printing's link takes its book down, showing that printing, with the others beside it.
  for (const { lead, printings } of works) {
    for (const record of printings) {
      const html = render({ open: record.id })
      assert.equal(html.match(/data-out="true"/g)?.length, 1, record.id)
      assert.ok(html.includes('id="lectern-' + record.id + '"'), record.id)
      assert.ok(html.includes('data-book="' + lead.id + '"'), record.id)
      assert.equal(html.includes('class="pub-printings"'), printings.length > 1, record.id)
      assert.ok(html.includes('Full screen'), record.id)
    }
  }
  const page = render({ publication: 'museum-handbook-20-edible-plants-1962' })
  assert.ok(page.includes('In this series (' + works.length + ')'))
  assert.ok(page.includes('20 / ' + works.length))
  assert.ok(page.includes('Full screen'))

  const margins = render({ q: 'HB07', part: 'margins', printings: 'all' })
  assert.equal(margins.match(/class="pub-art__guides"/g)?.length, 3)
  assert.ok(margins.includes('First text 123 from top'))
  assert.ok(margins.includes('First text 83 from top'))
  const seven = render({ q: 'HB07', part: 'binding', printings: 'all' })
  for (const code of ['HB07A', 'HB07B', 'HB07C']) assert.ok(seven.includes('Enlarge ' + code + ' full cover'))
  assert.ok(!seven.includes('HB08A'))
  assert.ok(seven.includes('Inferred spine and back'))
  assert.ok(render({ open: 'museum-handbook-7-barnacles' }).includes('Full cover'))
  // The other publications include shared artwork, raster scans and missing backs.
  for (const part of ['back', 'spine', 'binding', 'margins']) render({ part })

  const readFaces = record => Object.fromEntries(BINDING_ORDER.map(side => {
    const file = record.surfaces[side].file
    const url = assetUrl(record, file)
    assert.ok(url?.includes('/' + record.id + '/' + file), record.id + ' ' + file)
    return [side, readFileSync(new URL('../src/publications/books/' + record.id + '/' + file, import.meta.url), 'utf8')]
  }))
  for (const record of books) {
    const surfaces = surfacesOf(record)
    const art = readFaces(record)
    for (const side of BINDING_ORDER) {
      const html = renderToStaticMarkup(React.createElement(ArtworkDialog, { record, initial: side, surfaces }))
      assert.ok(html.includes('download="' + handbookFile(record, side) + '"'), record.id + ' ' + side)
      if (side === 'front') assert.ok(html.includes('Show margins'))
      if (surfaces[side].evidence === 'inferred') assert.ok(html.includes('Inferred'))
    }
    const image = new Resvg(unfoldHandbook(record, art), { font: { loadSystemFonts: false }, fitTo: { mode: 'height', value: 280 } }).render()
    const { width, height, pixels } = image
    assert.equal(height, 280)
    // Fractional spine widths must not turn the fold into a transparent line.
    for (const x of [200, width - 200]) {
      for (let y = 1; y < height - 1; y++) {
        assert.equal(pixels[4 * (width * y + x) + 3], 255, record.artworkCode + ' at fold ' + x)
      }
    }
  }
  const zip = await handbookArchive(books, readFaces, () => {})
  const entries = unzipSync(new Uint8Array(await zip.arrayBuffer()))
  assert.equal(Object.keys(entries).length, books.length * 4 + 1)
  const catalogue = JSON.parse(strFromU8(entries['catalogue.json']))
  assert.equal(catalogue.length, books.length)
  for (const [i, record] of books.entries()) {
    const art = readFaces(record)
    const entry = catalogue[i]
    assert.equal(entry.artworkCode, record.artworkCode)
    for (const side of BINDING_ORDER) {
      assert.ok(strFromU8(entries[entry.surfaces[side].file]) === art[side], record.id + ' ' + side)
    }
    assert.ok(strFromU8(entries[entry.binding]) === unfoldHandbook(record, art), record.id)
  }
  console.log('Checked the publications grid and ' + books.length + ' handbook bindings.')
} finally {
  if (previousLocation === undefined) delete globalThis.location
  else globalThis.location = previousLocation
  await server.close()
}
