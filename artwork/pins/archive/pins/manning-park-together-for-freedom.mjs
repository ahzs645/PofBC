const PIN = 'manning-park-together-for-freedom'
const NAVY = '#1b2355'
const RED = '#bd2733'
const WHITE = '#f3f3f0'
const CREAM = '#f3e3bd'
const n = (v) => +v.toFixed(1)
/** A rope's edge: `count` rounded strands from one point to another, bulging to the left of the way. */
const strands = ([x0, y0], [x1, y1], count, out) => Array.from({ length: count }, (_, i) => {
  const [a, b] = [(i + 0.5) / count, (i + 1) / count]
  const len = Math.hypot(x1 - x0, y1 - y0)
  return `Q${n(x0 + (x1 - x0) * a + (y1 - y0) / len * out)} ${n(y0 + (y1 - y0) * a - (x1 - x0) / len * out)} ${n(x0 + (x1 - x0) * b)} ${n(y0 + (y1 - y0) * b)}`
}).join('')

export default {
  id: PIN,
  title: 'Manning Park, Together for Freedom',
  place: 'Manning Park',
  topic: 'parks',
  listings: ['137914116661'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 252], mm: 28, sizeFrom: 'ruler', ground: NAVY, maker: 'Voyageur, Radium',
  blurb: 'The American and Canadian flags fly side by side in a gold rope frame.',
  about: ['Manning Park lies right on the border with Washington, and its souvenir pin flies both countries’ flags under the words “Together for Freedom”.', 'The picture is printed and set into a cast frame that looks like twisted rope.'],
  details: [
    { part: 'Flags', label: 'Two flags', words: 'The Stars and Stripes and the Maple Leaf ripple over a dark blue ridge.' },
    { part: 'Place', label: 'MANNING PARK, BC', words: 'Narrow blue capitals on a pale sky.' },
    { part: 'Motto', label: 'TOGETHER FOR FREEDOM', words: 'Heavy white letters across the foot.' },
    { part: 'Frame', label: 'The rope frame', words: 'Cast gold strands run round all four sides and end in smooth corners.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['VOYAGEUR', 'RADIUM, B.C. CANADA', 'CHINA'], style: 'raised' }] }, backSeen: true,
  cut: `M3 30Q-3 4 24 2Q34 1 38 3.5${strands([38, 3.5], [262, 3.5], 9, 7)}Q300 -7 298 32Q298 36 296.5 38${strands([296.5, 38], [296.5, 214], 6, 7)}Q306 254 268 250.500L262 248.5${strands([262, 248.5], [38, 248.5], 9, 7)}Q-6 258 1.5 220L3.5 214${strands([3.5, 214], [3.5, 38], 6, 7)}Z`.replace(/(\.\d)00\b/g, '$1'),
  draw(k) {
    const row = (count, fn) => k.repeat(count, fn)
    const groove = (d) => k.l(d, k.struck, 2.6)
    const band = (y, h, fill) => k.p(k.rect(250, h, 0, 27, y), fill)
    const stars = row(5, (r) => row(5 + (r % 2), (c) => k.c(n(52.5 + c * 6.6 - (r % 2) * 3 + r * 1.3), n(83 + r * 7.6 + c * 0.6), 1.1, WHITE)))
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Frame',
        row(10, (i) => groove(`M${n(38 + i * 24.9)} 5L${n(50 + i * 24)} 20`)), row(10, (i) => groove(`M${n(38 + i * 24.9)} 233L${n(48 + i * 24)} 247`)),
        row(7, (i) => groove(`M5 ${n(42 + i * 29.3)}L17 ${n(32 + i * 29.3)}`)), row(7, (i) => groove(`M284 ${n(43 + i * 29.3)}L295 ${n(34 + i * 29.3)}`))),
      k.layer('Panel', k.p(k.rect(258, 200, 0, 21.5, 28.5), WHITE), band(118, 12, '#a9a4d2'), band(129, 14, '#6a5cae'), band(142, 18, '#37318a'), band(156, 70, NAVY), band(209, 17, '#1d4760'), k.p(k.rect(251, 191, 0, 26.5, 35.5), 'none', '#20222b', 2)),
      k.layer('Flags',
        k.p('M44 72Q54 72 66 80H84Q95 74 105 79H126L131 95L139 99V112L156 156Q145 166 128 160Q115 153 100 164Q80 156 58 165Z', WHITE),
        k.p('M143 69L152 69Q162 76 172 77H222Q230 75 234 87L243 92L243 118Q254 126 258 146L268 162Q245 152 232 162Q222 157 212 160Q204 172 196 161Q180 157 165 166Q156 162 153 150Z', CREAM),
        k.p(k.traced(PIN, 'red'), RED), k.p('M44 72Q54 72 66 80H82L93 119Q72 118 50 120Z', '#273561'), stars),
      k.layer('Ridge', k.p('M27 165H58Q80 156 100 164Q115 153 128 160Q142 163 154 157Q162 168 172 162Q184 156 197 160Q205 170 213 162Q222 154 230 162Q245 154 258 158L268 163L277 160V208H27Z', NAVY)),
      k.layer('Place', k.text('MANNING PARK, BC', { x: 155, y: 66, h: 20, w: 215, font: 'archivo-narrow-400', fill: '#2c5680', stroke: '#2c5680', strokeWidth: 0.6 })),
      k.layer('Motto', k.text('TOGETHER FOR FREEDOM', { x: 155, y: 207, h: 18, w: 224, font: 'anton-400', fill: WHITE })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
