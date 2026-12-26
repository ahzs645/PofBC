const CREAM = '#ebe1ca'
const TEAL = '#1b8270'
const PURPLE = '#5a53b4'
const BLUE = '#2f62b0'
const BLACK = '#17161b'
const WHITE = '#f6f3ee'
const SITE = 'public/identity-recovered/municipalities/golden/golden-annual-report-2017.svg'

export default {
  id: 'golden-50-years-2007',
  title: 'Town of Golden, 1957 to 2007', place: 'Golden',
  topic: 'towns',
  listings: ['880023202869'],
  kind: 'enamel', enamel: 'printed', metal: 'brass',
  size: [297, 300], mm: 28, sizeFrom: 'usual', ground: BLACK, when: '2007',
  blurb: 'Golden turned fifty in 2007 and tied a ribbon round its town mark.',
  about: ['The Town of Golden put its own mark on this anniversary pin: green peaks, a winding blue river and the slogan “Kicking Horse Country”.', 'The diamond frame looks like a mountain highway sign, and the ribbon that wraps round it carries fifty years of dates.'],
  details: [
    { part: 'Mark', label: 'Peaks and river', words: 'Three ranges in paler and paler green stand over a river that swings toward you.' },
    { part: 'Name', label: 'Town of Golden', words: 'The name is in open roman capitals, with the slogan handwritten below.' },
    { part: 'Ribbon', label: '1957 to 2007', words: 'The cream ribbon waves across the diamond, with blue tails and a black shadow.' }
  ],
  uses: [SITE],
  links: [{ label: 'Golden identity', to: { view: 'gallery', logos: 'collected-municipality-golden' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M149 0L297 145L227 217Q231 226 238 234Q264 235 286 224Q290 228 283 236L275 252L286 270Q281 282 268 287Q246 293 224 288Q214 272 184 263L149 300L128 280Q112 290 90 290Q74 288 66 279Q48 276 36 282L18 300Q12 298 15 290L20 270L10 254L14 238Q28 220 64 218L66 211L0 145Z',
  draw(k) {
    const diamond = (n) => k.polygon([149, n], [297 - n, 145], [149, 298 - n], [n, 145])
    const front = 'M66 220Q84 236 107 233C130 229 150 217 177 217C202 217 220 226 232 236L225 279C212 264 194 253 174 253C146 253 130 278 100 279C82 279 72 270 66 262Z'
    const tails = 'M66 221Q24 220 17 238L28 249L20 272Q40 258 66 261ZM232 237Q264 237 284 225L272 252L284 270Q262 283 225 279Z'
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Diamond', k.p(k.polygon([149, -2], [299, 145], [149, 302], [-2, 145]), PURPLE), k.p(diamond(5), WHITE), k.p(diamond(10.500), TEAL), k.p(diamond(23.500), CREAM)),
      k.layer('Mark', k.reuse(SITE, { crop: [250, 39.4, 110, 77], x: 89, y: 63, w: 128, h: 95 })),
      k.layer('Name', k.reuse(SITE, { crop: [264, 118.500, 81, 6.500], x: 99, y: 161, w: 93, h: 7, all: BLACK }), k.reuse(SITE, { crop: [225.9, 126, 160.1, 28], x: 66.500, y: 169.800, w: 156, h: 27.200, all: BLACK }), k.reuse(SITE, { crop: [255, 150.500, 95.800, 13], x: 95, y: 194, w: 94.500, h: 13, all: BLACK })),
      k.layer('Ribbon', k.p(k.shift(front + tails, { x: -3, y: 10 }), BLACK, BLACK, 4), k.p(tails, BLUE, BLACK, 2), k.p(front, WHITE, BLACK, 7), k.p(front, WHITE, '#8c9cc8', 4), k.p(front, WHITE),
        k.pathText('1957 ~ 2007', { along: 'M76 265C102 273 132 249 168 245.500C190 244 204 249 214 255', h: 23, w: 135, font: 'tinos-700', fill: BLACK }))
    ]
  }
}
