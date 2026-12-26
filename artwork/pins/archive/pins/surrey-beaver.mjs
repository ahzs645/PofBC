const GREEN = '#0f3b2c'
const WHITE = '#e9ebe6'

export default {
  id: 'surrey-beaver',
  title: 'Surrey’s beaver',
  place: 'Surrey',
  topic: 'towns',
  listings: ['296872243913'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 187], mm: 18, sizeFrom: 'ruler', ground: GREEN, maker: 'BJ Sales, Calgary',
  blurb: 'A white beaver sits on top of the city’s name.',
  about: ['A white beaver crouches along the top of this small Surrey pin, its scaled tail trailing off to the right.', 'Below it, the city’s name runs across a dark green plaque inside a white band.'],
  details: [
    { part: 'Beaver', label: 'The beaver', words: 'The beaver breaks out of the frame, so the top edge of the pin follows its back and tail.' },
    { part: 'Surrey', label: 'Surrey', words: 'The name is in heavy squared letters, white inside gold outlines.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The province is named beneath in bare raised metal.' }
  ],
  links: [],
  backing: {
    pattern: 'pebbled',
    boxes: [{ x: 0, y: -0.24, w: 0.5, h: 0.34 }], text: [{ lines: ['BJ SALES', 'CALGARY', 'MADE IN TAIWAN'] }]
  },
  backSeen: true,
  // The beaver's back and tail over a plain round-ended plaque.
  cut: 'M55.5 187A55.5 55.5 0 0 1 55.5 76H72Q78 76 79 71Q74 44 80 30Q84 22 100 20Q114 18 119 14Q131 0 150 0Q170 0 182 14Q190 23 192 34Q195 43 206 39Q224 32 236 42Q243 48 245 60L247 76.1A55.500 55.500 0 0 1 244.500 187Z',
  draw(k) {
    const cut = this.cut
    return [
      k.layer('Ground', k.p(cut, k.metal)),
      k.layer('Band', k.p(k.rect(284, 98, 49, 8, 77), WHITE), k.p(k.rect(268, 82, 41, 16, 85), GREEN, k.metal, 4)),
      k.layer('Beaver', k.p(k.traced('surrey-beaver', 'beaver'), WHITE)),
      k.layer('Surrey', k.p(k.traced('surrey-beaver', 'surrey'), WHITE, k.metal, 6), k.p(k.traced('surrey-beaver', 'surrey'), WHITE)),
      k.layer('British Columbia', k.text('BRITISH COLUMBIA', { x: 149, y: 157, h: 16, w: 204, font: 'jost-500', fill: k.metal }))
    ]
  }
}
