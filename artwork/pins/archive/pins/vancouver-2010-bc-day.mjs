import { vancouver2010 } from './surrey-vancouver-2010.mjs'

const WHITE = '#f0f3f8'
const NAVY = '#1f3a80'
const GOLD = '#f0ae35'
const INK = '#17181d'
const SITE = 'public/identity-collected/northern-bc-travel-guides/bc-canada-sunrise-positive-2012.svg'

export default {
  id: 'vancouver-2010-bc-day',
  title: 'BC Day at Vancouver 2010',
  place: 'Vancouver',
  topic: 'games',
  listings: ['366894106001'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 253], mm: 32, sizeFrom: 'usual', ground: WHITE, when: '2010', maker: 'Artiss Aminco',
  blurb: 'February 14 was British Columbia’s day at the Winter Games.',
  about: [
    'On February 14, 2010, two days into the Winter Games, it was BC Day. The pin made for it puts the Games emblem and the province’s sunrise side by side.',
    'Blue peaks climb over the top, and the metal is cut along their ridge.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'Four layers of blue run from pale snowfields to a dark front ridge.' },
    { part: 'Games emblem', label: 'Vancouver 2010', words: 'The stone figure, the name and the rings of the Winter Games.' },
    { part: 'Province', label: 'British Columbia', words: 'The province’s sun and mountains, with Canada under a thin gold line.' },
    { part: 'Date', label: 'BC Day', words: 'The day itself is spelled out in open black capitals.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'On the BC mark identity', to: { view: 'gallery', logos: 'bc-mark' } }
  ],
  uses: [SITE],
  backing: { pattern: 'brushed', text: [{ lines: ['VANOC/COVAN', 'ARTISS AMINCO'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M0 238Q0 160 5 104Q10 72 24 50Q32 38 50 31Q66 27 76 20Q84 12 92 15L100 19L108 16L120 22L131 17L141 21L151 17L161 21L171 17L182 19Q188 6 196 4Q202 6 206 14L211 16L219 3Q225 -2 230 3L240 23L252 36Q264 60 276 88Q288 112 292 140Q300 190 300 240Q300 250 290 251Q150 256 12 250Q0 249 0 238Z',
  draw(k) {
    const mark = vancouver2010(k, { ink: INK, ring: NAVY })
    const s = 2.62
    const [ax, ay] = [212, 144]
    const place = (crop) => ({ crop, x: 162 + (crop[0] - 2.96) * s, y: 99 + (crop[1] - 2.64) * s, w: crop[2] * s, h: crop[3] * s })
    const rays = [-79, -66, -53, -39, -25, -11, 5, 19, 33, 47, 60, 73].map((turn) => { const at = (r, a) => { const t = (turn + a) * Math.PI / 180; return [ax + r * Math.sin(t), 139 - r * Math.cos(t)] }; return k.polygon(at(20, -3.4), at(36, 0), at(20, 3.4)) }).join('')
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Mountains',
        k.p('M0 0H300V110H284C281 94 272 87 258 87H40C22 87 12 94 6 104H0Z', '#d3e6f6'),
        k.p('M14 70L30 56L44 60L62 38L84 30L96 40L110 56L134 64L118 72L88 66L70 74L40 72L20 84Z', '#8dc0ea'),
        k.p('M126 68L148 60L166 40L182 34L190 14L198 6L208 16L204 28L196 36L186 42L176 56L150 66Z', '#4f9ddd'),
        k.p('M4 110L14 82L30 76L44 80L66 70L88 74L104 76L124 68L150 64L172 54L188 50L196 52L202 58L212 36L218 44L224 30L232 42L238 36L248 46L256 40L280 90L290 112H284C281 94 272 87 258 87H40C22 87 12 94 6 104Z', '#2b78c4'),
        k.p('M176 74L196 62L202 58L212 36L218 44L224 30L232 42L238 36L248 46L256 40L278 84Q268 87 258 87H168Z', '#1d57a2')),
      k.layer('Panel', k.p('M3 116C6 96 20 87 40 87H258C272 87 284 94 288 112C294 144 298 200 298 238Q298 249 288 249Q150 254 14 248Q2 247 2 238Z', WHITE)),
      k.layer('Games emblem', `<g transform="translate(-7 83) scale(0.63 0.66)">${k.move(0, 0, mark.figure)}</g>`, k.text('vancouver 2010', { x: 73, y: 183, h: 8.500, w: 88, font: 'nunito-700', fill: INK }),
        [[58, 194], [73, 194], [88, 194], [65.500, 201], [80.500, 201]].map(([x, y]) => k.c(x, y, 6.800, 'none', NAVY, 1.400)).join('')),
      k.layer('Divider', k.p(k.rect(2.400, 112, 0, 144, 95), INK)),
      k.layer('Province',
        k.p(`M174 140A39 39 0 1 1 250 140L242 142H182Z`, GOLD), k.p('M191 141A21 21 0 0 1 233 141Z', WHITE), k.p(rays, WHITE),
        k.p('M174 130L183 125L191 129L200 136L212 126L222 134L228 131L236 126L250 129Q252 140 250 146Q242 151 228 151C210 150 194 142 175 145Q173 137 174 130Z', NAVY),
        k.reuse(SITE, { ...place([2.96, 23.2, 38.28, 21.8]), colours: { '#0019c4': NAVY, '#ffb200': GOLD } })),
      k.layer('Date', k.text('BC DAY - 14 FEB 2010', { x: 148, y: 239, h: 16.500, w: 218, font: 'saira-500', fill: INK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 3))
    ]
  }
}
