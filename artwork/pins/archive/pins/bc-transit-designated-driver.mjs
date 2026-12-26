import { TRANSIT, transitFlag } from './bc-transit-stacked.mjs'

const NIGHT = '#2b3338'
const WHITE = '#f6f6f3'
const SILVER = '#c9c8d3'
const GLASS = '#1d2527'
const LAMP = '#f7c331'

export default {
  id: 'bc-transit-designated-driver',
  title: 'BC Transit, Designated Driver', place: 'British Columbia',
  topic: 'transit',
  listings: ['407155112996'],
  kind: 'round', size: [300, 300], mm: 56, sizeFrom: 'ruler', ground: NIGHT,
  blurb: 'Bus 4704 comes out of the night, headlights blazing, to take everyone home.',
  about: [
    'Who is driving home tonight? BC Transit’s answer fills this button: a city bus, bound for Downtown, coming straight at you with its headlights on.',
    'The red sign at the foot shows a raised hand. Look at the lines of its palm and they turn into a cocktail glass.'
  ],
  details: [
    { part: 'Bus', label: 'Bus 4704', words: 'A silver and red coach with the glow of its cabin showing through the windshield.' },
    { part: 'Headlights', label: 'Headlights', words: 'White lamps and amber signals burn through the dark.' },
    { part: 'Slogan', label: 'Designated Driver.', words: 'Two tall white words, and a full stop that settles the matter.' },
    { part: 'Sign', label: 'The raised hand', words: 'A hand in a red stop sign refuses a drink, with the glass hidden in its palm.' }
  ],
  links: [TRANSIT],
  backing: {}, backSeen: true,
  draw(k) {
    const spot = (x, y, r, fill, ry = r) => k.e(x, y, r, ry, fill)
    const hand = 'M238 285V195Q240 166 262 165Q280 162 285 150Q300 130 322 130Q345 131 352 157Q385 160 400 193Q440 188 448 216V490L405 520H275L250 490L240 430L225 400L230 350L212 318L175 250Q170 224 195 222Q218 232 238 268Z'
    return [
      k.layer('Ground', k.p(k.rect(300, 300), NIGHT)),
      k.layer('Street', k.p('M-5 172H305V305H-5Z', '#23272d'), spot(262, 106, 12, '#30495f', 19), k.p('M238 158L250 150L276 146L300 150V166H276L240 172Z', '#d9ae35'), k.l('M262 184H285', '#d2492f', 4), k.l('M232 176L250 180M240 190L300 212M226 196L262 222', '#5d6d78', 1.6),
        k.l('M4 192L28 194M40 172L58 180M10 183L40 188M42 190H60', '#aeb6b8', 1.6), [[13, 157, 3], [33, 156, 5], [63, 157, 4], [76, 160, 3]].map(([x, y, r]) => spot(x, y, r, '#e89a62') + spot(x, y, r * 0.5, WHITE))),
      k.layer('Bus',
        spot(94, 99, 8, '#d9742a') + spot(212, 99, 8, '#d9742a') + spot(94, 99, 4, LAMP) + spot(212, 99, 4, LAMP), k.l('M84 114Q84 107 94 107', SILVER, 2.5), k.c(83, 116, 5, SILVER), k.p('M221 144L230 142L227 149L220 151Z', SILVER),
        k.p('M90 214V150Q91 112 98 103Q106 92 122 85Q152 78 184 85Q202 91 209 103Q215 112 216 150V214Z', SILVER),
        k.p('M118 84.500Q152 80 185 84.500L193 99Q152 95 111 99Z', '#26282b'), k.p('M117 87L134 86V96.500L115 97.500Z', LAMP), k.text('Downtown', { x: 163, y: 94.500, h: 7.5, w: 41, font: 'arimo-700', fill: LAMP }),
        k.p('M96 160V122Q98 105 112 104Q153 99 194 104Q208 105 210 122V160Z', GLASS), k.p('M133 110H172V143H133Z', '#a8983f'), k.p('M103 110L124 111L127 141L118 138Q108 126 103 110Z', '#a5cdbd'), k.p('M174 141L181 112H190L186 122Z', '#bfdccf'), k.l('M153 107V143M130 108V148M174 108V146', '#33392f', 2.2),
        k.p('M98 142H109Q115 144 118 153H98Z', '#9fa6b4'), k.l('M97 148H209', '#7f868c', 1.8), k.p('M139 160Q139 146 148 145Q148 138 153 138Q159 138 159 145Q168 146 168 160Z', '#2c2648'), k.l('M126 148L117 166M180 148L190 166', '#6f7478', 1.8),
        k.p('M90 160H216V173H90Z', '#43346f'), k.text('4704', { x: 154.500, y: 170.500, h: 7, w: 21, font: 'arimo-700', fill: WHITE }),
        k.p('M90 173H216V187H90Z', '#a7a2ad'), k.p('M129 176H142V185H129Z', '#5b5763'), k.p('M148 175H160L166 186H142Z', '#33313a', WHITE, 1), k.text('GM', { x: 154, y: 184, h: 5.500, font: 'arimo-700', fill: WHITE }),
        k.p('M90 187H216V211H90Z', '#a8382f'), k.p('M100 202H118V209H100Z', '#d9dad3'), k.p('M88 211H218V219H88Z', '#8d8790'), k.p('M92 219H214L208 229H98Z', '#4d2527')),
      k.layer('Headlights', [[92, 113, -1], [214, 193, 1]].map(([x, u]) => spot(x, 184, 19, '#d9702a', 21) + spot(x, 184, 13.500, LAMP, 16) + spot(u, 184, 18, '#bfe0e2', 15) + spot(u, 184, 12, '#f6fcf9', 10.500)), spot(153, 213, 18, '#8f97d6', 6.500), spot(153, 213, 10, '#eef0fb', 3.6)),
      k.layer('Slogan', k.text('Designated', { x: 47, y: 74, h: 29, w: 136, align: 'left', font: 'anton-400', fill: WHITE }), k.text('Driver.', { x: 190, y: 74, h: 29.500, w: 75, align: 'left', font: 'anton-400', fill: WHITE })),
      k.layer('Sign', k.move(90.130, 239.660, [
        k.p('M205 65H465L592 195V435L465 565H205L72 435V195Z', '#17181a', WHITE, 16), k.p('M218 95H452L562 207V423L452 533H218L105 423V207Z', '#dc2a1c'),
        k.p(hand, '#17181a', '#17181a', 66), k.p(hand, '#17181a', WHITE, 28), k.l('M285 280V170M345 280V170M400 280V205', WHITE, 24), k.l('M262 322H292L345 385L355 395M262 322L318 395V485L290 512M408 322L355 395L352 485L388 512M372 308L335 358', WHITE, 24), k.p('M328 385H345V490L358 508H315L328 490Z', '#17181a')
      ].join(''), 0.0749)),
      k.layer('BC Transit', k.text('BC', { x: 163, y: 261, h: 16.500, w: 32, align: 'left', font: 'arimo-700', fill: WHITE, stroke: WHITE, strokeWidth: 0.6 }), k.text('Transit', { x: 163, y: 279.500, h: 15.500, w: 64, align: 'left', font: 'arimo-700', fill: WHITE, stroke: WHITE, strokeWidth: 0.6 }), transitFlag(k, { x: 194.500, y: 236, w: 34, h: 26, red: WHITE, blue: WHITE, sun: NIGHT }))
    ]
  }
}
