const WHITE = '#f1ece0'
const NAVY = '#2b2c70'
const RED = '#c0443d'
const GREEN = '#1f5a3f'
const ID = 'kelowna-snowfest-1995'

export default {
  id: ID,
  title: 'Kelowna Snowfest 1995, Catch the Action!',
  place: 'Kelowna', topic: 'festivals',
  listings: ['296872240290'],
  kind: 'round', size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: WHITE, when: 'January 19 to 22, 1995', maker: 'The Badgemaker',
  blurb: 'The snowman moves into a big red apple with the year on its leaf.',
  about: [
    'For 1995 Kelowna’s Snowfest put its snowman inside an apple, a wink at the orchards all around the city. One brushed red line makes the fruit, and a green leaf at the top carries the year.',
    'The button was a lottery ticket too, with the licence printed along the bottom and a red draw number above it.'
  ],
  details: [
    { part: 'Snowman', label: 'The snowman', words: 'The festival’s round fellow in lederhosen, seen whole this time, with pockets, belt and jug.' },
    { part: 'Apple', label: 'The apple', words: 'The outline is thick on the left and thin on the right, like a stroke of a brush.' },
    { part: 'Leaf', label: 'The leaf', words: 'The stalk and leaf are deep green, with 1995 cut out of them in white.' },
    { part: 'Lettering', label: 'Catch the Action!', words: 'The dates and the slogan lean forward in a bold italic inside the apple.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  edgeText: { text: 'THE BADGEMAKER', at: 180, cap: 1.05 }, backSeen: true,
  draw(k) {
    const ring = { cx: 150, cy: 143.4, r: 115.500, h: 21, font: 'besley-700', fill: NAVY, stroke: NAVY, strokeWidth: 1.2 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Apple', k.p(k.traced(ID, 'apple'), RED)),
      k.layer('Leaf', k.p('M118.500 18.500Q126 13.500 136 16Q136 30 141 37C160 21 196 18 226 25C221 46 206 60 194 64C181 75 163 80 147 77C136 75 129 69 126 62C130 50 129 34 118.500 18.500Z', GREEN),
        k.text('1995', { x: 172, y: 59.500, h: 25, w: 78, turn: -16, font: 'libre-baskerville-400', fill: WHITE, stroke: WHITE, strokeWidth: 1.1 })),
      k.layer('Snowman', k.p(k.traced(ID, 'snowman'), NAVY)),
      k.layer('Lettering', k.p(k.traced(ID, 'dates'), NAVY), k.p(k.traced(ID, 'slogan'), RED)),
      k.layer('Festival', k.arcText('KELOWNA', { ...ring, at: -89, span: 99 }), k.arcText('SNOWFEST', { ...ring, at: 88.500, span: 101 })),
      k.layer('Draw', k.text('1263', { x: 152.500, y: 262, h: 21, w: 61, track: 0.2, font: 'archivo-narrow-400', fill: RED, stroke: RED, strokeWidth: 0.6 }),
        k.arcText('LOTTERY LICENSE #793177', { cx: 150, cy: 150, r: 137.500, inside: true, at: 179.500, span: 59, h: 8, font: 'jost-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.3 }))
    ]
  }
}
