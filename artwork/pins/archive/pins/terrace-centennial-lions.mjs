import { lionsBadge } from './mcbride-lions-grizzly.mjs'
const [BLACK, WHITE] = ['#111113', '#f1f1ec']

export default {
  id: 'terrace-centennial-lions',
  title: 'Terrace Centennial Lions Club', place: 'Terrace', topic: 'north',
  listings: ['187826811712'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 245], mm: 37, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A white bear and a silver salmon share a black oval with a tall white post.',
  about: ['The Centennial Lions Club of Terrace chose the two animals the Skeena country is known for, a white bear and a salmon. A tall white post stands between them.', 'Everything is black, white and silver. The small Lions badge stands up on the top edge like a crest.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'A white bear on heavy legs, drawn with a silver line.' },
    { part: 'Salmon', label: 'The salmon', words: 'It curves as if it is jumping, with its head turned to the edge.' },
    { part: 'Lions badge', label: 'The Lions badge', words: 'Two lions look outward from a blue disc with an L.' }
  ],
  links: [{ label: 'Terrace identity', to: { view: 'gallery', logos: 'collected-municipality-terrace' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M131 43L129 38L125.500 26L124 20L128 13Q133 0 150 0Q167 0 172 13L176 20L174.500 26L171 38L169 43A150 101 0 1 1 131 43Z',
  draw(k) {
    const line = (d, w = 2.600) => k.l(d, k.metal, w)
    const set = (text, o) => k.text(text, { font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.8, ...o })
    const arc = (text, o) => k.arcText(text, { cx: 150, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.8, ...o })
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.e(150, 143.500, 145.500, 97, BLACK)),
      k.layer('Lions badge', lionsBadge(k, 150, 20, 20.500)),
      k.layer('Words', arc('CENTENNIAL', { cy: 248, r: 177, h: 17, span: 53 }), set('LIONS', { x: 82, y: 108, h: 16, w: 55, align: 'left' }), set('CLUB', { x: 162, y: 107, h: 16, w: 61, align: 'left' }), arc('TERRACE  B. C.', { cy: 74, r: 159, h: 19, inside: true, span: 70 })),
      k.layer('Post', k.p('M145.500 79Q149 72 152.500 79L156 200Q155 206.500 148.500 206.500Q142 206.500 141 200Z', WHITE, k.metal, 3.200)),
      k.layer('Bear', k.p('M22 140L30 132Q31 126 33 125L34.500 117L40 119Q48 113 60 111Q75 114 85 119Q105 124 115 130Q124 135 126 142Q127 155 123 162L125 178L112 180L107 184Q100 184 104 179Q112 172 106 162L99 155L75 156L76 170Q74 174 68 171L66 173Q56 173 58 168Q64 160 58 152Q57 146 54 143Q45 137 40 138L30 145Q24 147 22 140Z', WHITE, k.metal, 3),
        line('M68 143L69 156L66 171M97 148Q97 153 100 156M120 134Q122 148 118 165L119 178', 2.200), k.c(34, 130.500, 1.500, k.metal)),
      k.layer('Salmon', k.p('M162 131Q172 134 181 148Q200 148 215 130L219 126L216 117L228 118Q240 111 255 110Q270 110 279 116Q281 124 277 132Q272 138 266 139L264 146Q262 153 255 152L252 148Q240 155 222 156L212 163L211 157Q195 156 181 153Q172 160 163 165Q165 152 172 146Q163 138 162 131Z', WHITE, k.metal, 3),
        line('M181 148.500Q208 151 225 138Q240 126 253 117M183 153Q214 150 236 141Q248 136 256 139M263 111Q251 121 260 134Q266 140 273 135', 2.400), k.c(271, 121, 3, 'none', k.metal, 1.800)),
      k.layer('Rim', k.e(150, 143.500, 147.500, 99, 'none', k.metal, 5))
    ]
  }
}
