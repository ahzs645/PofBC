const BLACK = '#1d1e24'
const WHITE = '#e9e7e6'
const RED = '#c22f3a'
const BLUE = '#2b3f9b'

export default {
  id: 'victoria-1994-times-colonist',
  title: 'Klee Wyck and the Times-Colonist, Proud Supporter',
  place: 'Victoria',
  topic: 'games',
  listings: ['960092971634'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [296, 184], mm: 32, sizeFrom: 'usual', ground: '#d6aa51', when: '1994',
  blurb: 'The Games orca leaps out of the front page of Victoria’s newspaper.',
  about: [
    'Klee Wyck, the killer whale mascot of the 1994 Commonwealth Games, jumps in front of a tiny gold newspaper with a medal round its neck.',
    'The paper is the Times-Colonist of Victoria. It has its blackletter title, columns of “print” in solid bars and the Games ribbon as its picture.'
  ],
  details: [
    { part: 'Klee Wyck', label: 'Klee Wyck', words: 'The mascot grins past the edge of the page, one flipper up and its tail curling under.' },
    { part: 'Newspaper', label: 'The front page', words: 'The page has the paper’s own old-style title over a rule, with black bars for the news.' },
    { part: 'Games ribbon', label: 'The Games mark', words: 'The V ribbon is shown in gold on a panel of blue and red.' },
    { part: 'Proud Supporter', label: 'Proud Supporter', words: '“Proud” is in spaced capitals and “Supporter” in handwriting, above the name of the Games.' }
  ],
  links: [
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M84 0H290Q294 0 294 4L296 167Q296 171 292 171H104C90 176 74 184 50 184C28 183 12 170 5 154Q0 145 0 137Q4 128 14 133Q32 142 46 145Q58 143 58 132V110Q56 104 40 104Q24 105 20 99Q18 92 30 82Q42 74 60 70Q54 55 58 46Q64 39 80 41V4Q80 0 84 0Z',
  draw(k) {
    const at = (d, fill, width = 2.4) => k.p(d, fill, k.metal, width)
    const bar = (x0, x1, y) => k.p(k.rect(x1 - x0, 3.2, 1, x0, y - 1.6), BLACK)
    const shine = (d) => k.l(d, k.metal, 1.6)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Newspaper',
        k.text('Times-Colonist', { x: 180, y: 21.5, h: 7.4, w: 150, font: 'unifrakturcook-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.7 }),
        k.p(k.rect(182, 1.7, 0, 89, 26.500), BLACK),
        [[88, 172, 35], [88, 106, 46], [152, 172, 46], [164, 172, 60], [150, 172, 72], [152, 172, 84], [142, 174, 96], [148, 174, 109], [148, 174, 121], [112, 126, 135], [131, 174, 135], [105, 126, 149], [131, 174, 149]].map((v) => bar(...v)).join('')),
      k.layer('Games ribbon',
        k.p('M192 33H247C240 42 232 54 227 68C219 84 220 96 222 109H192Z', BLUE),
        k.p('M263 55L271 109H235Q240 84 263 55ZM263 34V41Q240 62 227 104Q222 104 226 88Q238 54 263 34Z', RED),
        k.l('M193 55L204 54Q220 66 228 83M206 54Q220 62 230 74M237 95L241 109', k.metal, 3)),
      k.layer('Proud Supporter',
        k.text('PROUD', { x: 232, y: 128, h: 12.500, w: 98, font: 'arimo-700', fill: BLACK, track: 0.3 }),
        k.text('Supporter', { x: 236, y: 147, h: 13, w: 92, font: 'kaushan-script-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.6, turn: -2 }),
        k.text('XV Commonwealth Games', { x: 232, y: 159, h: 4.800, w: 84, font: 'arimo-700', fill: BLACK })),
      k.layer('Klee Wyck',
        // Tail and back, then the far flipper, belly, head and near flipper.
        at('M8 141C6 160 26 180 52 181C72 181 88 170 92 154C96 134 82 118 76 112L102 82L74 78C66 96 66 122 66 134C65 152 62 164 50 171Q58 160 57 157Q50 154 46 159C32 146 18 146 8 141Z', BLACK),
        shine('M15 149Q34 152 43 156'),
        at('M26 98C30 86 48 79 72 79C68 90 66 98 63 103C52 98 40 98 26 98Z', BLACK), shine('M36 90Q50 83 68 84'),
        at('M104 84C112 90 120 94 124 98C112 106 104 118 114 128C110 146 94 160 78 173C78 166 80 160 84 154C92 142 92 132 90 127C86 124 80 130 78 146Q72 150 70 138C66 124 70 110 78 108C90 110 100 108 102 92Z', WHITE),
        at('M63 52C70 44 86 54 95 67C102 80 104 96 96 106C88 112 78 104 71 106L72 84Q76 80 84 82C70 78 62 62 63 52Z', BLACK), shine('M73 53Q86 60 94 71'),
        at('M107 48C118 40 134 38 145 43C154 49 162 56 161 61Q152 64 138 65C148 70 150 82 142 86C138 92 128 94 124 91C114 84 107 72 107 60Z', WHITE),
        at('M107 48C118 38 134 38 145 43C156 50 163 58 160 62Q142 64 116 64L110 71Q106 60 116 52L118 57Q120 48 130 50Q134 54 133 61Q140 60 138 54C132 48 124 47 117 49Z', BLACK, 1.8),
        shine('M129 43Q142 45 149 50'), k.c(126.500, 55, 2.600, k.metal),
        at('M131 66Q143 64 147 74Q146 80 141 78Q135 70 131 66Z', RED, 1.6), shine('M122 68Q132 82 144 82'),
        at('M131 96Q142 92 146 116Q146 126 141 127Q132 126 130 120Q133 108 131 96Z', BLACK), shine('M135 97Q141 106 143 117'),
        k.l('M102 49Q103 74 122 92', '#ffffff', 5), k.l('M103.500 49Q104 74 123 91', '#2b3278', 2.600), k.l('M96 55Q103 80 121 94', RED, 3),
        k.p(k.ellipse(117.500, 112, 11, 13), '#d9b92e', k.metal, 2.200), k.l('M112 109L117 117Q120 108 126 103', k.struck, 1.600)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
