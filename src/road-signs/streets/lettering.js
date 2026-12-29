import { label } from '../../../vendor/sheetmetalsigns/src/fonts.ts'
import { center, fit } from './layout.js'

const gurmukhi = { family: 'Street Noto Gurmukhi', weight: 400, file: 'noto-sans-gurmukhi-400.woff2' }
const traditional = { family: 'Street MetroSong TC', weight: 500, file: 'MetroSongTC-Medium.woff2' }

// Noto Sans Gurmukhi Regular 2.001, hmtx, U+0A00–0A7F. Size before font loading
// so thumbnails and the saved SVG have the same margins. Keep a whole word in one run
// for the browser's script shaping. Vowel signs can have an advance of their own.
const widths = [
  0, 0, 0, 405, 0, 742, 977, 816, 816, 662, 662, 0, 0, 0, 0, 557,
  742, 0, 0, 662, 742, 622, 598, 750, 757, 579, 657, 634, 612, 594, 567, 575,
  660, 597, 646, 622, 542, 598, 617, 593, 648, 0, 593, 579, 608, 577, 596, 695,
  579, 0, 674, 674, 0, 567, 603, 0, 596, 576, 0, 0, 0, 0, 235, 259,
  259, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 598, 750, 626, 569, 0, 579, 0,
  0, 0, 0, 0, 0, 0, 551, 551, 551, 551, 551, 551, 551, 551, 551, 551,
  0, 0, 557, 662, 1484, 0, 280, 0, 0, 0, 0, 0, 0, 0, 0, 0
]

const localRun = (font, text, size) => {
  const run = label(text, 'Chinese', size * .85)
  const width = Array.from(run.value).reduce((total, ch) => {
    const advance = widths[ch.codePointAt(0) - 0x0a00] ?? (/\s/u.test(ch) ? 260 : /\p{M}/u.test(ch) ? 0 : 1000)
    return total + advance * size / 1000
  }, 0)
  return { ...run, width, weight: font.weight, family: `"${font.family}", sans-serif`, fonts: [font], device: true }
}

export const punjabi = (text, size) => localRun(gurmukhi, text, size)
// MetroSong TC also contains the kanji and hiragana visible on Uji Way.
export const metroSong = (text, size) => localRun(traditional, text, size)

// Arced words are still editable, searchable text. The collector sees them like any other
// label, including the typeface needed in a standalone SVG. Path coordinates are numeric.
export const curved = (d, run, colour, id, curve, width) => {
  if (!run.width) return
  center(d, fit(run, width), 0, colour, 0)
  d.items.at(-1).curve = { id, curve, limit: width }
}
