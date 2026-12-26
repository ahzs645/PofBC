import { railName } from './bc-rail-wordmark.mjs'

const GREEN = '#0c4a33'
const LIME = '#86bf2c'

export default {
  id: 'bc-rail-safe-driver',
  title: 'BC Rail 13-year safe driver', place: 'British Columbia',
  topic: 'transit',
  listings: ['900181251604'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 311], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'Thirteen years of safe driving for the railway, in two greens and gold.',
  about: [
    'BC Rail gave this badge to a driver with thirteen clean years behind the wheel.',
    'The railway’s name cuts straight across a lime green disc, and the years are pressed into a gold tab at the foot, where the round badge comes to a small point.'
  ],
  details: [
    { part: 'Name', label: 'BC RAIL', words: 'The company’s leaning letters in solid gold, set between the two halves of the disc.' },
    { part: 'Award', label: 'SAFE DRIVER AWARD', words: 'The award’s title follows the rim in raised gold capitals.' },
    { part: 'Years', label: '13 YEAR', words: 'The count of years sits on its own gold tab, struck into the metal.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }],
  backing: { pattern: 'smooth', fitting: 'locking-clutch' }, backSeen: true,
  cut: 'M154 310.200Q150 312 146 310.200L88 286.600A150 150 0 1 1 212 286.600Z',
  draw(k) {
    const half = { fill: LIME, line: k.metal }
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Disc', k.p('M61 135A92 92 0 0 1 239 135Z', half.fill, half.line, 4), k.p('M69 201H231A92 92 0 0 1 69 201Z', half.fill, half.line, 4)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 20)),
      k.layer('Award', k.arcText('SAFE DRIVER AWARD', { cx: 150, cy: 158, r: 98.500, h: 29, at: 1, span: 158, font: 'archivo-narrow-700', fill: k.metal })),
      k.layer('Name', railName(k, { x: 26, y: 150, sx: 0.92, sy: 0.92, lean: 8, gap: 21, red: k.metal, blue: k.metal, width: 0.6, rule: false })),
      k.layer('Years', k.p('M115 245H185L194 290L150 311L106 290Z', k.metal), k.text('13', { x: 150, y: 273, h: 21, w: 28, font: 'comic-neue-700', fill: k.struck, stroke: k.struck, strokeWidth: 2.2 }),
        k.text('YEAR', { x: 150, y: 298, h: 18, w: 66, font: 'comic-neue-700', fill: k.struck, stroke: k.struck, strokeWidth: 2.2 }))
    ]
  }
}
