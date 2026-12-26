const BLUE = '#4a90d9'
const GREEN = '#127a33'
const PLUM = '#6d2140'
const PURPLE = '#62479b'
const NAVY = '#1c2f8f'
const WHITE = '#f0efec'
const CENTRE = [83, 82]

/** Points on the snowflake: `u` out along an arm and `v` across it. */
const on = (arm, points) => points.map(([u, v]) => {
  const a = (60 * arm - 16.5) * Math.PI / 180
  return [+(CENTRE[0] + u * Math.sin(a) + v * Math.cos(a)).toFixed(2), +(CENTRE[1] - u * Math.cos(a) + v * Math.sin(a)).toFixed(2)]
})
const EDGE = [[24, -13], [38, -19], [67, -19], [68, -12.5], [79, -7], [84, 0], [79, 7], [68, 12.5], [67, 19], [38, 19], [24, 13]]

export default {
  id: 'vernon-winter-games-1992',
  title: 'Greater Vernon 1992 Winter Games',
  place: 'Vernon',
  topic: 'games',
  listings: ['114647311665'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 218], mm: 25, sizeFrom: 'ruler', ground: NAVY, when: '1992',
  blurb: 'A white snowflake drifts over sky, hills, orchards and lake.',
  about: [
    'Greater Vernon hosted the Winter Games in 1992 with the slogan “Greater Together”. Its pin is a flag of stripes that run from pale blue through green, plum and purple to deep lake blue.',
    'A big honeycomb snowflake hangs off the corner, past the edge of the flag.'
  ],
  details: [
    { part: 'Snowflake', label: 'The snowflake', words: 'Six arms of white enamel, each ending in a small hexagon, and three of them reach past the edge.' },
    { part: 'Stripes', label: 'The stripes', words: 'Five colours in thin raised lines, like a winter sunset seen through a blind.' },
    { part: 'Lettering', label: 'Greater Vernon', words: 'The host, the year and the Games are stacked on the right in narrow silver capitals.' },
    { part: 'Slogan', label: 'Greater Together', words: 'The slogan is in flowing script on the darkest stripes.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }
  ],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: 'M25.2 142.9L23.5 134.5L27.1 122.7L23.1 117.5L43.1 96.5L57.0 90.5L56.6 89.0L41.6 91.6L13.4 84.8L14.0 78.3L4.5 70.4L1.3 62.4L7.8 56.8L19.8 54.0L22.3 47.9L50.5 54.7L62.7 63.8L63.7 62.7L54.0 51.0L45.8 23.2L51.7 20.4L53.9 8.2L59.1 1.5L67.3 4.3L74 0H297Q300 0 300 3V215Q300 218 297 218H27Q24 218 24 215V144Z',
  draw(k) {
    const m = k.metal
    const hex = (u, r) => Array.from({ length: 6 }, (_, i) => [u + r * Math.cos(i * Math.PI / 3), r * Math.sin(i * Math.PI / 3)])
    const arms = [0, 1, 2, 3, 4, 5]
    const piece = (points) => arms.map((arm) => k.polygon(...on(arm, points))).join('')
    const vee = (u) => [[u, 0], [u + 13, -16.5], [u + 26, -16.5], [u + 13, 0], [u + 26, 16.5], [u + 13, 16.5]]
    const white = (d) => k.p(d, WHITE, m, 0.8)
    const line = { font: 'jost-400', fill: m, stroke: m, strokeWidth: 0.9 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Stripes', k.p('M0 0H300V60H0Z', BLUE), k.p('M0 60H300V92H0Z', GREEN), k.p('M0 92H300V131H0Z', PLUM), k.p('M0 131H300V164H0Z', PURPLE),
        [16, 27, 38, 49, 60, 71, 81, 92, 105, 118, 131, 147, 164, 181, 198].map((y) => k.l(`M20 ${y}H300`, m, 1.700)).join('')),
      k.layer('Lettering',
        [['GREATER', 224, 27, 94], ['VERNON', 226, 56, 86], ['1992', 228, 85, 50], ['WINTER', 226, 113, 86], ['GAMES', 224, 138, 70]].map(([words, x, y, w]) => k.text(words, { x, y, h: 18.500, w, ...line })).join('')),
      k.layer('Slogan', k.text('Greater Together', { x: 165, y: 187, h: 25, w: 212, font: 'damion-400', turn: -3.5, fill: m, stroke: m, strokeWidth: 0.5 })),
      k.layer('Snowflake', k.p(piece([[0, 0], ...EDGE]), m, m, 1), white(piece(hex(70, 11.500)) + piece(vee(25.5)) + piece([[41, 0], [54, -16.5], [66, -16.5], [51, -2], [58, -2], [58, 2], [51, 2], [66, 16.5], [54, 16.5]]) + piece(hex(17.300, 8.500)) + k.polygon(...hex(0, 8.500).map(([u, v]) => on(0, [[u, v]])[0])))),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
