const ID = 'vancouver-parks-recreation'
const GREEN = '#2b8a24'
const BLUE = '#1463cf'

export default {
  id: ID,
  title: 'Vancouver Parks & Recreation', place: 'Vancouver', topic: 'towns',
  listings: ['237155887050'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 183], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'A green mountain with a great gold V cut into it.',
  about: [
    'The Vancouver park board’s pin is shaped like the mountains the city looks at. A broad gold V splits the green slope and starts the word Vancouver, which carries on in script.',
    'A straight blue band along the bottom stands in for the water and carries the words Parks & Recreation.'
  ],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'Two peaks and a ragged ridge in green, with the outline of the pin following every step.' },
    { part: 'Vancouver', label: 'The golden V', words: 'The V is as tall as the mountain. The rest of the name leans away from it in rounded script.' },
    { part: 'Parks', label: 'Parks & Recreation', words: 'Plain gold capitals on a blue band.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M10 183L0.500 128Q-0.500 124 3 118C8 112 11 106 13 100C15 90 19 85 23 78C27 71 34 66 39 60C46 54 50 49 53 42C56 36 62 34 67 30C72 24 74 15 80 7C85 0 92 -2 96 4C100 9 102 16 108 21C114 25 113 32 120 35C128 37 131 40 136 46C142 52 148 60 157 61C166 61 171 52 178 48C186 43 194 46 199 53C204 62 210 68 220 70C231 73 235 81 243 85C250 88 259 85 267 86C276 84 282 86 285 91C288 97 288 103 292 108C297 115 297 122 296 129L300 183Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Mountain', k.p(k.traced(ID, 'green'), GREEN)),
      k.layer('Vancouver', k.p(k.traced(ID, 'script'), k.metal, k.metal, 0.6)),
      k.layer('Parks', k.p('M7 139.500Q150 142 291 140.500L291.500 177Q150 179.500 12.500 174.500Z', BLUE), [['PARKS', 50, 71], ['&', 111.500, 15], ['RECREATION', 210, 152]].map(([word, x, w]) => k.text(word, { x, y: 168.500, h: 18.500, w, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.900 }))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
