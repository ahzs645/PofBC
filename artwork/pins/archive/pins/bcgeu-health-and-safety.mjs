const GREEN = '#10552c'
const CREAM = '#edcb80'

/** One of the five people in the union's dogwood, head outward, with the flower's middle at 0, 0. */
export const PERSON = 'M-18 -33L-27.500 -50.500L-5.500 -68.500Q-3 -71 -4.500 -76.500A12.200 12.200 0 1 1 4.500 -76.500Q3 -71 5.500 -68.500L27.500 -50.500L18 -33'

/** The five of them in a ring. `reach` is the distance from the middle to each head. */
export const people = (k, cx, cy, reach, colour, width) => `<g fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="butt">` +
  [0, 72, 144, 216, 288].map((turn) => `<path d="${k.shift(PERSON, { x: cx, y: cy, turn, scale: reach / 87.8 })}"/>`).join('') + '</g>'

export default {
  id: 'bcgeu-health-and-safety',
  title: 'BCGEU Health & Safety Representative',
  place: 'British Columbia',
  topic: 'public',
  listings: ['237071176465'],
  kind: 'round',
  size: [300, 300], mm: 40, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'Five people link up round a first aid cross on safety green.',
  about: [
    'The union’s dogwood is made of people. Five round heads and five pairs of shoulders stand in a ring, and together they draw the petals of the provincial flower.',
    'On this badge for health and safety representatives, the middle of the flower becomes a first aid cross.'
  ],
  details: [
    { part: 'People', label: 'The dogwood of people', words: 'Each petal is one person drawn in a single line, with the neck left open where the head begins.' },
    { part: 'Cross', label: 'The cross', words: 'A square cross fills the centre of the flower, where the union’s other badges have a plain gold disc.' },
    { part: 'Words', label: 'Health & Safety Representative', words: 'The job title takes up most of the rim, with the union’s initials at the top.' }
  ],
  links: [],
  backSeen: true,
  draw(k) {
    const letters = { cx: 150, cy: 150, font: 'arimo-700', fill: CREAM }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), GREEN)),
      k.layer('People', people(k, 150, 146, 88, CREAM, 8.4)),
      k.layer('Cross', k.p('M139 115H161V135H181V157H161V177H139V157H119V135H139Z', CREAM)),
      k.layer('Union mark', k.p(k.ellipse(150, 238, 9.500, 16), 'none', CREAM, 0.7), k.c(150, 232.500, 3.600, 'none', CREAM, 1.300), k.c(150, 242.500, 4.600, 'none', CREAM, 1.300)),
      k.layer('Words', k.arcText('BCGEU', { ...letters, r: 118, h: 18, span: 51, track: 0.1 }), k.arcText('HEALTH & SAFETY REPRESENTATIVE', { ...letters, r: 135, h: 18, inside: true, span: 246 }))
    ]
  }
}
