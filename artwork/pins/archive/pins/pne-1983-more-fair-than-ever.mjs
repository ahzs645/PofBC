import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const YELLOW = '#f0c81e'
const INK = '#221c18'
const ORANGE = '#ef7f1c'
const BLUE = '#1f9fdc'
const LIME = '#bccb2c'
const ID = 'pne-1983-more-fair-than-ever'

export default {
  id: ID,
  title: 'PNE ’83, More Fair than Ever!', place: 'Vancouver', topic: 'expo-pne',
  listings: ['237048540747', '277763545107'], lot: true,
  kind: 'round', size: [300, 300], mm: 63, sizeFrom: 'ruler', ground: YELLOW, when: '1983',
  blurb: 'Four friends laugh under a bunch of balloons on a sunny yellow button.',
  about: [
    'After “More than a Fair” in 1982, the Pacific National Exhibition came back a year later with “More Fair than Ever!”. The 1983 fair ran from August 20 to September 5.',
    'The people are printed like a poster of the day, all strong shadows and flat bright shirts. One rides high on another’s shoulders beneath the balloons.'
  ],
  details: [
    { part: 'Friends', label: 'Four friends', words: 'Faces are left white against black hair, with blue, orange and green for the clothes.' },
    { part: 'Balloons', label: 'The balloons', words: 'Where the yellow and lime balloons overlap, the colour turns deep green.' },
    { part: 'Slogan', label: 'More Fair than Ever!', words: 'The slogan keeps the round slab letters of the year before, in orange.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name, fill, ...more) => k.p(k.traced(ID, name), fill, ...more)
    const balloon = (x, y, rx, ry, fill) => k.e(x, y, rx, ry, fill, INK, 0.8)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), YELLOW)),
      k.layer('Balloons', balloon(199.500, 36, 30, 28, '#f58a2a'), balloon(229, 95.500, 24.500, 24.500, LIME), balloon(229.500, 72, 25.500, 27, '#f5b820'), balloon(270, 101, 21.500, 28, BLUE), k.p('M205 86Q213 73.500 228 73.500Q244 74 253 89Q243 99 229 99Q213 98 205 86Z', '#127a2a', INK, 0.8)),
      k.layer('Friends', t('people', INK), t('brown', '#5a2c18'), t('blue', BLUE), t('orange', ORANGE), t('green', '#12803a'), t('lime', LIME), t('yel', YELLOW),
        // The rider's orange shirt
        k.p('M224 119.500L234.500 114.500L240 117L251.500 134L243.500 141.500L241 146L238 144Q233 134 225.500 126Z', ORANGE, INK, 0.7), k.p('M210 142L222 136L236 143L239 147L225 151L217 147L210 146.500Z', ORANGE), k.l('M228 122Q234 130 235 141L243 142', INK, 1),
        // The jacket at the left, sleeve, blue front and lapel
        k.p('M99 236L108 230L122 262L118 262L112 268L108 290L110 305H98Z', LIME, INK, 0.7), k.p('M109 229L127 235L131 238L144 268L139 278L126 284L121 262Z', BLUE), k.p('M131 238L146 241L144 252L150 256L147 266L144 268Z', LIME), k.p('M110 292L122 288L124 304H110Z', LIME),
        t('white', '#f3eee4')),
      k.layer('Slogan', t('slogan', ORANGE)),
      k.layer('PNE 83', k.p(pinwheel(k, { x: 66, y: 58, r: 21, gap: 0.05 }), ORANGE), k.text('PNE’83', { x: 130.500, y: 79, h: 21.500, w: 100, font: 'arimo-700', track: -0.05, fill: INK })),
      k.layer('Dates', k.text('VANCOUVER B.C.', { x: 6.500, y: 170, h: 10.500, w: 110, align: 'left', font: 'rokkitt-500', fill: INK, stroke: INK, strokeWidth: 0.5 }), t('dates', INK))
    ]
  }
}
