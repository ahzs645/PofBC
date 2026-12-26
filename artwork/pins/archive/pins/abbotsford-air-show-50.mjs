// The recesses are blackened, so the raised brass stands out.
const DARK = '#322c28'
const TEAL = '#1c566b'
const RED = '#a01f22'

export default {
  id: 'abbotsford-air-show-50',
  title: 'Abbotsford International Air Show, 50 years',
  place: 'Abbotsford',
  topic: 'festivals',
  listings: ['227666553712'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [275, 300], mm: 25, sizeFrom: 'usual', ground: DARK,
  blurb: 'Jets climb past the control tower for the air show’s 50th.',
  about: ['The Abbotsford International Air Show marked fifty years with this pin in dark, antiqued brass.', 'A laurel wreath rings the show’s name, a control tower grows out of the top of it, and a formation of jets pulls its trails up beside a red maple leaf.'],
  details: [
    { part: 'Tower', label: 'The control tower', words: 'The tower tapers up from its cab to a plaque with the number 50.' },
    { part: 'Jets', label: 'The jets', words: 'Three aircraft lead, with long straight trails running down behind them.' },
    { part: 'Wreath', label: 'Abbotsford Air Show', words: 'The name circles a round boss in teal enamel, inside a wreath of laurel.' },
    { part: 'Maple leaf', label: 'Maple leaf', words: 'Half a maple leaf spreads out to the right, in deep red.' }
  ],
  links: [{ label: 'Abbotsford International Airport identity', to: { view: 'gallery', logos: 'collected-airport-cyxx' } }, { label: 'Abbotsford identity', to: { view: 'gallery', logos: 'collected-municipality-abbotsford' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M71 0H125Q129 14 128 30L124 40L135 36L152 32L157 73L178 110L204 91L199 138L217 126L220 149L257 149L248 180L275 190L208 234L219 259L157 257V264L166 293L140 291Q114 300 88 300Q60 300 38 292L22 297L14 285L0 270L12 268L15 256L30 268L36 262Q17 242 16 210Q16 176 38 158Q52 148 68 148V134L75 131L79 106L86 52L71 45Q63 26 71 0Z',
  draw(k) {
    const [cx, cy] = [87, 211]
    const at = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)]
    // Laurel leaves in pairs, growing up both sides from the ribbon.
    const leafAt = (x, y, turn, long, wide) => k.p(k.shift(`M0 0C${-wide} ${-long * 0.35} ${-wide * 0.8} ${-long * 0.8} 0 ${-long}C${wide * 0.8} ${-long * 0.8} ${wide} ${-long * 0.35} 0 0Z`, { x, y, turn }), k.metal, DARK, 1.4)
    const wreath = [-1, 1].map((s) => Array.from({ length: 9 }, (_, i) => {
      const a = s * (168 - 17.6 * i)
      const [x, y] = at(a, 62)
      return leafAt(x, y, a - s * 90 + s * 22, 23, 6.5) + leafAt(x, y, a - s * 90 - s * 22, 23, 6.5)
    }))
    const small = [-1, 1].map((s) => [[3, 46, 78], [11, 44, 55], [19, 38, 32], [23.5, 29, 10], [24.5, 20, 2], [24.5, 12, -2]].map(([dx, y, t]) => leafAt(97 + s * dx, y, s * t, 14, 4)))
    const jet = (x, y, scale, turn) => k.p(k.shift('M0 -14L3 -6L4 -2L13 4V7L4 6L3 11L6 14V16H-6V14L-3 11L-4 6L-13 7V4L-4 -2L-3 -6Z', { x, y, scale, turn }), k.metal)
    const raised = { fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Maple leaf', k.p('M155 78L178 116L200 98L194 146L213 133L216 153L252 153L243 182L267 191L202 233L213 255H157Q170 215 146 176L124 146Z', RED, k.metal, 5)),
      k.layer('Jets', k.l('M152 76L118 147M129 74L107 128M133 95L111 143M111 82L105 98', k.metal, 4), jet(139, 48, 1, 24), jet(119, 61, 0.75, 24), jet(143, 72, 0.75, 24)),
      k.layer('Tower', k.p('M89 50H101L102 106H82Z', k.metal), k.p('M79 108H104V131H77Z', k.metal), k.p('M84 114H99V126H83Z', DARK), k.p('M69 135H109V149H69Z', k.metal), k.l('M69 135H109', DARK, 1.6)),
      k.layer('Fifty', small, k.text('50', { x: 97, y: 35, h: 31, w: 39, font: 'libre-baskerville-700', ...raised })),
      k.layer('Wreath', wreath, k.c(cx, cy, 53, TEAL, k.metal, 4), k.c(cx, cy, 31, k.metal),
        k.text('AIR', { x: 88, y: 222, h: 27, w: 48, font: 'tinos-700', fill: DARK }), k.l('M60 226H116', DARK, 1.8),
        k.arcText('ABBOTSFORD', { cx, cy, r: 35.5, h: 11.5, at: 0, span: 128, font: 'arimo-700', ...raised }), k.arcText('SHOW', { cx, cy, r: 47, h: 11.5, at: 180, inside: true, span: 72, font: 'arimo-700', ...raised })),
      k.layer('Ribbon', k.p('M2 270L14 271L17 260L31 271L24 284L33 290L22 294Z', k.metal, DARK, 1.4), k.p('M168 258L155 258L144 268L150 282L141 287L165 292L160 278Z', k.metal, DARK, 1.4),
        k.p('M36 264Q87 300 140 264L148 279Q87 318 26 280Z', DARK, k.metal, 3), k.arcText('INTERNATIONAL', { cx, cy: 190, r: 104.5, h: 10, at: 180, inside: true, span: 56, font: 'arimo-700', ...raised })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
