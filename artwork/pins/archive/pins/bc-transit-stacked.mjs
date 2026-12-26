const BLUE = '#17186b'
const RED = '#8f1f22'
const YELLOW = '#e3bb22'
const WHITE = '#eceef1'

// The province's waving flag as BC Transit used it, in the units of the stacked pin.
export const FLAG_EDGE = 'M160 27L172 18Q190 7 203 9Q209 11 211 21L214 26L222 17Q240 3 255 3Q261 5 262 14L264 18L275 10Q285 3 296 2L288 87Q286 91 278 94L250 105.500Q243 107 241 102L238 94Q236 92 231 94Q215 104 205 113Q197 115 194 108L192 97Q185 95 178 99L151 118Z'
const PIECES = {
  red: ['M164 34Q166 26 178 26Q196 29 202 40Q188 33 164 34Z', 'M160 60Q180 49 203 50L202 61Q182 61 157 74Z', 'M226 22L238 14H241L238 37L234 33L230 37L225 36Z', 'M269 24L291 12L262 47L257 43Z', 'M254 58L287 47L284 57.500L255 67.500Z'],
  blue: ['M182 21Q195 14 207 16Q210 24 214 29L219 31V40L209 47Q207 36 200 29Q192 23 182 21Z', 'M163 40Q177 39 193 43Q178 47 161 54Z', 'M246 10H259Q262 14 261 22L266 26L255 37L243 36Z', 'M293.500 20L292 36L267 45Z',
    'M156 79Q180 66 199 66Q201 76 205 77Q215 75 232 63Q244 57 248 59Q249 72 254 72L283 62L282 74L255 85Q249 84 247 73Q240 71 230 77Q214 89 205 90Q199 89 198 79Q182 79 154 95Z',
    'M153 99Q178 84 195 84Q197 94 205 95Q217 92 232 81Q240 76 244 78Q247 90 253 90L281 80L279 88L251 100Q245 101 243 92Q238 88 228 94L207 107Q199 110 196 104Q195 93 191 91Q178 93 152 113Z'],
  sun: ['M208 52L219 46L224 41L232 42L240 41L249 44L250 52Q230 58 206 74Q206 60 208 52Z']
}
/** The flag in a box, `upright` when its pole stands straight. `edge` is what shows between the colours. */
export function transitFlag(k, { x, y, w, h, red = RED, blue = BLUE, sun = YELLOW, edge, line, width = 3, upright = false }) {
  const lean = upright ? 0.095 : 0
  const s = w / (upright ? 134 : 145)
  const t = h / 116
  const at = [s, 0, lean * s, t, x - (upright ? 162.200 : 151) * s, y - 2 * t].map((v) => +v.toFixed(4)).join(' ')
  const colour = { red, blue, sun }
  return `<g transform="matrix(${at})">${edge ? k.p(FLAG_EDGE, edge, line, width) : ''}${Object.entries(PIECES).map(([name, all]) => k.p(all.join(''), colour[name])).join('')}</g>`
}
export const TRANSIT = { label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }

export default {
  id: 'bc-transit-stacked',
  title: 'BC Transit, the flag and the name', place: 'British Columbia',
  topic: 'transit',
  listings: ['257666290047'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 206], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'BC Transit’s name in deep blue, with the provincial flag waving over the edge of the pin.',
  about: [
    'BC Transit’s mark paired plain blue letters with a waving provincial flag. On this pin the two are stacked into a block, and the flag has slipped its frame.',
    'Its top edge ripples along the outline of the pin, so the wind in the flag can be felt with a fingertip.'
  ],
  details: [
    { part: 'Flag', label: 'The waving flag', words: 'The Union Jack, the setting sun and the waves of British Columbia’s flag, broken into small cells of enamel.' },
    { part: 'BC', label: 'BC', words: 'The two initials nearly touch, each walled in silver.' },
    { part: 'Transit', label: 'Transit', words: 'The word fills the pin from side to side.' }
  ],
  links: [TRANSIT],
  backing: { pattern: 'pebbled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M4 24L160 24.500L172 15Q190 4 205 6Q212 8 214 17L216 22L222 14Q240 1 257 0Q264 2 265 11L267 14L275 7Q285 0 297 0Q300 0 300 4L291 203Q291 206 288 206H4Q0 206 0 202V28Q0 24 4 24Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 13)),
      k.layer('Flag', transitFlag(k, { x: 151, y: 2, w: 145, h: 116, edge: k.metal, line: k.metal, width: 5 })),
      k.layer('BC', k.text('B', { x: 45, y: 116, h: 75, w: 60, font: 'arimo-700', fill: BLUE, stroke: k.metal, strokeWidth: 7 }), k.text('C', { x: 114, y: 116, h: 75, w: 65, font: 'arimo-700', fill: BLUE, stroke: k.metal, strokeWidth: 7 })),
      k.layer('Transit', k.text('Transit', { x: 147, y: 196, h: 66, w: 270, font: 'arimo-700', fill: BLUE, stroke: k.metal, strokeWidth: 6.500 }))
    ]
  }
}
