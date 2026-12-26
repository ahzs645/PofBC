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
    'In the late 1970s British Columbia invited visitors to have a good time, and its mascot was a sun with a broad, sleepy smile. For 1979 that sun got a flag of its own.',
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
      k.layer('Sun', k.p('M66 164L80 158L68 152L83 149L74 142L89 140L84 132L96 131L92 122L103 124L107 115L111 121Q110 108 114 101Q118 110 120 114Q122 106 129 103Q128 110 132 112Q132 102 138 94Q142 104 144 109Q146 104 152 101Q152 108 156 109Q156 98 162 93Q167 102 168 108Q172 100 178 97Q178 106 182 111Q186 104 190 103Q192 112 192 117Q198 108 203 103Q204 116 204 121Q210 115 215 117Q210 126 210 129Q216 125 223 127Q217 134 214 141Q224 139 231 147Q224 149 222 151Q230 153 236 158L228 164Z', M),
        k.l('M82 161L98 155M80 152L96 149M88 143L101 142M94 134L105 136M104 160L112 152M106 147L113 141M205 143L216 146M206 152L222 155M110 128L116 130', k.struck, 1.700),
        k.l('M126 129Q134 121 145 128Q138 135 126 129M158 128Q168 121 178 129Q168 135 158 128M124 122Q134 114 146 121M157 121Q168 114 180 122M151 129Q144 141 150 145Q155 148 160 144Q163 140 156 130M118 148Q134 137 147 147M162 147Q174 138 188 149M120 150Q132 152 142 149M167 150Q178 153 187 150M132 157Q152 168 174 157', k.struck, 2), k.c(138, 128, 2.200, k.struck), k.c(166, 128, 2.200, k.struck)),
      k.layer('Good Times', good.map(([t, x, y]) => k.text(t, { x, y, h: t === '’' ? 19 : 21, font: 'jost-700', fill: M, stroke: M, strokeWidth: 0.800 }))),
      k.layer('British Columbia', k.text('BRITISH', { x: 83, y: 185, h: 14.500, w: 94, font: 'jost-700', fill: M }), k.text('COLUMBIA', { x: 213, y: 182, h: 14.500, w: 126, font: 'jost-700', fill: M })),
      k.layer('Rim', k.p(this.cut, 'none', M, 17))
    ]
  }
}
