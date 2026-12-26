const BLUE = '#1f2f86'
const PETAL = '#dfe1da'
const YELLOW = '#d9a72a'
const GREEN = '#2c6b3f'

export default {
  id: 'ministry-of-education-dogwood',
  title: 'BC Ministry of Education',
  place: 'British Columbia',
  topic: 'public',
  listings: ['114670311694'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A golden-hearted dogwood in a ring of blue, from the schools’ ministry.',
  about: ['The province’s flower sits at the centre of this deep blue pin from the Ministry of Education.', 'The name runs the whole way round it, so you have to turn your head, or the pin, to read it all.'],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'A pale dogwood with a big golden centre, and two green leaves tucked in below.' },
    { part: 'Name', label: 'BC Ministry of Education', words: 'Tall silver capitals follow the rim, all standing with their feet to the flower.' }
  ],
  links: [],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 150A150 150 0 0 1 300 150A150 150 0 0 1 0 150Z',
  draw(k) {
    const [cx, cy] = [147, 148]
    const petal = 'M0 0Q-26 -22 -25 -42Q-22 -57 -8 -55L0 -59L8 -55Q22 -57 25 -42Q26 -22 0 0Z'
    const leaf = 'M0 0Q-24 -14 -20 -36Q-8 -40 0 -58Q8 -40 20 -36Q24 -14 0 0Z'
    return [
      k.layer('Ground', k.c(150, 150, 150, BLUE)),
      k.layer('Rim', k.c(150, 150, 145.500, 'none', k.metal, 9), k.c(150, 150, 77, 'none', k.metal, 3)),
      k.layer('Name', k.arcText('BC MINISTRY OF EDUCATION', { cx: 150, cy: 150, r: 91, h: 31, at: 59, span: 340, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 })),
      k.layer('Dogwood',
        [222, 114].map((turn) => [k.p(k.shift(leaf, { turn, x: cx, y: cy, scale: 1.260 }), GREEN, k.metal, 3), k.l(k.shift('M0 -20V-52M0 -36L-9 -43M0 -36L9 -43', { turn, x: cx, y: cy, scale: 1.260 }), k.metal, 2)]),
        [0, 72, 144, 216, 288].map((turn) => k.p(k.shift(petal, { turn: turn + 5, x: cx, y: cy, scale: 0.930 }), PETAL, k.metal, 3.200)),
        k.l([0, 72, 144, 216, 288].map((turn) => k.shift('M0 -26V-47M-8 -28L-12 -42M8 -28L12 -42', { turn: turn + 5, x: cx, y: cy, scale: 0.930 })).join(''), k.metal, 1.800),
        k.p(k.star(cx, cy, 31, 23, 20), YELLOW, k.metal, 2.400), [[0, 0], [8, 4], [-8, 3], [3, -9], [-6, -8], [10, -5], [2, 11], [-9, 11], [-14, -2]].map(([x, y]) => k.c(cx + x, cy + y, 1.900, k.metal)))
    ]
  }
}
