import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const FIELD = '#b98a32'
const NAVY = '#161250'
const MAROON = '#5f171b'
const WHITE = '#f1f1f1'
const GREEN = '#3f5a34'
const ORANGE = '#cc5c2a'
const LEAF = 'M49 0L59 20L69 15L65 44L79 31L82 39L100 35L95 53L100 58L71 81L75 90L52 87L53 104L47 104L48 87L24 90L28 81L0 58L7 53L1 35L18 39L20 31L35 44L31 15L41 20Z'

// A closed outline through points; a third value marks a sharp corner.
const smooth = (pts) => {
  const n = pts.length
  const at = (i) => pts[(i + n) % n]
  const lean = (i) => at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 6, (at(i + 1)[1] - at(i - 1)[1]) / 6]
  const f = (v) => +v.toFixed(1)
  return `M${pts[0][0]} ${pts[0][1]}` + pts.map((p, i) => {
    const q = at(i + 1); const a = lean(i); const b = lean(i + 1)
    return `C${f(p[0] + a[0])} ${f(p[1] + a[1])} ${f(q[0] - b[0])} ${f(q[1] - b[1])} ${q[0]} ${q[1]}`
  }).join('') + 'Z'
}
// Half of the outline as distance from the middle and height, from the shield round to the foot.
const HALF = [
  [33, 20, 1], [36, 24], [42, 22], [50, 21], [58, 25], [63, 33], [69, 34], [76, 36], [80, 45], [87, 53], [94, 54], [102, 57], [111, 60], [115, 69], [121, 76], [122, 84], [131, 86, 1], [131, 93], [134, 99], [139, 108], [135, 118], [135, 123, 1], [141, 125, 1], [147, 133], [150, 143, 1], [143, 150], [128, 156], [110, 159], [92, 160], [76, 167], [64, 175], [57, 182],
  [60, 189], [58, 195], [57, 197], [60, 203], [59.500, 209], [60, 210, 1], [80, 210, 1], [84, 211], [85, 215, 1], [85, 301, 1], [84, 305], [80, 306, 1]
]
const BEAVER = [[-20, 20, 1], [-24, 14], [-20, 8.500], [-10, 5], [-3, 0.5], [6, 0.5], [13, 6], [18, 15], [24, 15], [31, 17]]
const CUT = smooth([...BEAVER, ...HALF].map(([u, ...more]) => [150 + u, ...more]).concat(HALF.slice().reverse().map(([u, ...more]) => [150 - u, ...more])))
const GAP = 'M106 187Q113 191 126 189Q138 195 150 191Q162 195 174 189Q187 191 194 187Q190 192 193.500 197Q190 201 192 208H108Q110 201 106.500 197Q110 192 106 187Z'

export default {
  id: 'pne-birks-hanging-badge',
  title: 'Pacific National Exhibition hanging badge', place: 'Vancouver', topic: 'expo-pne',
  listings: ['317189730353'],
  kind: 'enamel', enamel: 'hard', metal: 'gold', size: [300, 306.500], mm: 32, sizeFrom: 'ruler', ground: FIELD, maker: 'Birks',
  cut: CUT, openings: [GAP],
  blurb: 'A jeweller’s badge with the shield of British Columbia, dogwoods and a hanging name plate.',
  about: [
    'This is the dress uniform of PNE pins. It was made by Birks, the jewellers, in gold with panels of hard enamel.',
    'A beaver sits on top of the provincial shield. Autumn maple leaves and white dogwoods run down each side to a long blue panel of gold scrolls, and a ribbon spells out the name of the fair.',
    'A plain gold plate hangs from two small rings below, with the pinwheel and three letters in deep red.'
  ],
  details: [
    { part: 'Shield', label: 'The provincial shield', words: 'The Union Jack sits above the wavy bars and setting sun of British Columbia, with a beaver on top.' },
    { part: 'Flowers and leaves', label: 'Dogwood and maple', words: 'Dogwood is the flower of British Columbia. The maple leaves turn from orange to green at their tips.' },
    { part: 'Scrolls', label: 'The scroll panel', words: 'Fine gold spirals mirror each other across the dark blue.' },
    { part: 'Plate', label: 'The hanging plate', words: 'The PNE pinwheel and initials swing from two rings under the ribbon.' }
  ],
  links: [], backing: { pattern: 'stippled', fitting: 'bar-pin', bar: { span: 0.72, offset: 0.22, angle: 0 }, text: [{ lines: ['BIRKS'], x: 0, y: 0.02, style: 'sunk' }] }, backSeen: true,
  draw(k) {
    const M = k.metal
    const both = (s) => s + k.move(300, 0, s, -1, 1)
    const gold = (d, w = 2.500) => k.l(d, M, w)
    const leaf = (x, y, turn, size = 35) => {
      const s = size / 100
      const put = (d) => k.shift(d, { x: x - 50, y: y - 48, scale: s, turn, about: [50, 48] })
      return k.p(put(LEAF), M, M, 3.600) + k.p(put(LEAF), ORANGE) + k.p(put('M0 58L7 53L1 35L18 39L20 31L32 41L20 72ZM71 81L75 90L54 87L56 70Z'), GREEN) + gold(put('M50 100L50 24M50 72L20 48M50 72L82 48'), 1.700)
    }
    const dogwood = (x, y, r, turn = 0) => {
      const petal = (n) => Array.from({ length: 5 }, (_, i) => k.shift(`M0 0C-${0.42 * n} -${0.32 * n} -${0.36 * n} -${0.72 * n} 0 -${n}C${0.36 * n} -${0.72 * n} ${0.42 * n} -${0.32 * n} 0 0Z`, { x, y, turn: turn + i * 72, about: [0, 0] })).join('')
      const eye = Array.from({ length: 5 }, (_, i) => k.shift(k.ellipse(0, -r * 0.54, r * 0.115, r * 0.26), { x, y, turn: turn + i * 72, about: [0, 0] })).join('')
      return k.p(petal(r), M, M, 4.500) + k.p(petal(r), WHITE) + k.p(eye, GREEN, M, 1.100) + k.c(x, y, r * 0.12, M)
    }
    const SHIELD = 'M120.500 20H179.500V54Q179 74 150 87Q121 74 120.500 54Z'
    const wave = (y, h) => `M121 ${y}Q129 ${y - 2.500} 136 ${y + 1}T150 ${y}T164 ${y}T179 ${y}V${y + h}Q171 ${y + h - 2.500} 164 ${y + h}T150 ${y + h}T136 ${y + h}T121 ${y + h}Z`
    const ring = (x, y) => k.c(x, y, 5.600, 'none', M, 4) + k.c(x, y, 7.500, 'none', k.struck, 0.7) + k.c(x, y, 3.500, 'none', k.struck, 0.7)
    return [
      k.layer('Ground', k.p(k.rect(320, 330, 0, -10, -10), FIELD)),
      k.layer('Shield',
        k.p(smooth(BEAVER.map(([u, ...more]) => [150 + u, ...more]).concat([[183, 21, 1], [130, 21, 1]])), M), k.l('M131 13.500L133 12.800M141 6Q146 11 143 19M168 15Q163 11 156 17M170 17.500H180', k.struck, 1),
        k.p('M114 19H186V56Q184 81 150 91Q116 81 114 56Z', M), k.p(SHIELD, WHITE), k.p('M121 21H179V41H121Z', NAVY),
        gold('M121 21L179 41M179 21L121 41', 3), k.p('M121 26.500H145.500V21H154.500V26.500H179V35.500H154.500V41H145.500V35.500H121Z', M), k.p('M121 28.500H147.500V21H152.500V28.500H179V33.500H152.500V41H147.500V33.500H121Z', MAROON),
        k.p(wave(48, 5.500), NAVY, M, 1.400), k.p(wave(60, 5), NAVY, M, 1.400), k.p('M124 72Q150 68 176 72L160 90H140Z', NAVY, M, 1.400),
        gold('M130 43Q133 60 143 77M140 43Q142 60 147 77M150 43V77M160 43Q158 60 153 77M170 43Q167 60 157 77', 1.500), gold('M121 42.200H179', 2.500), k.p('M137.500 81A13 9.500 0 0 1 162.500 81L150 87Z', M), gold(SHIELD, 2.500)),
      k.layer('Flowers and leaves', both(leaf(102, 41, -30, 40) + leaf(52, 67, -50, 40)), dogwood(83, 57, 19, 0), dogwood(217, 57, 19, 0)),
      k.layer('Scrolls',
        k.p('M19 86H281V133H19Z', M), k.p('M23.500 90.500H276.500V128.500H23.500Z', NAVY),
        both(gold('M20 100Q12 102 13 109Q14 118 20 120') +
          gold('M47 106Q42 102 41 108Q42 115 49 115Q59 113 59 104Q57 95 47 95Q34 95 33 107Q34 120 47 121Q56 120 64 116.500', 2) + k.c(47.500, 106, 1.900, M) + k.p('M60 119Q76 110 85 111Q91 112 92 117.500Q84 113 76 115Q68 117 60 119Z', M) +
          gold('M121 112Q125 114 128 110Q128 104 120 104Q111 105 110.500 113Q112 122 121 122Q135 120 135 108Q132 97 121 97Q114 97 105 100.500', 2) + k.c(121.500, 112, 1.900, M) + k.p('M108 99.500Q95 105 89 104.500Q81 103 78 101Q81 107 89 107Q97 106.500 108 101.500Z', M) +
          gold('M137 95.500Q143 99 146.500 103M137 124Q143 122 146.500 117', 1.800)),
        k.p('M150 93.500Q145 101 150 105.500Q155 101 150 93.500ZM150 114Q145 119 150 125.500Q155 119 150 114Z', M), gold('M147 109.800H153', 1.800)),
      k.layer('Ribbon',
        k.p('M97 145.500Q150 126 203 145.500L194 163Q150 144 106 163Z', FIELD, M, 2.500), k.arcText('NATIONAL', { cx: 150, cy: 310, r: 158, h: 8.800, at: 0, span: 30, font: 'jost-700', fill: M }),
        both(gold('M9 125.500Q22 134 56 136.500Q76 139 96 155Q112 167 128 168.500') + gold('M124 171Q121 180 124 187')),
        k.pathText('PACIFIC', { along: 'M7 146Q22 153 46 151.500Q66 151 82 163Q96 175 114 180', h: 10.500, w: 104, fit: true, font: 'jost-700', fill: M }), k.pathText('EXHIBITION', { along: 'M178 182Q198 176 214 165Q232 152 256 152Q276 153 294 145', h: 10.500, w: 114, fit: true, font: 'jost-700', fill: M }), dogwood(150, 173, 19)),
      k.layer('Plate',
        k.p('M66 211H234Q235 211 235 215V305H65V215Z', M), k.p(pinwheel(k, { x: 105, y: 248, r: 29, gap: 0.08, sharp: true }), MAROON),
        k.text('PNE', { x: 170, y: 292, h: 37, w: 95, font: 'arimo-700', track: -0.02, fill: MAROON, stroke: MAROON, strokeWidth: 1.600 })),
      k.layer('Rings', both(ring(98, 189.500) + ring(98, 203) + k.p(k.rect(3.600, 17, 1.800, 96.200, 188), M, k.struck, 0.7))),
      k.layer('Rim', k.l(CUT, M, 5), k.l(GAP, M, 5))
    ]
  }
}
