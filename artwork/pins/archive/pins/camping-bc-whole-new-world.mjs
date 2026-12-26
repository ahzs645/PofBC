import { colourBadge, BADGE } from './bc-parks-flag.mjs'
const SKY = '#a5d2e2'
const CREAM = '#fbeedd'
const PINK = '#d9756a'
const SOIL = '#5a4230'
const DARK = '#2a2119'
const RED = '#c23a2a'
const ORANGE = '#e08a2c'
const DENIM = '#5f7486'
const VAN = '#6e2147'
const LEAF = '#5f7d1f'

export default {
  id: 'camping-bc-whole-new-world',
  title: 'Camping B.C., It’s a whole new world',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['298069631293'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: SKY,
  blurb: 'A clay giant made of forest, with campers, canoeists and a van all over it.',
  about: ['A smiling giant with antlers and a BC Parks headband sits against a clear sky. Its body is rock and soil, with trees growing from its shoulders and snow on one arm.', 'Everything people do on a camping trip is going on somewhere: skiing down the arm, paddling across the lap, fishing from the hand and climbing up to a boot.'],
  details: [
    { part: 'Giant', label: 'The giant', words: 'Clay face, sticking-out ears, sheet antlers and big striped boots.' },
    { part: 'Campers', label: 'The campers', words: 'A canoe rides on the lap, a skier takes the snowy arm, and a climber hangs from a boot.' },
    { part: 'Van', label: 'The camper van', words: 'A long plum-coloured van rolls over a pair of smooth green hills.' },
    { part: 'Slogan', label: 'The slogan', words: '“Camping B.C. It’s a whole new world.” runs round the lower edge in chunky cream letters.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: {}, backSeen: true,
  draw(k) {
    const o = (d, fill, w = 1.2) => k.p(d, fill, DARK, w)
    const tree = (x, y, h, w, fill = '#26301c') => k.l(`M${x} ${y}V${y - h}`, DARK, 1.6) + [[0, -0.95, 0.24], [-0.28, -0.72, 0.24], [0.28, -0.74, 0.24], [-0.4, -0.48, 0.22], [0.4, -0.5, 0.22], [0, -0.6, 0.28]].map(([a, b, r]) => k.c(x + a * w, y + b * h, r * w, fill)).join('')
    const specks = (points, fill) => points.map(([x, y]) => k.c(x, y, 1.3, fill)).join('')
    const person = (x, y, r, hair, skin = PINK) => k.c(x, y, r, hair) + k.c(x, y + r * 0.25, r * 0.75, skin) + k.c(x - r * 0.28, y + r * 0.1, 0.7, DARK) + k.c(x + r * 0.28, y + r * 0.1, 0.7, DARK)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), SKY), k.c(150, 150, 147, 'none', '#4aa3d0', 7)),
      k.layer('Land',
        k.p('M16 226Q32 214 50 214Q66 228 80 240Q90 250 110 252H190Q196 242 208 242Q222 246 224 258Q244 262 252 270V300H0V230Z', '#3d3a1f'),
        k.p('M36 238L46 226L50 256L42 258Z', '#cfc6bd'), k.p('M40 256Q100 270 150 277Q200 284 230 278V300H20Z', '#c2a56c'), k.p('M40 262Q100 278 150 283Q200 287 226 282L200 300H60Z', '#7d86b4'),
        specks([[96, 262], [118, 264], [142, 266], [168, 268], [186, 264], [70, 252], [30, 226], [58, 232]], '#6d6a35')),
      k.layer('Giant',
        o('M111 130H172V200H111Z', '#4a3527'),
        o('M112 165H76L78 185L112 184Z', DENIM), o('M160 165Q180 168 200 178L196 200L160 192Z', DENIM),
        o('M68 147Q56 152 53 170Q54 186 66 189Q80 188 86 178Q88 168 80 162Q74 150 68 147Z', '#77736c'), o('M68 147Q72 170 66 189Q78 189 82 186Q84 172 78 160Q74 150 68 147Z', RED), o('M78 162L86 170Q88 180 84 185L80 186Q82 174 78 162Z', ORANGE),
        o('M218 165Q230 168 228 186Q224 204 214 207Q204 206 196 198L194 184Q198 176 206 174Z', '#77736c'), o('M218 165Q222 184 212 206Q202 204 200 200L202 178Z', RED), o('M194 182L203 178Q206 190 202 202L196 198Q192 190 194 182Z', ORANGE),
        o('M84 108L112 108L122 116L112 131L84 129Q80 118 84 108Z', SOIL), o('M196 122L203 120V140L180 138L186 126Z', SOIL),
        o('M110 108L138 114L168 114L180 122L176 140L172 150H111L110 128Z', SOIL), o('M112 108L136 114L134 122L116 122Z', '#8f845e'), o('M113 124L126 122L124 140L114 142Z', '#8f845e'), k.p('M124 124L131 132L129 146L125 134Z', '#bcd3e0'),
        o('M182 118L194 116Q202 120 196 134Q178 140 172 150Q158 156 148 152Q144 146 152 142Q168 142 178 134Z', '#f4f3f0'),
        specks([[90, 114], [98, 120], [106, 114], [92, 124], [104, 126], [142, 122], [152, 128], [140, 134], [150, 140], [162, 122], [118, 156], [134, 152], [160, 160], [190, 130], [198, 128]], '#8a6a4c'),
        o('M84 106L72 105Q64 108 68 114Q62 116 66 121Q66 127 74 126L82 124Q86 114 84 106Z', PINK), o('M204 120Q216 116 222 120Q226 124 221 127Q226 132 220 135Q218 142 208 140L202 136Z', PINK),
        o('M140 60L133 53Q128 54 122 53Q104 56 94 49Q92 40 84 25L88 22L98 22Q102 12 108 15Q110 24 116 28Q124 26 123 33Q118 42 124 43Q134 38 134 48L141 56Z', '#e7c985'), o('M174 60L180 49L190 54Q196 50 193 41Q208 44 212 33Q220 30 217 42Q222 48 230 49Q220 56 216 65Q208 70 200 64Q188 62 176 66Z', '#e7c985'),
        k.c(118, 88, 5, PINK, DARK, 1.2), k.c(181, 92, 5, PINK, DARK, 1.2),
        k.p('M138 64Q142 48 158 48Q172 52 174 68Z', '#b2551c', DARK, 1.2), k.l('M140 52Q134 44 141 38M170 58L180 48M172 54L171 47M175 56L182 52', '#5b2a14', 2.8), k.p('M145 34L151 38L158 33L155 44L147 46Z', '#9c3f22'),
        o('M124 72Q120 90 124 100Q132 118 150 119Q170 116 176 98Q180 88 178 76Z', PINK), o('M124 73L134 75Q134 84 126 90Q120 82 124 73Z', '#eda52e'), o('M172 80L180 80L179 91Q174 88 172 80Z', '#eda52e'),
        k.e(166, 98, 7, 5.5, '#dd6aa0'), k.e(133, 97, 5, 4.5, '#dd6a86'), k.c(146, 86.5, 1.8, DARK), k.c(157, 87.5, 1.8, DARK), k.l('M145 97Q149 103 156 98', DARK, 2),
        o('M126 61Q150 62 181 68L180 81Q150 74 125 73Z', '#23377f'), o('M151 65H160V76H151Z', CREAM, 0.8), k.l('M153 69H158M153 72H158', '#23377f', 1.4)),
      k.layer('Trees', tree(110, 100, 29, 24), tree(93, 108, 12, 14, '#5b4a33'), tree(179, 115, 14, 13), tree(226, 163, 25, 20), k.l('M60 146L48 130M62 146L54 124M64 146V126M64 146L72 130', '#6b4a35', 1.6), specks([[48, 129], [54, 123], [64, 125], [72, 129], [43, 134], [58, 130], [68, 134]], '#6b3f33')),
      k.layer('Birds', o('M56 80L62 76L60 73L68 74Q70 80 67 86Q74 86 75 80Q76 71 83 72Q90 74 88 82Q86 96 75 99Q62 98 60 84Z', '#5f9a82'), k.p('M88 77L94 80L88 82Z', ORANGE), k.c(85, 77, 1, DARK), k.l('M74 99V106M77 99V106', DARK, 1.2),
        k.c(204, 26, 5, CREAM, DARK, 1.6), k.e(202, 35, 6, 5, CREAM, DARK, 1.6), k.l('M206 38L212 30', DARK, 2.4), k.c(203, 25, 1.1, DARK), k.p('M199 27L195 29L200 30Z', ORANGE)),
      k.layer('Campers',
        k.l('M219 110Q230 84 249 70L245 108', DARK, 1.8), k.l('M216 118L221 108', '#b98246', 4), k.c(224, 116, 3.4, '#555048', DARK, 1.4), o('M240 109Q248 106 250 114Q250 126 246 134L236 133L240 126L233 120L239 118Q236 112 240 109Z', '#7f9a62'),
        k.l('M188 97L190 88M206 94L215 83', DARK, 1.2), o('M190 97L198 93L206 94L205 102L196 104L188 99Z', RED), o('M196 103L206 102L212 108L204 109L194 114L190 112Z', '#e4e2dc'), k.l('M186 116L200 117M208 102L216 112', DARK, 1.8), person(198, 94, 4, '#35508c'), k.p('M194 92L198 86L202 92Z', '#35508c'),
        o('M160 132L166 126H174L172 138L162 141Z', RED), o('M172 124L180 122L183 129L176 134Z', '#e3a83a'), person(168, 123, 4, '#7a3324'), person(175, 116, 4, '#7a3324'),
        o('M80 134Q80 128 86 128Q93 128 94 136L98 146Q98 156 94 163L84 161L86 152L76 144L74 142L84 141Z', '#a8743a'), k.c(83, 135, 1, DARK), k.c(80, 163, 4, '#4a453e'),
        o('M196 164Q204 158 212 164L214 172L204 177L198 174Z', '#26242c'), person(205, 159, 5, '#8a8a63'), k.l('M199 155H212', '#6b6b48', 3), k.c(197, 166, 4, '#35508c'),
        k.l('M224 200V214', DARK, 1.2), person(216, 220, 5, '#9c4420'), o('M220 226L225 222V232L222 242L216 238Z', '#2b2622'), k.l('M223 214L224 224', PINK, 3),
        o('M124 176L128 167L142 168L144 180Z', RED), o('M148 170L166 172V182L150 180Z', RED), person(134, 162, 7, '#e8a83a'), person(160, 164, 5.5, '#6b3a20'), k.l('M124 172L119 164M150 172L150 160', PINK, 3), k.l('M150 160L166 176', '#f0c070', 1.2), o('M117 171Q140 180 176 183L172 191Q134 190 122 182Z', '#cfc6a4'), o('M168 174L178 174L176 180L167 179Z', '#d9dfe4')),
      k.layer('Hills', o('M78 246L90 226Q104 214 118 226L128 238Q134 252 124 256Q114 252 108 246L98 256L92 248Z', LEAF), o('M138 254L150 236Q164 222 174 232L186 250L187 258L172 254L160 250Q146 260 138 254Z', LEAF), o('M122 226H142V240L130 242Z', '#46601a')),
      k.layer('Van',
        o('M98 188Q130 186 182 197Q188 202 190 218Q198 226 196 230L176 230L112 220L80 219Q76 214 80 208L88 204Z', VAN), o('M98 190L88 204L98 203L104 192Z', '#c9dbe4'), o('M182 202L188 217L180 216L179 201Z', '#c9dbe4'), k.p('M112 219L160 225V228L112 222Z', '#c9c4c4'),
        o('M116 197L136 198L134 211L117 209Z', '#33231f'), person(126, 203, 5, '#a04a24'), o('M162 202L172 203V215L163 214Z', '#33231f'), person(166, 209, 4.4, '#e3a83a'),
        k.c(102, 222, 9, DARK), k.c(102, 222, 5, '#a9a9a6'), k.c(166, 230, 9, DARK), k.c(166, 230, 5, '#a9a9a6'), k.e(84, 217, 7, 3, '#b9b9b6', DARK, 1), k.e(190, 229, 7, 3, '#b9b9b6', DARK, 1), k.l('M118 186V181L172 186L174 194', '#8b8a86', 2)),
      k.layer('Slogan',
        k.arcText('Camping B.C.', { cx: 150, cy: 145, r: 137, h: 16, at: 242.5, inside: true, span: 62, font: 'rokkitt-800', fill: CREAM, stroke: CREAM, strokeWidth: 0.5 }),
        k.arcText('It’s a whole new world.', { cx: 150, cy: 145, r: 137, h: 16, at: 151.5, inside: true, span: 105, font: 'rokkitt-800', fill: CREAM, stroke: CREAM, strokeWidth: 0.5 })),
      k.layer('Badge', k.rot(5, 265, 137, colourBadge(k, { x: 243.5, y: 115.5, w: 43, ink: '#23377f', paper: CREAM, red: '#d2402c', sun: '#f0b73a' }).flat().join('')))
    ]
  }
}
