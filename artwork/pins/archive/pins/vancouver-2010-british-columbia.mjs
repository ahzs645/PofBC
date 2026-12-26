const WHITE = '#f3f4f6'
const INK = '#1c1419'
const NAVY = '#2b3596'
const GOLD = '#f5ab22'
const ID = 'vancouver-2010-british-columbia'
const SITE = 'public/identity-collected/northern-bc-travel-guides/bc-canada-sunrise-positive-2012.svg'

/** The five stones of the 2010 Winter Games figure, on this button's own units. */
export const stones = {
  head: 'M68.5 14.8Q75 14.4 80.5 15Q82.2 15.3 82 17.5L81.5 24.6L73.5 25.7L81 28.1L80.6 30.5Q80.2 32 78.5 32Q72 32.2 67.5 31.3Q66 31 65.8 29Q65 22 66 16.2Q66.3 14.9 68.5 14.8Z',
  arms: 'M34 35.6Q76 35.4 117 37.8Q121 38.2 123 42Q125 46.7 121.8 47.3Q72 48.2 24 47.1Q21.8 46.8 23 44.8Q27 38.5 31 36.4Q32.3 35.7 34 35.6Z',
  body: 'M54.5 52.8Q72 51.6 90 52.4Q92 52.5 92.7 54.3Q95.5 62 96.3 71Q96.4 73 94.5 73.3Q74 75.5 53 75.6Q51.2 75.5 50.9 74Q49.5 64 51.4 55.2Q52 53 54.5 52.8Z',
  left: 'M59.5 78.6Q63 77.8 66.5 78.1Q68.2 78.3 68.4 80Q70 96 69.3 111.5Q69.2 113.6 67.3 113.8Q58 114.8 49.3 113.4Q47.8 113 48.2 111.3L57 80.6Q57.5 79.1 59.5 78.6Z',
  right: 'M76.5 79.6Q84 78.8 91.5 79.2Q93.3 79.3 94.2 81Q100.5 95 104.6 110.5Q104.8 112.2 103 112.6Q91 114 78.5 113.3Q76.3 113 75.9 111Q73.6 96 74.6 81.5Q74.9 79.8 76.5 79.6Z'
}
// The name in its own soft lower case, letter by letter, at 28/3 times the button's units, from y = 112.
const ring = (x, y, rx, ry, a, b) => `M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}ZM${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`
const LETTERS = [
  'M90 139H105L129 205L152 139H167L135 226Q129 229 123 226Z',
  'M184 156L189 143Q202 137 217 137Q247 138 247 166V205Q247 216 249 225H235L232 215Q222 227 205 227Q176 226 176 201Q176 176 216 174L232 173V164Q231 149 214 149Q200 149 189 157ZM232 184L216 185Q191 187 191 201Q192 215 207 215Q222 214 232 202Z',
  'M272 139H286L290 151Q303 137 322 137Q350 138 350 167V225H335V169Q334 151 318 151Q302 152 289 165V225H273Z',
  'M444 140L441 154Q432 150 421 150Q389 152 388 182Q389 213 421 214Q434 213 443 208L446 221Q433 227 417 227Q372 225 371 182Q373 139 419 137Q434 137 444 140Z',
  ring(506, 182, 46, 45, 30, 32.5),
  'M575 140H591V197Q592 213 606 213Q621 212 634 199V140H650V207Q650 217 652 225H637L633 213Q620 227 603 227Q575 226 575 198Z',
  'M669 139H684L708 205L731 139H746L714 226Q708 229 702 226Z',
  'M753 183Q755 138 795 137Q833 139 833 184V187H769Q771 213 800 214Q815 213 827 208L829 220Q815 227 797 227Q754 225 753 183ZM769 175H817Q815 150 795 149Q773 150 769 175Z',
  'M854 140H868L871 155Q882 138 900 137H911L907 152Q889 150 877 163Q871 170 871 179V225H855Z',
  'M975 156L981 143Q995 136 1010 136Q1042 137 1043 161Q1042 179 1019 198L1000 213H1047L1046 227H974V215Q995 200 1011 183Q1026 170 1026 160Q1025 149 1007 149Q991 150 979 159Z',
  ring(1115.5, 182, 46.5, 46, 30, 33),
  'M1175 151L1206 137H1217V228H1201V156L1178 162Z',
  ring(1292, 183, 46.5, 46, 30, 33)
].join('')
export const STONE_COLOURS = { head: '#3f9e2c', arms: NAVY, body: '#5f92d1', left: '#e52f30', right: '#f7a512' }

/**
 * The emblem of the 2010 Winter Games: figure, name and rings, 135 wide and 165 tall at scale 1, with
 * the middle of the rings at `x` and the top of the head at `y`. `line` is raised metal round each
 * stone, `width` its width on the pin. `rings` is one colour, `ringWidth` 1.9 as printed, and some
 * pins draw them at a smaller `ringSize`. `bold` thickens the name, in the pin's units.
 */
export function games2010(k, { x, y, s = 1, sy = s, colours = STONE_COLOURS, line, width = 2, ink = INK, rings = ink, ringWidth = 1.9, ringSize = 1, bold = 0 }) {
  const put = (markup) => k.move(x - 76.2 * s, y - 14.6 * sy, markup, s, sy)
  const mean = Math.sqrt(s * sy)
  return {
    figure: put(Object.entries(stones).map(([name, d]) => k.p(d, colours[name], line, line ? +(width / mean).toFixed(2) : undefined)).join('')),
    name: put(k.p(k.shift(LETTERS, { scale: 3 / 28, y: 112 }), ink, bold ? ink : undefined, bold ? +(bold / mean).toFixed(2) : undefined)),
    rings: put([[49.4, 159.6], [76.2, 159.6], [103, 159.6], [62.8, 168.5], [89.6, 168.5]].map(([a, b]) => k.c(76.2 + (a - 76.2) * ringSize, 148 + (b - 148) * ringSize, 10.7 * ringSize, 'none', rings, ringWidth)).join(''))
  }
}

/** British Columbia's sun and mountains, 86 wide at scale 1, its box from x, y. */
export function sunrise(k, { x, y, s = 1, blue = NAVY, gold = GOLD, white = WHITE, pale = '#fad79a' }) {
  const at = (r, a) => [229.5 + r * Math.sin(a * Math.PI / 180), 90 - r * Math.cos(a * Math.PI / 180)]
  const beams = [-66, -44, -22, 0, 22, 44, 66].map((a) => k.polygon(at(20, a - 4), at(43.2, a - 3), at(43.2, a), at(43.2, a + 3), at(20, a + 4))).join('')
  const needles = [-55, -33, -11, 11, 33, 55].map((a) => k.polygon(at(20, a - 3.5), at(39.5, a), at(20, a + 3.5))).join('')
  return k.move(x - 186.3 * s, y - 46.8 * s,
    k.p('M187.25 81A43.2 43.2 0 0 1 271.75 81Z', gold) + k.p(beams, pale) + k.p(needles, white) + k.c(229.5, 90, 22.5, white) +
    k.p('M187.6 81.3L196.3 76.2L201.2 79.6L204.8 78.2L208.4 82L216.6 88.2L229.6 80.2L235 84L239 84.8L243 87.6L254 80.5L259 82L265.8 76.8L271.2 81Q272.6 88 272.5 92L272 98.5Q262 104 251 105.2Q238 106 225 102Q205 96.5 187.3 98.2Q185.9 89 187.6 81.3Z', blue), s)
}

export default {
  id: ID,
  title: 'Vancouver 2010 and British Columbia',
  place: 'British Columbia',
  topic: 'games',
  listings: ['137978448192'],
  kind: 'square',
  size: [300, 194], mm: 67, sizeFrom: 'ruler', ground: WHITE, when: '2010',
  blurb: 'The host city’s Games and the host province, side by side on one white button.',
  about: [
    'On the left is the emblem of the 2010 Winter Games, a figure of five coloured stones with its arms held wide. On the right is the province’s sun rising over blue mountains.',
    'A thin line keeps the two apart, and everything around them is left white, so both read from across a room.'
  ],
  details: [
    { part: 'Figure', label: 'The stone figure', words: 'Green, navy, sky blue, red and gold, one colour to a stone. A small notch in the green one gives the head a mouth.' },
    { part: 'Vancouver 2010', label: 'Vancouver 2010', words: 'The name is all lower case, and the numerals sit no taller than the letters.' },
    { part: 'Rings', label: 'The rings', words: 'The five Olympic rings are linked in plain black.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'Gold rays fan out behind the peaks, over the province’s name and a thin gold rule.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'On the BC mark identity', to: { view: 'gallery', logos: 'bc-mark' } }
  ],
  uses: [SITE],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  cut: 'M26 0H274Q300 0 300 26V168Q300 194 274 194H26Q0 194 0 168V26Q0 0 26 0Z',
  draw(k) {
    const mark = games2010(k, { x: 76.2, y: 14.6 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Figure', mark.figure), k.layer('Vancouver 2010', mark.name), k.layer('Rings', mark.rings),
      k.layer('Divider', k.p(k.rect(1.2, 173, 0, 156, 10), INK)),
      k.layer('British Columbia', sunrise(k, { x: 186.3, y: 46.8 }),
        k.reuse(SITE, { crop: [2.96, 23.4, 38.28, 12.2], x: 173.8, y: 107.7, w: 112.2, h: 35.7, colours: { '#0019c4': NAVY } }),
        k.p(k.rect(85.5, 1.1, 0, 187, 148.6), '#dfa23a'))
    ]
  }
}
