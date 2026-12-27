// Export the primary SVG faces used by the Publications view. No source photographs,
// network access, image generator or fonts are needed to make new display copies.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Resvg } from '@resvg/resvg-js'
import { normaliseRecord, seriesMembers } from '../src/publications/catalogue.js'
import { BINDING_ORDER, HANDBOOK_SERIES as seriesId, handbookFile, unfoldHandbook } from '../src/publications/handbook.js'

const library = fileURLToPath(new URL('../src/publications/', import.meta.url))
const books = join(library, 'books')
const destination = resolve(process.argv[2] ?? 'tmp/handbooks')
const json = file => JSON.parse(readFileSync(file, 'utf8'))
const series = { [seriesId]: json(join(library, 'series', seriesId + '.json')) }
const records = readdirSync(books, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(({ name }) => normaliseRecord(name, json(join(books, name, 'book.json')), series))

for (const folder of ['artwork', 'complete', 'transparent', 'bindings']) mkdirSync(join(destination, folder), { recursive: true })

const render = (svg, file, mode = 'height') => {
  const page = new Resvg(svg, { font: { loadSystemFonts: false }, fitTo: { mode, value: 2400 } }).render()
  writeFileSync(file, page.asPng())
}

const numbers = new Set()
const codes = new Set()
const entries = []
for (const record of seriesMembers({ series: { id: seriesId } }, records)) {
  const { id, artworkCode: code, title, subtitle, authors, edition, when, sources, size, surfaces } = record
  const { number } = record.series
  // A newly found printing must not renumber drawings already cited in a proof.
  if (!/^HB\d{2}[A-Z]$/.test(code) || Number(code.slice(2, 4)) !== number || codes.has(code)) {
    throw new Error('Missing, inconsistent or repeated artwork code for ' + id)
  }
  numbers.add(number)
  codes.add(code)
  const artwork = {}
  for (const side of BINDING_ORDER) {
    const surface = surfaces[side]
    const svg = readFileSync(join(books, id, surface.file), 'utf8')
    artwork[side] = svg
    const file = handbookFile(record, side).slice(0, -4)
    writeFileSync(join(destination, 'artwork', file + '.svg'), svg)
    render(svg, join(destination, 'complete', file + '.png'))
    // Drop only the outer stock. Printed backgrounds, knock-outs and inner panels stay intact.
    const ink = svg.replace(/<path id="(?:cover-stock|back-stock|stock)"[^>]*\/>/, '')
    if (ink === svg) throw new Error('Missing paper path in ' + id + '/' + surface.file)
    if (!surface.plain) render(ink, join(destination, 'transparent', file + '.png'))
    entries.push({ code, id, file, number, title, subtitle, authors, edition, when, size, side,
      note: surface.note, evidence: surface.evidence, modelCode: surface.modelCode, transparent: !surface.plain, sources })
  }
  const full = unfoldHandbook(record, artwork)
  const file = handbookFile(record, 'binding').slice(0, -4)
  writeFileSync(join(destination, 'bindings', file + '.svg'), full)
  render(full, join(destination, 'bindings', file + '.png'), 'width')
  entries.push({ code, id, file, number, title, subtitle, authors, edition, when, size, side: 'binding', surfaces, sources })
}
writeFileSync(join(destination, 'catalogue.json'), JSON.stringify(entries, null, 2) + '\n')
console.log('Exported ' + (entries.length - codes.size) + ' faces and ' + codes.size + ' full covers for ' + numbers.size + ' handbook numbers to ' + destination)
