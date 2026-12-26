const WHITE = '#eceef4'
const BLACK = '#101114'

export default {
  id: 'creston-white-swan',
  title: 'Creston’s white swan', place: 'Creston',
  topic: 'towns',
  listings: ['287814522425'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 232], mm: 19, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A white swan glides along the top of the town’s name.',
  about: ['Creston’s swan also swims on the town’s flag. Here it has a pin to itself, with the neck held in one long curve.', 'The metal is cut close round the long neck, so the swan’s own shape is the shape of the pin.'],
  details: [
    { part: 'Swan', label: 'The swan', words: 'White enamel fills the whole bird, with the wing feathers drawn in a few gold lines.' },
    { part: 'Head', label: 'The black bill', words: 'The black mask and bill curl down in front of the neck.' },
    { part: 'Name', label: 'Creston, B.C.', words: 'Thin gold capitals run along a black bar that carries the bird like still water.' }
  ],
  links: [
    { label: 'Creston, swan and floral wreath flag', to: { view: 'flags', flag: 'cha-1321-flag-3' } },
    { label: 'Creston identity', to: { view: 'gallery', logos: 'collected-municipality-creston' } }
  ],
  backing: { pattern: 'waffle' }, backSeen: true,
  cut: 'M3 169H39C28 153 12 132 3 112C-1 103 5 95 11 102C22 114 37 121 50 124C63 107 88 91 126 90C168 91 210 107 238 127C222 100 218 56 230 28C239 8 256 0 270 0C284 1 298 16 300 34C300 42 295 44 295 50C296 58 301 64 298 72C295 80 286 81 280 73C271 62 275 46 266 41C258 37 251 44 249.500 58C247 88 262 106 273 125C283 141 286 152 286 169H297Q300 169 300 172V229Q300 232 297 232H3Q0 232 0 229V172Q0 169 3 169Z',
  draw(k) {
    const M = k.metal
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Swan', k.p(this.cut, WHITE),
        k.l('M12 108C28 122 66 132 95 139C118 144 130 148 137 151Q146 153 152 150M137 151C124 155 118 162 116 171M20 118C34 134 50 146 72 156M91 120Q110 112 130 111M119 140Q138 141 152 134M194 154Q208 147 223 146.500M249 140Q256 144 262 152', M, 2.8), k.c(174, 155, 2.4, M)),
      k.layer('Head', k.p('M272 21Q283 15 293 22L302 34L296 44Q296 54 302 66L296 84L278 76Q271 62 274 48Q270 40 270 32Z', BLACK, M, 2.6), k.l('M276 42Q286 41 297 45M283 46Q283 60 293 70', M, 2.6)),
      k.layer('Name', k.p(k.rect(300, 63, 2, 0, 169), BLACK, M, 7), k.text('CRESTON,B.C.', { x: 150.500, y: 210.500, h: 22, w: 272, font: 'varela-round-400', fill: M, stroke: M, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 7.500))
    ]
  }
}
