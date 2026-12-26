import { lionsEmblem } from './fort-st-james-lions-moose.mjs'
const ID = 'hazelton-skeena-lions'
const [PURPLE, YELLOW, RED, GREEN, WHITE] = ['#46266a', '#fbd61d', '#cf1626', '#157a41', '#fbf6ea']
const ARCH = 'M62 142A96 96 0 0 1 238 142L212 157A65 65 0 0 0 90 157Z'
const PLATE = 'M27 204Q150 234 274 201L295 247Q150 296 8 250Z'

export default {
  id: ID,
  title: 'Skeena Lions, The Northern Lights',
  place: 'Hazelton',
  topic: 'north',
  listings: ['306039499715'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 283], mm: 32, sizeFrom: 'usual', ground: PURPLE, maker: 'Juniper, Lacombe, Alberta',
  blurb: 'The aurora in yellow and red, dancing over Hazelton for the Skeena Lions.',
  about: ['The Skeena Lions of Hazelton borrowed the best show in the northern sky for their pin.', 'Jagged curtains of yellow, red and purple light stand up behind a white arch that names them. Dark green forest fills in below, and the Lions emblem has the middle to itself.'],
  details: [
    { part: 'Aurora', label: 'The northern lights', words: 'Tall ragged bars of colour, each one outlined in gold.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'An L on blue in a gold wheel with a lion’s head on each side.' },
    { part: 'Arch', label: 'The arch', words: 'THE NORTHERN LIGHTS in thin capitals.' },
    { part: 'Plate', label: 'Skeena Lions', words: 'The club signs its name on a curved white plate: Skeena Lions, Hazelton BC Canada.' }
  ],
  links: [
    { label: 'The Hazeltons tourism identity', to: { view: 'gallery', logos: 'collected-hazeltons-tourism' } },
    { label: 'Hazelton identity', to: { view: 'gallery', logos: 'collected-municipality-hazelton' } }
  ],
  backing: { pattern: 'smooth', fitting: 'two-clutches', text: [{ lines: ['JUNIPER', 'LACOMBE ALTA', 'CANADA'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M7 23Q75 0 150 0Q225 0 291 21Q301 25 299.500 34L265 200H274L296 247L247 264L242 283H61L57 266L8 251L27 203L40 206L0.500 40Q-1 27 7 23Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), k.metal, k.metal, 4.500) + k.p(k.traced(ID, name), fill)
    const type = { font: 'jost-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.7 }
    return [
      k.layer('Ground', k.p(this.cut, PURPLE)),
      k.layer('Aurora', t('yellow', YELLOW), t('red', RED), k.l('M50 40L58 33V42M102 60L104 42L114 40L120 50M120 58L124 90M154 60L152 86M160 40L172 36M240 90L236 36L244 32L250 36L260 32L252 88M300 50L286 50L282 64L272 72L270 80M268 84L262 140', k.metal, 2.400)),
      k.layer('Forest', t('green', GREEN), k.p('M56 262H246L240 284H60Z', GREEN), k.l('M61 184L58 188L64 192L60 196L65 200M242 156L246 164L240 170L246 176L243 184M264 152L268 158L264 164', k.metal, 2.400)),
      k.layer('Emblem', k.p('M150 117Q205 118 212 178Q212 210 188 210H110Q88 207 88 180Q92 118 150 117Z', PURPLE, k.metal, 3), k.p('M148 132Q178 132 188 146Q198 162 198 178Q196 201 176 201H122Q105 198 105 176Q106 158 118 142Q126 132 148 132Z', WHITE, k.metal, 3), lionsEmblem(k, 149, 167, 30, { blue: '#1a1f6e' })),
      k.layer('Arch', k.p(ARCH, WHITE, k.metal, 3.200), k.arcText('THE NORTHERN LIGHTS', { ...type, cx: 149, cy: 183, r: 70.500, h: 17, at: 0, span: 128 })),
      k.layer('Plate', k.p(PLATE, WHITE, k.metal, 3.200), k.pathText('SKEENA LIONS', { ...type, along: 'M55 230Q150 250 244 230', h: 14.500, fit: true }), k.pathText('HAZELTON BC CANADA', { ...type, along: 'M25 248Q150 282 278 246', h: 16, fit: true })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
