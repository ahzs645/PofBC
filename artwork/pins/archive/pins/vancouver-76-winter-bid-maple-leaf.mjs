const RED = '#c31f2c'
const HALF = [[128, 41], [92, 31], [101, 103], [66, 74], [57, 91], [7, 86], [19, 134], [0, 146], [72, 203], [63, 234], [139.500, 223]]

export default {
  id: 'vancouver-76-winter-bid-maple-leaf',
  title: 'Vancouver 76, a Winter Games bid',
  place: 'Vancouver',
  topic: 'games',
  listings: ['365165987599'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [298, 300], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'A red maple leaf for a Winter Olympics that went somewhere else.',
  about: [
    'Vancouver tried for the Winter Olympics long before 2010. This silver and red maple leaf is from the bid for the 1976 Games, which would have used the mountains around Garibaldi.',
    'Look at the figure at the top. The 7 and the 6 are drawn in a single stroke, and the bowl of the 6 holds a snowflake.'
  ],
  details: [
    { part: 'Seventy-six', label: 'The 76', words: 'A flat bar and a slanting stroke make the 7, and the same stroke rolls up into the 6.' },
    { part: 'Vancouver', label: 'Vancouver', words: 'The city’s name is in even, round-ended capitals from edge to edge of the leaf.' },
    { part: 'Rings', label: 'Five rings', words: 'The rings are left in bare silver on the red.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin', bar: { span: 0.62, offset: 0.06, angle: 0 } }, backSeen: true,
  cut: 'M149 0' + HALF.map(([x, y]) => `L${x} ${y}`).join('') + 'V291Q139.500 300 149 300Q158.500 300 158.500 291' + HALF.slice().reverse().map(([x, y]) => `L${298 - x} ${y}`).join('') + 'Z',
  draw(k) {
    const m = k.metal
    const flake = Array.from({ length: 6 }, (_, i) => k.shift('M0 0V-11M-3.500 -10.500L0 -7L3.500 -10.500M-3 -6.500L0 -3.500L3 -6.500', { x: 149, y: 94, turn: 60 * i })).join('')
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Seventy-six', k.l('M126 55H165L135 88', m, 6.500), k.c(149, 94, 17.200, k.struck, m, 7.600), k.l(flake, m, 1.700)),
      k.layer('Vancouver', k.text('VANCOUVER', { x: 148, y: 144.500, h: 25.500, w: 220, font: 'varela-round-400', fill: m, stroke: m, strokeWidth: 2.200 })),
      k.layer('Rings', [[93.500, 170], [149, 170], [204.500, 170], [121.200, 190], [176.800, 190]].map(([x, y]) => k.c(x, y, 20.500, 'none', m, 4.400)).join('')),
      k.layer('Rim', k.p('M139.500 222H158.500V300H139.500Z', m), k.p(this.cut, 'none', m, 14), k.l('M149 226V290', k.struck, 3))
    ]
  }
}
