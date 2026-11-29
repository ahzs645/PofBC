// Draws the provincial lockup on the back of Outdoor Safety and Survival, from the logo
// generator's own artwork.
//
//   node scripts/build-outdoor-safety-lockup.mjs
//   python3 scripts/build-publication-wrap.py src/publications/books/outdoor-safety-and-survival
//
// The back cover carries the provincial mark with "Province of / British Columbia" beside it,
// top-aligned: the generator's Side by side arrangement with no ministry. The mark is the
// generator's (PROVINCIAL_MARK) and the type is Helvetica Bold outlined from its glyph table, so
// nothing here is traced. Only the placement is the cover's own. The photographed lines measure
// 101 and 149 px wide, the ratio (1.475) that Helvetica Bold gives "Province of" and "British
// Columbia" untracked. The cover sets the type larger against the mark than the generator's
// lockups do (0.35 of the mark's height, against 0.245), with leading of 1.0 em, so the sizes
// below are fitted to the back-cover photograph: the photograph is registered to the drawing by a
// perspective transform fitted over the whole cover, and the mark and both lines are then fitted
// to it by correlation (wordmark overlap 0.74 IoU against 0.30 before fitting).
//
// Needs src/fonts/generated/outlines.js (npm run build:fonts), which is never committed.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { resolveLockup, renderMarkMarkup } from '../src/logo/renderLogoSvg.js'
import { measureLine } from '../src/logo/logoText.js'
import { outlineTextMarkup } from '../src/logo/textOutline.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const backFile = path.join(root, 'src/publications/books/outdoor-safety-and-survival/back.svg')

const INK = '#FFFFEF'

// In the back cover's units (600 × 1020).
const MARK = { x: 14.18, y: 930.08, size: 57.46 }
const TYPE = { inkLeft: 95.95, fontSize: 20.1, baselines: [944.65, 964.79] }

const outlines = await import('../src/fonts/generated/outlines.js').catch(() => null)
if (!outlines) throw new Error('No glyph outlines: run npm run build:fonts first.')
if (outlines.standIn) throw new Error('The outlines are the TeX Gyre Heros stand-in, not Helvetica.')

// The generator wraps the wordmark for this arrangement after "of", as the cover does.
const wordmark = resolveLockup({ layout: 'columns', wordmark: true, ministry: '', markAlign: 'top' })
  .lines.map((line) => line.text)
if (wordmark.join('|') !== 'Province of|British Columbia') {
  throw new Error(`Unexpected wordmark lines: ${wordmark.join(' / ')}`)
}

const style = { fontSize: TYPE.fontSize, weight: 'bold', letterSpacing: 0, wordSpacing: 0 }
const lines = wordmark.map((text, index) => ({
  text,
  style,
  x: Math.round((TYPE.inkLeft - measureLine(text, style).inkLeft) * 1000) / 1000,
  y: TYPE.baselines[index]
}))

const lockup = [
  '<!-- province-lockup -->',
  '<g id="province-lockup" aria-label="Province of British Columbia" inkscape:label="Provincial mark and wordmark, from the logo generator" inkscape:groupmode="layer">',
  `<g id="provincial-mark" fill="${INK}">${renderMarkMarkup(MARK)}</g>`,
  outlineTextMarkup(lines, outlines.default, INK).replace('<g ', '<g id="province-wordmark" '),
  '</g>',
  '<!-- /province-lockup -->'
].join('\n')

const back = fs.readFileSync(backFile, 'utf8')
  .replace(/<!-- province-lockup -->[\s\S]*?<!-- \/province-lockup -->\n?/, '')
const end = back.lastIndexOf('</svg>')
fs.writeFileSync(backFile, `${back.slice(0, end)}${lockup}\n${back.slice(end)}`)
console.log(`wrote the lockup into ${path.relative(root, backFile)}`)
