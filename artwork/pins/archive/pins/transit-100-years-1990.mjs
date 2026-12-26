import { TRANSIT } from './bc-transit-stacked.mjs'

const WHITE = '#e9ebee'
const RED = '#a81d1b'
const BLUE = '#171d70'

export default {
  id: 'transit-100-years-1990',
  title: '100 years of transit', place: 'Vancouver and Victoria',
  topic: 'transit', when: '1990',
  listings: ['257911636669'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 298], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A conductor with a splendid moustache celebrates a century on the rails and roads.',
  about: [
    'Vancouver and Victoria marked 100 years of public transit together in 1990, and this pin gives the party to a conductor.',
    'His cap, eyes and moustache float over a big blue V. The V stands for both cities, and it doubles as his collar and tie, with the right side fanning out into streaks of speed.'
  ],
  details: [
    { part: 'Conductor', label: 'The conductor', words: 'A striped cap, two eyes and a curled moustache are all it takes to make a face.' },
    { part: 'V', label: 'The V', words: 'A collar and a tie on the left, and three flying blades on the right.' },
    { part: 'Arch', label: 'The red route', words: 'The banner of the arch turns a corner, runs down beside the V and ends in the two cities’ names.' },
    { part: 'Years', label: '1890 and 1990', words: 'Tall blue numbers with the first and the hundredth year.' }
  ],
  links: [TRANSIT],
  backing: { pattern: 'pebbled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 150A150 150 0 0 1 300 150V294Q300 298 296 298H4Q0 298 0 294Z',
  draw(k) {
    const g = k.metal
    const year = (words, x) => k.text(words, { x, y: 229, h: 37.500, w: 77, font: 'oswald-600', track: 0.09, fill: BLUE, stroke: g, strokeWidth: 9 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p('M5.500 150A144.500 144.500 0 0 1 294.500 150V292H5.500Z', 'none', g, 12)),
      k.layer('Arch', k.p('M22 151V148A128 128 0 0 1 278 148V150.500H242V148A92 92 0 0 0 58.500 138H92L153.500 249H278V277H22V249H141L86.500 151Z', RED, g, 3.500),
        k.arcText('100 YEARS OF TRANSIT', { cx: 150, cy: 148, r: 102, h: 16, at: -1, span: 163, font: 'jost-500', fill: g, stroke: g, strokeWidth: 0.8 }),
        k.text('VANCOUVER • VICTORIA', { x: 150, y: 269.500, h: 13, w: 238, font: 'jost-500', fill: g, stroke: g, strokeWidth: 0.7 })),
      k.layer('V', k.p('M97 139H129L140 158L145 155L141 148L150 140L159 149L156 156L161 158L191 115Q195 111 194 117L173 162L211 111Q214 109 212 114L181 177L233 108L236 118L158 248H154Z', g, g, 1.5),
        k.p('M103 142.500H126L142 170L147.500 147H152L156 167L177 148L168 165L189 151L180 172L210 147L157 238L154.500 243Z', BLUE), k.p('M174 158L144.500 210L147 212L172 174ZM184 172L153 226L156 227.500L184 187Z', g)),
      k.layer('Conductor', k.p('M122 63Q149 58 175 63V92Q172 97 164 101L167 107Q161 112 155 110L154 114Q156 119 160 119L172 120Q172 134 160 136Q152 137 149 133Q146 137 138 136Q126 134 125 120L136 119Q143 119 144 114L143 110Q136 112 130 107L134 101Q124 97 122 92Z', g),
        k.p('M125 66Q149 61.500 172 66V74Q149 70 125 74Z M125 79Q149 75 172 79V88Q149 84.500 125 88Z M127 92Q149 88 170 92Q160 99.500 149 99.500Q136 99.500 127 92Z M128 123Q139 127 147 120.500H151Q160 127 169 123Q167 133 158 132.500Q152 132 149 128Q146 132 139 132.500Q130 133 128 123Z M147.500 106H150.500L151 116H147Z', BLUE), k.e(138.500, 106, 5, 2.6, BLUE), k.e(159, 106, 5, 2.6, BLUE)),
      k.layer('Years', year('1890', 61), year('1990', 238))
    ]
  }
}
