import { HYDRO } from './bc-hydro-power-smart.mjs'
const GREEN = '#0b3a26'

export default {
  id: 'bc-hydro-power-pioneers',
  title: 'BC Hydro Power Pioneers',
  place: 'British Columbia',
  topic: 'public',
  listings: ['385643136460'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 218], mm: 17, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A cheerful gold hello from BC Hydro’s retired hands.',
  about: ['The Power Pioneers are BC Hydro’s retirees. Their pin puts the club’s name in loose, brushed gold capitals on dark green.', 'BC Hydro’s name and symbol sit above it in the utility’s own lettering.'],
  details: [
    { part: 'Hydro', label: 'BC Hydro', words: 'The utility’s rounded lettering, with its two part symbol at the end.' },
    { part: 'Pioneers', label: 'Power Pioneers', words: 'The leaning letters look painted with a quick brush.' }
  ],
  uses: [HYDRO],
  links: [{ label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } }],
  backing: { pattern: 'waffle', boxes: [{ x: 0.2, y: -0.28, w: 0.4, h: 0.16 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] },
  backSeen: true,
  cut: 'M20 0H280Q300 0 300 20V198Q300 218 280 218H20Q0 218 0 198V20Q0 0 20 0Z',
  draw(k) {
    const brush = { font: 'boogaloo-400', slant: 9, fill: k.metal, stroke: k.metal, strokeWidth: 1.2 }
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Hydro', k.reuse(HYDRO, { crop: [22.600, 40.700, 61.500, 14.300], x: 66, y: 27, w: 125, h: 37, all: k.metal }), k.reuse(HYDRO, { crop: [89.300, 41.100, 11.200, 10.700], x: 202, y: 26, w: 34, h: 32, all: k.metal })),
      k.layer('Pioneers', k.text('POWER', { x: 157, y: 133, h: 31, w: 162, ...brush }), k.text('PIONEERS', { x: 153, y: 194, h: 31, w: 230, ...brush })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
