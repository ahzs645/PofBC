const [BROWN, GREEN] = ['#4f1512', '#17543f']
const M = 'M52 20Q58 6 82 6Q108 6 127 24Q142 5 164 4Q182 4 193 21Q206 3 229 2.500Q252 3 254 32L257 155Q259 166 269 166Q277 166 281 161Q283 173 275 182Q266 190 252 188Q238 184 229 168Q216 189 197 189Q176 187 165 170Q152 190 133 190Q105 187 100 160L97 62Q95 20 68 18.500Q58 17 52 20Z'
const SLOTS = 'M128 50Q128 30 145.500 30Q163 30 163 50V146Q163 165 146 165Q129 165 129 146ZM191 48Q191 29 208.500 29Q226 29 226 48V143Q226 162 209 162Q192 162 192 143Z'

export default {
  id: 'mackenzie-m-and-fir',
  title: 'Mackenzie’s m and fir', place: 'Mackenzie', topic: 'north',
  listings: ['296872250500'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 247], mm: 19, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'A big rounded m towers over a small green fir.',
  about: ['Mackenzie is a forest town, and this emblem keeps things simple: one rounded letter and one tree.', 'The pin is cut to the outline of both. The enamel sits in smooth pools against a pebbled gold ground.'],
  details: [
    { part: 'Letter m', label: 'The m', words: 'A lower case m with a curl at each end, taller than the tree beside it.' },
    { part: 'Fir', label: 'The fir', words: 'Four tiers of green on a brown trunk.' },
    { part: 'Name', label: 'Mackenzie B.C.', words: 'Leaning letters run along the foot, in the same brown.' }
  ],
  links: [{ label: 'Mackenzie identity', to: { view: 'gallery', logos: 'collected-municipality-mackenzie' } }, { label: 'The tree crusher brooch', to: { view: 'pins', pin: 'mackenzie-tree-crusher' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['AT'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 245L27 196Q27 188 35 184V163L27 160Q24 157 32 145L36 133Q27 131 30 124L38 107Q30 105 33 96Q35 85 42 79Q40 58 50 38Q53 32 52 24Q48 19 54 12Q62 2 84 2Q108 2 126 18Q143 0 165 0Q181 0 193 16Q207 0 230 0Q257 0 258 32L261 153Q262 162 269 162Q276 162 279 157Q284 153 285 163Q287 174 280 183Q287 193 291 202Q297 211 294 221Q300 223 300 229L297 236L290 239L2 247Q0 247 0 245Z',
  draw(k) {
    const tier = (d) => k.p(d, GREEN, k.metal, 3)
    const pebbles = k.repeat(12, (row) => k.repeat(9, (i) => {
      const [x, y] = [61 + 8.500 * i + 4 * (row % 2), 32 + 14.500 * row]
      return x < 93 && (y < 80 ? x > 60 : x > 74) ? k.c(x, y, 1.500, k.struck) : ''
    }))
    const dots = k.repeat(13, (row) => k.repeat(4, (i) => k.c(134.500 + 7 * i + 2 * (row % 2), 42 + 9.300 * row, 1.300, k.struck) + k.c(197.500 + 7 * i + 2 * (row % 2), 40 + 9.300 * row, 1.300, k.struck)))
    const foot = k.repeat(26, (i) => k.c(80 + 7.800 * i, 197 + 4 * (i % 2), 1.400, k.struck))
    const name = { x: 148, y: 237, h: 26, w: 282, font: 'caprasimo-400', slant: 10 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal), pebbles, foot),
      k.layer('Letter m', k.p(M, k.metal, k.struck, 8), k.p(M, BROWN, k.metal, 5), k.p(SLOTS, k.metal, k.metal, 5), k.p(SLOTS, k.metal, k.struck, 1.500), dots),
      k.layer('Fir', k.p('M54 33Q64 56 62 79Q71 90 72 105L68 107Q72 122 72 134L67 136Q74 150 73 163L62 165V177Q77 180 76 193H32Q28 188 42 181V163L29 160Q28 150 37 135L32 130Q34 118 41 106L35 103Q36 90 42 80Q39 58 54 33Z', k.metal, k.struck, 1.500), k.p('M45 160H59V178Q74 181 74 188Q74 191 68 191H34Q30 188 36 184Q44 181 45 176Z', BROWN, k.metal, 3.200), tier('M51 122Q60 142 69 153Q71 161 64 162Q58 153 51 154Q42 151 33 158Q28 157 34 147Q46 135 51 122Z'), tier('M52 97Q58 114 68 126Q70 134 63 133Q57 126 51 127Q44 124 37 129Q32 128 36 120Q46 110 52 97Z'), tier('M52 78Q62 82 69 98Q70 106 63 103Q57 98 52 99Q45 98 40 103Q35 102 37 95Q42 84 52 78Z'), tier('M54 36Q62 58 60 78Q52 81 43 78Q41 58 54 36Z')),
      k.layer('Name', k.text('Mackenzie B.C.', { ...name, fill: BROWN, stroke: k.struck, strokeWidth: 7 }), k.text('Mackenzie B.C.', { ...name, fill: BROWN, stroke: k.metal, strokeWidth: 5 }), k.text('Mackenzie B.C.', { ...name, fill: BROWN })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
