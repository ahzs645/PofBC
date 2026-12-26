// How the back of a pin or a badge can be made. The photographed backs (the eBay archive of
// 25 December 2026) show the same few choices again and again, so they are listed once here, for
// the recipes (src/pins/construction.js), the 3D builders and the viewers' controls. Data only.
//
// A recipe's `backing` is four layers, always made in this order:
//   1. pattern   one of PATTERNS, over the whole back ('smooth' when it is left out)
//      turn      how far the pattern leans, in degrees, seen from behind (0 when it is left out)
//      rim       a smooth border inside the edge, in mm (none when it is left out)
//      repeat    the word a 'lettered' pattern repeats
//      patina    0 to 1: how dark the hollows are
//      metal     one of METAL_COLOURS, where the back is not the colour of the front
//   2. boxes     [{ x, y, w, h, shape, edge }]: areas cleared of the pattern, with or without words
//                in them. Centre and size are shares of the back's width and height
//   3. text      [{ lines, box, x, y, cap, style, angle }]: lettering, read from behind. `lines` are
//                the words, with null for a line that is there but cannot be read. Text belongs to
//                the box with the number `box` and is fitted to it; with `x` and `y` it stands
//                there instead, on the pattern or anywhere else. `cap` is the capitals' height in mm
//   4. fitting   one of FITTINGS ('butterfly-clutch' when it is left out)
//      bar       { span, offset, angle, x? } for a pin lying along the back, as a button's `wire`
//      spread    how far apart two posts stand, a share of the width
// x runs to the reader's right on the reverse, y up, both from the centre.

export const PATTERNS = {
  smooth: { label: 'Smooth' },
  brushed: { label: 'Brushed' },
  stippled: { label: 'Stippled' },
  pebbled: { label: 'Pebbled' },
  hammered: { label: 'Hammered' },
  waffle: { label: 'Waffle' },
  dotted: { label: 'Dotted' },
  ribbed: { label: 'Ribbed' },
  woven: { label: 'Basket weave' },
  lettered: { label: 'Repeated words' }
}

export const BOX_SHAPES = { rectangle: { label: 'Rectangle' }, rounded: { label: 'Rounded' }, oval: { label: 'Oval' } }
export const BOX_EDGES = { sunk: { label: 'Sunk' }, line: { label: 'Thin line' }, flush: { label: 'No edge' } }
export const TEXT_STYLES = { raised: { label: 'Raised' }, sunk: { label: 'Sunk' }, printed: { label: 'Printed' } }

export const FITTINGS = {
  'butterfly-clutch': { label: 'Butterfly clutch', post: true },
  'rubber-clutch': { label: 'Rubber clutch', post: true },
  'locking-clutch': { label: 'Locking clutch', post: true },
  'two-clutches': { label: 'Two clutches', post: true },
  'screw-nut': { label: 'Screw post and nut', post: true },
  'bare-post': { label: 'Bare post', post: true },
  'bar-pin': { label: 'Bar pin', bar: true },
  'soldered-pin': { label: 'Soldered safety pin', bar: true },
  none: { label: 'No fastening' }
}

export const METAL_COLOURS = {
  gold: { label: 'Gold', color: '#cfa656' },
  silver: { label: 'Silver', color: '#c4c8cc' },
  copper: { label: 'Copper', color: '#b0714a' },
  dark: { label: 'Dark', color: '#55535a' }
}

export const USUAL_BAR = { span: 0.6, offset: 0.2, angle: 0 }
export const USUAL_BOX = { x: 0, y: -0.26, w: 0.44, h: 0.22, shape: 'rectangle', edge: 'sunk' }
const USUAL = { pattern: 'smooth', turn: 0, rim: 0, repeat: null, patina: 0.3, fitting: 'butterfly-clutch', spread: 0.5 }

/** A backing with everything it leaves out filled in. */
export const backingOf = ({ backing = {} } = {}) => ({
  ...USUAL, ...backing,
  bar: { ...USUAL_BAR, ...backing.bar },
  boxes: (backing.boxes ?? []).map((box) => ({ ...USUAL_BOX, ...box })),
  text: (backing.text ?? []).map((text) => ({ style: 'raised', angle: 0, ...text, ...(text.x === undefined && { box: text.box ?? 0 }) }))
})

/** The colour the backing gives the metal, or null for the piece's own. */
export const metalColour = ({ metal }) => METAL_COLOURS[metal]?.color ?? null

/** Whether the back has any relief to make a texture of. */
export const isPlain = ({ pattern, boxes, text }) => pattern === 'smooth' && !boxes.length && !text.length

const known = (options, key) => Object.hasOwn(options, key)
const near = (value) => Math.abs(value) < 0.5

/** @returns {string[]} what is wrong with a recipe's backing; empty when it is sound. */
export function backingProblems (backing) {
  if (backing === undefined) return []
  const { pattern, turn, rim, repeat, patina, metal, boxes, text, fitting, bar, spread } = backingOf({ backing })
  const problems = []
  if (!known(PATTERNS, pattern)) problems.push(`unknown back pattern ${pattern}`)
  if (!(Math.abs(turn) <= 90)) problems.push('back pattern turn')
  if (!(rim >= 0 && rim < 5)) problems.push('back rim')
  if (!(patina >= 0 && patina <= 1)) problems.push('back patina')
  if (metal !== undefined && !known(METAL_COLOURS, metal)) problems.push('back metal')
  if (pattern === 'lettered' && !repeat?.trim()) problems.push('lettered back without a word')
  for (const { x, y, w, h, shape, edge } of boxes) {
    if (!(near(x) && near(y) && w > 0 && w <= 1 && h > 0 && h <= 1)) problems.push('back box place')
    if (!known(BOX_SHAPES, shape) || !known(BOX_EDGES, edge)) problems.push('back box style')
  }
  for (const { lines, box, x, y, cap, style, angle } of text) {
    if (!Array.isArray(lines) || !lines.length || lines.some((line) => line !== null && (typeof line !== 'string' || !line.trim()))) problems.push('back text')
    if (box === undefined ? !(near(x) && near(y)) : !boxes[box]) problems.push('back text place')
    if (cap !== undefined && !(cap > 0.2 && cap < 10)) problems.push('back text size')
    if (!known(TEXT_STYLES, style) || !Number.isFinite(angle)) problems.push('back text style')
  }
  if (!known(FITTINGS, fitting)) problems.push(`unknown back fitting ${fitting}`)
  if (!(bar.span > 0.1 && bar.span < 1 && near(bar.offset) && near(bar.x ?? 0) && Math.abs(bar.angle) <= 90)) problems.push('back bar')
  if (!(spread > 0 && spread < 1)) problems.push('back spread')
  return problems
}

/** What the back is, in a few words: "pebbled metal with a bar pin, marked © INNOVATIVE TAIWAN". */
export function backingWords (recipe) {
  const { pattern, repeat, text, fitting } = backingOf(recipe)
  const surface = pattern === 'lettered' ? `metal covered with the word ${repeat}` : `${PATTERNS[pattern].label.toLowerCase()} metal`
  const held = fitting === 'none' ? '' : fitting === 'two-clutches' ? ' with two clutches' : ` with a ${FITTINGS[fitting].label.toLowerCase()}`
  const read = text.flatMap(({ lines }) => lines).filter(Boolean)
  return `${surface}${held}${read.length ? `, marked ${read.join(' ')}` : ''}`
}
