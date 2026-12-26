const GREEN = '#0c7a14'
const BLUE = '#0d2c56'
const YELLOW = '#e0b61f'
const DARK = '#16281a'

export default {
  id: 'manning-park-50-years',
  title: 'Manning Provincial Park, 50 years',
  place: 'Manning Park',
  topic: 'parks',
  listings: ['384952312378'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 142], mm: 30, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'An orange sun slips behind the peaks of Manning Park for its fiftieth year.',
  about: ['Manning Park was set aside in 1941, so this pin marks 1991. It is cut to the skyline: blue peaks, a big orange sun and green hills in front.', 'The word “years” is tucked into the zero of the 50, and the park’s name runs on from it in a slanting hand.'],
  details: [
    { part: 'Sun', label: 'The sun', words: 'It rises out of the top edge, so the pin has a round shoulder beside the highest peak.' },
    { part: 'Hills', label: 'The green hills', words: 'A thin gold line follows the rounded ridges in front of the blue mountains.' },
    { part: 'Fifty', label: '50 years', words: 'Stout yellow figures, with “years” set into a notch in the zero.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['made', 'in B.C.'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M2 114L36 40Q38 37 42 37H54Q64 36 73 27L83 14L93 11L105 1Q108 -1 111 2L119 9Q127 1 140 1Q159 5 163 24Q163 33 168 38Q174 41 184 39Q194 37 202 28Q209 23 215 30L219 34Q228 26 234 33L239 38Q247 34 256 35Q261 36 263 41L298 112Q303 128 294 137Q289 142 281 142H20Q9 142 3 134Q-2 126 2 114Z',
  draw(k) {
    const gold = k.metal
    const digits = [['5', 31, 33.5], ['0', 71, 36.5]].map(([n, x, w]) => k.text(n, { x, y: 128.5, h: 44, w, align: 'left', font: 'arimo-700', fill: YELLOW, stroke: gold, strokeWidth: 3.4 }))
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Sun', k.p('M119 11Q127 4 140 4Q157 8 160 25Q161 39 155 45Q138 41 128 24Z', '#e08a12', gold, 3)),
      k.layer('Snow', k.p('M168 50Q186 50 200 39Q197 50 186 52.500Q176 54 168 50Z', '#f4f4ee')),
      k.layer('Hills', k.p('M16 122Q14 114 18 106L38 58Q43 50 50 55Q58 62 65 56Q74 51 80 54L86 59L97 59Q104 62 110 71Q117 82 125 71Q140 58 158 54Q178 50 186 59L200 62Q205 68 210 70Q217 63 221 58Q230 55 235 62Q241 65 248 59Q257 56 261 64L290 112Q294 122 292 128Q290 134 284 134H28Q18 132 16 122Z', GREEN, gold, 2.8)),
      k.layer('Fifty', k.p(k.rect(16, 30, 4, 38, 92), DARK), k.p(k.rect(16, 36, 5, 81, 90), DARK), ...digits, k.p('M86 92.500H110V106.500H86Z', GREEN), k.l('M88 92.500H104M86 106.500H107M86 93V106', gold, 2.4),
        k.text('YEARS', { x: 90, y: 103, h: 7, w: 33, align: 'left', font: 'arimo-700', fill: gold })),
      k.layer('Name',
        k.text('Manning', { x: 132, y: 104, h: 12.5, w: 76, align: 'left', font: 'tinos-400i', fill: gold, stroke: gold, strokeWidth: 0.9, track: 0.12 }), k.l('M117 108Q128 113 131 103L136 92', gold, 2),
        k.text('Provincial Park', { x: 121, y: 128, h: 12.5, w: 143, align: 'left', font: 'tinos-400i', fill: gold, stroke: gold, strokeWidth: 0.9, track: 0.12 })),
      k.layer('Rim', k.p(this.cut, 'none', gold, 7))
    ]
  }
}
