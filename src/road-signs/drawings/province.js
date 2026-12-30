import { CURRENT_MARK } from '../../assets/currentMark.js'
import { fit, gold, layer, path, white } from './parts.js'

// English mark embedded in the ministry's own identification assets.
export function province(x,y,w,h,ink = '#223b73',mountains = ink, sun = gold) {
  const colors = { wordmark:ink, mountains, knockout:white, sun }
  const mark = CURRENT_MARK.en
  return layer('British Columbia',fit(x,y,w,h,mark.width,mark.height,
    mark.shapes.map(s => path(s.d,colors[s.role])).join('')))
}
