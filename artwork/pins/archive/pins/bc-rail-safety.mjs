import { railName } from './bc-rail-wordmark.mjs'

const RED = '#d0281f'
const BLUE = '#172440'

export default {
  id: 'bc-rail-safety',
  title: 'BC Rail Safety', place: 'British Columbia',
  topic: 'transit',
  listings: ['265816006986'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 108], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'The railway’s name over the word every crew hears first, on a slanted gold bar.',
  about: ['BC Rail put safety on the lapel with this small bar of polished gold. The railway’s red and blue name takes the top half and SAFETY the bottom, both leaning the same way.'],
  details: [
    { part: 'Name', label: 'BC RAIL', words: 'BC in red, RAIL in dark blue, with the R standing on the rule that runs beneath.' },
    { part: 'Safety', label: 'SAFETY', words: 'Wide, light capitals in the same dark blue, spread to the full length of the name above.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }],
  cut: 'M26.500 0H298Q300.500 0 300 2.500L277.500 105Q277 108 274 108H2Q-0.500 108 0 105.500L23 3Q23.500 0 26.500 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Name', railName(k, { x: 30, y: 10.500, sx: 1.03, sy: 0.95, lean: 12, red: RED, blue: BLUE, line: k.struck, width: 1.4 })),
      k.layer('Safety', k.text('SAFETY', { x: 144, y: 98, h: 33, w: 246, font: 'michroma-400', slant: 12, fill: BLUE, stroke: k.struck, strokeWidth: 1 }))
    ]
  }
}
