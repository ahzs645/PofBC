const WHITE = '#f1f2f5'
const RED = '#c8201f'
const SKY = '#63a4d8'
const BLUE = '#1b68b0'
const ID = 'vancouver-2010-candidate-city'

/**
 * The five rings in their colours, each passing over one neighbour and under the next. `R` is the
 * middle of the line and `gap` the clear width cut round a ring where it passes over, in `ground`.
 */
export function linkedRings(k, { a, b, c, y, g }, { R, width, gap, ground, reach = 1 }) {
  const circle = ([x, y, colour]) => k.c(x, y, R, 'none', colour, width)
  /** The short stretch of ring `a` that passes over ring `b` at their upper or lower crossing. */
  const over = (a, b, low) => {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
    const far = Math.hypot(dx, dy)
    const lift = Math.sqrt(R * R - far * far / 4)
    const spots = [1, -1].map((s) => [a[0] + dx / 2 + s * lift * dy / far, a[1] + dy / 2 - s * lift * dx / far]).sort((p, q) => p[1] - q[1])
    const [x, y] = spots[low ? 1 : 0]
    const mid = Math.atan2(y - a[1], x - a[0])
    const at = (turn) => `${(a[0] + R * Math.cos(mid + turn)).toFixed(2)} ${(a[1] + R * Math.sin(mid + turn)).toFixed(2)}`
    const arc = (turn) => `M${at(-turn)}A${R} ${R} 0 0 1 ${at(turn)}`
    return k.l(arc(0.18 * reach), ground, gap).replace('round', 'butt') + k.l(arc(0.32 * reach), a[2], width)
  }
  return [a, b, c, y, g].map(circle).join('') + over(a, y, false) + over(y, a, true) + over(y, b, false) + over(b, y, true) + over(b, g, false) + over(g, b, true) + over(g, c, false) + over(c, g, true)
}

export default {
  id: ID,
  title: 'Vancouver 2010 Candidate City',
  place: 'Vancouver',
  topic: 'games',
  listings: ['265815394332'],
  kind: 'plaque',
  size: [130, 300], mm: 13, sizeFrom: 'usual', ground: WHITE, when: '2010 bid',
  blurb: 'The 2010 bid’s maple leaf, mountain and wave in full colour.',
  about: [
    'This tall white pin comes from the years when Vancouver was still asking for the 2010 Winter Games. “Candidate City” is the rank a bid holds before the vote.',
    'The bid’s mark fits the coast into one panel. The bottom points of a maple leaf lie over a mountain ridge, and the ridge turns into a breaking wave.'
  ],
  details: [
    { part: 'Leaf', label: 'The leaf', words: 'Half a maple leaf, cut out of a red panel by one jagged white line.' },
    { part: 'Mountain and wave', label: 'Mountain and wave', words: 'The blue starts as peaks, curls into surf and ends as calm water.' },
    { part: 'Lettering', label: 'Vancouver 2010', words: 'Soft-edged capitals name the city, the year and the stage the bid had reached.' }
  ],
  links: [{ label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }],
  cut: 'M3 0H127Q130 0 130 3V297Q130 300 127 300H3Q0 300 0 297V3Q0 0 3 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const rings = { a: [26, 228, '#1f74bd'], b: [64, 228, '#1c1c1e'], c: [102, 228, '#d5332c'], y: [45, 244, '#d99a27'], g: [83, 244, '#1c8250'] }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Leaf', t('red', RED)),
      k.layer('Mountain and wave', t('blue', SKY), t('deep', BLUE)),
      k.layer('Rings', linkedRings(k, rings, { R: 15.3, width: 2.9, gap: 5.2, ground: WHITE })),
      k.layer('Lettering',
        k.text('VANCOUVER 2010', { x: 65, y: 278.500, h: 9.800, w: 119, font: 'belleza-400', fill: BLUE, stroke: BLUE, strokeWidth: 0.900 }),
        k.text('CANDIDATE CITY', { x: 64.500, y: 289.500, h: 6.700, w: 82, font: 'belleza-400', fill: BLUE, stroke: BLUE, strokeWidth: 0.500 }))
    ]
  }
}
