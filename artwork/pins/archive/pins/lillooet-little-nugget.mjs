const TEAL = '#5c9c93'
const GOLD = '#ebb53c'
const ORANGE = '#ee9820'
const PALE = '#f3cd72'
const LINE = '#5a3717'
const PAN = '#6b4d27'

export default {
  id: 'lillooet-little-nugget',
  title: 'Lillooet, B.C.’s Little Nugget', place: 'Lillooet', topic: 'towns',
  listings: ['198298439924'],
  kind: 'enamel', enamel: 'printed', metal: 'gold', size: [205, 300], mm: 17, sizeFrom: 'ruler', ground: GOLD,
  cut: 'M102.500 0A102.500 150 0 1 0 102.500 300A102.500 150 0 1 0 102.500 0Z',
  blurb: 'A rainbow ends in a gold pan, and the pan tips into the river.',
  about: ['Everybody knows what waits at the end of a rainbow. On this pin it lands in a prospector’s pan, high above a valley washed in gold.', 'A green river winds down between the mountains under two bridges. The words call Lillooet “B.C.’s Little Nugget”.'],
  details: [
    { part: 'Rainbow', label: 'The rainbow', words: 'Three golden bands rise behind the mountains, then narrow to a point like a falling star.' },
    { part: 'River', label: 'The river', words: 'Two small bridges cross the water on its way down the valley.' },
    { part: 'Gold pan', label: 'The gold pan', words: 'The pan tips beside a little peaked tent, and its water joins the river.' },
    { part: 'Words', label: 'B.C.’s Little Nugget', words: 'The town’s name and slogan sit on the side of the mountain.' }
  ],
  links: [{ label: 'Lillooet identity', to: { view: 'gallery', logos: 'collected-municipality-lillooet' } }],
  backing: { pattern: 'lettered', repeat: 'TAIWAN' }, backSeen: true,
  draw(k) {
    const at = (d, fill, w = 1.600) => k.p(d, fill, LINE, w)
    const letters = { h: 9.500, align: 'left', font: 'jost-400', fill: LINE, stroke: LINE, strokeWidth: 0.400 }
    const bridge = (x, y, long, turn, deck) => k.move(x, y, k.rot(turn, 0, 0, k.l(`M-6 0H${long + 6}M-4 ${deck}H${long + 4}`, LINE, 2.200) + k.l(`M0 -6V${deck + 5}M${long} -6V${deck + 5}`, LINE, 3) + k.l(`M0 -5L${long * 0.25} 0L${long * 0.5} -4L${long * 0.75} 0L${long} -5M${long * 0.25} 0V${deck}M${long * 0.5} 0V${deck}M${long * 0.75} 0V${deck}`, LINE, 1.500)))
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Valley', at('M-8 94L12 88L23 84L34 80L62 78L70 82L78 89L88 94L95 99L107 90L111 89L118 98L122 110L128 121L133 126L138 121L145 119L150 116L154 118L160 115L166 117L170 122L178 126L184 136L196 147L214 156V310H-8Z', GOLD)),
      k.layer('Rainbow',
        at('M34 79.800Q40 52 68 33Q94 15 122 20Q152 28 166 56Q180 88 176 116Q170 162 151 211Q164 130 160 92Q155 60 138 48Q121 42 106 57Q92 70 88 94L78 89L70 82L62 78Z', PALE),
        at('M34 79.800Q40 52 68 33Q94 15 122 20Q152 28 166 56Q180 88 176 116Q170 162 151 211Q172 130 169 95Q164 58 141 36Q118 24 94 33Q70 46 62 78Z', ORANGE),
        k.l('M76 87Q82 60 103 42Q122 32 143 42Q162 62 165 95Q167 130 152 206', LINE, 1.600)),
      k.layer('River',
        at('M129 122Q124 129 126 133Q136 140 136 146Q135 153 128 155Q114 160 100 163L84 166Q81 170 84 176Q97 187 101 194L106 204Q106 208 100 209L85 214L81 219Q70 223 60 218L84 231L90 244L98 251Q103 250 102 246L101 236Q106 231 112 233Q118 239 120 250L118 263L129 269L121 275L111 279L98 278L88 275L76 265L71 254L61 243L49 231L45 217L38 206Q42 202 46 198Q58 195 68 195Q74 192 71 187Q59 181 55 170L63 163L69 155Q86 153 100 152Q114 151 123 148Q127 146 125 142Q115 137 116 130Q119 126 125 126Z', TEAL),
        bridge(53, 166, 32, 10, 5), bridge(41, 217, 46, 13, 6)),
      k.layer('Gold pan',
        at('M138 176L137 171Q140 167 143 171L142 176L148 208H113L122 197Z', PAN, 1.400), k.l('M120 202L141 180M126 206L144 188M133 207L146 198M134 186L143 206M127 194L135 207', GOLD, 1),
        k.rot(-28, 137, 228, k.e(137, 228, 26.500, 17, PAN, LINE, 1.600)), at('M116 233Q123 227 131 233Q132 240 126 242Q118 242 116 238Z', GOLD, 1.200)),
      k.layer('Words', k.text('LILLOOET', { x: 38, y: 107, w: 61, ...letters }), k.text('B.', { x: 20, y: 124, ...letters }), k.text('C’S LITTLE', { x: 38, y: 124, w: 70, ...letters }), k.text('NUGGET', { x: 38, y: 141, w: 53, ...letters })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
