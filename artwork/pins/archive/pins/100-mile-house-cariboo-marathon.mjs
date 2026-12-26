const SNOW = '#e4e2d2'
const SKY = '#2a86cf'
const HAT = '#9db0ac'
const RED = '#c4242f'
const NAVY = '#14182c'
const ID = '100-mile-house-cariboo-marathon'

export default {
  id: ID,
  title: 'Cariboo Marathon, 100 Mile House',
  place: '100 Mile House',
  topic: 'games',
  listings: ['158103448181'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [271, 300], mm: 27, sizeFrom: 'ruler', ground: SNOW,
  blurb: 'All hat, two boots and a pair of very long red skis.',
  about: [
    'The Cariboo Marathon is a cross-country ski race at 100 Mile House. This skier has arrived in full ranch dress, with tooled cowboy boots clicked into red skis.',
    'The hat is so big that hands, poles and boots are all anyone can see of the person under it. Its crown breaks through the top of the pin.'
  ],
  details: [
    { part: 'Hat', label: 'The hat', words: 'A grey ten-gallon hat with a black band and a red maple leaf on the front.' },
    { part: 'Boots', label: 'The boots', words: 'Black cowboy boots, every seam and curl of the tooling picked out in gold.' },
    { part: 'Skis', label: 'The skis', words: 'Long red skis run almost edge to edge and curl up at the tips.' },
    { part: 'Lettering', label: 'Cariboo Marathon', words: 'The race is named in gold round the foot, under 100 Mile House, B.C.' }
  ],
  links: [{ label: '100 Mile House identity', to: { view: 'gallery', logos: 'collected-municipality-100-mile-house' } }],
  backing: { pattern: 'lettered', repeat: 'SOUVENIRS (604) 936-7332', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M118 0C128 1 134 8 137 20C140 36 141 52 146 65C162 62 186 62 200 67C216 72 229 84 239 99C249 115 255 134 263 150C269 161 271 172 271 188V230C267 242 257 253 246 263C224 283 190 297 153 299.500C113 301 70 291 45 275C25 263 8 249 2 235C0 229 0 216 0 206C1 186 5 160 9 140C13 120 18 105 24 97C34 86 56 80 78 78C84 68 84 45 86 28C88 12 98 2 118 0Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 2.600) => k.p(d, fill, g, width)
    const wheel = (x, y, r) => k.p(k.ellipse(x, y, r * 0.85, r), 'none', g, 2.400) + k.l([20, 80, 140].map((a) => { const t = a * Math.PI / 180; return `M${(x - 0.85 * r * Math.cos(t)).toFixed(1)} ${(y - r * Math.sin(t)).toFixed(1)}L${(x + 0.85 * r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}` }).join(''), g, 1.800)
    return [
      k.layer('Ground', k.p(this.cut, SNOW)),
      k.layer('Mountains', k.p('M4 146L30 131L38 137L52 124L20 100L0 110Z', SKY), k.l('M4 146L30 131L38 137M32 144L52 124', g, 2.600), k.p('M178 128L188 119L205 111L218 121L236 106L206 76H190Z', SKY), k.l('M180 134L188 120L205 111L218 121L234 107M218 121L215 127', g, 2.600)),
      k.layer('Poles', k.l('M30 166L92 145M70 133L92 130M10 176L20 171', g, 2.600), wheel(23, 166, 12.500), wheel(64, 137, 10), k.l('M122 125Q128 140 140 132Q146 126 143 119M128 128L130 136M134 126L136 133M160 119Q164 128 174 126Q184 124 181 115M166 118L168 124M173 117L175 123', g, 2.400)),
      k.layer('Skis',
        at('M39 171H70L74 178H33ZM80 171L93 178H80Z', RED), at('M32 181H94V185H31Z', RED, 1.800), at('M156 167H206C230 166 248 161 260 155C257 165 240 175 212 176H156Z', RED), at('M158 179H214C236 178 252 170 261 160C258 172 240 182 215 183H158Z', RED, 1.800),
        at('M23 188H95V196H15Z', RED), at('M150 187H214C236 186 250 180 258 172C255 186 240 196 212 197H150Z', RED), at('M14 199H214C236 198 250 192 257 182C254 194 240 202 226 202H12Z', RED, 1.800), k.l('M74 175L78 167M70 171L76 166L82 170', g, 2)),
      k.layer('Boots', k.p('M97 128L122 124L126 134C130 142 131 152 134 160C142 168 158 170 161 176C162 184 158 186 152 185C158 192 150 199 140 199L94 199L96 180L90 150Z', g), k.p(k.traced(ID, 'boots'), NAVY)),
      k.layer('Lettering',
        k.p('M0 201H271V300H0Z', NAVY), k.p('M34 201H232C214 232 178 248 133 248C88 248 52 232 34 201Z', g, g, 2), k.l('M4 201H268', g, 3),
        k.text('100 MILE HOUSE', { x: 129, y: 220, h: 13.500, w: 150, font: 'rokkitt-800', fill: NAVY }), k.text('B.C.', { x: 129, y: 237, h: 13, w: 34, font: 'rokkitt-800', fill: NAVY }),
        k.arcText('CARIBOO MARATHON', { cx: 134, cy: 128, r: 156.500, h: 29, inside: true, span: 105, at: 179, font: 'rokkitt-500', fill: g, stroke: g, strokeWidth: 1.4 })),
      k.layer('Hat',
        at('M24 105C30 90 60 82 82 80C92 68 88 50 91 30C94 12 104 5 116 5C126 6 131 14 133 26C136 44 138 58 143 70C160 66 188 65 198 71C206 76 206 90 194 101C176 118 140 127 92 128C56 128 26 120 24 105Z', HAT, 3),
        k.p('M112 80L145 78L150 96L118 97L103 86Z', NAVY, g, 2.400),
        k.l('M80 80C104 82 112 96 128 103C150 112 178 106 198 84M46 91Q58 85 74 86M116 6Q122 14 118 20Q122 26 126 22M106 20Q110 30 104 36', g, 2.400),
        `<g>${k.p('M113 32L118 42L125 38L123 52L132 45L133 50L140 49L137 57L141 60L126 68L127 72L114 70.500L114.500 77H111.500L112 70.500L99 72L100 68L87 60L91 57L88 49L95 50L96 45L103 52L101 38L108 42Z', RED, g, 2.600)}</g>`),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
