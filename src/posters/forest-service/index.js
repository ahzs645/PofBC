// Attaches each Forest Service drawing to its parts. One loader per poster, so opening a badge
// fetches that badge's drawing and nothing else.

import { FOREST_SERVICE_POSTERS } from './posters.js'
import rewardComparison from './reward-comparison.webp'
import ashtrayReference from './use-your-ashtray.reference.png'
import raccoon from './coons-age-raccoon.webp'
import fireKillsReference from './fire-kills.reference.jpg'
import fireNoticeReference from './fire-notice.reference.webp'

// Proof sheets a panel shows, by the name the data gives them.
const FIGURES = { 'reward-living-forest': { 'reward-comparison': rewardComparison } }

const REFERENCES = {
  'fire-notice': {
    src: fireNoticeReference,
    box: FOREST_SERVICE_POSTERS['fire-notice'].parts.overview.box,
    caption: 'The supplied 285 × 380 pixel photograph, rectified to the reconstruction’s page. Enlargement does not recover the tiny imprint or the heraldic device’s fine engraving.'
  },
  'use-your-ashtray': {
    src: ashtrayReference,
    box: FOREST_SERVICE_POSTERS['use-your-ashtray'].parts.overview.box,
    caption: 'The 754 × 227 pixel notice from the first foldout of British Columbia Game Regulations 1961–62, at the colour scan’s native resolution.'
  },
  'fire-kills': {
    src: fireKillsReference,
    box: FOREST_SERVICE_POSTERS['fire-kills'].parts.overview.box,
    caption: 'The artwork in the supplied photograph PDP05348, cropped to the poster’s square at 520 × 520 pixels: drawn in black, its colours given in the margin.'
  }
}

// A drawing that names its photograph by file: the bundle gives the file a hashed address.
const PREPARE = {
  'coons-age': (raw) => raw.replace('href="coons-age-raccoon.webp"', `href="${raccoon}"`)
}

const DRAWINGS = {
  'use-your-ashtray': () => import('./use-your-ashtray.svg?raw'),
  'dont-drop-it': () => import('./dont-drop-it.svg?raw'),
  'dont-gamble-with-fire': () => import('./dont-gamble-with-fire.svg?raw'),
  'be-careful': () => import('./be-careful.svg?raw'),
  'reward-living-forest': () => import('./reward-living-forest.svg?raw'),
  'enjoy-protect-forests': () => import('./enjoy-protect-forests.svg?raw'),
  'coons-age': () => import('./coons-age.svg?raw'),
  'prevent-forest-fires': () => import('./prevent-forest-fires.svg?raw'),
  'matches-not-for-children': () => import('./matches-not-for-children.svg?raw'),
  'fire-kills': () => import('./fire-kills.svg?raw'),
  'fire-notice': () => import('./fire-notice.svg?raw')
}

export const loaderFor = (id) => async () => {
  const { default: svgRaw } = await DRAWINGS[id]()
  const { parts, order, regions, spotlight, variations } = FOREST_SERVICE_POSTERS[id]
  return { svgRaw, prepare: PREPARE[id], parts, order, regions, spotlight, variations, figures: FIGURES[id], reference: REFERENCES[id] }
}
