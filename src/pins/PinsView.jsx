// The pins and buttons: a shelf (see src/posters/ShelfView.jsx) over the pin catalogue, so a pin
// opens on the same stage as a poster or a sign, with the same hotspots, panels, story and export.
//
// A pin with a construction recipe (construction.js) also gets a 3D view of the object, loaded
// only when it is opened (PinModel.jsx), so the shelf does not carry three.js.
//
// The Interior University Society's drawings are not copied here: they are fetched from where the
// gallery serves them (public/unbc-origins/svg/), and their ids prefixed on the way in.

import { lazy } from 'react'
import { ShelfView } from '../posters/ShelfView.jsx'
import { PINS, PIN_SERIES } from './catalogue.js'
import { INTERIOR_UNIVERSITY_PINS } from './interior-university/pins.js'
import { NOVELTY_PINS } from './novelty/pins.js'
import { FOREST_BRANCH_PINS } from './forest-branch/pins.js'
import { ENVIRONMENT_YOUTH_TEAM_PINS } from './environment-youth-team/pins.js'
import { FOREST_SERVICE_PINS } from './forest-service/pins.js'
import { prefixIds } from './prefixIds.js'
import welcomeThumb from './novelty/welcome-bc-pattison.svg?url'
import campfiresThumb from './forest-branch/forest-branch-campfires.svg?url'
import treeThumb from './forest-service/three-billionth-tree-1993.svg?url'
import treeFrontPhoto from '../../artwork/pins/three-billionth-tree/reference-front.webp?url'
import treeBackPhoto from '../../artwork/pins/three-billionth-tree/reference-back.webp?url'
import treeReference from '../../artwork/pins/three-billionth-tree/qa/reference-rectified.webp?url'
import anniversaryThumb from './forest-service/forest-service-75-years-1987.svg?url'
import anniversaryFrontPhoto from '../../artwork/pins/forest-service-75-years-1987/reference-front.webp?url'
import anniversaryBackPhoto from '../../artwork/pins/forest-service-75-years-1987/reference-back.webp?url'
import anniversaryCleanReference from '../../artwork/pins/forest-service-75-years-1987/qa/reference-clean-registered.webp?url'
import anniversaryPhotoReference from '../../artwork/pins/forest-service-75-years-1987/qa/reference-photo-registered.webp?url'

const BASE = import.meta.env?.BASE_URL ?? '/'
const served = (file) => `${BASE}unbc-origins/svg/${file}`

const PinModel = lazy(() => import('./PinModel.jsx'))

const fromData = (pins) => (id, drawing) => async () => {
  const svgRaw = await drawing()
  const { parts, order, regions, spotlight, variations, construction } = pins[id]
  return { svgRaw, parts, order, regions, spotlight, variations, ...(construction ? { construction, model: PinModel } : {}) }
}

const society = (id) => {
  const { file, prefix } = INTERIOR_UNIVERSITY_PINS[id]
  return fromData(INTERIOR_UNIVERSITY_PINS)(id, async () => {
    const response = await fetch(served(file))
    if (!response.ok) throw new Error(`${file}: ${response.status}`)
    return prefixIds(await response.text(), prefix)
  })
}
const novelty = fromData(NOVELTY_PINS)
const forestBranch = fromData(FOREST_BRANCH_PINS)
const environmentYouthTeam = fromData(ENVIRONMENT_YOUTH_TEAM_PINS)
const forestService = fromData(FOREST_SERVICE_PINS)
const eTeamFile = `${BASE}${ENVIRONMENT_YOUTH_TEAM_PINS['bc-e-team'].file}`

const LOADERS = {
  'forest-service-75-years-1987': async () => ({
    ...await forestService('forest-service-75-years-1987', () => import('./forest-service/forest-service-75-years-1987.svg?raw').then((module) => module.default))(),
    figures: { 'front-photo': anniversaryFrontPhoto, 'back-photo': anniversaryBackPhoto },
    reference: {
      defaultId: 'clean-guide',
      sources: [
        {
          id: 'clean-guide', label: 'Clean guide', src: anniversaryCleanReference,
          box: PINS['forest-service-75-years-1987'].view,
          caption: 'The supplied clean image guides this reconstruction’s layout, ribbon and tree pattern. It is a modern visual reference, not an original printing master. The requested shared Forest Service oval is retained.'
        },
        {
          id: 'photograph', label: 'Pin photograph', src: anniversaryPhotoReference,
          box: PINS['forest-service-75-years-1987'].view,
          caption: 'The original front photograph, normalized to the button rim for comparison. Dome curvature, perspective, glare and the seller watermark remain. The clean guide places the oval and ribbon lower than this specimen.'
        }
      ]
    }
  }),
  'three-billionth-tree-1993': async () => ({
    ...await forestService('three-billionth-tree-1993', () => import('./forest-service/three-billionth-tree-1993.svg?raw').then((module) => module.default))(),
    figures: { 'front-photo': treeFrontPhoto, 'back-photo': treeBackPhoto },
    reference: {
      src: treeReference, box: PINS['three-billionth-tree-1993'].view,
      caption: 'The front photograph with estimated tilt and scale correction. The shared Forest Service vector intentionally differs from the photographed oval.'
    }
  }),
  'bc-e-team': environmentYouthTeam('bc-e-team', async () => {
    const response = await fetch(eTeamFile)
    if (!response.ok) throw new Error(`BC E-Team artwork: ${response.status}`)
    return response.text()
  }),
  'ius-enamel-pin': society('ius-enamel-pin'),
  'northern-u-button': society('northern-u-button'),
  'say-yes-button': society('say-yes-button'),
  'welcome-bc-pattison': novelty('welcome-bc-pattison', () => import('./novelty/welcome-bc-pattison.svg?raw').then((module) => module.default)),
  'forest-branch-campfires': forestBranch('forest-branch-campfires', () => import('./forest-branch/forest-branch-campfires.svg?raw').then((module) => module.default))
}

const THUMBNAILS = {
  'forest-service-75-years-1987': anniversaryThumb,
  'three-billionth-tree-1993': treeThumb,
  'bc-e-team': eTeamFile,
  ...Object.fromEntries(Object.entries(INTERIOR_UNIVERSITY_PINS).map(([id, { file }]) => [id, served(file)])),
  'welcome-bc-pattison': welcomeThumb,
  'forest-branch-campfires': campfiresThumb
}

const pinsOf = (series) => series.pins

export const PinsView = () => (
  <ShelfView
    view="pins"
    param="pin"
    title="Pins"
    noun="pin"
    series={PIN_SERIES}
    itemsOf={pinsOf}
    items={PINS}
    loaders={LOADERS}
    thumbnails={THUMBNAILS}
  />
)
