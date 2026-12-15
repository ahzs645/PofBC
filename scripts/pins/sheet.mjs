import { svg, layer, p } from './drawing.mjs'
import './civic.mjs'
import './province.mjs'
import './tourism.mjs'
import './places.mjs'
import './board.mjs'
export function face(d) {
  const clip = '<defs><clipPath id="die-' + d.id + '">' + p(d.edge, '#000') + '</clipPath></defs>'
  return svg(
    d.w,
    d.h,
    d.title,
    clip +
      layer('Field', p(d.edge, d.base)) +
      '<g clip-path="url(#die-' +
      d.id +
      ')">' +
      layer('Artwork', d.content) +
      '</g>'
  )
}
