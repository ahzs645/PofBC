const [WHITE, BLUE, RED] = ['#f6f4e6', '#0e1c86', '#d3211b']
// Between the bear's legs there is no metal.
const GAPS = ['M43 161L79 132L83 133L93 150L104 161Q98 165 88 167L48 171Z', 'M162.500 143Q164 133 172 128L181 147Q188 159 201 164L198 171H176Q165 166 163 157Z']

export default {
  id: 'terrace-fire-dept-bear',
  title: 'Terrace Fire Department bear', place: 'Terrace', topic: 'north',
  listings: ['366761730404'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [275, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Terrace’s white Kermode bear stands on top of the fire department’s name.',
  about: ['The city’s white bear does double duty as the fire department’s mascot. It walks along the top of the letters with nothing behind it, and the gaps between its legs are open right through the pin.', 'Navy TERRACE and red FIRE DEPT. are packed tight on a pebbled silver plate, with a maple leaf between the last two words.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'A big plain field of white, cut with a few straight strokes. It is the same walking bear the City of Terrace uses.' },
    { part: 'Terrace', label: 'Terrace', words: 'Heavy blue capitals so close together that only a thin silver line parts them.' },
    { part: 'Fire Dept', label: 'Fire Dept.', words: 'Fire engine red, with a maple leaf standing in for the space.' }
  ],
  links: [{ label: 'Terrace identity', to: { view: 'gallery', logos: 'collected-municipality-terrace' } }],
  openings: GAPS, post: { x: 0, y: 0.18 },
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M1 156L18 105L33 58Q34 56 37 54L77 24Q79 22 83 22Q120 19 160 21L181 13L202 8Q206 0 213 0Q219 2 221 8Q226 2 231 7L236 11L271 29Q274 31 273 36L272 41L266 43L263 49L233 61Q227 74 219 98L214 130L224 148L226 179H269Q275 180 275 186L272 206Q275 228 270 232L268 236L273 281Q273 288 266 289L142 299Q134 300 126 299L9 289Q2 288 2 281L9 236L8 206L1 204V186Q1 180 6 179L11 176Q0 165 1 156Z',
  draw(k) {
    const line = (d) => k.l(d, k.metal, 3)
    const grain = k.repeat(110, (i) => { const [x, y] = [12 + (i * i * 3.17 + i * 61.8) % 252, 230 + (i * i * 7.31 + i * 23.7) % 66]; return `M${x.toFixed(1)} ${y.toFixed(1)}h.01` })
    const word = (text, o) => k.text(text, { font: 'archivo-black-400', ...o, fill: o.fill, stroke: k.metal, strokeWidth: 7 }) + k.text(text, { font: 'archivo-black-400', ...o, stroke: o.fill, strokeWidth: 2 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Plate', k.p('M0 179H50L48 171H96L128 168L142 180H176V171H206L212 179H275V300H0Z', k.metal), k.l(grain, k.struck, 1.800)),
      k.layer('Bear',
        k.p('M42 161L80 128L116 127L141 180Q150 183 160 183L176 180L176 172Q165 166 162 157Q160 140 166 132L172 126L181 147Q188 159 201 164L198 172L206 180', 'none', k.metal, 3),
        k.p('M84 133H112L138 177L122 170L104 161L94 150Z', WHITE, k.metal, 3),
        line('M112 128L118 103M170 128Q176 122 187 118M244 45Q252 42 266 42M1 156L11 176L10 180'),
        k.p('M234 23L243 25L234 27.500Z', k.metal, k.metal, 1),
        ...GAPS.map((d) => k.p(d, 'none', k.metal, 6))),
      k.layer('Terrace', word('TERRACE', { x: 137.500, y: 226, h: 44, w: 264, fill: BLUE })),
      k.layer('Fire Dept', word('FIRE', { x: 64, y: 277, h: 35, w: 82, slant: 6, fill: RED }), word('DEPT.', { x: 213, y: 277, h: 35, w: 88, slant: 6, fill: RED }), k.move(135, 259.500, k.p('M0 -23L4.500 -14.500L10 -17.500L8 -6L13.500 -12L15.500 -8L22.500 -9.500L20 -2.500L23 -0.500L12.500 8.500L14 13L1.500 11.500V22H-1.500V11.500L-14 13L-12.500 8.500L-23 -0.500L-20 -2.500L-22.500 -9.500L-15.500 -8L-13.500 -12L-8 -6L-10 -17.500L-4.500 -14.500Z', RED, k.metal, 2.200))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
