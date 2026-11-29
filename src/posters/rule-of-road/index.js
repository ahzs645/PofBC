// Each notice is loaded as self-contained vector geometry when it is opened.
import { RULE_OF_ROAD_POSTERS } from './posters.js'

const DRAWINGS = {
  'rule-of-road-1920': () => import('./rule-of-road-1920.svg?raw'),
  'rule-of-road-1921': () => import('./rule-of-road-1921.svg?raw')
}

export const loaderFor = (id) => async () => {
  const { default: svgRaw } = await DRAWINGS[id]()
  const { parts, order, regions } = RULE_OF_ROAD_POSTERS[id]
  return { svgRaw, parts, order, regions }
}
