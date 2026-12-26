import { gamesLeaf, gamesLink } from './canada-games-2015-canfor-goalie.mjs'

const EMBLEM = 'public/identity-collected/northern-bc-travel-guides/lheidli-tenneh-2015.svg'
// The source's numbers run to seven places; three are finer than the pin can show.
const short = (markup) => markup.replace(/ stroke="none"/g, '').replace(/(\.\d{3})\d+/g, '$1')
const [WHITE, RED, BLACK] = ['#ffffff', '#b01c3a', '#1c1417']

export default {
  id: 'lheidli-tenneh-canada-winter-games-2015',
  title: 'Lheidli T’enneh, Official Host First Nation', place: 'Prince George',
  topic: 'prince-george',
  listings: ['401832781062'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [257.5, 300], mm: 27, sizeFrom: 'usual', ground: WHITE, when: '2015',
  blurb: 'The Lheidli T’enneh emblem spreads its wings as host of the 2015 Canada Winter Games.',
  about: [
    'Lheidli T’enneh was the Official Host First Nation of the 2015 Canada Winter Games in Prince George, and says so here in red.',
    'The Nation’s own emblem fills the pin. The metal is cut to follow the sweep of the wings, then steps out to a square plate for the words.'
  ],
  details: [
    { part: 'Emblem', label: 'The Lheidli T’enneh emblem', words: 'Red tipped wings meet in a point over the head, and the tail fans out below.' },
    { part: 'Leaf', label: 'The Games leaf', words: 'The maple leaf of the Canada Games turns in its ring beside the tail.' },
    { part: 'Lettering', label: 'Official Host First Nation', words: 'The Nation’s name comes first, in its own lettering, with its part in the Games underneath.' }
  ],
  uses: [EMBLEM],
  links: [
    { label: 'Lheidli T’enneh identity', to: { view: 'gallery', logos: 'collected-lheidli-tenneh' } }, gamesLink,
    { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }
  ],
  cut: 'M125 0C172 0 212 28 228 74C237 100 238 122 232 141Q229 148 236 151C254 158 262 178 255 196Q251 203 247 207Q244 210 244 215V289Q244 300 233 300H12Q0 300 0 289V219Q0 208 11 208H49Q53 208 53 204V200Q53 197 56 194L76 173Q84 163 77 162C52 163 24 152 14 135C6 112 9 82 25 55C44 22 82 0 125 0Z',
  draw(k) {
    const words = { font: 'libre-franklin-500', align: 'left' }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Emblem', short(k.reuse(EMBLEM, { crop: [14.07, 4.58, 28.4, 28.41], x: 16, y: 3.200, w: 217.500 }))),
      k.layer('Leaf', gamesLeaf(k, { x: 188.500, y: 155.500, s: 0.265, red: RED, edge: WHITE, ring: BLACK })),
      k.layer('Lettering', k.reuse(EMBLEM, { crop: [4.717, 34, 46.757, 5.064], x: 11, y: 230.800, w: 220 }),
        k.text('OFFICIAL HOST FIRST NATION', { x: 12, y: 270, h: 11, w: 219, ...words, fill: RED, stroke: RED, strokeWidth: 0.7 }),
        k.text('2015 CANADA WINTER GAMES', { x: 11, y: 288, h: 10.500, w: 219, ...words, fill: BLACK, stroke: BLACK, strokeWidth: 0.7 }))
    ]
  }
}
