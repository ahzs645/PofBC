const BLUE = '#142c8c'
const CREAM = '#eddc83'

/**
 * The mark of the 1993 Canada Games, drawn from 0 to 178 across and 0 to 266 down. `ink` gives each
 * part's colour. `up` and `down` are the two halves of CANADA, `disc` the sun and `leaf` its leaf.
 */
export function gamesMark(k, { ink, x = 0, y = 0, scale = 1, stripes = 9, weight = 1 }) {
  const at = (d) => k.shift(d, { x, y, scale })
  const word = (words, base, left, right, fill, font = 'questrial-400', h = 30) =>
    k.text(words, { x: x + scale * (left + right) / 2, y: y + scale * base, h: scale * h, w: scale * (right - left), font, fill, stroke: fill, strokeWidth: 1.3 * weight * scale })
  const bar = (v) => `M0 ${v}H113L119 ${v + 5}L125 ${v}H178V${v + 6}H125.500L119 ${v + 11}L112.500 ${v + 6}H0Z`
  // The peaks, sliced by lines that close up toward the foot.
  const edge = [[0, 66], [48, 114], [76, 86], [119, 134], [178, 74]]
  const left = (v) => { const spans = []; for (let i = 0; i < 4; i++) { const [[ax, ay], [bx, by]] = [edge[i], edge[i + 1]]; if ((ay - v) * (by - v) < 0) spans.push(ax + (bx - ax) * (v - ay) / (by - ay)) } return spans }
  const cuts = stripes === 9 ? [66, 82.500, 93, 103.500, 113.500, 123, 132, 140, 147.500, 154] : [66, 78, 90, 102, 113, 124, 134, 143, 150, 156]
  const slope = Array.from({ length: cuts.length - 1 }, (_, i) => {
    const [top, foot] = [cuts[i] + (i ? 2.200 : 0), cuts[i + 1]]
    const ys = [top, ...edge.map(([, v]) => v).filter((v) => v > top && v < foot), foot].sort((a, b) => a - b)
    const inside = (v) => { const e = 0.01; const xs = [0, ...left(v + e), 178]; const spans = []; for (let j = 0; j < xs.length - 1; j++) { const mid = (xs[j] + xs[j + 1]) / 2; const s = edge.findIndex(([ex], n) => n < 4 && mid >= ex && mid <= edge[n + 1][0]); const [[ax, ay], [bx, by]] = [edge[s], edge[s + 1]]; if (ay + (by - ay) * (mid - ax) / (bx - ax) <= v + e) spans.push([xs[j], xs[j + 1]]) } return spans }
    // Each slice is filled between the lines where the peaks cross it.
    let d = ''
    for (let j = 0; j < ys.length - 1; j++) {
      const steps = Math.max(1, Math.ceil((ys[j + 1] - ys[j]) / 40))
      for (let s = 0; s < steps; s++) {
        const [a, b] = [ys[j] + (ys[j + 1] - ys[j]) * s / steps, ys[j] + (ys[j + 1] - ys[j]) * (s + 1) / steps]
        const [up, down] = [inside(a), inside(b - 0.02)]
        const low = down.length ? down : up
        for (const [l, r] of low) {
          const near = up.find(([ul, ur]) => ul <= r && ur >= l && ul >= l - 0.5 && ur <= r + 0.5)
          const [ul, ur] = near ?? [(l + r) / 2, (l + r) / 2]
          d += k.polygon([ul, a], [ur, a], [r, b], [l, b])
        }
      }
    }
    return d
  })
  const n = slope.length
  const leaf = 'M0 -17L3.500 -11L8 -13L6.500 -4L11 -9L12.500 -6L17 -7L15 -2L18 0L9 8L10 11L1 10L1 18H-1L-1 10L-10 11L-9 8L-18 0L-15 -2L-17 -7L-12.500 -6L-11 -9L-6.500 -4L-8 -13L-3.500 -11Z'
  const halves = (d, part, id) => `<clipPath id="${id}"><path d="${at(part)}"/></clipPath><g clip-path="url(#${id})">${d}</g>`
  // The A's have no crossbars, so CANADA is drawn by hand.
  const canada = (fill) => k.l(at('M26 208.500A12.500 12.500 0 1 0 26 225.500M33 230.500L46 204L59 230.500M66 230.500V204L88 230.500V204M95 230.500L108 204L121 230.500M129 204.500V230H138A12.700 12.700 0 0 0 138 204.500ZM154 230.500L167 204L180 230.500'), fill, 3.6 * scale * (0.7 + 0.3 * weight))
  const digits = [['1', 5], ['9', 63], ['9', 115], ['3', 168]]
  return {
    year: digits.map(([d, cx]) => k.text(d, { x: x + scale * cx, y: y + scale * 30, h: scale * 29, font: 'questrial-400', fill: ink.year, stroke: ink.year, strokeWidth: 1.2 * weight * scale })).join(''),
    bars: k.p(at(bar(39) + bar(50)), ink.bars),
    hills: k.p(slope.slice(0, n - (ink.water === ink.hills ? 0 : 2)).map(at).join(''), ink.hills) + (ink.water === ink.hills ? '' : k.p(slope.slice(n - 2).map(at).join(''), ink.water)),
    sun: k.p(at(k.ellipse(119, 86, 21)), ink.disc) + k.p(k.shift(leaf, { x: x + scale * 119, y: y + scale * 85, scale: scale * 0.86 }), ink.leaf),
    words: word('JEUX DU', 192, 0, 180, ink.up)
      + halves(canada(ink.up), 'M-10 190H200V214.500H-10Z', 'canada-up') + halves(canada(ink.down), 'M-10 217.500H200V240H-10Z', 'canada-down')
      + word('GAMES', 272, -2, 181, ink.down)
  }
}

export default {
  id: 'canada-games-1993-volunteer',
  title: 'Volunteer / Bénévole, 1993 Canada Games',
  place: 'Kamloops',
  topic: 'games',
  listings: ['395164762043'], lot: true,
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: BLUE, when: '1993',
  blurb: 'Pale gold on deep blue, for the people who made the Kamloops games run.',
  about: [
    'Volunteers at the 1993 Canada Games in Kamloops wore this button, with their title in English across the top and in French across the bottom.',
    'Between them is the Games mark: dry hills sliced into stripes, with a maple leaf for the sun.'
  ],
  details: [
    { part: 'Titles', label: 'Volunteer, Bénévole', words: 'Both titles are in the same plump serif, one arched over the mark and one cupped beneath it.' },
    { part: 'Hills', label: 'The hills', words: 'The stripes get thinner toward the bottom, so the hills seem to turn into water.' },
    { part: 'Words', label: 'Jeux du Canada Games', words: '“Canada” is cut through the middle by one line. It belongs to the French name above and the English name below.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backSeen: true,
  draw(k) {
    const c = CREAM
    const mark = gamesMark(k, { x: 94, y: 57, scale: 0.63, ink: { year: c, bars: c, hills: c, water: c, disc: c, leaf: BLUE, up: c, down: c } })
    const title = { cx: 150, cy: 150, font: 'caprasimo-400', fill: c, stroke: c, strokeWidth: 0.4 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Year', mark.year), k.layer('Hills', mark.bars, mark.hills), k.layer('Sun', mark.sun), k.layer('Words', mark.words),
      k.layer('Titles', k.arcText('Volunteer', { ...title, r: 114, h: 27, span: 90 }), k.arcText('Bénévole', { ...title, r: 139, h: 27, inside: true, span: 82 }))
    ]
  }
}
