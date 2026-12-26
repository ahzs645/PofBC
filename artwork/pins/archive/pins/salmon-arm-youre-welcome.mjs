const ID = 'salmon-arm-youre-welcome'
const YELLOW = '#f1d021'
const RED = '#e02d22'
const DARK = '#8a1a12'
const BLACK = '#17140c'
const WHITE = '#fbf3ea'

export default {
  id: ID,
  title: 'You’re welcome! Salmon Arm', place: 'Salmon Arm', topic: 'towns',
  listings: ['296872243407'],
  kind: 'square', size: [300, 300], mm: 72, sizeFrom: 'ruler', ground: YELLOW,
  blurb: 'A bright yellow diamond with a big red heart for visitors.',
  about: [
    'This square button is worn on its corner like a road sign, and it says the friendliest thing a town can: “You’re welcome!”',
    'Salmon Arm signs its name across a red heart in white brush script. The bottom point carries a tiny union label and a credit to CUPE, the Canadian Union of Public Employees.'
  ],
  details: [
    { part: 'Heart', label: 'The heart', words: 'The red heart turns a deep crimson below the name, like a filled glass.' },
    { part: 'Welcome', label: 'You’re welcome!', words: 'The greeting runs over two lines in looping black handwriting, finished with an exclamation mark.' },
    { part: 'Salmon Arm', label: 'Salmon Arm', words: 'The town’s name is white with a red shadow falling under each letter.' }
  ],
  links: [{ label: 'Salmon Arm identity', to: { view: 'gallery', logos: 'collected-municipality-salmon-arm' } }],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  cut: 'M146.500 2.500Q150 -1 153.500 2.500L297.500 146.500Q301 150 297.500 153.500L153.500 297.500Q150 301 146.500 297.500L2.500 153.500Q-1 150 2.500 146.500Z',
  draw(k) {
    const name = k.traced(ID, 'salmon arm')
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), YELLOW)),
      k.layer('Heart', k.p('M151 161C140 156 128 150 112 150C92 150 79 164 79 183C79 199 86 211 97 220L145 264Q151.500 269.500 158 264L206 218C215 209 219 197 219 183C219 164 205 150 187 150C172 150 162 156 151 161Z', RED), k.p('M96.500 219.600L145 264Q151.500 269.500 158 264L204.300 219.600L205.500 214H93Z', DARK)),
      k.layer('Salmon Arm', k.p(name, RED, RED, 1.200).replace('<path', '<path transform="translate(1 2)"'), k.p(name, WHITE)),
      k.layer('Welcome', k.p(k.traced(ID, 'script'), BLACK)),
      k.layer('Union label', k.p(k.traced(ID, 'bug'), BLACK), k.text('©CUPE', { x: 169.500, y: 264, h: 5.200, w: 21, turn: -46, font: 'arimo-700', fill: BLACK }))
    ]
  }
}
