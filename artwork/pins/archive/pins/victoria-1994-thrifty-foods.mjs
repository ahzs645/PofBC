import { gamesV } from './victoria-1994-volunteer.mjs'

const RED = '#bf3a3c'
const GREEN = '#216b4c'
const WHITE = '#eef1f3'
const INK = '#1d191b'

export default {
  id: 'victoria-1994-thrifty-foods',
  title: 'Thrifty Foods, official food store of the 1994 Games',
  place: 'Victoria',
  topic: 'games',
  listings: ['257662161167'],
  kind: 'enamel', enamel: 'hard', metal: 'brass',
  size: [300, 300], mm: 30, sizeFrom: 'usual', ground: '#b39459', when: '1994',
  blurb: 'The Games mascot cycles past a bag of groceries as tall as a house.',
  about: [
    'Thrifty Foods was the official food store of the XV Commonwealth Games in Victoria. Its pin is a full paper bag, with lettuce, tomatoes and mushrooms spilling out of the top.',
    'Behind the bag comes Klee Wyck, the killer whale mascot, on a racing bike.'
  ],
  details: [
    { part: 'Groceries', label: 'The groceries', words: 'A ruffled lettuce, two tomatoes and a pair of sliced mushrooms. The edge of the pin follows their shapes.' },
    { part: 'Bag', label: 'The paper bag', words: 'The bag has its zigzag top, its folds and the store’s own label: owner operated, a 100% Canadian company.' },
    { part: 'Klee Wyck', label: 'Klee Wyck on wheels', words: 'The mascot leans over the handlebars with a medal ribbon round its neck.' },
    { part: 'Games', label: 'The Games', words: 'The V ribbon stands in bare metal on red, above the name of the Games.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M10 58Q8 45 22 42C40 40 52 48 64 47C76 41 92 40 104 41Q114 43 121 44Q127 43 129 36Q131 21 142 14C150 10 157 12 163 6C172 -2 184 0 192 4C204 1 212 3 217 9C226 9 236 11 240 19C243 32 250 36 262 38C278 42 285 56 280 70C284 80 281 90 276 95V145Q276 152 283 152H292Q298 152 298 158L300 294Q300 300 294 300H5Q0 300 0 295L6 156Q7 148 9 142C6 130 7 114 14 100C17 94 18 90 21 82Q24 76 18 71Q11 66 10 58Z',
  draw(k) {
    const g = k.metal
    const at = (name) => k.traced('victoria-1994-thrifty-foods', name)
    const line = (d, width = 2, ink = g) => k.l(d, ink, width)
    const mark = gamesV({ ...k, p: (d) => k.p(d, g) }, { to: (d) => k.shift(d, { x: 21.500, y: 172.500, sx: 0.41, sy: 0.406, turn: -2.5 }) })
    const [cx, cy] = [169, 156]
    const label = { cx, cy, font: 'arimo-700', fill: INK, h: 6.300 }
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Games', k.p('M15 160H285V289.500H15Z', RED), mark.short, mark.loop, mark.long,
        k.text('XV Commonwealth Games', { x: 125.500, y: 282, h: 13, w: 207, font: 'archivo-narrow-700', fill: g, stroke: g, strokeWidth: 0.500 })),
      k.layer('Klee Wyck',
        k.p('M19 156.500H117V75L85 45Q66 60 62 96Z', WHITE), k.p(at('orca'), INK, g, 2), k.p(at('orca'), INK),
        k.p('M101 74C104 82 106 87 111 89Q115 83 110 74Z', RED, g, 1.500), line('M101 75C103 87 110 93 116 87M84 97Q92 104 104 100M94 105C106 108 109 118 102 124', 1.800),
        line('M71 57C69 72 74 86 84 96', 2.600, '#b2343a'), line('M75 57C73 72 78 86 87 97', 2.200, '#27336f'), line('M73 57C71 72 76 86 85.500 96.500', 1),
        k.p(k.shift(k.ellipse(0, 0, 21.500, 29), { x: 34, y: 126, turn: 14 }), g, k.struck, 1.300), k.l(k.shift(k.ellipse(0, 0, 12.500, 19), { x: 35, y: 125, turn: 14 }), k.struck, 1.300),
        k.p(k.shift(k.ellipse(0, 0, 13.500, 19.500), { x: 87, y: 140, turn: -28 }), g, k.struck, 1.300), k.p(k.shift(k.ellipse(0, 0, 12, 19), { x: 104, y: 143.500, turn: 6 }), g, k.struck, 1.300),
        k.l('M56 129L104 143M70 134L84 122', k.struck, 1.500), k.c(80, 113, 10, INK, g, 2), line('M75 111L80 117Q80 109 86 106', 1.800)),
      k.layer('Groceries', k.p('M119 95C119 88 122 80 119 73C120 60 124 54 126 48L150 20L190 8L240 25L268 45V70L272 95Z', g), k.p(at('greens'), GREEN), k.p(at('mushrooms'), WHITE), k.p(at('tomatoes'), RED)),
      k.layer('Bag',
        k.p(`M116 95${Array.from({ length: 30 }, (_, i) => `L${(118.500 + i * 5.100).toFixed(1)} ${(i % 2 ? 95 : 93) + (i > 20 ? 1 : 0)}`).join('')}L274 96V252L223 267L116 258Z`, g),
        k.l('M223 103V263M246 97V241L227 262.500M246 241L271 249', INK, 2),
        k.arcText('THRIFTY', { cx, cy, r: 41.500, h: 13, span: 122, at: 0, font: 'rokkitt-800', fill: INK, stroke: INK, strokeWidth: 0.5 }),
        k.arcText('FOODS', { cx, cy: 158, r: 53, h: 13, span: 98, at: 180, inside: true, font: 'jost-700', fill: INK }),
        k.c(cx, cy, 36.500, 'none', INK, 3.500),
        k.arcText('OWNER OPERATED', { ...label, r: 25.500, span: 142, at: 0 }), k.arcText('CANADIAN COMPANY', { ...label, r: 31.500, span: 170, at: 180, inside: true }), k.text('A', { x: 169.500, y: 180, h: 4.500, font: 'arimo-700', fill: INK }),
        k.p('M169 135L173 142L178 140L176.500 149L181 145L183 149L189 148L187.500 153L190 156L180 163L181 167L170.500 165.500V171H167.500V165.500L157 167L158 163L148 156L150.500 153L149 148L155 149L157 145L161.500 149L160 140L165 142Z', INK),
        k.text('100%', { x: 169, y: 159, h: 5.500, font: 'arimo-700', fill: g }),
        k.text('OFFICIAL', { x: 169, y: 235, h: 9.800, w: 63, font: 'arimo-400', fill: INK, stroke: INK, strokeWidth: 0.600 }), k.text('FOOD STORE', { x: 169, y: 254, h: 9.800, w: 92, font: 'arimo-400', fill: INK, stroke: INK, strokeWidth: 0.600 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 7))
    ]
  }
}
