const GREY = '#6f6d69'
const RED = '#9b2534'
const CREAM = '#e6dabb'
const ID = 'terrace-northern-winter-games-1991'

export default {
  id: ID,
  title: 'Northern BC Winter Games, Terrace 1991',
  place: 'Terrace',
  topic: 'games',
  listings: ['256718874246'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 196], mm: 28, sizeFrom: 'usual', ground: GREY, when: '1991',
  blurb: 'A white bear walks out of the 9 in ’91.',
  about: [
    'Terrace hosted the Northern BC Winter Games in 1991, and a cream-coloured bear strolls through the year. The rare white Kermode bear lives in the forests around the city.',
    'The tail of the 9 is so long that it slips behind the city’s name and comes out below the bottom edge of the pin.'
  ],
  details: [
    { part: 'Bear', label: 'The bear', words: 'A pale Kermode bear in mid stride, its back filling the curve of the 9.' },
    { part: 'Year', label: '91', words: 'The two red numerals have the thick and thin strokes of a fine old book.' },
    { part: 'Terrace', label: 'Terrace', words: 'Widely spaced capitals in raised metal on a red bar.' },
    { part: 'Games', label: 'Northern BC Winter Games', words: 'The line of small capitals parts to let the tail of the 9 go by.' }
  ],
  links: [{ label: 'Terrace identity', to: { view: 'gallery', logos: 'collected-municipality-terrace' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M4 7H226Q234 5 239 1Q246 -2 253 2L254 7H296Q300 7 300 11V180Q300 184 296 184H126C112 192 96 197 78 196Q66 193 72 184H4Q0 184 0 180V11Q0 7 4 7Z',
  draw(k) {
    const g = k.metal
    const flat = (d, fill, line = 4) => k.p(d, fill, g, line) + k.p(d, fill)
    return [
      k.layer('Ground', k.p(this.cut, GREY)),
      k.layer('Year',
        k.p('M147 98L168 90C162 130 138 176 104 187Q88 193 76 191L74 187Q100 180 118 160Q134 140 147 98Z', RED, g, 2.600),
        k.p('M154 27C142 8 118 10 98 26C70 48 58 82 68 101C76 116 100 116 120 106L126 100C110 106 96 100 94 88C92 60 104 34 126 20Q142 14 146 30Z', RED, g, 3),
        k.p('M200 18Q224 18 240 5L247 4L214 100Q212 107 220 109L248 109V113H172V109L186 108Q194 106 197 98L218 34Q220 25 212 24L200 23Z', RED, g, 3)),
      k.layer('Bear', flat(k.traced(ID, 'bear'), CREAM), k.l('M112 82L132 78L138 100M150 84L166 78', g, 2)),
      k.layer('Games', k.text('NORTHERN BC', { x: 73, y: 131, h: 9.500, w: 106, font: 'arimo-700', fill: g }), k.text('WINTER GAMES', { x: 226, y: 131, h: 9.500, w: 112, font: 'arimo-700', fill: g })),
      k.layer('Terrace', k.p(k.rect(264, 32, 0, 18, 137), RED, g, 3), k.text('TERRACE', { x: 150, y: 161, h: 17, w: 216, track: 0.8, font: 'tinos-400', fill: g, stroke: g, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
