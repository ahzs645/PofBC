const WHITE = '#f0ede5'

// Drawn 252 wide and 292 high, then brought up to size.
const SCALE = 300 / 292
const CUT = 'M118 0Q125 2 127 10L131 21Q142 19 147 29L150 53Q160 52 164 62L163 97Q170 102 176 96Q188 76 208 71Q216 73 221 76Q232 68 244 68Q252 70 251 80L248 98Q253 103 251 114L242 126Q245 136 239 146L232 160Q233 172 225 184Q224 191 219 196L221 214Q228 218 232 226L238 231Q249 240 245 249L236 253Q190 290 130 292Q75 290 36 266L27 260Q24 254 27 249L33 244Q24 238 27 234Q38 226 42 211L35 203Q30 196 36 186Q22 178 20 167V155Q6 148 2 132Q-1 118 2 104Q-2 92 8 88L27 90Q32 79 42 80Q56 86 68 98Q75 104 80 101L82 62Q84 54 90 53V36Q92 28 100 26Q106 22 108 10Q111 0 118 0Z'

export default {
  id: 'old-age-pensioners-maple-leaf',
  title: 'B.C. Old Age Pensioners’ Organization',
  place: 'British Columbia',
  topic: 'public',
  listings: ['407440659275'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [258.9, 300], mm: 20, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A white dogwood on a silver maple leaf, for the province’s pensioners.',
  about: ['The members of the B.C. Old Age Pensioners’ Organization wore this silver maple leaf. The dogwood, the province’s own flower, sits at its heart.', 'The leaf is bare metal, worked all over with fine veins that catch the light. Only the flower and the ribbon are filled with white.'],
  details: [
    { part: 'Leaf', label: 'The maple leaf', words: 'Three broad lobes, each with a raised spine and rows of fine lines running out to the edge.' },
    { part: 'Dogwood', label: 'The dogwood', words: 'Five rounded white petals meet round a grainy silver centre.' },
    { part: 'Ribbon', label: 'B.C. O.A.P.O.', words: 'The initials curve along a white ribbon with folded silver ends.' }
  ],
  links: [],
  backing: {}, backSeen: false,
  cut: CUT.replace(/-?\d+(\.\d+)?/g, (n) => +(n * SCALE).toFixed(2)),
  draw(k) {
    const layer = (name, ...parts) => k.layer(name, k.move(0, 0, parts.flat(Infinity).join(''), SCALE))
    const cut = (d, width = 2) => k.l(d, k.struck, width)
    // Fine lines fall away from a lobe's spine on both sides: from (x, y), n steps of (dx, dy).
    const veins = (x, y, dx, dy, n, [ax, ay], [bx, by], swell, other = swell) => Array.from({ length: n }, (_, i) => {
      const [px, py, s, o] = [x + dx * i, y + dy * i, swell(i / (n - 1)), other(i / (n - 1))]
      return `M${(px + ax * 0.12).toFixed(1)} ${(py + ay * 0.12).toFixed(1)}l${(ax * s).toFixed(1)} ${(ay * s).toFixed(1)}M${(px + bx * 0.12).toFixed(1)} ${(py + by * 0.12).toFixed(1)}l${(bx * o).toFixed(1)} ${(by * o).toFixed(1)}`
    }).join('')
    const grow = (a, b) => (t) => a + (b - a) * t
    const [cx, cy] = [124, 150]
    const petal = 'M0 0L-24 -30Q-31 -45 -18 -48.500Q-9 -52 0 -51Q9 -52 18 -48.500Q31 -45 24 -30Z'
    const round = [0, 72, 144, 216, 288]
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      layer('Leaf',
        cut('M118 8V96M12 100L70 146M243 78L178 150M134 238L112 200M134 238L130 200M136 238L154 198', 2.600),
        cut(veins(118, 14, 0, 9, 10, [-30, 15], [30, 15], grow(0.22, 1.050)), 1.900),
        cut(veins(18, 105, 6.500, 5.200, 8, [8, -26], [-12, 30], grow(0.42, 1), grow(0.7, 1.250)), 1.900),
        cut(veins(236, 86, -7.200, 8, 8, [-10, -26], [16, 30], grow(0.400, 1.050), grow(0.7, 1.250)), 1.900),
        cut('M40 188L84 185M42 198L92 194M46 207L104 201M88 214L112 208M92 223L118 216M96 232L124 224M221 184L170 188M215 194L164 198M196 206L156 206M184 214L152 214M172 223L147 223M158 232L142 232', 1.900),
        cut('M42 211Q60 217 78 220L80 229Q64 224 52 227L38 240M221 214Q214 206 206 210M212 222L231 250', 2.200)),
      layer('Dogwood',
        k.p(round.map((turn) => k.shift(petal, { turn, x: cx, y: cy })).join(''), WHITE, k.struck, 7), k.p(round.map((turn) => k.shift(petal, { turn, x: cx, y: cy })).join(''), WHITE, k.metal, 3.600), k.p(round.map((turn) => k.shift(petal, { turn, x: cx, y: cy })).join(''), WHITE),
        k.l(round.map((turn) => k.shift('M0 -45Q-2 -36 1 -27', { turn: turn + 36, x: cx, y: cy })).join(''), k.metal, 3.600),
        k.c(cx, cy, 14.500, k.metal), [[0, 0], [6, 2], [-6, 2], [2, -6], [-3, -9], [8, -5], [-8, -4], [3, 8], [-4, 8], [10, 5], [-10, 7]].map(([x, y]) => k.c(cx + x, cy + y, 1.300, k.struck))),
      layer('Ribbon',
        k.p('M55 231Q130 274 212 222L231 250Q135 316 37 261Z', WHITE, k.struck, 5.500), k.p('M55 231Q130 274 212 222L231 250Q135 316 37 261Z', WHITE, k.metal, 2.600),
        k.pathText('B·C· O·A·P·O·', { along: 'M45 258Q134 303 224 246', h: 17, w: 172, font: 'jost-500', fill: k.struck })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
