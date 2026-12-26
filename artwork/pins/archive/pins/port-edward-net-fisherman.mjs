const SKY = '#4ba4c0'
const SUN = '#f6c315'
const WHITE = '#f3f2ec'
const BLACK = '#1b1716'
const ID = 'port-edward-net-fisherman'

export default {
  id: ID,
  title: 'Port Edward’s fisherman and dolphin', place: 'Port Edward', topic: 'north',
  listings: ['147696212646'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [199, 300], mm: 17, sizeFrom: 'ruler', ground: '#d6aa51',
  cut: 'M84 4Q84 0 88 0H194Q199 0 199 5V166Q199 198 183 222Q173 238 161 246Q163 262 171 274Q178 287 175 294Q171 301 160 297L151 291L137 300L131 299L127 288L118 279L102 268L92 255Q87 246 82 247Q72 258 60 261L44 262L39 255Q36 248 35 243Q38 232 36 224Q34 214 28 206Q20 197 8 196Q-1 196 0 190Q5 182 7 172Q8 162 3 151L1 133Q-2 112 0 98Q3 84 14 73Q22 69 30 70L33 47Q33 43 37 42L83 36Z',
  blurb: 'A man rides a leaping dolphin and throws his net wide in front of the sun.',
  about: ['Port Edward lies on the north coast beside Prince Rupert, and it grew up around fishing and canning. Its pin turns that into a legend: a fisherman, balanced on a dolphin’s back, casting a net as big as a sail.', 'There is hardly a straight edge below the name. The net, the sun and the dolphin’s tail cut the outline for themselves.'],
  details: [
    { part: 'Net', label: 'The net', words: 'White enamel sits in every mesh, and the gold cords gather where the net folds over.' },
    { part: 'Fisherman', label: 'The fisherman', words: 'One long arm still holds the net. The black shapes of the body are lit with gold along one side.' },
    { part: 'Dolphin', label: 'The dolphin', words: 'A gold line follows the curve of its back, from the eye to the tail.' },
    { part: 'Name', label: 'Port Edward, B.C.', words: 'Slim gold capitals stand in a block of coastal blue, stepped at the left.' }
  ],
  links: [{ label: 'Port Edward identity', to: { view: 'gallery', logos: 'collected-municipality-port-edward' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const m = k.metal
    const net = 'M4 104Q4 86 17 77Q30 70 45 75Q60 84 67 101Q69 113 65 121Q58 132 61 140Q74 152 78 168Q79 182 72 195Q63 211 55 226L45 242L40 246Q43 232 40 220Q36 206 25 197Q17 191 5 191Q12 180 11 165Q9 158 6 150Q3 128 4 104Z'
    const mesh = Array.from({ length: 13 }, (_, i) => `M${-34 + 10 * i} 140Q${-22 + 10 * i} 190 ${16 + 10 * i} 246M${88 - 10 * i + 20} 134Q${80 - 10 * i + 14} 190 ${50 - 10 * i} 246`).join('')
    const arcs = [22, 32, 42, 52, 61, 70].map((r) => `M${4 - r} 142A${r} ${r * 1.05} 0 0 1 ${4 + r} 142`).join('') + [-20, -8, 4, 16, 28, 40, 52, 64, 76].map((a) => `M${(4 + 12 * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(142 - 12 * Math.cos(a * Math.PI / 180)).toFixed(1)}L${(4 + 80 * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(142 - 80 * Math.cos(a * Math.PI / 180)).toFixed(1)}`).join('')
    const word = (line, x, y, h, w) => k.text(line, { x, y, h, w, align: 'right', font: 'marcellus-400', fill: m, stroke: m, strokeWidth: 0.900 })
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Sky', k.p('M88 4H194V146Q180 100 128 97Q98 97 71 113Q72 88 52 75Q44 70 34 70L37 46L88 40Z', SKY)),
      k.layer('Sun', k.p('M72 117Q94 101 123 101Q158 102 178 128Q195 150 194 176Q192 204 175 224Q166 236 157 242L146 234Q132 220 118 214L100 209Q78 208 62 221Q72 206 78 192Q84 176 80 160Q76 146 64 137Q62 130 69 121Z', SUN)),
      k.layer('Net',
        `<clipPath id="net"><path d="${net}"/></clipPath><clipPath id="net-low"><path d="M0 150L44 126L70 116L90 140V250H0Z"/></clipPath><clipPath id="net-top"><path d="M0 60H80V114L44 126L4 144Z"/></clipPath>`,
        k.p(net, WHITE), `<g clip-path="url(#net)"><g clip-path="url(#net-low)">${k.l(mesh, m, 2)}</g><g clip-path="url(#net-top)">${k.l(arcs, m, 2)}</g>${k.p('M4 146Q26 138 40 125Q46 114 34 112Q22 116 6 134Z', m)}${k.l('M14 134L30 122', WHITE, 5)}</g>`),
      k.layer('Fisherman', k.p(k.traced(ID, 'body'), m, m, 1.200), `<clipPath id="man"><path d="M80 98H180V250H146L138 214L100 208H80Z"/></clipPath><g clip-path="url(#man)">${k.p(k.traced(ID, 'ink'), BLACK)}</g>`),
      k.layer('Dolphin',
        k.p('M43 259Q48 236 62 221Q77 212 94 211Q104 215 112 215Q124 215 133 212L128 224Q142 238 156 255Q168 274 172 286Q172 297 162 296L151 287L136 297Q132 288 146 271Q132 256 113 243Q122 262 120 277Q106 268 99 256Q92 243 83 241Q74 246 66 254Q56 258 43 259Z', BLACK, m, 2.600),
        k.l('M67 234Q82 221 98 224Q124 227 144 255M101 249L106 257M144 283L147 280M158 281L161 287', m, 2.800), k.c(66, 242, 2, m)),
      k.layer('Name', word('PORT', 184, 41, 23, 90), word('EDWARD', 184, 71, 23, 138), word('B.C.', 184, 95, 15, 41)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
