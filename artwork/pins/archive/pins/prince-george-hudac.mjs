const MAROON = '#3a1210'

export default {
  id: 'prince-george-hudac',
  title: 'HUDAC, Prince George',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872241210'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 243], mm: 23, sizeFrom: 'ruler', ground: MAROON, maker: 'W. Scully',
  blurb: 'A low gabled house in front of a gold sunrise, for Prince George’s home builders.',
  about: ['HUDAC was the Housing and Urban Development Association of Canada, the home builders’ group, and this is the badge of its Prince George members.', 'A long, low house with a gable roof sits in the middle, the kind that filled new subdivisions, with crossed gold rays shining behind it.'],
  details: [
    { part: 'House', label: 'The house', words: 'One door, two slim windows and a wide roof, cut in dark red against gold.' },
    { part: 'Rays', label: 'Crossed rays', words: 'Fine crossing lines cover the gold sky, so it sparkles when it moves.' },
    { part: 'Ribbon', label: 'HUDAC', words: 'The ribbon curls into a small scroll at each end, wider than the badge itself.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'two-clutches', text: [{ lines: ['W. SCULLY'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M33 138A122 121.500 0 1 1 275 138L279 139Q286 133 293 138Q301 144 298.500 154L271 205Q269 209 264 207.500L246.300 201A122 121.500 0 0 1 61.700 201L42 208Q38 209 36 206L1.500 154Q-1 144 7 138Q14 133 23 139L33 138Z',
  draw(k) {
    const m = k.metal
    const face = { font: 'jost-400', fill: m, stroke: m, strokeWidth: 1.200 }
    // Rays from both sides, kept inside the round window.
    const rays = Array.from({ length: 27 }, (_, i) => i - 13).flatMap((i) => [-1, 1].map((side) => {
      const [cx, cy, r] = [153, 121, 73], tilt = side * 0.62
      const [nx, ny] = [Math.cos(tilt), Math.sin(tilt)], off = i * 5.400, half = Math.sqrt(Math.max(0, r * r - off * off))
      return `M${(cx + nx * off - ny * half).toFixed(1)} ${(cy + ny * off + nx * half).toFixed(1)}L${(cx + nx * off + ny * half).toFixed(1)} ${(cy + ny * off - nx * half).toFixed(1)}`
    })).join('')
    const ribbon = 'M9 152Q155 112 292 151L298 155L270 205Q155 151 38 206L2 154Z'
    return [
      k.layer('Ground', k.p(this.cut, MAROON)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7)),
      k.layer('Rays', k.c(153, 121, 77, m), k.l(rays, k.struck, 0.900)),
      k.layer('House',
        k.p('M94 119H216V128H94Z', MAROON, m, 3), k.p('M105 91L153 77L201 91V114H105Z', MAROON, m, 3.400), k.l('M98 91L153 75L220 94', m, 5),
        k.p('M114 95H126V114H114ZM135 95.500H152V100H135ZM163 95.500H191V100H163Z', m)),
      k.layer('Name', k.arcText('PRINCE GEORGE', { cx: 154, cy: 121.500, r: 87, h: 25, at: -5, span: 172, ...face })),
      k.layer('Ribbon', k.c(17, 147, 10, MAROON, m, 3), k.c(17, 147, 3.500, m), k.c(286, 147, 10, MAROON, m, 3), k.c(286, 147, 3.500, m), k.p(ribbon, MAROON, m, 3.400),
        k.pathText('HUDAC', { along: 'M30 187Q155 143 276 187', h: 28, w: 184, track: 0.120, ...face })),
      k.layer('B.C.', k.text('B.C.', { x: 157, y: 223, h: 28, w: 104, track: 0.250, ...face }))
    ]
  }
}
