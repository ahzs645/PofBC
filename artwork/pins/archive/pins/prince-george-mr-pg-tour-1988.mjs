const [BLACK, WHITE, RED, GREEN] = ['#17161a', '#eeeef2', '#94161b', '#24633a']

export default {
  id: 'prince-george-mr-pg-tour-1988',
  title: 'Mr. PG Tour, 1988',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['386823904013'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 23, sizeFrom: 'ruler', ground: '#d6aa51', when: '1988',
  blurb: 'Mr. PG hops out of a red vintage car for a club tour in 1988.',
  about: ['The Vintage Car Club of Canada went touring in 1988 and named the run after Prince George’s log man.', 'The pin is polished bare gold with the picture dropped into it. Mr. PG waves from the running board of a long red open car, and the club’s own badge sits above the hood.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'All in white, with one foot on the car and one on the road.' },
    { part: 'Car', label: 'The car', words: 'A deep red open car with black tires and gold hubs.' },
    { part: 'Club', label: 'Vintage Car Club of Canada', words: 'The club’s badge has the front of an old car behind a green maple leaf.' },
    { part: 'Tour', label: 'Mr. PG Tour 1988', words: 'Plain black letters straight on the gold.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const m = k.metal
    const at = [81, 98]
    const white = (d) => k.p(d, WHITE, k.struck, 1.800)
    const word = (words, x, y, h, w) => k.text(words, { x, y, h, w, align: 'left', font: 'arimo-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.600 })
    const ring = { cx: at[0], cy: at[1], r: 40.500, h: 8.500, font: 'arimo-700', fill: k.struck }
    const wheel = (x, y) => [k.c(x, y, 26, BLACK, m, 2), k.c(x, y, 17.500, RED, m, 3.400), k.c(x, y, 9.500, 'none', m, 1.800), k.c(x, y, 4.600, m, k.struck, 1.200)]
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Club',
        k.c(...at, 51.500, WHITE, k.struck, 1.600), k.c(...at, 38, m, k.struck, 1.600), k.p('M103 70Q120 84 119 103Q116 120 105 128L103 100Z', WHITE), k.p('M80 134Q98 134 112 121L108 116Q98 128 80 128Z', BLACK),
        k.p('M64 72H100V78H64ZM64 82H84V86H64ZM88 120L101 120L104 125L96 131Z', WHITE, k.struck, 1.400), k.p('M66 91H102V96H66ZM74 98H100V120H74Z', 'none', k.struck, 2), k.l('M80 98V120M87 98V120M94 98V120M60 68H104', k.struck, 1.800), k.c(107, 109, 5, BLACK), k.p('M104.500 98H109.500V128H104.500Z', BLACK), k.c(70, 100, 4, RED, k.struck, 1.400), k.c(103, 98, 3.600, RED, k.struck, 1.400),
        k.arcText('VINTAGE', { ...ring, at: -49, span: 77 }), k.arcText('CAR', { ...ring, at: 27, span: 33 }), k.arcText('CLUB', { ...ring, at: 87, span: 48 }),
        k.p(k.shift(k.leaf, { scale: 0.640, x: 7, y: 67, turn: -10, about: [50, 50] }), GREEN, m, 2.600), k.l('M60 140L55 98M59 130L38 112M60 130L78 108M59 134L42 137M61 134L82 130', m, 1.800),
        k.p('M41 151H118L115 165H46Z', WHITE, k.struck, 1.800), k.text('OF CANADA', { x: 79.500, y: 162.500, h: 9, w: 66, font: 'arimo-700', fill: k.struck })),
      k.layer('Tour', word('Mr.P.G', 137, 78, 26, 122), word('Tour', 161, 121, 25, 88), word('1988', 203, 162, 24, 91)),
      k.layer('Car', k.p('M134 180L146 161L151 163L144 182Z', RED, m, 1.800), k.p('M62 198Q72 195 74 177Q110 182 143 180Q152 188 154 198L166 214L205 214Q205 200 224 194Q214 189 245 191Q268 196 270 230L262 238Q256 206 232 206Q208 208 202 236H132Q112 212 95 204Q80 197 62 198Z', RED, m, 2.600), k.l('M44 210Q62 192 92 204Q112 212 132 236M80 196Q84 186 85 193L83 197M92 197Q94 187 96 193Q97 199 92 197M100 197L102 189Q106 189 105 196M111 197Q111 188 114 193Q114 198 111 197M119 197L122 189L122 196', m, 2.200), wheel(69, 233), wheel(233, 235)),
      k.layer('Mr. PG',
        white('M147 140Q151 137 156 146L155 160Q157 172 164 178L161 185Q150 176 149 160Z'), white('M191 180L201 176L213 192L197 210L193 206L202 193L191 191Z'), white('M143 200L166 205V213H153L152 229H146Z'), white('M137 231H155Q158 234 155 238H139Q135 235 137 231Z'), white('M177 215H190L187 253H181Z'), white('M169 255H184Q186 258 183 261H170Q166 258 169 255Z'),
        white('M165 176L190 182V217L165 213Z'), white('M165 176L175 171L200 175L190 182Z'), k.text('P', { x: 177.500, y: 196, h: 12, w: 8.500, turn: 6, font: 'arimo-700', fill: BLACK }), k.text('G', { x: 177.500, y: 212, h: 12, w: 9.500, turn: 6, font: 'arimo-700', fill: BLACK }),
        white('M173 153Q172 147 180 144Q188 134 194 140Q200 148 199 158L194 157Q194 176 182 176Q172 170 173 153Z'), k.c(178.500, 156, 1.600, BLACK), k.c(188, 157, 1.600, BLACK), k.l('M173 152Q184 148 198 157M184 149L190 152M183 159V163M177 165Q183 171 189 165', k.struck, 1.800)),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
