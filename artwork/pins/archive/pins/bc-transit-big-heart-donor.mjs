import { TRANSIT } from './bc-transit-stacked.mjs'

const BLACK = '#16171a'
const RED = '#a31a20'

export default {
  id: 'bc-transit-big-heart-donor',
  title: 'BC Transit big heart donor', place: 'British Columbia',
  topic: 'transit',
  listings: ['206178342266'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 230], mm: 25, sizeFrom: 'usual', ground: BLACK,
  blurb: 'Three golden hearts and a handwritten thank you for staff who gave to the United Way.',
  about: [
    'BC Transit said thank you with this pin to people who gave to the United Way.',
    'Three hearts crowd together in polished gold, each with a thick black outline. “Thanks” is dashed across the front one in red, and a ribbon below calls the wearer a BIG HEART DONOR.'
  ],
  details: [
    { part: 'Thanks', label: 'Thanks', words: 'Written with a brush, climbing up across the heart.' },
    { part: 'Hearts', label: 'Three hearts', words: 'One heart stands in front with two more peeking out behind it.' },
    { part: 'Ribbon', label: 'BIG HEART DONOR', words: 'Fine gold capitals on a red ribbon with folded ends.' },
    { part: 'United Way', label: 'The United Way mark', words: 'An open hand holds up a figure under a rainbow.' }
  ],
  links: [TRANSIT],
  cut: 'M0 68Q0 30 28 13Q56 -2 84 19H105Q122 0 144 0Q168 0 184 17L201 16Q218 0 246 1Q282 4 296 44Q304 76 286 112L273 138L280 144L294 142L282 168L299 184Q301 187 297 188L258 196H218L191 220Q189 222 187 220L176 208L148 229Q146 231 144 229L115 205L104 217Q102 219 100 217L72 199Q60 198 5 189Q1 188 4 185L23 170L9 149Q8 146 12 146L30 141Q28 130 20 118Q2 92 0 68Z',
  draw(k) {
    const g = k.metal
    const heart = (d) => k.l(d, BLACK, 6.500)
    const arc = (r) => `M${229 - r} 157V153A${r} ${r} 0 0 1 ${229 + r} 153V157`
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Hearts', heart('M83 24Q56 5 31 18Q7 32 6 66Q8 92 27 119Q34 130 36 141M108 21Q124 6.500 144 6.500Q163 6.500 180 21M205 20Q222 7 246 7.500Q279 10 290 46Q297 74 281 108L268 135'),
        heart('M71 147Q44 104 46 74Q50 25 97 22Q130 23 141 46Q144 50 148 45Q165 20 205 20Q248 28 251 74Q250 100 240 120'), heart('M72 188L102 213L114 201M108 196L146 224L184 196M176 203L189 215L212 196')),
      k.layer('BC Transit', k.text('BC', { x: 73, y: 65, h: 28.500, w: 51, align: 'left', font: 'arimo-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.8 }), k.text('Transit', { x: 53, y: 91, h: 23, w: 109, align: 'left', font: 'arimo-700', turn: -1.2, fill: BLACK, stroke: BLACK, strokeWidth: 0.8 }), k.p('M164 74L178 69L177 74.500L164 79Z', BLACK),
        k.p('M144 66Q131 57 131 50Q133 44 138 45Q143 46 144 50Q146 45 151 45Q157 45 157 51Q156 58 144 66Z', RED)),
      k.layer('Thanks', k.l('M62 118Q86 104 114 94M103 98Q97 124 88 147M124 95Q119 120 111 146M114 132Q123 118 129 118Q133 121 128 133Q126 142 135 131M157 107Q150 103 143 112Q135 126 141 129Q149 128 156 109Q151 125 156 126Q161 125 165 117M172 99L165 121M168 114Q177 97 182 98Q185 101 180 112Q179 121 187 115M187 118Q194 94 204 76Q212 61 214 65Q214 76 196 93M213 84Q202 91 197 100Q204 97 204 107Q207 119 221 104M243 77Q237 75 234 84Q232 90 238 95Q240 106 229 105L221 104', RED, 6)),
      k.layer('Ribbon', k.p('M11 149L31 153V178L70 187V197Q36 194 5 187L25 171Z M274 148L292 145L277 169L297 186L253 194Q266 182 270 168Z', RED, g, 3),
        k.p('M33 171Q50 170 71 183V191Q46 189 38 183Q33 179 33 171Z', RED, g, 3), k.p('M31 141Q42 138 62 143Q112 163 184 158Q190 168 192 182L201 191Q150 201 108 192Q70 178 48 172L34 171Q31 166 31 158Z', RED, g, 3),
        k.pathText('BIG  HEART  DONOR', { along: 'M37 163Q108 194 187 187', h: 17.500, w: 149, font: 'jost-400', fill: g, stroke: g, strokeWidth: 0.9 })),
      k.layer('United Way', k.c(229, 157, 39, BLACK, g, 3), k.p('M192 158H203L222 162L238 180L266 169V166L262 157H267Q268 176 250 188Q236 198 222 190Q208 182 193 181Z', BLACK), k.p(arc(15) + 'Z', g),
        [20.500, 26, 31.500].map((r) => k.l(arc(r), g, 2.5)), k.c(229, 147, 3, BLACK), k.p('M220 147L227 153V163H231.500V153L239 147L237.500 145L229 150.500L221.500 145Z', BLACK), k.p('M214 159L228 164L242 181L236 184L222 181Z', BLACK),
        k.l('M222 172L234 183Q238 185 242 180M231 166L240 159H246M235 171L246 164L254 163M239 176L251 170L262 168', g, 2.5))
    ]
  }
}
