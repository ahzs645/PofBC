import { head } from '../shared/mr-pg.mjs'

const BLUE = '#1b6db3'
const GREEN = '#1c7440'
const LOG = '#1b1713'
const WHITE = '#eef0ec'
const RED = '#74141f'
const DISC = [171.5, 135.5, 128.5]

export default {
  id: 'prince-george-5th-ave-bowl',
  title: 'Mr. PG at the 5th Ave. Bowl',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['385638943340'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 270], mm: 28, sizeFrom: 'ruler', ground: BLUE, maker: 'Kelbert Trophies Ltd., Vancouver',
  blurb: 'Mr. PG waves from a blue disc beside a bowling pin, for the 5th Ave. Bowl.',
  about: ['A white bowling pin leans on a big blue ball in this pin from Prince George’s 5th Ave. Bowl.', 'Inside the ball stands Mr. PG, the city’s man of logs, with one boot on a stump, an axe by his knee and a map of British Columbia at his shoulder.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'His arms and legs are black squared logs, flecked with gold like bark.' },
    { part: 'British Columbia', label: 'The map', words: 'The province is drawn in green with Vancouver Island beside it and the city’s name across the middle.' },
    { part: 'Bowling pin', label: 'Bowling pin', words: 'The bowling pin breaks past the edge of the disc, so the outline of the badge says what it is for.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin', text: [{ lines: ['KELBERT', 'TROPHIES LTD.', 'VANCOUVER'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M44 0Q31 0 27 10Q23 28 29 48Q36 64 35 82Q34 92 29 101Q13 143 13 182L2 184Q0 184 0 186V214Q0 216 2 216.500L16 218.500L34 267Q35 270 38 270H81Q84 270 85 267L95 238.700A128.500 128.500 0 1 0 72 54.200Q63 38 65 20Q62 0 44 0Z',
  draw(k) {
    const log = (d, w = 2.8) => k.p(d, LOG, k.metal, w)
    const grain = (d, dash = '') => k.p(d, 'none', k.metal, 1.6).replace('/>', dash ? ` stroke-dasharray="${dash}"/>` : '/>')
    const map = (words, x, y, h, w) => k.text(words, { x, y, h, w, turn: -25, font: 'arimo-700', fill: k.metal })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Bowling pin', k.p('M30 72H70V95H28Z', RED, k.metal, 3), k.p('M-4 184L55 179L75 210L-4 216.500Z', RED, k.metal, 3)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7)),
      k.layer('Disc', k.c(...DISC, BLUE, k.metal, 4)),
      k.layer('Name', ...[['5TH.', -43], ['AVE.', 0], ['BOWL', 41]].map(([words, at]) => k.arcText(words, { cx: DISC[0], cy: DISC[1], r: 107, h: 12, at, font: 'jost-700', track: 0.14, fill: k.metal }))),
      k.layer('British Columbia',
        k.p('M79 84L144 94.500V157L149 166L152 177L164 199L108 190.500L104 180L98 168L93 160L87 152L88 143L95 133L93 126L88 118V107L84 97Z', GREEN, k.metal, 3),
        k.p('M86 171Q92 168 96.500 174L96 180L104 194Q104.500 200 100 198Q95 193 92 183Z', GREEN, k.metal, 2.6),
        map('PRINCE', 117.5, 138.5, 10.5, 45), map('GEORGE', 118.5, 154.5, 10.5, 50), map('B.C.', 126, 173.5, 10, 26)),
      k.layer('Stump', log('M164 212Q180 221 197 212L201 231L208 243L196 239L189 243.500L182 236L173 245L168 237L154 244L162 231Z'), log('M162 212L178 202Q196 200 197.500 209Q194 218 180 217.500Q168 217 162 212Z')),
      k.layer('Mr. PG',
        log('M206 143H213L235 175L229 180Z'), k.p('M216 183L227 181.500L236 175L238.500 167L247.500 187Q232 184 228 199.500Z', WHITE, k.metal, 2.8),
        log('M191 142H209L217.500 215L231.500 215.500L233 226L206 229Z'), grain('M197 146L207 220L230 221'), grain('M203.500 146L212.500 214', '5 4'),
        log('M172 141H193L161 165L190 200L174 202L148 157.500Z'), log('M162 211L176 201.500L190 199.500L168 215Z', 2.4), grain('M185 145L155 163L182 200'), grain('M172 147L155 157.500M154 162L172 190', '6 4'),
        log('M119 37L131 32.500L137.500 37L133 48L149 75.500L174 87V99L139 84L127 49Z'), grain('M127 49L133 48M131 50L144 79L173 93'), grain('M136 55L147 77L172 90', '5 5'),
        log('M203 86L211 82L235 113L209 139.500V130L222 113L206 97Z'), grain('M209 88L229 113L210 134'),
        log('M172 88L178 80L203 78.500L210 84L199 88.500Z'), log('M199 88.500L210 84V140L198 143.500Z'), log('M172 88H199L198 143.500H172Z'), grain('M176 92V140M194.500 92V140', '6 5'), grain('M204.500 90V138', '8 6'),
        k.text('P', { x: 185.5, y: 115, h: 19, font: 'arimo-700', fill: k.metal }), k.text('G', { x: 185.5, y: 138, h: 17, font: 'arimo-700', fill: k.metal }),
        k.move(139.3, 41.500, head(k, { face: WHITE, cap: LOG, ink: LOG, nose: LOG, w: 4.4 }), 0.56, 0.5))
    ]
  }
}
