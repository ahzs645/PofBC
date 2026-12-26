const [BLUE, RED] = ['#1b3fae', '#cf2445']

export default {
  id: 'prince-george-scott-tournament-of-hearts-2000',
  title: 'The Scott Tournament of Hearts, 2000',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['276230194918'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 298], mm: 22, sizeFrom: 'usual', ground: '#c3c8cc', when: '2000',
  blurb: 'Four red hearts tip over like a curling rock seen from the side.',
  about: ['Canada’s women’s curling championship came back to Prince George in 2000, seventeen years after the 1983 tournament there.', 'The event’s four hearts lie tilted inside one sweeping blue ring, as if they were sliding down the ice. All of it is sunk into a plain square of polished silver.'],
  details: [
    { part: 'Hearts', label: 'Four hearts', words: 'They meet at their points and share one lean, so the whole clover looks flat on the ice.' },
    { part: 'Ring', label: 'The ring', words: 'A single blue stroke, thick at the bottom and thin where it opens at the top.' },
    { part: 'Tournament', label: 'The tournament', words: 'The name is in small wedge-footed capitals, with the host city in red below.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  cut: 'M4 0H296Q300 0 300 4V294Q300 298 296 298H4Q0 298 0 294V4Q0 0 4 0Z',
  draw(k) {
    // The hearts of the 1983 pin, laid back on the ice.
    const heart = [[0, -13], [-46, -54], [-57, -66], [-50, -79], [-41, -92], [-25, -91.5], [-6, -90], [0, -72], [6, -90], [25, -91.5], [41, -92], [50, -79], [57, -66], [46, -54]]
    const place = ([x, y], turn) => { const [a, b] = [[x, y], [-y, x], [-x, -y], [y, -x]][turn]; return `${(155.5 + 0.7 * a + 0.25 * b).toFixed(1)} ${(83.5 - 0.11 * a + 0.41 * b).toFixed(1)}` }
    const d = (i) => { const q = heart.map((v) => place(v, i)); return `M${q[0]}L${q[1]}Q${q[2]} ${q[3]}Q${q[4]} ${q[5]}Q${q[6]} ${q[7]}Q${q[8]} ${q[9]}Q${q[10]} ${q[11]}Q${q[12]} ${q[13]}Z` }
    const blue = { x: 153, h: 23, font: 'cinzel-700', fill: BLUE, stroke: BLUE, strokeWidth: 1 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', k.p('M173 41Q176 26 158 23Q128 19 100 34Q64 51 63 79Q64 102 94 116Q126 129 160 128Q206 125 238 100Q264 80 258 48Q276 66 273 88Q262 124 214 143Q164 161 108 152Q46 138 34 104Q25 68 74 36Q118 11 158 18Q180 22 173 41Z', BLUE)),
      k.layer('Hearts', k.repeat(4, (i) => k.p(d(i), RED))),
      k.layer('Tournament', k.text('THE SCOTT', { ...blue, y: 192, w: 196 }), k.text('TOURNAMENT', { ...blue, y: 221.5, w: 246 }), k.text('OF HEARTS', { ...blue, y: 251, w: 194 })),
      k.layer('Host city', k.text('PRINCE GEORGE - 2000', { x: 153, y: 279, h: 17.5, w: 258, font: 'poppins-700', fill: RED })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
