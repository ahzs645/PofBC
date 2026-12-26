const [NAVY, WHITE, RED] = ['#141f70', '#eef2f0', '#c4161f']
const [X, Y, R, FAR] = [142, 130, 130, 169]
const at = (r, deg) => [X + r * Math.sin(deg * Math.PI / 180), Y - r * Math.cos(deg * Math.PI / 180)].map((v) => v.toFixed(1)).join(' ')
/** A band under the disc from `-deg` to `deg` on its lower side. */
const band = (near, far, deg) => `M${at(near, -deg)}A${near} ${near} 0 0 0 ${at(near, deg)}L${at(far, deg)}A${far} ${far} 0 0 1 ${at(far, -deg)}Z`

export default {
  id: 'dawson-creek-legion-1982',
  title: 'Dawson Creek Legion, golden anniversary',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['256267190342'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [284, 299], mm: 26, sizeFrom: 'ruler', ground: NAVY, when: '1982',
  blurb: 'Branch 141 marks fifty years, 1932 to 1982, with the Mile 0 post and three poppies.',
  about: ['The Dawson Creek branch of the Legion, number 141, was founded in 1932. This is its golden anniversary pin.', 'The town’s Mile 0 post stands between the two dates, and three red poppies bloom underneath.'],
  details: [
    { part: 'Post', label: 'The post', words: 'The post rises from its stepped base in white enamel, every edge drawn in gold wire.' },
    { part: 'Branch', label: 'Legion Br. #141', words: 'The branch number is spelled out between the dates and the flowers.' },
    { part: 'Poppies', label: 'Three poppies', words: 'Each poppy has four rounded petals, the flower of remembrance.' },
    { part: 'Banner', label: 'Golden Anniversary', words: 'A white band hangs under the disc with the occasion in gold.' }
  ],
  links: [{ label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: `M${at(R, -123)}A${R} ${R} 0 1 1 ${at(R, 123)}L${at(FAR, 123)}A${FAR} ${FAR} 0 0 1 ${at(FAR, -123)}Z`,
  draw(k) {
    const line = (words, x, y, h, w) => k.text(words, { x, y, h, w, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.9 })
    const petal = 'M-1.300 -1.300V-13C-2 -18.500 -8 -20 -13.500 -16.500C-20 -12 -19.500 -2.500 -13 -1.300Z'
    const poppy = (x, y, s) => k.move(x, y, [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => k.p(k.shift(petal, { sx: a, sy: b }), RED, k.metal, 2.800)).join(''), s)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Name', k.arcText('DAWSON CREEK', { cx: X, cy: Y, r: 100, h: 18, at: 0, span: 148, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1 })),
      k.layer('Post',
        k.p('M105 106L124 94H156L175 106L173 121L139.500 145L106 121Z', WHITE, k.metal, 3),
        k.l('M105 106L122 116L139.500 133L157 116L175 106M122 116L128 95M157 116L151 95M124 128L133 125H146L155 128M139.500 133V145', k.metal, 2.600),
        k.p('M131 58H149V116L146 121H134L131 116Z', WHITE, k.metal, 3), k.l('M136.500 60V117M143.500 60V117', k.metal, 2),
        k.p('M127 52L132 46H154L159 52L157 59H129Z', WHITE, k.metal, 3)),
      k.layer('Dates', line('1932', 73.500, 133, 17, 51), line('1982', 207.500, 133, 17, 51)),
      k.layer('Branch', line('LEGION', 139, 170, 21, 136), line('BR. #141', 139.500, 197, 21, 139)),
      k.layer('Poppies', poppy(85, 218, 0.980), poppy(137, 231, 1.180), poppy(188, 218, 0.980)),
      k.layer('Banner', k.p(band(R + 2, FAR, 123), WHITE, k.metal, 4), k.arcText('GOLDEN ANNIVERSARY', { cx: X, cy: Y, r: 160, h: 15.500, at: 180, inside: true, span: 105, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.100 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7), k.l(`M${at(R - 0.500, -123)}A${R} ${R} 0 0 0 ${at(R - 0.500, 123)}`, k.metal, 4))
    ]
  }
}
