const WHITE = '#e6e1db'
const BLUE = '#2561a4'
const RED = '#861f25'

export default {
  id: 'good-times-79-flag',
  title: 'Good Times ’79', place: 'British Columbia', topic: 'public',
  listings: ['336925110849'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 203], mm: 38, sizeFrom: 'ruler', ground: WHITE, when: '1979',
  blurb: 'The smiling sun of British Columbia’s holiday slogan, risen over its own flag.',
  about: [
    'In the late 1970s British Columbia invited visitors to have a good time, and the face of the invitation was a sun with a broad, sleepy smile. For 1979 that sun got a flag of its own.',
    'The sun is bare gold, coming up over blue and red waves. The top and bottom edges of the pin roll, as if there were a breeze.'
  ],
  details: [
    { part: 'Sun', label: 'The smiling sun', words: 'Flame-shaped rays stand up round a face with raised brows, a big nose and a wide grin.' },
    { part: 'Good Times', label: 'Good Times ’79', words: 'The letters bob up and down across the white, as cheerful as the message.' },
    { part: 'Waves', label: 'The waves', words: 'Blue, red and blue stripes run in from both sides behind the sun.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The province’s name closes the flag at the foot.' }
  ],
  links: [{ label: 'Tourism BC & Destination BC identity', to: { view: 'gallery', logos: 'tourism-bc-destination-bc' } }],
  backing: {}, backSeen: false,
  cut: 'M0 12Q0 4 9 3Q26 1 44 3Q72 10 96 9Q126 6 152 0Q184 1 214 6Q256 9 288 3Q299 2 299.500 11L300 190Q300 200 290 199Q262 191 236 193Q206 200 184 196Q160 190 138 193Q112 201 90 201Q64 195 42 197Q24 202 10 203Q0 203 0 194Z',
  draw(k) {
    const M = k.metal
    const good = [['G', 39, 61], ['O', 62, 62], ['O', 86, 65], ['D', 109, 67], ['T', 138, 60], ['I', 151.500, 61], ['M', 169, 60], ['E', 192, 60], ['S', 212, 61], ['’', 234, 58], ['7', 247, 60], ['9', 265, 56]]
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Waves', k.p('M-4 92Q36 85 62 93Q92 104 122 94Q150 80 176 84Q200 91 222 96Q254 97 304 82V164H-4Z', BLUE, M, 3.600),
        k.p('M-4 122Q38 116 66 122H100V150H78L66 148Q40 142 -4 148ZM200 124Q240 119 262 114L304 108V142L262 138Q240 142 200 146Z', RED, M, 3.600), k.p('M-4 164H304V210H-4Z', WHITE), k.l('M-4 164H304', M, 3.600)),
      k.layer('Sun', k.p('M64 164L80 159L66 152L83 150L72 142L89 141L84 132L97 132L94 125Q104 127 104 121Q105 115 109 118L111 122Q113 120 111 115Q109 103 115 103Q120 104 117 109Q120 113 126 114Q127 110 124 107Q127 103 131 106L133 114Q136 106 134 98Q141 94 145 100Q147 104 147 110Q150 106 149 101Q153 98 155 104L154 112Q160 104 160 96Q166 92 167 98Q168 104 166 113H169Q171 108 169 104Q173 101 175 107L174 114Q178 107 176 101Q181 98 183 105V112L187 116Q192 111 199 105Q205 107 203 113Q200 118 199 124Q203 117 207 117Q211 119 207 124L206 129Q214 126 223 127Q217 134 214 141Q224 139 231 147Q224 149 222 151Q230 153 236 158L228 164Z', M),
        k.l('M82 161L98 156M80 152L94 149M88 143L100 142M94 134L104 137M103 160L111 152M105 147L112 142M205 143L216 146M206 152L222 155M112 128L114 133', k.struck, 1.700),
        k.l('M125 124.500Q131 121 137 125M159 123.500Q164 121.500 170 124M119 137Q121 130 129 130.500Q134 132 139 129Q148 128 149.500 134Q148 139 141 139Q136 138 135 133M157 129.500Q165 129 168 133.500Q165 139 160 139Q156 136 156.500 130M168 133.500Q178 131 182 134L184 140M121 149L126 143Q134 149 140 149Q145 147 148 142M145 148L153 149.500Q160 151 164 146Q165 142 161 139M164 146.500Q171 149 174 142L180 146M131 152.500Q142 159 151 158.500Q163 158 172 153', k.struck, 2.200), k.e(141.500, 133.800, 2.600, 1.400, k.struck), k.e(161.500, 134.500, 2.600, 1.400, k.struck), k.e(157, 150, 4.200, 2, k.struck)),
      k.layer('Good Times', good.map(([t, x, y]) => k.text(t, { x, y, h: t === '’' ? 19 : 21, font: 'jost-700', fill: M, stroke: M, strokeWidth: 0.800 }))),
      k.layer('British Columbia', k.text('BRITISH', { x: 83, y: 185, h: 14.500, w: 94, font: 'jost-700', fill: M }), k.text('COLUMBIA', { x: 213, y: 182, h: 14.500, w: 126, font: 'jost-700', fill: M })),
      k.layer('Rim', k.p(this.cut, 'none', M, 17))
    ]
  }
}
