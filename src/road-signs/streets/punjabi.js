import { black, white, center, drawing, hung, lettering, offset, ordinal, path, plate, put, rect, sign, split } from './layout.js'
import { curved, punjabi } from './lettering.js'

// Two plates at the same Prince George corner have quite different treatment of the type
// and block. Preserve typed ordinals, including the little lower-case rd on the lower sign.
const green = '#057154'
const numbered = ({ name, block = '' }) => {
  const { street, type } = split(name)
  const { number, suffix } = ordinal(street)
  const figure = lettering(number.toUpperCase(), 'gothic-c', 138)
  const letters = lettering(suffix.toUpperCase(), 'gothic-c', 66)
  const road = lettering(type.toUpperCase(), 'gothic-c', 136)
  const address = lettering(String(block), 'gothic-c', 66)
  const nameWidth = figure.width + letters.width + road.width
  const d = plate(Math.max(575, nameWidth + address.width + 134), 200, .2, green, 1)
  put(d, figure, 14, 169, white)
  put(d, letters, 14 + figure.width, 94, white)
  put(d, road, 43 + figure.width + letters.width, 169, white)
  put(d, address, d.width - 15, 88, white, 'right')
  return d
}

const named = (input) => sign({
  height: 200, minWidth: 545, pad: 22, field: green, ink: white, ribs: 12, face: 'gothic-c', types: 'short',
  rows: [{ align: 'spread', stack: 'right', cells: [
    { text: 'street', cap: 130, y: 163, caps: true },
    [{ text: 'type', cap: 65, y: 89, gap: 74, caps: true }, { text: 'block', cap: 65, y: 171, gap: 74 }]
  ] }]
}, input)

const pair = (input) => {
  const upper = ordinal(split(input.name).street).suffix ? numbered(input) : named(input)
  const second = input.name2?.trim()
  if (!second) return upper
  // An ordinal printed on the Punjabi plate is part of its own transcription.
  const [, digits, ending, rest] = /^(\d+)(st|nd|rd|th)\s+(.+)$/i.exec(second) ?? []
  const figure = lettering(digits ?? '', 'gothic-c', 111)
  const letters = lettering(ending ?? '', 'Arimo Medium', 72)
  const run = punjabi(rest ?? second, digits ? 133 : 135)
  const offsetText = digits ? figure.width + letters.width + 48 : 0
  const lower = plate(Math.max(910, offsetText + run.width + 78), 200, .2, green, 1)
  const start = (lower.width - run.width - offsetText) / 2
  put(lower, figure, start, 153, white)
  put(lower, letters, start + figure.width, 111, white)
  center(lower, run, digits ? 137 : 144, white, (lower.width + offsetText) / 2)
  const width = Math.max(upper.width, lower.width)
  return hung(offset(upper, (width - upper.width) / 2), offset(lower, (width - lower.width) / 2), 6)
}

// 1993 photograph. The street-name blade runs across the centre of a district ring.
const market = ({ name, block = '', name2 = '' }) => {
  const { street, type } = split(name)
  const { number, suffix } = ordinal(street)
  const main = lettering(number.toUpperCase(), 'guide-middle', 106)
  const ord = lettering(suffix.toUpperCase(), 'guide-middle', 43)
  const typeAndBlock = lettering([type.toUpperCase(), block].filter(String).join('   '), 'Arimo Medium', 42)
  const second = punjabi(name2, 80)
  const right = Math.max(second.width, typeAndBlock.width)
  const width = Math.max(940, main.width + ord.width + right + 216)
  const d = drawing(width, 200, .2, 248, 248)
  const mid = width / 2
  const purple = '#492845'
  const ring = `M${mid - 266} 348a266 266 0 1 0 532 0a266 266 0 1 0-532 0`
  path(d, ring, purple, 162)
  path(d, ring, '#efbf47', 148)
  curved(d, lettering('PUNJABI MARKET', 'Archivo Narrow', 65, .03), purple, 'market-en',
    `M${mid - 235} 348a235 235 0 0 1 470 0`, 590)
  curved(d, punjabi('ਪੰਜਾਬੀ ਮਾਰਕੀਟ', 101), purple, 'market-pa',
    `M${mid - 295} 348a295 295 0 0 0 590 0`, 610)
  rect(d, 0, 248, width, 200, 5, white)
  rect(d, 35, 258, width - 70, 180, 21, black)
  const x = (width - main.width - ord.width - 38 - right) / 2
  put(d, main, x, 402, white)
  put(d, ord, x + main.width, 340, white)
  const end = x + main.width + ord.width + 38 + right / 2
  center(d, second, 348, white, end)
  put(d, typeAndBlock, end, 408, white, 'center')
  return d
}

export const gurmukhiSigns = {
  'prince-george-numbered': numbered,
  'prince-george-punjabi': pair,
  'punjabi-market': market
}
