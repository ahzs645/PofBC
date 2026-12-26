import { railName } from './bc-rail-wordmark.mjs'

const GREEN = '#0c4033'
const LIME = '#6fa92c'

export default {
  id: 'bc-rail-intermodal-18-year',
  title: 'BC Rail Intermodal 18-year safe driver', place: 'British Columbia',
  topic: 'transit',
  listings: ['900181254018'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 311], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'Eighteen clean years at the wheel for the railway’s Intermodal drivers.',
  about: [
    'BC Rail gave this badge to a driver at its Intermodal side with eighteen safe years behind the wheel.',
    'The railway’s leaning name and the word INTERMODAL cut a dark band across a lime green disc. The years are pressed into a gold tab at the foot, where the round badge comes to a small point.'
  ],
  details: [
    { part: 'Name', label: 'BC RAIL', words: 'The broad gold letters stand on their own line of track, with the leg of the R running down into it.' },
    { part: 'Intermodal', label: 'INTERMODAL', words: 'The side of the business the driver worked for, in light upright capitals.' },
    { part: 'Award', label: 'SAFE DRIVER AWARD', words: 'The award’s title follows the rim in raised gold.' },
    { part: 'Years', label: '18 YEAR', words: 'The count of years has a gold tab of its own, struck into the metal.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }],
  backing: { pattern: 'smooth', fitting: 'locking-clutch' }, backSeen: true,
  cut: 'M154 310.200Q150 312 146 310.200L88 286.600A150 150 0 1 1 212 286.600Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Disc', k.p('M56.500 132A95 95 0 0 1 243.500 132Z', LIME, k.metal, 5), k.p('M82 217H218A95 95 0 0 1 82 217Z', LIME, k.metal, 5)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 13)),
      k.layer('Award', k.arcText('SAFE  DRIVER  AWARD', { cx: 150, cy: 150, r: 105, h: 28, at: 0, span: 160, font: 'archivo-narrow-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Name', railName(k, { x: 51, y: 141, sx: 0.8, sy: 0.77, lean: 8, red: k.metal, blue: k.metal, width: 0.6 })),
      k.layer('Intermodal', k.text('INTERMODAL', { x: 150, y: 210, h: 23.500, w: 198, font: 'questrial-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.4 })),
      k.layer('Years', k.p('M108 238H192L199.500 290L150 311L100.500 290Z', k.metal), k.text('18', { x: 150, y: 263.500, h: 22, w: 30, font: 'comic-neue-700', fill: k.struck, stroke: k.struck, strokeWidth: 2 }),
        k.text('YEAR', { x: 150, y: 287, h: 17, w: 68, font: 'comic-neue-700', fill: k.struck, stroke: k.struck, strokeWidth: 2 }))
    ]
  }
}
