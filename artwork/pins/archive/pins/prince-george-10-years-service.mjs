import { crest } from '../shared/pg-crest.mjs'

const GREEN = '#17603a'
const WHITE = '#efece3'
const BROWN = '#3b2723'
const INK = '#2a2024'

export default {
  id: 'prince-george-10-years-service',
  title: 'City of Prince George, 10 years',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['900093366929'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 255], mm: 17, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Ten years at city hall, marked with a wreath of leaves and fir on a dark bronze ring.',
  about: ['The City of Prince George marked long service with a set of matching pins. This is the one for ten years, and it is a little smaller than the pin for fifteen.', 'The city’s crest sits in the middle, in red and white quarters. Round it goes a wreath that is half broad leaves and half fir, on a ring as dark as old bronze.'],
  details: [
    { part: 'Crest', label: 'The city crest', words: 'A spruce, an engine, crossed tools round a wheel and a small line drawing share the red and white quarters.' },
    { part: 'Ten', label: '10', words: 'The years of service are in green at the top, between the leaves and the fir.' },
    { part: 'Wreath', label: 'Leaves and fir', words: 'Six pointed leaves face a long fir branch round the ring.' },
    { part: 'Banner', label: 'City of Prince George', words: 'The city’s name curves along a white banner under the ring.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M0.500 137A153.500 153.500 0 0 0 299.500 137L264 130A115 115 0 1 0 36 130Z',
  draw(k) {
    const leaf = 'M-13 -10L-6.500 -9L1.500 -15.500L4 -8.500L14 -8L7.500 0L6.500 11.500L0.500 11L-6 15.500L-8 9L-14 7.500L-10 -1Z'
    const at = (deg, r) => [150 + r * Math.sin(deg * Math.PI / 180), 115 - r * Math.cos(deg * Math.PI / 180)]
    const spot = (deg, r) => at(deg, r).map((v) => v.toFixed(1)).join(' ')
    const needles = k.repeat(13, (i) => {
      const a = 36 + i * 10.500
      return `M${spot(a, 94)}L${spot(a - 11, 107)}M${spot(a + 3, 94)}L${spot(a - 9, 82)}`
    })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7)),
      k.layer('Ring', k.c(150, 115, 113.500, BROWN, k.metal, 3)),
      k.layer('Crest', k.move(150, 115, crest({ ...k, metal: INK }, { red: '#a01c20', white: WHITE, green: GREEN }))),
      k.layer('Wreath',
        k.p([-22, -51, -79, -107, -135, -163].map((a, i) => k.shift(leaf, { x: at(a, 94)[0], y: at(a, 94)[1], turn: 6 - 17 * i, scale: 1.080 })).join(''), GREEN),
        k.p(`M${spot(26, 95)}A94 94 0 0 1 ${spot(172, 92)}`, 'none', GREEN, 6), k.l(needles, GREEN, 4.600)),
      k.layer('Ten', k.text('10', { x: 150, y: 33, h: 24, w: 32, font: 'archivo-black-400', fill: GREEN })),
      k.layer('Banner', k.arcText('CITY OF PRINCE GEORGE', { cx: 150, cy: 101.500, r: 146, h: 17.5, inside: true, span: 134, font: 'jost-500', fill: INK }))
    ]
  }
}
