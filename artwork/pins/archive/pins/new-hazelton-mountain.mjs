const ID = 'new-hazelton-mountain'
const [NAVY, WHITE, SKY, PURPLE, GREEN] = ['#25283a', '#eeedf0', '#4c93cf', '#5237a6', '#1f5336']
export const CUT = 'M150 0A150 150 0 1 1 150 300A150 150 0 1 1 150 0Z'
const PETAL = 'M0 -1.500C-11 -5 -11.500 -18 -5.500 -19.500Q-2 -20 0 -16.500Q2 -20 5.500 -19.500C11.500 -18 11 -5 0 -1.500Z'

function dogwood(k, x, turn) {
  const leaf = 'M-3 14Q-14 14 -17.500 23Q-9 19 -5 22.500Q-2 26 0.500 22Q3 26 6 22.500Q10 20 17.500 24Q16 14 4 14Z'
  return k.p(k.shift(leaf, { x, y: 152 }), k.metal) + k.l(`M${x} 170Q${x + 3} 178 ${x + 1} 190M${x - 6} 179Q${x + 1} 182 ${x + 8} 179`, k.metal, 3) +
    k.rot(turn, x, 152, k.repeat(4, (i) => k.rot(90 * i, x, 152, k.p(k.shift(PETAL, { x, y: 152 }), WHITE, k.metal, 2.600)))) +
    k.repeat(5, (i) => k.c(x + 3.600 * Math.sin(i * 1.257), 152 - 3.600 * Math.cos(i * 1.257), 1.500, k.struck))
}

/** The district's border: gold edge, a dark band with its name, two dogwoods, and room for a scene. */
export const border = (k, band) => [
  k.layer('Ground', k.p(CUT, k.metal), k.c(150, 150, 137.500, band)),
  k.layer('Name', [['DISTRICT', -50, 47], ['OF', -14.500, 13], ['NEW', 9, 21], ['HAZELTON', 51, 50]].map(([word, at, span]) => k.arcText(word, { cx: 150, cy: 150, r: 102, h: 25, at, span, font: 'oswald-600', fill: k.metal })),
    k.text('B.C.', { x: 146, y: 264.500, h: 15, w: 36, font: 'nunito-900', fill: k.metal }),
    k.arcText('INCORPORATED 1980', { cx: 150, cy: 150, r: 134, h: 14, at: 183, inside: true, span: 103, font: 'nunito-900', fill: k.metal })),
  k.layer('Dogwoods', dogwood(k, 33.500, 35), dogwood(k, 266.500, 55))
]

export default {
  id: ID,
  title: 'District of New Hazelton', place: 'New Hazelton', topic: 'north',
  listings: ['366730120295'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A purple mountain rises straight out of the forest, between two dogwood flowers.',
  about: ['New Hazelton sits right under its mountains, and the district’s pin lets one fill the view. Gold lines pick out every ridge and gully on the purple face.', 'The band gives the date the district was incorporated, 1980, with a dogwood on each side.'],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'Rich purple enamel, cut up by gold ridges, with a snowy peak behind.' },
    { part: 'Forest', label: 'The forest', words: 'Little gold trees dot the green lower slopes.' },
    { part: 'Dogwoods', label: 'The dogwoods', words: 'British Columbia’s flower stands on each side of the band.' }
  ],
  links: [{ label: 'New Hazelton identity', to: { view: 'gallery', logos: 'collected-municipality-new-hazelton' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const part = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      ...border(k, NAVY),
      k.layer('Sky', k.c(149, 151, 95, k.metal), part('sky', SKY)),
      k.layer('Mountain', part('purple', PURPLE), part('snow', WHITE)),
      k.layer('Forest', part('green', GREEN)),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 7))
    ]
  }
}
