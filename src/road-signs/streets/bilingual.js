import { black, white, center, drawing, fit, frame, hung, lettering, path, plate, put, rect, split } from './layout.js'
import { metroSong } from './lettering.js'
import { mark } from './icons/marks.js'

// In Vancouver's Chinatown the name reads left to right above the English line.
// The plaque steps in at each end. Some locations also have a separate red Silk Road tab.
const chinatown = ({ name, name2 = '', block = '' }) => {
  const parts = /\balley$/i.test(name) ? { street: name, type: '' } : split(name)
  const road = lettering(parts.street.toUpperCase(), 'gothic-b', 85, .1)
  const type = lettering(parts.type.toUpperCase(), 'gothic-c', 49)
  const number = lettering(String(block), 'gothic-c', 52)
  const top = metroSong(name2, 43)
  const w = Math.max(590, road.width + 2 * type.width + 144, top.width + 210, number.width + 190)
  const d = drawing(w, 258, .258)
  const plaque = `M68 6H${w - 68}Q${w - 66} 62 ${w - 6} 62V196Q${w - 66} 196 ${w - 68} 252H68Q66 196 6 196V62Q66 62 68 6Z`
  path(d, plaque, white, 11)
  path(d, plaque, '#1b1b20')
  center(d, top, 61, white)
  put(d, road, w / 2, 159, white, 'center')
  put(d, type, w - 39, 132, white, 'right')
  put(d, number, w / 2, 229, white, 'center')
  return d
}

const red = '#a82e25'
const cream = '#fff7df'
// Government Street has two vertical columns, read from the right. Keep the input in
// normal reading order, and position the glyphs instead of reversing the stored name.
const victoriaChinatown = ({ name, name2 = '', block = '' }) => {
  const { street } = split(name)
  const main = lettering(street, 'Tinos Bold', 96, -.02)
  const address = lettering(String(block), 'Arimo Medium', 21)
  const glyphs = Array.from(name2)
  const columns = Math.ceil(glyphs.length / 2)
  const start = 60 + 109 * columns
  const d = plate(Math.max(940, main.width + start + 64, address.width + 125), 260, .26, red, 17)
  frame(d, 7, cream, 4, 12)
  glyphs.forEach((ch, i) => center(d, metroSong(ch, 101), 105 + (i % 2) * 111, cream, start - 68 - Math.floor(i / 2) * 109))
  put(d, main, start, 166, cream)
  put(d, address, d.width - 65, 231, cream, 'right')
  return d
}

const fanTan = ({ name, name2 = '' }) => {
  const main = lettering(name, 'Tinos Bold', 88, .02)
  const top = metroSong(Array.from(name2).reverse().join(''), 79)
  const d = plate(Math.max(800, main.width + 142, top.width * 2 + 100), 265, .265, '#a43224', 1)
  frame(d, 9, cream, 5, 16)
  mark(d, 'fan-tan', d.width * .26, 72, d.width * .43, 97)
  center(d, top, 94, cream, d.width * .736)
  put(d, main, d.width / 2, 212, cream, 'center')
  return d
}

// The photograph of the corner in Duncan shows a shaped top on Station, where the
// word Shelh is raised. Government has a straight top and no small word or emblem.
const duncan = (crown) => ({ name, name2 = '', name3 = '', district = '' }) => {
  const parts = split(name)
  const street = lettering(parts.street, 'Overpass', 96, -.027)
  const type = lettering(parts.type, 'Overpass', 54)
  const local = lettering(name2, 'Noto Sans', 53, 0, .95)
  const raised = lettering(district, 'Noto Sans', 21)
  const meaning = lettering(name3 && `(${name3})`, 'Overpass', 53)
  const localWidth = local.width + (raised.width ? raised.width + 8 : 0) + (meaning.width ? meaning.width + 20 : 0)
  const w = Math.max(650, street.width + type.width + 106, localWidth + (crown ? 175 : 96))
  const cap = crown ? 54 : 0
  const d = drawing(w, 235, .235, cap)
  const top = crown ? `H${w / 2 - 128} Q${w / 2} -54 ${w / 2 + 128} 54` : ''
  path(d, `M0 ${cap}${top}H${w}v195l-26 40H26L0 ${cap + 195}Z`, '#f9f9f7')
  const left = (w - street.width - type.width - 14) / 2
  if (crown) mark(d, 'duncan', w / 2, 44, 154, 56)
  put(d, street, left, cap + 116, black)
  put(d, type, left + street.width + 14, cap + 71, black)
  const x = (w - localWidth) / 2 + (crown ? 25 : 0)
  if (crown) mark(d, 'cowichan', x - 39, cap + 168, 54)
  put(d, local, x, cap + 195, black)
  put(d, raised, x + local.width + 8, cap + 167, black)
  put(d, meaning, x + localWidth, cap + 195, black, 'right')
  return d
}

const ubcBlue = ({ name, name2 = '' }) => {
  const { street, type } = split(name)
  const road = lettering(street, 'gothic-c', 126)
  const suffix = lettering(type && type !== 'Way' ? `${type}.` : type, 'gothic-c', 53)
  const local = nsyilxcn(name2, 96, .87)
  const upper = plate(Math.max(750, road.width + suffix.width + 242), 200, .2, '#14559a', 0)
  mark(upper, 'ubc', 86, 100, 105, 148)
  put(upper, road, 166, 152, white)
  put(upper, suffix, upper.width - 36, 91, white, 'right')
  if (!name2) return upper
  const lower = plate(Math.max(upper.width - 82, local.width + 65), 166, .166, '#14559a', 0)
  put(lower, local, lower.width / 2, 123, white, 'center')
  return hung(upper, lower, 5)
}

// UBC's published list uses U+04D9 in four names. Give those runs the matching
// Cyrillic fallback already shipped by the kit, keeping the original code points.
const nsyilxcn = (value, cap, stretch) => {
  const run = lettering(value, 'Noto Sans', cap, 0, stretch)
  if (!value.includes('ә')) return run
  const [font] = lettering('ә', 'Overpass', cap).fonts
  return { ...run, fonts: [...run.fonts, font], family: `"${font.family}", ${run.family}` }
}

// All twelve published panels have the same proportions. The university writes Ave
// and Crt, but spells out Lane, Place and Road. Preserve the marks on the upper line.
const ubcOkanagan = ({ name, name2 = '', name3 = '' }) => {
  const { street, type, full } = split(name)
  const suffix = type === 'Ct' ? 'Crt' : type === 'Ave' ? 'Ave' : full
  const local = nsyilxcn(name2, 48, .89)
  const meaning = lettering(name3.toUpperCase(), 'Noto Sans', 14.4, .13)
  const road = lettering(street, 'Overpass', 76.5, -.022)
  const kind = lettering(suffix, 'Overpass', 40.8, -.036, .81)
  const d = plate(843, 300, .3, '#071e3e', 0)
  rect(d, 0, 0, d.width, 150, 0, '#5f7875')
  mark(d, 'ona', 691, 75, 253, 160)
  mark(d, 'ubc', 65, 220, 70, 96)
  put(d, fit(local, 775), 34, 83, white)
  put(d, fit(meaning, 775), 34, 130, '#c5cccb')
  const fitted = fit(road, 684 - kind.width - 25)
  const left = Math.min(814 - kind.width - 20 - fitted.width, Math.max(130, (843 - fitted.width) / 2))
  const right = Math.max(left + fitted.width + 20, 748 - kind.width / 2)
  put(d, fitted, left, 254, white)
  put(d, kind, Math.min(814 - kind.width, right), 217, white)
  return d
}

// At Riverside Park a torii fills the left end of the panel. The Japanese and
// English lines share an axis to its right. Keep UJI WAY in full.
const uji = ({ name, name2 = '' }) => {
  const english = lettering(name.toUpperCase(), 'Arimo', 72)
  const japanese = metroSong(name2, 80)
  const d = plate(Math.max(754, 344 + english.width, 344 + japanese.width), 232, .232, white, 6)
  rect(d, 13, 12, d.width - 26, 208, 23, '#006e60')
  mark(d, 'torii', 153, 113, 206, 143)
  const mid = (d.width + 253) / 2
  center(d, japanese, 89, white, mid)
  center(d, english, name2 ? 187 : 152, white, mid)
  return d
}

export const bilingual = {
  'kamloops-uji': uji,
  'vancouver-chinatown': chinatown,
  'victoria-chinatown': victoriaChinatown, 'victoria-fan-tan': fanTan,
  'duncan-station': duncan(true), 'duncan-government': duncan(false),
  'ubc-okanagan-former': ubcBlue, 'ubc-okanagan': ubcOkanagan
}
