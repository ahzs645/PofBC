const BLUE = '#141f8c'

export default {
  id: 'bc-blue-triangle',
  title: 'BC under one roof',
  place: 'British Columbia',
  topic: 'public',
  listings: ['384952311184'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 126], mm: 24, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A low blue triangle with the letters BC tucked into a little silver house.',
  about: [
    'Two letters, one pointed roof. The B and the C fill a pair of rooms under the peak of this wide triangle, drawn with a handful of silver lines.',
    'A longer line drops from the left wall to the ground, and a slanted stroke runs out to each corner.'
  ],
  details: [
    { part: 'Letters', label: 'BC', words: 'The letters are the blue spaces. Silver only fills the holes of the B and the mouth of the C.' },
    { part: 'Strokes', label: 'The side strokes', words: 'Two mirrored strokes follow the slope of the triangle down to the base.' }
  ],
  links: [],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M147 1Q150 -1 153 1L298 121Q302 126 296 126H4Q-2 126 2 121Z',
  draw(k) {
    const M = k.metal
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Letters',
        k.l('M149.500 14V92M149.500 41L122.500 60V118M149.500 41L177 58V93.500M122.500 93.500H177', M, 4.4),
        k.p('M132.500 66L139 60V69H132.500ZM132.500 76H139V83H132.500Z', M),
        k.p('M160 60L167 69.500V71.500H177V78H166V82L162 85H160Z', M)),
      k.layer('Strokes', k.p('M99.500 75V94.500H90.500L87.500 92.500L58 118.500H51L87 88Z', M), k.p('M199.500 75V94.500H208.500L212.500 92.500L241 118.500H249L213 88Z', M)),
      k.layer('Rim', k.p(this.cut, 'none', M, 15))
    ]
  }
}
