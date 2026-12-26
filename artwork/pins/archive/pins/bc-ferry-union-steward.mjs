const GREEN = '#2f9a55'

export default {
  id: 'bc-ferry-union-steward',
  title: 'Union steward, BC Ferry & Marine Workers’ Union', place: 'British Columbia',
  topic: 'transit',
  listings: ['227415361172'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [187, 300], mm: 24, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'A green and gold union badge with a steward’s bar hanging from two rings.',
  about: [
    'A steward speaks up for the crew. This badge of the B.C. Ferry & Marine Workers’ Union gives the job a piece of its own, a pebbled gold bar that hangs below the emblem on two small rings.',
    'The emblem is the union’s ferry in its ring, in bright green on polished gold. The lettering runs all the way round and meets at a star.'
  ],
  details: [
    { part: 'Emblem', label: 'The ferry', words: 'The ship sits on its waterline with a wide arch above and a crescent below.' },
    { part: 'Name', label: 'The union’s name', words: 'Slim gold capitals travel clockwise round the green, from B.C. to the star.' },
    { part: 'Steward', label: 'Steward', words: 'Polished letters stand up from a rough gold bar.' },
    { part: 'Rings', label: 'The rings', words: 'Two round links join the bar to the badge.' }
  ],
  links: [
    { label: 'BC Ferry & Marine Workers’ Union pin', to: { view: 'pins', pin: 'bc-ferry-marine-workers-union' } },
    { label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }
  ],
  backing: { pattern: 'smooth', fitting: 'bar-pin', bar: { span: 0.66, offset: 0.24, angle: 0 } }, backSeen: true,
  cut: 'M9 236H50L51 230.500A11 11 0 0 1 51.500 213V203.500A11.500 11.500 0 0 1 47 189.500L46.500 184Q31 180 27.500 169V159.700A93.500 93.500 0 1 1 159.500 159.700V169Q156 180 140.500 184L140 189.500A11.500 11.500 0 0 1 135.500 203.500V213A11 11 0 0 1 136 230.500L137 236H178Q182 236 182 240V296Q182 300 178 300H9Q5 300 5 296V240Q5 236 9 236Z',
  openings: ['M70 206H117L121 209Q116 214 116 222Q116.500 228 120.500 232.500H66.500Q70.500 228 71 222Q71 214 66 209Z'],
  draw(k) {
    const m = k.metal
    const s = k.struck
    const green = (d) => k.p(d, GREEN)
    const name = { cx: 93.500, cy: 93.500, r: 70, h: 12, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.5 }
    const both = (d) => k.l(d + k.shift(d, { x: 187, sx: -1, sy: 1 }), s, 1.300)
    // The bar's rough ground: short marks scattered like hammered grain.
    const grain = k.repeat(8, (row) => k.repeat(32, (i) => {
      const x = 14 + i * 4.900 + (row % 2) * 2.400 + 1.300 * Math.sin(i * 2.1 + row)
      const y = 245.500 + row * 5.900 + 1.300 * Math.cos(i * 1.7 + row * 2)
      return `M${x.toFixed(1)} ${y.toFixed(1)}l${(1.700 * Math.cos(i * 3.1 + row)).toFixed(1)} ${(2.200 * Math.sin(i * 1.9 + row * 1.3)).toFixed(1)}`
    }))
    const link = (x) => k.c(x, 194.500, 9.500, m, s, 1.300) + k.c(x, 194.500, 5.600, s) + k.c(x, 221.500, 9.300, m, s, 1.300) + k.c(x, 221.500, 5.400, s) + k.p(k.rect(6, 34, 3, x - 3, 190.500), m, s, 1.300)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Badge', k.c(93.500, 93.500, 90.600, 'none', s, 1.200), k.c(93.500, 93.500, 88, GREEN), k.c(93.500, 93.500, 65.500, m)),
      k.layer('Emblem', green('M27.2 93Q46 91.7 54.6 79.2Q65.7 55 92.6 54.1Q119.5 55 131.1 76.5Q139.2 91.2 156.7 93L156.7 94.4L123.4 94.4Q123.9 63.6 92.6 63.1Q61.3 63.6 60 94L27.2 94Z'), green('M27.2 96.5L70 96.5L67.5 90.8L63.6 88.1L70.8 88.5L74.7 89.6L75.6 84.9L82 83.8L82.9 71.1L84.7 71.1L85.8 83.8L91.7 82.2L94 80.1L96.5 82.2L101.6 82.9L106 85.4L110.5 88.7L116.2 90.8L118.6 96.2L156.7 96.2L156.7 98.2Q133.8 98 125.2 105.1Q122.2 107.3 118.6 107.3L65.7 107.3Q63.1 107.3 60.4 105.1Q53.2 98.3 27.2 98.2Z'), green('M63.6 110.2L121.6 110.2Q112.3 127 92.6 127Q71.1 127 63.6 110.2Z'), green('M45.3 101.9Q54.1 102.5 60 109.1Q69.3 130.6 92.6 130.2Q115.9 129.9 124.5 109.1Q130.2 101.6 139.7 100.8Q138.3 141.9 92.6 141.9Q47.8 141.9 45.3 101.9Z')),
      k.layer('Name',
        ...[['B.C.', -151.500, 30], ['FERRY', -99, 43], ['&', -58, 9], ['MARINE', -11.500, 60], ['WORKERS’', 66, 77], ['UNION', 142.500, 48]].map(([word, at, span]) => k.arcText(word, { ...name, at, span })),
        k.p(k.star(90.500, 170.500, 5, 2.200, 5, 180), m)),
      k.layer('Rings', both('M31 170Q37 178 50 179M69 190L86 200M75 187L88 198M83 188L91 199M71 199Q80 204 93.500 203.500'), link(58), link(129)),
      k.layer('Steward', k.p('M11 242H176V294H11Z', m, s, 1.300), k.l(grain, s, 1.300),
        k.text('STEWARD', { x: 94, y: 279, h: 23, w: 136, font: 'arimo-700', track: 0.12, fill: m, stroke: s, strokeWidth: 2.600 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 3))
    ]
  }
}
