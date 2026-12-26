const ID = 'fort-st-john-bicentennial-1994'
const [GREEN, YELLOW, BLACK] = ['#1f8a4c', '#f0c81f', '#24221f']

export default {
  id: ID,
  title: 'Fort St. John Bicentennial, 1794 to 1994',
  place: 'Fort St. John',
  topic: 'north',
  listings: ['307275358676'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 170], mm: 30, sizeFrom: 'usual', ground: GREEN, when: '1994',
  blurb: 'Three figures and a flag stand under a green arch for the city’s two hundredth year.',
  about: ['Fort St. John traces its beginnings to 1794, which made 1994 a bicentennial.', 'A small group with a flag is drawn in fine black line on open gold, like an engraving on a watch case. A green arch carries the name over them and a yellow ribbon spells out the occasion below.'],
  details: [
    { part: 'Figures', label: 'The figures', words: 'A tall figure in a full skirt with a smaller one on each side, and a pennant flying behind.' },
    { part: 'Arch', label: 'Fort St. John', words: 'The name bends round the green arch in gold serif letters.' },
    { part: 'Ribbon', label: 'Bicentennial', words: 'The yellow ribbon curls at both ends.' }
  ],
  links: [
    { label: 'Fort St. John identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-john' } },
    { label: 'Fort St. John North Peace Museum identity', to: { view: 'gallery', logos: 'collected-fort-st-john-north-peace-museum' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M4 126L34 119L45 114Q28 98 28 78Q32 40 74 18Q108 1 152 0Q196 1 234 19Q274 40 278 78Q278 96 268 107L282 114L300 121L291 142L294 163Q270 168 248 165Q200 150 150 150Q100 152 62 170Q44 170 24 166L26 146L1 131Z',
  draw(k) {
    const serif = { font: 'libre-baskerville-700', fill: k.metal }
    const year = { font: 'libre-baskerville-400', h: 11, w: 34, fill: BLACK, stroke: BLACK, strokeWidth: 0.7 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Arch', k.p('M52 118Q38 104 38 78Q44 42 90 21Q118 9 152 9Q190 9 222 23Q264 43 269 78Q269 96 258 110L221 116Q236 100 236 79Q230 34 152 32Q72 35 68 80Q69 104 86 116Z', GREEN),
        k.pathText('Fort St. John', { ...serif, along: 'M66 66Q82 27 152 25Q222 27 250 70', h: 13.500, fit: true })),
      k.layer('Figures', k.p(k.traced(ID, 'figures'), BLACK), k.text('1794', { ...year, x: 101, y: 104, turn: -8 }), k.text('1994', { ...year, x: 201, y: 101, turn: 8 })),
      k.layer('Ribbon', k.p('M52 122Q46 134 54 148Q58 156 62 164Q104 144 150 143Q202 144 246 160Q252 154 256 140Q258 128 252 122Q200 108 150 108Q96 110 52 126Z', YELLOW, k.metal, 3.200),
        k.p('M13 132L46 122Q46 136 52 148L58 161L26 160L36 146ZM52 120L68 110Q76 110 76 117L48 135Q46 126 52 120ZM290 125L262 115Q268 122 262 134L254 156L284 159L280 142ZM240 107L262 117Q266 124 260 132L238 117Q234 110 240 107Z', YELLOW, k.metal, 3),
        k.pathText('BICENTENNIAL', { ...serif, along: 'M71 150Q150 114 240 148', h: 16.500, fit: true, font: 'libre-baskerville-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
