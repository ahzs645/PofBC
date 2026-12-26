import { crest } from '../shared/pg-crest.mjs'

const GREEN = '#17382b'
const WHITE = '#e9e8ee'

export default {
  id: 'prince-george-15-years-service',
  title: 'City of Prince George, 15 years',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['257514853063'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 255], mm: 20, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A long-service pin from city hall, with six green leaves, a fir branch and the number 15.',
  about: ['The City of Prince George gave pins like this one for years on the job, and this is the one for fifteen.', 'The crest in the middle is cut in four, with a green spruce in the first quarter and crossed tools below it. Leaves climb one side of the gold ring and a fir branch the other, up to the big 15.'],
  details: [
    { part: 'Crest', label: 'The city crest', words: 'A spruce, an engine, crossed tools round a wheel and a gold line drawing share the red and white quarters.' },
    { part: 'Fifteen', label: '15', words: 'The years of service sit at the very top of the ring.' },
    { part: 'Wreath', label: 'Leaves and fir', words: 'Six pointed leaves face a long fir branch round the ring.' },
    { part: 'Banner', label: 'City of Prince George', words: 'The city’s name runs along a white banner that holds up the ring.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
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
      k.layer('Ring', k.c(150, 115, 115, k.metal)),
      k.layer('Crest', k.move(150, 115, crest(k))),
      k.layer('Wreath',
        k.p([-22, -51, -79, -107, -135, -163].map((a, i) => k.shift(leaf, { x: at(a, 94)[0], y: at(a, 94)[1], turn: 6 - 17 * i })).join(''), GREEN),
        k.p(`M${spot(26, 95)}A94 94 0 0 1 ${spot(172, 92)}`, 'none', GREEN, 5), k.l(needles, GREEN, 3.600)),
      k.layer('Fifteen', k.text('15', { x: 150, y: 33, h: 24, w: 32, font: 'archivo-black-400', fill: GREEN })),
      k.layer('Banner', k.arcText('CITY OF PRINCE GEORGE', { cx: 150, cy: 101.500, r: 146, h: 17.5, inside: true, span: 134, font: 'arimo-700', fill: k.metal }))
    ]
  }
}
