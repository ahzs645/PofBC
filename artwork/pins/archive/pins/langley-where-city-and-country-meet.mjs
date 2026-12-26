const NAVY = '#201659'
const TEAL = '#236c8f'
const RED = '#c02a2b'
const WHITE = '#e9e8e4'
const YELLOW = '#e2b631'

export default {
  id: 'langley-where-city-and-country-meet',
  title: 'City of Langley, Where City and Country Meet', place: 'Langley', topic: 'towns',
  listings: ['296872242903'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [300, 267], mm: 20, sizeFrom: 'ruler', ground: NAVY,
  cut: 'M0 150A150 150 0 0 1 300 150V263Q300 267 296 267H4Q0 267 0 263Z',
  blurb: 'The city crest on a blue disc, framed by a gold doorway with a rough hammered ground.',
  about: ['“Where City & Country Meet” runs round this disc in tall gold letters. It fits a small city at the edge of the Fraser Valley farms.', 'The frame is built like a doorway, with a navy arch outside and pebbled gold in the corners. In the middle, under a crown of red brick, is an earlier crest of the city.'],
  details: [
    { part: 'Crest', label: 'The crest', words: 'A brick crown sits over a shield of navy, red and white, with a yellow ribbon below.' },
    { part: 'Slogan', label: 'Where City & Country Meet', words: 'The slogan goes nearly all the way round the disc.' },
    { part: 'Nameplate', label: 'City of Langley', words: 'The name is cut into a gold bar in navy letters.' }
  ],
  links: [
    { label: 'Langley (City) identity', to: { view: 'gallery', logos: 'collected-municipality-langley-city' } },
    { label: 'Langley City flag', to: { view: 'flags', flag: 'commons-langley-british-columbia-flag' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const m = k.metal
    const at = (d, fill, w = 2) => k.p(d, fill, m, w)
    const mirror = (markup) => k.move(299.200, 0, markup, -1, 1)
    // The pebbled gold: small struck dots on a loose grid, kept to the frame between arch and disc.
    let pebbles = ''
    for (let row = 0; row < 48; row++) for (let i = 0; i < 48; i++) {
      const [x, y] = [28 + 5.200 * i + (row % 2) * 2.600 + Math.sin(row * 7 + i * 3), 28 + 4.900 * row + Math.cos(row * 5 + i * 11)]
      const far = Math.hypot(x - 149.600, y - 148)
      if (far > 115 && y < 257 && x > 29 && x < 271 && (y > 154 || far < 123) && (y < 138 || y > 154) && Math.abs(x - 149.600) > (y < 60 ? 7 : 0)) pebbles += `M${x.toFixed(1)} ${y.toFixed(1)}h.1`
    }
    const wall = 'M131 97Q149 93 167 97L168 107L173 109L172 116H129L128 109L132 107Z'
    const shield = 'M121.600 116H177.600V146Q177 160 166 170L150 182L134 170Q122 160 121.600 146Z'
    const curl = at('M113 178Q110 168 113 163Q119 160 125 164Q132 170 130 179L124 180Q121 174 114 174Z', YELLOW)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Frame',
        k.p('M22 267V148A127.600 127.600 0 0 1 277.200 148V267Z', m), k.l(pebbles, k.struck, 2),
        k.p('M29 257V154H36M270 257V154H263', 'none', k.struck, 1.200), k.l('M27 142A122.600 122.600 0 0 1 142 25.600M157 25.600A122.600 122.600 0 0 1 272 142', k.struck, 1.200),
        k.c(149.600, 148, 109, TEAL, m, 5)),
      k.layer('Slogan', ...[[k.struck, 2.400], [m, 1]].map(([ink, width]) => k.arcText('WHERE CITY & COUNTRY MEET', { cx: 149.600, cy: 148, r: 79, h: 22.500, at: 1, span: 257, font: 'archivo-narrow-400', fill: ink, stroke: ink, strokeWidth: width }))),
      k.layer('Nameplate', k.p(k.rect(131, 21, 1, 84, 209), m), k.text('CITY OF LANGLEY', { x: 149.500, y: 227, h: 15, w: 121, font: 'oswald-600', fill: NAVY })),
      k.layer('Crest',
        k.p('M132 97L126 84Q132 88 136 94L141 82L149 93L157 82L163 94Q167 88 172 84L166 97Z', m),
        at(wall, RED, 2.200), k.l('M131 102Q149 98 168 102M129 108.500Q149 104 172 108.500M141 95V101M157 95V101M137 101V107M149 100V106M161 101V107M142 107V115M156 107V115', m, 1.700),
        k.p(shield, RED), k.p('M121.600 116H177.600V134L172 137L167 133.500L161 137L155.500 133.500L150 137L144 133.500L138 137L132.500 133.500L127 137L121.600 134Z', NAVY, m, 1.800),
        at('M150 139L172.500 161Q170 166 165 171L160 168L150 158L139 169L134 170Q130 166 127 161Z', WHITE, 1.800), k.p('M136.500 153Q143 149 150 153Q157 155 163.500 152L172 161Q162 164 157 162L150 157L143 162Q136 164 128 161Z', NAVY, m, 1.500), at('M150 159L163 170.500L150 181.500L137 170.500Z', RED, 1.800), k.p('M146 166H154L152.500 169V176H147.500V169Z', m),
        k.c(133.500, 125, 4.600, m), k.c(165.500, 125, 4.600, m), k.p(k.star(149.600, 125, 5.600, 4, 8), m), k.c(149.600, 125, 2, NAVY),
        k.p(shield, 'none', m, 2.800),
        curl, mirror(curl), at('M108 181Q113 179 118 182Q149 192 181 182Q186 179 191 181L188 197Q183 200 178 195Q149 204 121 195Q116 200 111 197Z', YELLOW), k.pathText('CITY OF LANGLEY', { along: 'M116 192Q149 201 183 192', h: 5.600, w: 60, font: 'arimo-700', fill: k.struck })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7), k.l('M20 264V148A129.600 129.600 0 0 1 279.200 148V264', m, 2.800))
    ]
  }
}
