import { gamesMark } from './canada-games-1993-volunteer.mjs'

const SATIN = '#dcc27c'
const OCHRE = '#9a7020'
const NAVY = '#1b2a5e'
const GREEN = '#23793f'
const RED = '#a83038'
const GREY = '#7f776b'
const ID = 'canada-games-1993-centennial'

export default {
  id: ID,
  title: 'Kamloops centennial and Canada Games, 1993',
  place: 'Kamloops',
  topic: 'games',
  listings: ['296872240380'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [146, 300], mm: 16, sizeFrom: 'ruler', ground: SATIN, when: '1993',
  blurb: 'Two celebrations on one pin: a hundred years and one big summer.',
  about: [
    'Kamloops turned one hundred in 1993, the same year it hosted the Canada Games. This pin joins the two, with the Games mark on the plate above and the city’s seal hanging below.',
    'The seal carries the arms of Kamloops with the motto “Salus et opes”, Latin for health and wealth.'
  ],
  details: [
    { part: 'Games mark', label: 'The Games mark', words: 'Green striped hills under a leafy sun, with “Canada” shared between the French name and the English one.' },
    { part: 'Arms', label: 'The arms of Kamloops', words: 'Shield, helmet, curling mantling and a winged crest are all drawn in fine gold line.' },
    { part: 'Ring', label: '1893 to 1993', words: 'Kamloops B.C. runs over the top, Centennial under the foot, and the two years read down the sides.' }
  ],
  links: [
    { label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } },
    { label: 'Kamloops, arms flag', to: { view: 'flags', flag: 'commons-flag-of-kamloops-canada' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M12 0H134Q137 0 137 3V157Q137 161 134 164L125 174.500A73 73 0 1 1 21 174.500L12 164Q9 161 9 157V3Q9 0 12 0Z',
  draw(k) {
    const g = k.metal
    const mark = gamesMark(k, { x: 22, y: 12.500, scale: 0.505, ink: { year: NAVY, bars: NAVY, hills: GREEN, water: NAVY, disc: OCHRE, leaf: SATIN, up: RED, down: NAVY }, weight: 1.300 })
    const word = { cx: 73, cy: 227, font: 'archivo-narrow-700', fill: SATIN, stroke: SATIN, strokeWidth: 0.4 }
    const side = (digits, x, lean) => [...digits].map((d, i) => k.text(d, { x: x[i], y: [212, 226, 240, 254][i], h: 9.500, font: 'arimo-700', turn: lean * [6, 0, -8, -18][i], fill: SATIN })).join('')
    return [
      k.layer('Ground', k.p(this.cut, SATIN)),
      k.layer('Border', k.p('M16 6.500H130V155L118 169M28 169L16 155V6.500', 'none', OCHRE, 4), k.c(73, 227, 65.500, OCHRE)),
      k.layer('Games mark', mark.year, mark.bars, mark.hills, mark.sun, mark.words, k.l('M22 156H42M104 156H124', NAVY, 1.600)),
      k.layer('Ring', k.c(73, 227, 62, NAVY, SATIN, 2.600), k.arcText('KAMLOOPS B.C.', { ...word, r: 49, h: 10, span: 96, at: -1 }), k.arcText('CENTENNIAL', { ...word, r: 58.500, h: 10, inside: true, span: 82, at: 179 }), side('1893', [18.500, 18, 20, 25], 1), side('1993', [127.500, 128, 126, 121], -1)),
      k.layer('Seal', k.c(73, 227, 44.500, OCHRE, SATIN, 2), k.arcText('SALUS ET OPES', { ...word, r: 40.500, h: 5.500, inside: true, span: 98, font: 'arimo-400', strokeWidth: 0.2 })),
      k.layer('Arms', k.move(2.800, 22.200, k.p(k.traced(ID, 'shape'), GREY) + k.p(k.traced(ID, 'arms'), SATIN), 0.93, 0.93)),
      k.layer('Rim', k.p(this.cut, 'none', g, 5))
    ]
  }
}
