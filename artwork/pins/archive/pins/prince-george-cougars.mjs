const WHITE = '#dfe3ef'
const RED = '#e2101f'
const MAROON = '#7b1b27'
const C = 'M216 38.500L192 76Q172 62 148 66L153 59.500Q121 56 111 74Q108 81 103 83.500Q90 87 77.500 92.500Q88 91 91.500 95Q93 101 88 103.500Q82 104 78 101Q76 112 84 121L95.500 129.500Q91 117 98 112.500Q108 108 118 116Q131 128 131 142Q127 150 120 149Q112 146 107.500 137Q107 147 111.500 152.500L130 166Q138 148 158 142Q172 139.500 187 143Q208 152 222 170Q198 197 150 197Q96 190 70 155Q50 125 54 90Q60 45 96 25Q120 12 150 13.500Q190 18 216 38.500Z'
const COUGARS = 'M46 227V240Q41 236.500 35 236.500Q26 237 25.500 248Q26 259 35 259Q41 259 46 256V270.500Q41 272 33 272Q12 271 11 249Q12 227 33 226Q41 226 46 227Z'
  + 'M69 226A21 23 0 0 1 69 272A21 23 0 0 1 69 226ZM69 237A7.500 12 0 0 0 69 261A7.500 12 0 0 0 69 237Z'
  + 'M90 227H108.500V250Q109 258 113 258Q117 258 117.500 250V227H131.500V251Q130 272 113 272Q94.500 272 94 250V235Z'
  + 'M171 227V240.500Q164 236.500 159 237Q149 238 149 249Q150 259 158 259.500L160 254L154 248H174L172 253V270Q165 272 156 272Q136 270 135 249Q136 227 158 226Q166 226 171 227Z'
  + 'M177 227.500H199L216 271H200L197 260H186L184 271H171L181 234ZM192 241L188.500 253H195.500Z'
  + 'M211 227.500H236Q252 229 252 241Q252 250 245 253L255 271H239L232.500 259L231 271H217L219 236ZM232 236.500V246Q238 246 239 241Q238 236.500 232 236.500Z'
  + 'M289 229V241Q281 237.500 276 239Q275 242 281 244Q294 249 294 259Q293 272 276 272Q264 272 257 268.500V255Q266 260.500 274 260Q279 258 273 254Q257 249 256 239Q257 227 273 226Q282 226 289 229Z'

export default {
  id: 'prince-george-cougars',
  title: 'Prince George Cougars',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['135246397077'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 279], mm: 25, sizeFrom: 'usual', ground: WHITE, maker: 'Backspin Group',
  blurb: 'A snarling cougar cut out of a big red C, for the city’s Western Hockey League team.',
  about: ['The Prince George Cougars play junior hockey in the Western Hockey League.', 'Their mark is a clever one: the red C is the letter and the night around the cat at once, and the white space inside it is the cougar’s head, jaws wide open.'],
  details: [
    { part: 'Cougar C', label: 'The cougar C', words: 'Follow the inner edge of the C from the brow to the nose, the teeth and the chin.' },
    { part: 'Whiskers', label: 'Whiskers', words: 'Four short strokes of bare metal are enough for an eye and whiskers.' },
    { part: 'Name', label: 'Cougars', words: 'The team’s name fills the base in deep red capitals, each edged in gold.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['BACKSPIN', 'GROUP'], style: 'raised' }] }, backSeen: true,
  cut: 'M80 189A111 107 0 1 1 222 189H294Q300 189 300 195V273Q300 279 294 279H6Q0 279 0 273V195Q0 189 6 189Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8)),
      k.layer('Cougar C', k.p(C, RED, k.metal, 3.6)),
      k.layer('Whiskers', k.p('M123.500 85Q125 80 131 80L145.500 78.500V82L131 83ZM112 98Q126 91 146 90.500V92.500Q128 93.500 112 98ZM118 98.500Q136 94.500 146 97.500Q152 100 150 103Q138 98.500 118 98.500ZM103 105.500Q122 100.500 139 103Q144 105 142 108.500Q128 103.500 103 105.500Z', k.metal, k.metal, 1)),
      k.layer('Team', k.text('PRINCE GEORGE', { x: 153, y: 219, h: 15.5, w: 230, font: 'saira-500', track: 0.3, fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Name', k.p(COUGARS, MAROON, k.metal, 4), k.p(COUGARS, MAROON).replace('<path', '<path fill-rule="evenodd"'))
    ]
  }
}
