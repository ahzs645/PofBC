const PINK = '#cf9fac'
const RED = '#7e1b2d'
const GREEN = '#26362d'
const OLIVE = '#93802f'
const PALE = '#dcc9c4'

export default {
  id: 'kimberley-julyfest-homecoming-1987',
  title: 'Julyfest Homecoming ’87, Kimberley',
  place: 'Kimberley', topic: 'festivals',
  listings: ['285838468943'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: PINK, when: '1987',
  blurb: 'A jolly fellow in lederhosen lifts his stein to everyone who came home.',
  about: [
    'Kimberley dressed itself up as a Bavarian village in the Rockies, and Julyfest is its summer party. In 1987 the town made it a homecoming.',
    'Your host has a feathered hat, embroidered braces and a full stein, and he is waving. The pin is copper, on a field of rosy pink.'
  ],
  details: [
    { part: 'Host', label: 'The host', words: 'Every fold of his moustache and lederhosen is a fine line of copper.' },
    { part: 'Stein', label: 'The stein', words: 'A lidded beer mug nearly as big as his head, foam and all.' },
    { part: 'Lettering', label: 'The lettering', words: 'The words are sunk into a wide copper ring that frames the scene.' }
  ],
  links: [{ label: 'Kimberley identity', to: { view: 'gallery', logos: 'collected-municipality-kimberley' } }],
  backSeen: false,
  cut: 'M0 150A150 150 0 1 1 300 150A150 150 0 1 1 0 150Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 2.800) => k.p(d, fill, g, width)
    const line = (d, width = 2.800) => k.l(d, g, width)
    const here = (...marks) => k.move(4, 4, marks.join(''))
    const face = { cx: 150, cy: 150, font: 'arimo-700', fill: k.struck, stroke: k.struck, strokeWidth: 1.2 }
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Field', k.c(150, 150, 110, PINK)),
      k.layer('Host', here(
        at('M112 122Q103 131 102 141Q111 149 125 150L131 131Z', RED), line('M106 142L118 134M112 146L121 138', 2.400),
        at('M181 119L200 123Q198 134 184 140L178 130Z', RED),
        at('M184 118L187 104L186 85Q191 79 196 87L198 80Q204 77 206 84Q212 84 213 92Q217 99 206 104Q203 112 201 124Z', PINK), line('M196 87L198 92M206 84L206 91', 2.200),
        at('M125 129H181L182 164L184 190H122L125 164Z', GREEN), at('M139 131H168V165H139Z', RED), line('M125 142V166M139 129V166M168 129V166M180 130V164', 3),
        at('M139 143H168V152H139Z', GREEN, 2.400), k.c(152, 148, 6.500, OLIVE, g, 3),
        line('M124 167L139 168H168L183 165M123 180H184M123 186H184', 3), k.c(133, 169, 3.400, GREEN, g, 2.600), k.c(174, 171, 3.800, GREEN, g, 2.600),
        at('M130 190H150V206H131Z', PALE), at('M160 190H179V206H160Z', PALE), at('M131 204H150V222H133Z', RED), at('M160 204H179L178 222H160Z', RED), line('M132 205L150 213L133 220M150 205L132 213M160 206L178 212L160 218', 2.300),
        at('M116 231Q117 222 131 220H151V231Z', GREEN), at('M158 220H175Q193 223 197 232H158Z', GREEN),
        at('M117 95Q111 104 113 114Q118 130 137 135Q160 138 176 130Q185 122 183 108Q183 96 177 86L120 82Z', PINK),
        line('M132 95Q135 103 134 109Q138 121 151 121Q162 122 160 116Q158 103 147 100Q138 99 134 103M160 116Q176 117 183 106M166 100Q172 106 178 103'),
        at('M148 84Q143 92 148 98Q156 102 164 97Q169 89 163 83Z', PINK), k.c(141, 91, 1.900, GREEN), k.c(172, 91, 1.900, GREEN),
        at('M117 86L123 81L130 84L129 95L122 96L116 92Z', GREEN),
        at('M134 74Q136 61 141 54Q145 50 149 54Q153 57 158 50Q162 57 165 67L169 82Z', PINK), at('M136 69Q150 63 165 68L168 81Q150 76 135 74Z', OLIVE),
        at('M113 84Q104 81 106 76Q115 70 128 73Q150 76 167 80Q172 76 177 79Q178 87 171 90Q148 83 130 81Q120 80 113 84Z', PINK),
        at('M124 71L118 62L122 57L119 52L130 49L136 54L137 66L131 72Z', GREEN), line('M121 61L134 60M124 53L133 69', 2.200))),
      k.layer('Stein', here(
        at('M82 101Q71 103 80 110L70 112Q74 121 84 120L87 114Z', PALE), at('M82 128L86 121L85 102Q80 97 88 94Q93 96 97 88Q100 84 104 88L110 98L109 122L113 129L109 138H84Z', OLIVE),
        at('M90 109H105V126H89Z', PALE), line('M86 101H109M85 128H110M84 133H111M95 95L104 95M90 114Q97 108 105 114', 2.600))),
      k.layer('Lettering', k.arcText('JULYFEST', { ...face, r: 119, at: -67, h: 20, span: 65 }), k.arcText('HOMECOMING', { ...face, r: 119, at: 19.500, h: 20, span: 85 }), k.arcText('’87', { ...face, r: 119, at: 84.500, h: 20, span: 20 }),
        k.arcText('KIMBERLEY,', { ...face, r: 140, inside: true, at: 201, h: 20, span: 80 }), k.arcText('B.C.', { ...face, r: 140, inside: true, at: 134, h: 20, span: 30 })),
      k.layer('Rim', k.c(150, 150, 110, 'none', g, 3), k.p(this.cut, 'none', g, 7))
    ]
  }
}
