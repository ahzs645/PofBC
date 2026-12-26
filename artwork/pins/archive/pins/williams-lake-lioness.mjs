import { lionsBadge } from './mcbride-lions-grizzly.mjs'
const [PALE, FIELD, OLIVE] = ['#dfe3bb', '#a68238', '#5d5a2b']

export default {
  id: 'williams-lake-lioness',
  title: 'Williams Lake Lioness Club caribou', place: 'Williams Lake', topic: 'north',
  listings: ['325231721239'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 24, sizeFrom: 'ruler', ground: PALE,
  blurb: 'A caribou in high relief looks out from a pale green ring marked Heart of the Cariboo.',
  about: ['The Lioness Club of Williams Lake picked the animal that shares its name with the region. The caribou’s antlers sweep up and over the ring as if the frame could not hold them.', 'A separate gold emblem sits on top, with a tiny Lions badge between two curling shapes.'],
  details: [
    { part: 'Caribou', label: 'The caribou', words: 'Head and neck in dark olive, with bright gold along the brow and the antlers.' },
    { part: 'Emblem', label: 'The emblem', words: 'A separate piece of rough gold, set over the caribou’s neck.' },
    { part: 'Words', label: 'Heart of the Cariboo', words: 'The slogan runs round the top and the club’s name round the bottom.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  draw(k) {
    const antler = (d) => k.l(d, k.struck, 8.500) + k.l(d, k.metal, 5)
    const grain = k.repeat(20, (j) => k.repeat(20, (i) => { const [x, y] = [48 + 11 * i + (j * 5) % 11, 48 + 11 * j + (i * 3) % 7]; return Math.hypot(x - 150, y - 150) < 103 ? `M${x} ${y}h.01` : '' }))
    const arc = (text, o) => k.arcText(text, { cx: 150, cy: 150, h: 14.500, font: 'jost-500', fill: k.metal, stroke: k.struck, strokeWidth: 2.200, ...o })
    return [
      k.layer('Ground', k.c(150, 150, 150, PALE)),
      k.layer('Field', k.c(150, 150, 108, FIELD), k.l(grain, k.struck, 2), k.c(150, 150, 108, 'none', k.metal, 3.500)),
      k.layer('Words', arc('HEART OF THE CARIBOO', { r: 118, at: 27, span: 164 }), arc('WILLIAMS LAKE LIONESS', { r: 133, inside: true, at: 206, span: 146 })),
      k.layer('Caribou',
        k.p('M81 163Q92 153 107 148L118 141Q126 128 146 124Q158 128 162 138Q174 158 200 174Q226 182 253.500 182A108 108 0 0 1 134 257Q132 226 114 208Q104 200 97 191L104 184L85 179Q78 171 81 163Z', OLIVE, k.metal, 3),
        antler('M104 47Q98 66 103 79Q109 92 120 100Q113 118 115 138M150 121Q149 108 165 102Q159 84 163 68Q168 52 187 45M176 100Q167 78 177 62Q184 52 196 47M176 78Q172 96 186 102Q198 104 206 94M172 102Q178 114 187 120L226 115Q240 108 243 92L241 82'),
        k.p('M117 104Q126 100 137 108Q143 116 143 125Q126 124 118 114Z', OLIVE, k.metal, 3), k.p('M147 125Q148 112 160 107Q174 108 181 117Q176 127 160 131Q151 131 147 125Z', OLIVE, k.metal, 3),
        k.l('M98 190Q110 187 119 178M114 163Q122 162 131 155M86 168L93 171', k.metal, 3), k.p('M112 166Q120 158 131 159Q124 168 112 166Z', '#16150d', k.metal, 1.500)),
      k.layer('Emblem', k.p('M188 138Q160 138 154 158Q152 172 168 182Q182 191 196 187Q216 182 222 165Q222 156 212 158Q198 162 190 172Q172 170 172 156Q176 146 188 138Z', k.metal, k.struck, 2.600), k.p('M108 214Q112 198 132 198Q154 202 172 222Q190 236 208 232L227 221Q222 246 198 252Q178 252 162 240Q146 232 130 240Q110 234 108 214Z', k.metal, k.struck, 2.600), k.p('M118 214Q120 206 132 206Q146 210 152 222Q140 224 130 230Q118 226 118 214Z', 'none', k.struck, 1.800), k.l('M156 219h.01M163 226h.01M171 233h.01M180 240h.01M191 243h.01M202 241h.01', k.struck, 5), lionsBadge(k, 181, 203, 15)),
      k.layer('Rim', k.c(150, 150, 147.500, 'none', k.metal, 7))
    ]
  }
}
