const WHITE = '#f0ebe0'
const RED = '#d6484c'
const GREEN = '#1b7a3c'

export default {
  id: 'penticton-summer-games-1978',
  title: 'I Support the B.C. Summer Games, Penticton 1978',
  place: 'Penticton',
  topic: 'games',
  listings: ['820273278315'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, when: '1978', maker: 'The Gold Leaf Imprinters, Vernon',
  blurb: 'A supporter’s badge for the 1978 Summer Games, with an Okanagan peach on the frame.',
  about: [
    'Penticton held the B.C. Summer Games from August 16 to 20, 1978. This badge let the people cheering from the sidelines say they were part of it.',
    'The words march around a square frame that is broken in two places: by the flame of the torch at the top, and by a peach at the foot, for the orchards around the city.'
  ],
  details: [
    { part: 'Flag', label: 'The torch and flag', words: 'The torch is only a gap in the green, with the flame printed in red above. A dogwood shares the flag.' },
    { part: 'Peach', label: 'The peach', words: 'Two green leaves and three red strokes are enough to say Okanagan.' },
    { part: 'Frame', label: 'The frame', words: 'Penticton, 1978, Games and B.C. Summer each take a side of the square.' },
    { part: 'Lettering', label: 'I Support', words: 'The promise is over the top and the dates are underneath.' }
  ],
  links: [
    { label: 'Penticton identity', to: { view: 'gallery', logos: 'collected-municipality-penticton' } },
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }
  ],
  backSeen: true,
  draw(k) {
    const word = { font: 'jost-400', fill: RED, stroke: RED, strokeWidth: 0.7 }
    const five = (d) => Array.from({ length: 5 }, (_, i) => k.shift(d, { x: 161, y: 128, turn: 72 * i })).join('')
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Ring', k.c(150, 150, 134, 'none', RED, 4.200)),
      k.layer('Flag', k.p('M94 94Q94 101 100 101Q107 101 109 99Q114 104 114 116V165H94Z M119 165V116Q119 104 124 99Q127 101 132 98Q133 94 137 94H205V165Z', GREEN),
        k.p(five('M0 -7L-7 -10C-10 -14 -4 -19 0 -23C4 -19 10 -14 7 -10Z'), WHITE)),
      k.layer('Flame', k.p('M107 90C101 84 106 77 108 74L110 77C113 72 116 68 116 61C122 68 120 74 122 78L124 75C128 82 126 88 121 91Q114 95 107 90Z', RED), k.l('M111 88C110 84 113 82 114 78M118 88C120 84 119 82 119 80', WHITE, 1.300)),
      k.layer('Peach', k.p('M202 184C198 178 188 180 182 187C188 190 198 190 202 184Z M203 183C200 178 204 173 209 172C211 178 209 182 203 183Z', GREEN),
        k.l('M201 187C192 189 188 198 192 206C196 214 206 216 208 220C216 214 224 208 223 198C221 189 212 184 204 187M201 187C206 190 214 189 217 198C219 206 214 212 210 216M204 213C198 209 196 202 198 196', RED, 1.500)),
      k.layer('Frame',
        k.l('M103 75H71Q66 75 66 80V197Q66 202 71 202H184M120 61H235Q240 61 240 66V186Q240 191 235 191H227', GREEN, 2.800),
        k.text('PENTICTON', { x: 183, y: 86, h: 14, w: 102, ...word }), k.text('GAMES', { x: 137, y: 192, h: 14, w: 76, ...word }),
        [...'1978'].map((d, i) => k.text(d, { x: 225, y: 109 + i * 21, h: 14, ...word })).join(''),
        k.rot(90, 81, 137, k.text('B.C. SUMMER', { x: 81, y: 137, h: 13.500, w: 117, ...word }).replace('<path', '<path transform="translate(0 6.7)"'))),
      k.layer('Lettering',
        k.arcText('I SUPPORT', { cx: 150, cy: 150, r: 105, h: 22, span: 65, at: 0, ...word, strokeWidth: 0.1, font: 'archivo-narrow-400' }),
        k.arcText('AUGUST 16-20', { cx: 150, cy: 150, r: 125, h: 22, span: 95, at: 180, inside: true, ...word, strokeWidth: 0.1, font: 'archivo-narrow-400' }))
    ]
  }
}
