const BLUE = '#3a83b4'
const FUR = '#12508f'
const LINE = '#0f1c30'
const CREAM = '#f4dcb4'
const CAP = '#3b3226'
const WHITE = '#f3f6f7'
const RED = '#cf2128'

export default {
  id: 'invictus-games-2025-bmo-bear',
  title: 'BMO bear, Invictus Games 2025',
  place: 'Vancouver',
  topic: 'games',
  listings: ['186954885735'],
  kind: 'round',
  size: [300, 300], mm: 38, sizeFrom: 'usual', ground: BLUE, when: '2025',
  blurb: 'A blue bear in an Invictus Games cap, with the tip of its tongue out.',
  about: [
    'BMO, the Bank of Montreal, brought this bear to the Invictus Games in Vancouver and Whistler in 2025. It is the bank’s blue all over, with a cream muzzle and a big red nose.',
    'The cap carries the name of the Games and the message hidden inside it.'
  ],
  details: [
    { part: 'Cap', label: 'I am', words: 'Three letters on the cap are lit up in yellow. Read alone they say “I AM”.' },
    { part: 'Bear', label: 'The bear', words: 'Freckles, a crooked grin and one small glint in each eye.' },
    { part: 'BMO', label: 'BMO', words: 'The bank’s initials stand beside its red roundel.' }
  ],
  links: [
    { label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } },
    { label: 'Whistler identity', to: { view: 'gallery', logos: 'collected-municipality-whistler' } }
  ],
  backSeen: true,
  draw(k) {
    const line = (d, width = 2.500, ink = LINE) => k.l(d, ink, width)
    const cap = { font: 'saira-800', h: 11, align: 'left', fill: '#a59d8c' }
    const lit = { ...cap, fill: '#f2c648' }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Ring', k.c(151, 151, 131.500, 'none', WHITE, 4)),
      k.layer('Bear',
        k.p('M106 92C94 89 80 88 70 95C58 104 56 122 64 133Q68 139 73 139C71 170 92 214 150 215C205 215 228 178 226 146C238 145 246 132 244 116C241 100 226 94 206 98Z', FUR, LINE, 2.600),
        k.p('M76 102L83 101L84 107L80 115L81 120Q76 123 69 120L75 116L79 109Z', WHITE), k.p('M218 111L224 109L226 114L224 121L231 127L229 131Q221 131 221 125L219 117Z', WHITE),
        k.c(125, 152, 6, LINE), k.c(177, 154, 6, LINE), k.c(125.500, 153, 2.200, WHITE), k.c(179, 155.500, 2.200, WHITE),
        k.p('M150 156C172 156 180 166 182 180C184 198 174 209 150 209C126 209 116 198 116.500 180C118 166 128 156 150 156Z', CREAM, LINE, 2.500),
        k.p('M157 195Q160 203 166 201Q171 199 168 190Z', RED, LINE, 2), line('M123 182Q130 197 142 196Q149 195 149 185Q151 196 161 194Q172 192 175 181'),
        k.p('M150 164Q165 164 165 172Q163 183 149 184Q135 183 133 173Q133 164 150 164Z', RED, LINE, 1.800),
        [[127, 174], [130, 180], [134, 181], [165, 181], [169, 177], [171, 180]].map(([x, y]) => k.c(x, y, 1.100, LINE)).join('')),
      k.layer('Cap',
        k.p('M147 37Q153 32 160 37C188 42 203 62 204 88L202 105L197 136Q194 141 187 139Q170 129 150 129Q130 130 118 137Q111 138 110 131L107 100C101 72 116 42 147 37Z', CAP, LINE, 2.600),
        line('M108 100Q155 91 203 105M108 105Q155 96 201 110M107 91Q155 84 204 95'), 
        k.text('INV', { x: 116, y: 69, w: 27, ...cap }), k.text('I', { x: 145, y: 69, ...lit }), k.text('CTUS', { x: 150.500, y: 70, w: 41, ...cap }),
        k.text('G', { x: 121, y: 83, ...cap }), k.text('AM', { x: 131, y: 83, w: 27, ...lit }), k.text('ES', { x: 160.500, y: 83, w: 19, ...cap })),
      k.layer('BMO', k.text('BMO', { x: 120, y: 248, h: 20, w: 72, font: 'tinos-700', fill: WHITE }), k.c(188, 240, 22, RED),
        k.p('M176.500 242.500V229Q177 226 180 227L188 235L196 227Q199 226 199.500 229V242.500L194 238.500L188 243L182 238.500ZM176.500 245.500H199.500V252H176.500Z', WHITE))
    ]
  }
}
