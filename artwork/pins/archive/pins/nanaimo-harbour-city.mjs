const WHITE = '#f4f6f8'
const BLUE = '#1c47b4'
const SKY = '#2d9be6'
const INK = '#15171c'

export default {
  id: 'nanaimo-harbour-city',
  title: 'Nanaimo, The Harbour City',
  place: 'Nanaimo',
  topic: 'towns',
  listings: ['147580128031'], lot: true,
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 138], mm: 29, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Bold blue letters over a braid of folding waves.',
  about: [
    'Nanaimo calls itself the Harbour City, and here the slogan sits right under the name.',
    'Below it a ribbon of water folds over itself in two blues, one long wave running the width of the pin.'
  ],
  details: [
    { part: 'Nanaimo', label: 'Nanaimo', words: 'The name is in broad serif capitals, blue inside a dark outline.' },
    { part: 'The Harbour City', label: 'The Harbour City', words: 'The slogan is in light, plain capitals set to the same width.' },
    { part: 'Waves', label: 'The waves', words: 'Each wave turns like a ribbon, darker on one side than the other.' }
  ],
  links: [
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } },
    { label: 'Nanaimo flag', to: { view: 'flags', flag: 'commons-flag-of-nanaimo-canada' } }
  ],
  backing: { pattern: 'smooth', metal: 'gold' }, backSeen: true,
  cut: 'M8 0H292Q300 0 300 8V130Q300 138 292 138H8Q0 138 0 130V8Q0 0 8 0Z',
  draw(k) {
    const fold = (d, fill) => k.p(d, fill, INK, 1.5)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Nanaimo', k.text('NANAIMO', { x: 150, y: 55, h: 33, w: 262, font: 'arvo-700', fill: BLUE, stroke: INK, strokeWidth: 2.200, track: 0.12 })),
      k.layer('The Harbour City', k.text('THE HARBOUR CITY', { x: 150, y: 79, h: 17, w: 264, font: 'jost-400', fill: INK })),
      k.layer('Waves',
        k.l('M16 111L30 102Q52 92 72 101M182 104L200 87L208 95M262 103L290 92', INK, 1.5),
        fold('M12 102Q24 94 40 98L34 104Q22 102 12 102Z', SKY),
        fold('M34 104L40 98Q60 116 86 117Q82 124 66 123Q50 120 34 104Z', BLUE),
        fold('M70 104L78 100Q100 118 140 117Q164 115 178 108L182 113Q160 123 130 123Q92 121 70 104Z', SKY),
        fold('M78 100L93 92Q108 110 132 115Q152 114 166 105L178 108Q160 117 136 118Q100 116 78 100Z', BLUE),
        fold('M124 101Q152 88 190 97L184 104Q160 97 136 111Z', BLUE),
        fold('M184 104L190 97Q222 118 268 112Q250 128 230 128Q212 126 184 104Z', BLUE),
        fold('M202 96L210 93Q232 107 262 104Q250 110 234 110Q214 108 202 96Z', SKY),
        fold('M210 93L218 89Q246 102 280 90Q272 104 258 105Q232 107 210 93Z', BLUE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
