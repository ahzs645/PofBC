const ID = 'terrace-kermodei-bear'
const [BLACK, WHITE] = ['#111413', '#e6e9e3']

export default {
  id: ID,
  title: 'Terrace, Home of the Kermodei Bear', place: 'Terrace', topic: 'north',
  listings: ['237179528037'],
  kind: 'brooch', size: [300, 218], mm: 38, sizeFrom: 'ruler', ground: BLACK, maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'A huge white bear walks head down across a black badge.',
  about: ['The Kermode bear is a black bear that is sometimes born white, and Terrace has long claimed it. This badge spells it Kermodei.', 'The bear fills nearly the whole face. Its back is the top edge of the badge, and its paws hang over the curved line of words.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'One flat white shape and a few thin strokes for the legs are all it takes. The head swings low as if it is following a scent.' },
    { part: 'Words', label: 'Home of the Kermodei Bear', words: 'Narrow white capitals run round the bottom, inside a white line.' }
  ],
  links: [{ label: 'Terrace identity', to: { view: 'gallery', logos: 'collected-municipality-terrace' } }, { label: 'Visit Terrace identity', to: { view: 'gallery', logos: 'collected-visit-terrace' } }],
  backSeen: true, backStory: 'A safety pin lies under a clear strip, beside the maker’s imprint in blue: The Gold Leaf Imprinters, 2603 41st Street, Vernon, B.C.',
  cut: 'M0 133Q3 128 12 125Q24 121 31 112Q33 105 30 100L21 96Q19 92 21 84Q25 50 48 27Q78 1 115 0Q142 1 164 13Q184 10 203 13Q214 16 226 25L271 61Q287 74 287.500 84Q288 95 283 103Q283 112 290 119L298 129Q301 133 298 138Q280 168 254 189Q222 216 150 218Q78 217 45 189Q18 165 1 140Q-1 136 0 133Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Line', k.l('M36 110Q37 129 14 138Q42 177 76 194Q106 209.500 150 210Q202 210 232 195Q264 178 293 134Q281 126 279.500 110', WHITE, 5)),
      k.layer('Bear', k.p(k.traced(ID, 'bear'), WHITE)),
      k.layer('Words', k.pathText('TERRACE, B.C.  HOME OF THE KERMODEI BEAR', { along: 'M27 140Q47 170 80 187.500Q108 200.500 150 201Q196 201 226 186.500Q257 170 281 136', h: 11.5, w: 288, track: 0.08, font: 'archivo-narrow-700', fill: WHITE }))
    ]
  }
}
