import { crown } from './bc-rail-police-shield.mjs'

const BLACK = '#17181c'
// The wreath's leaves on each side: degrees from the top, and size.
const LEAVES = [[100, 0.95], [86, 1], [72, 1], [58, 1], [44, 0.95], [32, 0.8]]

export default {
  id: 'bc-rail-police-crest',
  title: 'BC Rail Police badge', place: 'British Columbia',
  topic: 'transit',
  listings: ['386714746595'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [232, 300], mm: 15, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'The full police badge in black and silver, barely as tall as a thumbnail.',
  about: [
    'BC Rail’s police wore a proper constabulary badge, and this pin shrinks it to the size of a thumbnail. A crown stands over a wreath, a ring and a scroll.',
    'In place of a coat of arms, the ring holds a dogwood flower. The railway had long used the province’s blossom as its emblem.'
  ],
  details: [
    { part: 'Crown', label: 'The crown', words: 'The royal crown sits right on top of the ring, pearls and all.' },
    { part: 'Dogwood', label: 'The dogwood', words: 'Five petals with a dark heart, and five small leaves showing between them.' },
    { part: 'Wreath', label: 'The wreath', words: 'Leaves climb both sides of the ring to the foot of the crown.' },
    { part: 'Scroll', label: 'POLICE', words: 'The scroll wraps under the badge with its ends folded back.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }, { label: 'BC Rail Police patch', to: { view: 'patches', patch: 'BCR-police-arch' } }],
  cut: 'M116 0Q122 0 125 4L129 9V15L127 19Q136 16 147 17Q171 20 173 44Q173 54 167 64L163 86Q187 96 204 122Q225 152 222 190L230 194Q232 196 232 200V246Q232 250 228 250H207V268Q165 300 116 300Q67 300 25 268V250H4Q0 250 0 246V200Q0 196 2 194L10 190Q7 152 28 122Q45 96 69 86L65 64Q59 54 59 44Q61 20 85 17Q96 16 105 19L103 15V9L107 4Q110 0 116 0Z',
  draw(k) {
    const m = k.metal
    const [cx, cy] = [116, 178]
    const petal = 'M0 -8Q-13 -14 -15 -27Q-9 -34 0 -31Q9 -34 15 -27Q13 -14 0 -8Z'
    const both = (d, fill, w) => k.p(d, fill, m, w) + `<g transform="matrix(-1 0 0 1 232 0)">${k.p(d, fill, m, w)}</g>`
    const leaf = (a, s) => [-1, 1].map((side) => k.move(cx + side * 90.500 * Math.sin(a * Math.PI / 180), cy - 90.500 * Math.cos(a * Math.PI / 180),
      k.rot(a - 90, 0, 0, k.p('M-3 10Q-12 2 -7 -13Q1 -6 -3 10ZM3 11Q10 6 9 -9Q2 -3 3 11Z', BLACK, m, 2.4)), side * s, s))
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6)),
      k.layer('Wreath', LEAVES.map(([a, s]) => leaf(a, s))),
      k.layer('Ring', k.c(cx, cy, 77, BLACK, m, 3.5), k.c(cx, cy, 48, 'none', m, 3.5), k.e(57, 178, 3, 5.500, m), k.e(175, 178, 3, 5.500, m)),
      k.layer('BC Rail', k.arcText('B C', { cx, cy, r: 54, h: 16.500, at: 0, font: 'michroma-400', fill: m, stroke: m, strokeWidth: 1.2 }), k.arcText('RAIL', { cx, cy, r: 70, h: 15.500, inside: true, span: 72, font: 'michroma-400', fill: m, stroke: m, strokeWidth: 1.2 })),
      k.layer('Dogwood', k.repeat(5, (i) => k.move(cx, cy, k.rot(36 + i * 72, 0, 0, k.p('M0 -20L-9 -33L-4 -36L0 -43L4 -36L9 -33Z', m, BLACK, 1.5)))), k.repeat(5, (i) => k.move(cx, cy, k.rot(i * 72, 0, 0, k.p(petal, m, BLACK, 1.8)))),
        k.c(cx, cy, 11, BLACK), k.repeat(20, (i) => k.move(cx, cy, k.rot(i * 18, 0, 0, k.l('M0 -13V-17.500', BLACK, 1.5))))),
      k.layer('Scroll', both('M228 204Q218 201 207 206L190 213Q183 226 178 236L206 246H228Z', BLACK, 3), both('M214 246V212Q214 206 219 207', 'none', 2.6),
        k.p('M26 238Q66 262 116 262Q166 262 206 238V267Q166 295 116 295Q66 295 26 267Z', BLACK, m, 3.5),
        k.pathText('POLICE', { along: 'M44 274Q80 289 116 289Q152 289 188 274', h: 16.500, w: 136, font: 'michroma-400', fill: m, stroke: m, strokeWidth: 1.4 })),
      k.layer('Crown', crown(k, { x: 116, y: 101, w: 110, sy: 1.06, fill: BLACK, velvet: BLACK, line: 20 }))
    ]
  }
}
