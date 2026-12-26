const ID = 'chetwynd-little-giant'
const [RED, GREEN, SKIN, BLACK] = ['#7e2a2b', '#0f6a3d', '#b0694a', '#1a1c1c']

export default {
  id: ID,
  title: 'Chetwynd’s Little Giant',
  place: 'Chetwynd',
  topic: 'north',
  listings: ['255437138464'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [157, 300], mm: 14, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'The town’s lumberjack stands easy on a name plate, axe over one arm.',
  about: ['The Little Giant, Chetwynd’s lumberjack, turns up on pin after pin. Here he is at full length.', 'He has a moustache, a beard, a red shirt and green trousers, and he crosses one tall laced boot over the other as if the day’s cutting is done.'],
  details: [
    { part: 'Face', label: 'The face', words: 'Two curly eyes and a neat moustache are enough to give him a grin.' },
    { part: 'Clothes', label: 'Shirt and trousers', words: 'A red shirt, a studded black belt and green trousers.' },
    { part: 'Axe', label: 'The axe', words: 'The black blade sticks out behind him and gives the pin its odd shoulder.' },
    { part: 'Name', label: 'Chetwynd B.C.', words: 'Tall gold letters on a black plate.' }
  ],
  links: [
    { label: 'Chetwynd identity', to: { view: 'gallery', logos: 'collected-municipality-chetwynd' } },
    { label: 'International Chainsaw Carving Championship identity', to: { view: 'gallery', logos: 'collected-chetwynd-chainsaw-carving' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M107 33C111.1 34.9 115.2 36.8 118 40C120.8 43.2 122.5 46.8 124 52C125.7 57.8 126.8 68.3 128 75C129.2 81.7 131.2 86.8 131 92C130.8 97.2 129 100.5 127 106C125 111.5 122 118.2 119 125C118.7 126.5 118.4 128 118 130C117 135 114.8 146.7 113 155C111.2 163.3 108.3 171.7 107 180C105.7 188.3 106 197 105 205C104 213 102 221 101 228C100 235 99.5 241 99 247L152 247L156 251L157 294L153 298L4 300L0 296L0 252L4 248L58 247C56.2 244.9 54.3 242.8 55 240C55.7 237.2 61 233.7 62 230C63 226.3 61.5 222.8 61 218C60.3 211.3 59.3 201 58 190C56.7 179 54.8 165.5 53 152L36 150L33 146L33 112C29.3 109.2 25.7 106.3 24 102C22.3 97.7 22 91 23 86C24 81 29.2 77 30 72C30.8 67 29.4 61.5 28 56C21.8 55.7 15.5 55.3 12 53C8.5 50.7 7.7 45.8 7 42C6.3 38.2 6.8 33.3 8 30C9.2 26.7 11.3 23 14 22C16.7 21 20.7 22.5 24 24C27.3 25.5 29.7 29.3 34 31C38.3 32.7 44.2 33.3 50 34L57 30C57.1 23.2 57.2 16.5 58 12C58.7 8.1 59.7 5 62 3C64.3 1 67.8 0.4 72 0C77 -0.5 87 -0.5 92 0C96.2 0.4 99.5 0.7 102 3C104.5 5.3 106.2 9.2 107 14C107.8 19 107.4 26 107 33Z',
  draw(k) {
    const part = (name, colour) => k.p(k.traced(ID, name), colour)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Clothes', part('shirt', RED), part('trousers', GREEN)),
      k.layer('Face', part('face', SKIN)),
      k.layer('Black', part('black', BLACK)),
      k.layer('Axe', k.l(k.traced(ID, 'grip'), k.struck, 1.800), k.l(k.traced(ID, 'fingers'), k.struck, 1.800)),
      k.layer('Name', k.p(k.rect(136, 34, 1, 11, 255.500), BLACK), k.text('CHETWYND B.C.', { x: 80, y: 282, h: 19, w: 126, font: 'archivo-narrow-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
