// Chapter order follows the written parts. Hit testing may need a different stacking
// order, for example when lettering lies over a background that covers the entire face.
import { faceView } from './construction.js'

export const definePin = ({ construction, parts, regions, ...record }) => {
  const order = Object.keys(parts)
  return {
    ...record, construction, order,
    regions: regions ?? order.filter((key) => key !== 'overview'),
    parts: {
      ...parts,
      overview: { box: faceView(construction), ...parts.overview }
    }
  }
}

export const pinSeries = (...pins) => Object.fromEntries(pins.map((pin) => [pin.id, pin]))
