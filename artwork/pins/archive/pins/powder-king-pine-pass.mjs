const [NAVY, BLUE, PLUM, WHITE] = ['#33307c', '#38a3dc', '#93466b', '#f1f0ee']

// The racer: raised metal, then what is white inside it.
const RACER = 'M121 40L124 48Q127 58 130 64Q139 66 142 72Q144 79 147 88Q149 94 146 104Q146 112 149 117L155 119L156.500 114.500H159L161 121L178 126L179 122Q184 121 184 130Q190 138 185 146Q178 153 169 149Q163 145 163 137Q159 133 146.500 132L146 137Q153 143 150 148L146 152H127L133 146L113 129Q101 121 99.500 111Q103 103 101 95Q92 95 80 105L68 113L60 98L74 95L101 71L102.500 60Q97 62 86 75L76 80L104 45Z'
const WHITES = [
  'M101 77Q104 84 110 84Q117 83 115 78L122 73.500Q125 84 132 88Q131 101 119 102.500Q112 102 107 101L105.500 97L101.500 90L95 87L88 88L86 92L90 94L101 89Z', 'M112 51Q116 48 121 52Q116 52 116 56Q121 56 123 59L127.500 68L124.500 73L122.500 64L115 62Q112 58 112 51Z',
  'M115.500 107L121 108L123 116L121 117L118 112ZM113 112L112 118L116 125L122 130L124.500 128L119 121L115 115ZM131 97L134 100L135 109L131 102ZM141.500 97L143 98V108L144 117L137.500 116L138.500 123L136.500 117L141 106ZM131 117L125 121L127 124L133 128L141 134.500L142 130L137 128L134 121ZM136.500 81L141 84L144 93L137 88.500ZM130 74.500L140 77.500V79ZM149 122L147 127L160 129L165 133L168 131L158 125ZM128 130L133 134L131 136ZM137 138L141 139L137 143L135 141ZM142 145L145 143L147 145.500ZM173 133L180 133L183 140L177 135.500ZM167 137L169 136L172 141L169 143Z'
]
const FLAKES = [[81, 117], [89, 113], [95, 120], [78, 130], [85, 128], [92, 130], [103, 132], [111, 134], [88, 137], [99, 138], [83, 141], [77, 143], [93, 143], [102, 145], [118, 142], [125, 145], [89, 153], [72, 131], [156, 97], [153.500, 107], [161, 108], [169, 102], [177.500, 101], [187, 101], [194.500, 102], [166, 114], [177, 114], [184, 112], [191, 114], [197, 121], [190, 124], [193.500, 135], [152.500, 138], [159, 141]]

export default {
  id: 'powder-king-pine-pass',
  title: 'Powder King, Pine Pass', place: 'Pine Pass', topic: 'north',
  listings: ['137976019151'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [290, 275], mm: 27, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'A racer charges through the snow above a banner that simply says ski.',
  about: ['Powder King is the ski hill at Pine Pass, in the Rockies between Mackenzie and Chetwynd, and its pin is as full as a good snow year.', 'Number one leans into a turn in a cloud of flakes, inside a ring of deep purple. Plum ribbons, blue stripes and one more snowflake fill in the rest.'],
  details: [
    { part: 'Skier', label: 'The skier', words: 'A racer wearing bib number 1, sketched in gold on white, with a pole in each hand.' },
    { part: 'Ski banner', label: 'S·K·I', words: 'Slab letters with little diamonds between them, on a folded plum ribbon.' },
    { part: 'Snowflake', label: 'The snowflake', words: 'Eight blunt arms on a dark purple lens.' },
    { part: 'Pine Pass', label: 'Pine Pass, B.C.', words: 'The place name curves along the bottom of the pin.' }
  ],
  links: [{ label: 'Mackenzie identity', to: { view: 'gallery', logos: 'collected-municipality-mackenzie' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M34 98A112 112 0 0 1 256 98L286 98Q290 98 290 102V253Q290 257 286 257H214Q184 275 145 275Q106 275 76 257H4Q0 257 0 253V102Q0 98 4 98Z',
  draw(k) {
    const m = k.metal
    const shape = (d, fill, w = 5) => k.p(d, fill, m, w)
    const both = (d) => d + k.shift(d, { sx: -1, sy: 1, x: 290 })
    const ribbon = 'M62 186Q66 163 80 163Q145 135 210 163Q224 163 228 186L222 214Q219 220 212 216Q145 180 78 216Q71 220 68 214Z'
    const word = { font: 'nunito-900', fill: m }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Stripes', k.p(both('M7 105H50V128H7ZM7 133H50V140H7ZM7 145H50V152H7ZM7 157H50V163H7ZM7 168H50V174H7ZM7 179H50V185H7ZM8 250L42 215L88 250Z'), BLUE)),
      k.layer('Ring', shape(k.ellipse(145, 112, 104), NAVY), shape(k.ellipse(145, 112, 69), WHITE)),
      k.layer('Powder King', k.arcText('POWDER', { ...word, cx: 145, cy: 112, r: 74.500, h: 25, at: -45, span: 100 }), k.p(k.star(178, 32, 4.500, 3.400, 4), m), k.arcText('KING', { ...word, cx: 145, cy: 112, r: 74.500, h: 25, at: 63.500, span: 64 })),
      k.layer('Skier', k.move(11, -1.500, k.p(RACER, m) + k.p(WHITES.join(''), WHITE) + k.p('M111.500 88L117 82H119.500V95H124V99H112V95.500H115.500V89.500H111.500ZM123.500 88L130 86L130.500 88.500L124 91ZM104 92H113V94.500H104Z', m) + k.p(FLAKES.map(([x, y]) => k.rect(4.200, 10, 2, x - 2.100, y - 5)).join(''), m)), k.c(145, 112, 69, 'none', m, 5)),
      k.layer('Pine Pass', shape('M42 214L66 194H224L248 214Q208 270 145 270Q82 270 42 214Z', WHITE), k.arcText('PINE PASS·B.C.', { ...word, cx: 145, cy: 160, r: 105.500, h: 18.500, inside: true, span: 101 })),
      k.layer('Ribbon tails', k.p('M72 158H92L88 172H72ZM218 158H198L202 172H218Z', m), shape(both('M62 190L4 253L10 232L2 222L30 192Z'), PLUM, 4), shape(both('M30 152L78 143L88 166L70 180L62 204Q40 204 34 194Q29 190 30 152Z'), PLUM)),
      k.layer('Snowflake', shape('M78 216Q145 175 212 216Q145 262 78 216Z', NAVY), k.repeat(4, (i) => k.rot(45 * i, 145, 217, k.l('M145 201.500V232.500', m, 6)))),
      k.layer('Ski banner', shape(ribbon, PLUM), k.rot(-15, 93, 188, k.text('S', { x: 93, y: 204, h: 32, font: 'rokkitt-800', fill: m })), k.text('K', { x: 145, y: 188, h: 32, font: 'rokkitt-800', fill: m }), k.rot(15, 197, 188, k.text('I', { x: 197, y: 204, h: 32, font: 'rokkitt-800', fill: m })),
        k.p(k.star(121, 177, 7, 4, 4, -5) + k.star(169, 177, 7, 4, 4, 5), m)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
