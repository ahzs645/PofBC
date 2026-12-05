#!/usr/bin/env node
// Outline tables for the faces tried on the BC Ferries patches' lettering (fonts.py scores them).
//
//   node artwork/patches/bc-ferries/fonts.mjs <fonts-dir>
//
// <fonts-dir> holds the font files FACES names. They are fetched from npm without installing anything:
//
//   npm pack @fontsource/arimo@5.1.0 @fontsource/archivo@5.1.0 @fontsource/barlow-semi-condensed@5.1.0 \
//     @fontsource/inter@5.1.0 @fontsource/jost@5.1.0 @fontsource/oswald@5.1.0 @fontsource/poppins@5.1.0 \
//     @fontsource/roboto-condensed@5.1.0 @fontsource/work-sans@5.1.0
//   (each .tgz's package/files/ folder holds the .woff files)
//
// and TeX Gyre Heros is PofBC's src/fonts/stand-in/texgyreheros-{regular,bold}.ttf. The tables are in
// the shape of Patcher's (vendor/patcher/library/supplied/lettering/glyphs), holding only the
// letters these patches spell: each outline in font units with y up, drawn by lettering.mjs.

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const dir = process.argv[2]
if (!dir) throw new Error('usage: fonts.mjs <fonts-dir>')
const opentypeModule = await import(pathToFileURL(createRequire(join(process.cwd(), 'noop.js')).resolve('opentype.js')).href)
const opentype = opentypeModule.parse ? opentypeModule : opentypeModule.default

const CHARS = [...new Set('BRITISH COLUMBIA FERRY FERRIES CORPORATION'.replace(/ /g, ''))].sort().join('')
const OFL = 'SIL Open Font License 1.1'
const fontsource = (family, weight, label) => ({
  name: `${family}-${weight}`,
  file: `${family}-latin-${weight}-normal.woff`,
  font: `${label} (Fontsource @fontsource/${family} 5.1.0)`,
  licence: OFL
})

/** The candidates: grotesques of the Helvetica and Arial kind, condensed and geometric faces, each in two weights. */
export const FACES = [
  ...['500', '700'].flatMap((w) => [
    fontsource('arimo', w, `Arimo ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('archivo', w, `Archivo ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('barlow-semi-condensed', w, `Barlow Semi Condensed ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('inter', w, `Inter ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('jost', w, `Jost ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('oswald', w, `Oswald ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('poppins', w, `Poppins ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('roboto-condensed', w, `Roboto Condensed ${w === '500' ? 'Medium' : 'Bold'}`),
    fontsource('work-sans', w, `Work Sans ${w === '500' ? 'Medium' : 'Bold'}`)
  ]),
  { name: 'heros-regular-ttf', file: 'texgyreheros-regular.ttf', font: 'TeX Gyre Heros Regular (PofBC’s src/fonts/stand-in/texgyreheros-regular.ttf)', licence: 'GUST Font License' },
  { name: 'heros-bold-ttf', file: 'texgyreheros-bold.ttf', font: 'TeX Gyre Heros Bold (PofBC’s src/fonts/stand-in/texgyreheros-bold.ttf)', licence: 'GUST Font License' }
]

function pathData (glyph) {
  const n = (v) => String(Math.round(v * 100) / 100)
  return glyph.path.commands.map((c) => {
    switch (c.type) {
      case 'M': return `M${n(c.x)} ${n(c.y)}`
      case 'L': return `L${n(c.x)} ${n(c.y)}`
      case 'Q': return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
      case 'C': return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`
      case 'Z': return 'Z'
      default: throw new Error(`unknown path command ${c.type}`)
    }
  }).join('')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  mkdirSync(join(HERE, 'glyphs'), { recursive: true })
  for (const face of FACES) {
    const bytes = readFileSync(join(dir, face.file))
    const font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
    const glyphs = {}
    for (const ch of CHARS) {
      const g = font.charToGlyph(ch)
      if (!g || g.index === 0) throw new Error(`${face.name}: no ${ch}`)
      glyphs[ch] = { adv: g.advanceWidth, d: pathData(g) }
    }
    // Cap height from the font's table, or from H's outline where the table has none.
    const capHeight = font.tables.os2?.sCapHeight || Math.round(font.charToGlyph('H').getBoundingBox().y2)
    const table = { font: face.font, licence: face.licence, unitsPerEm: font.unitsPerEm, capHeight, space: font.charToGlyph(' ').advanceWidth, glyphs }
    writeFileSync(join(HERE, 'glyphs', `${face.name}.json`), `${JSON.stringify(table)}\n`)
    console.log(`glyphs/${face.name}.json: ${Object.keys(glyphs).length} letters, cap ${capHeight}/${font.unitsPerEm}`)
  }
}
