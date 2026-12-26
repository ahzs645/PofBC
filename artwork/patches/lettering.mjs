// Letter tables for Patcher's lettering module, from the outline fonts PofBC already keeps for the
// archive pins (artwork/pins/archive/fonts). One path a letter, so the embroidery view sews each one.

import { openSync } from 'fontkit'
import { join } from 'node:path'
import { ROOT } from './additions.mjs'

export { along, arc, face, line, width } from '../../vendor/patcher/library/supplied/lettering/lettering.mjs'

const round = (v) => Math.round(v * 100) / 100
const faces = new Map()

/** `name` as the archive pins name it (`jost-700`); only the letters of `words` are read. */
export function fontFace (name, words) {
  if (!faces.has(name)) faces.set(name, openSync(join(ROOT, 'artwork/pins/archive/fonts', `${name}.woff2`)))
  const font = faces.get(name)
  const glyphs = {}
  for (const ch of new Set(words.replace(/ /g, ''))) {
    const [glyph] = font.layout(ch).glyphs
    if (!glyph.id) throw new Error(`${name} has no letter "${ch}"`)
    const d = glyph.path.commands.map(({ command, args }) =>
      ({ moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' })[command] + args.map(round).join(' ')).join('')
    glyphs[ch] = { adv: glyph.advanceWidth, d }
  }
  return { font: name, capHeight: font.capHeight || font.layout('H').bbox.maxY, space: font.layout(' ').advanceWidth, glyphs }
}
