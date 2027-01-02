// The signs: a shelf (see src/posters/ShelfView.jsx) over the sign catalogue, so a sign opens on the
// same stage as a poster, with the same hotspots, panels and export.

import { plaqueThumbs, plaqueLoaders } from './stop-of-interest/artwork.jsx'
import { lazy } from 'react'
import { bearAwareWindowId, bearAwareWindowScan } from '../initiatives/bearAwareArtwork.js'
import { forestThumbs, forestLoaders } from './forest-roads/artwork.js'
import { ShelfView } from '../posters/ShelfView.jsx'
import { SIGNS, SIGN_SERIES } from './catalogue.js'
import { FOREST_SERVICE_SIGNS } from './forest-service/signs.js'
import { FISH_WILDLIFE_SIGNS } from './fish-wildlife/signs.js'
import cheakamusThumb from './fish-wildlife/cheakamus.svg?url'
import cheakamusReference from './fish-wildlife/cheakamus.reference.png?url'
import { ENTRY_SIGNS, entryReconstructionFile } from './entering-bc/signs.js'
import { TOURISM_SIGNS } from './tourism/signs.js'
import { INFORMATION_SIGNS, informationReference } from './information-signs/signs.js'
import { PARKS_SIGNS } from './parks/signs.js'
import fireDayReference from './forest-service/fire-day.reference.png?url'
import fireDayThumb from './forest-service/fire-day.svg?url'
import lookoutThumb from './forest-service/lookout.svg?url'
import forestClosureThumb from './forest-service/forest-closure.svg?url'
import superNaturalThumb from './tourism/super-natural.svg?url'
import borderedThumb from './tourism/super-natural-bordered.svg?url'
import borderedPhoto from '../../artwork/signs/super-natural-bordered/source.png?url'
import borderedReference from './tourism/super-natural-bordered.reference.png?url'
import borderedOverlap from './tourism/super-natural-bordered.overlap.png?url'
import parkSymbolsThumb from './parks/proposed-park-symbols.svg?url'
import { FIRE_DANGER_IDS, FIRE_DANGER_SIGNS, MERGED_INTO, fireDangerReferenceCaption, fireDangerSpec } from './fire-danger/signs.js'
import { CONFIG_BY_ID, installationSpec } from './fire-danger/installations.js'

const fromData = (signs) => (id, drawing, reference, figures) => async () => {
  const { default: svgRaw } = await drawing()
  const { parts, order, regions, spotlight, variations } = signs[id]
  return { svgRaw, parts, order, regions, spotlight, variations, reference, figures }
}
const forestService = fromData(FOREST_SERVICE_SIGNS)
const fishWildlife = fromData(FISH_WILDLIFE_SIGNS)
const tourism = fromData(TOURISM_SIGNS)
const parks = fromData(PARKS_SIGNS)

// The fire-danger rating signs, and the 1938 fire-day notice, have a 3D view of the installation:
// three.js is loaded only when it is opened.
const SignModel = lazy(() => import('./fire-danger/SignModel.jsx'))
const fireDangerRaw = import.meta.glob('./fire-danger/*.svg', { query: '?raw', import: 'default' })
const fireDangerUrls = import.meta.glob(['./fire-danger/*.svg', '!./fire-danger/*.ban.svg'], { query: '?url', import: 'default', eager: true })
const fireDangerReferences = import.meta.glob('./fire-danger/*.reference.webp', { query: '?url', import: 'default', eager: true })
const fireDanger = (id) => async () => {
  const svgRaw = await fireDangerRaw[`./fire-danger/${id}.svg`]()
  const ban = fireDangerRaw[`./fire-danger/${id}.ban.svg`]
  const { parts, order, regions, spotlight, variations } = FIRE_DANGER_SIGNS[id]
  return {
    svgRaw,
    parts,
    order,
    regions,
    spotlight,
    variations,
    reference: {
      src: fireDangerReferences[`./fire-danger/${id}.reference.webp`],
      box: SIGNS[id].view,
      caption: `The collection’s registered photograph, flattened to the face. ${fireDangerReferenceCaption(id)}`
    },
    model: SignModel,
    installation: { spec: fireDangerSpec(id), loadBan: ban ? () => ban().then((text) => ({ default: text })) : null }
  }
}
const FIRE_DAY_SPEC = installationSpec(CONFIG_BY_ID['fire-day-1938'], { labels: [], viewBox: '0 0 550 424' })
const withFireDayModel = (load) => async () => ({ ...(await load()), model: SignModel, installation: { spec: FIRE_DAY_SPEC, loadBan: null } })

const entryDrawing = fromData(ENTRY_SIGNS)
const entryRaw = import.meta.glob('./entering-bc/*.svg', { query: '?raw' })
const entryFiles = Object.keys(ENTRY_SIGNS).map((id) => [id, `./entering-bc/${id}.svg`])

const informationDrawing = fromData(INFORMATION_SIGNS)
const informationRaw = import.meta.glob('./information-signs/*.svg', { query: '?raw' })
const informationUrls = import.meta.glob('./information-signs/*.svg', { query: '?url', import: 'default', eager: true })
const informationReferences = import.meta.glob('./information-signs/*.reference.png', { query: '?url', import: 'default', eager: true })
const informationIds = Object.keys(INFORMATION_SIGNS)

const LOADERS = {
  ...forestLoaders,
  ...plaqueLoaders,
  [bearAwareWindowId]: () => import('./bearAwareWindow.js').then(({ loadBearAwareWindow }) => loadBearAwareWindow()),
  ...Object.fromEntries(entryFiles.map(([id, file]) => [id, entryDrawing(id, entryRaw[file])])),
  ...Object.fromEntries(informationIds.map((id) => [id, informationDrawing(id, informationRaw[`./information-signs/${id}.svg`], {
    ...informationReference(id),
    src: informationReferences[`./information-signs/${id}.reference.png`]
  })])),
  ...Object.fromEntries(FIRE_DANGER_IDS.map((id) => [id, fireDanger(id)])),
  'fire-day': withFireDayModel(forestService('fire-day', () => import('./forest-service/fire-day.svg?raw'), {
    src: fireDayReference,
    box: SIGNS['fire-day'].view,
    caption: 'Powell River Digester, July 1938. The four corners of the photographed panel are aligned to the drawing.'
  })),
  lookout: forestService('lookout', () => import('./forest-service/lookout.svg?raw')),
  'forest-closure': forestService('forest-closure', () => import('./forest-service/forest-closure.svg?raw')),
  'cheakamus-notice-to-anglers': fishWildlife('cheakamus-notice-to-anglers', () => import('./fish-wildlife/cheakamus.svg?raw'), {
    src: cheakamusReference,
    box: SIGNS['cheakamus-notice-to-anglers'].view,
    caption: 'The supplied photograph, aligned to the board. People in the foreground obscure parts of the notice.'
  }),
  'super-natural': tourism('super-natural', () => import('./tourism/super-natural.svg?raw')),
  'super-natural-bordered': tourism('super-natural-bordered', () => import('./tourism/super-natural-bordered.svg?raw'), {
    src: borderedReference,
    box: SIGNS['super-natural-bordered'].view,
    caption: 'This view straightens the photographed board. The pink overlay above shows the drawing at the original camera angle.'
  }, { photo: borderedPhoto, overlap: borderedOverlap }),
  'proposed-park-symbols': parks('proposed-park-symbols', () => import('./parks/proposed-park-symbols.svg?raw'))
}

const THUMBNAILS = {
  ...forestThumbs,
  ...plaqueThumbs,
  [bearAwareWindowId]: import.meta.env.BASE_URL + bearAwareWindowScan,
  ...Object.fromEntries(entryFiles.map(([id]) => [id, `${import.meta.env.BASE_URL}${entryReconstructionFile(id)}`])),
  ...Object.fromEntries(informationIds.map((id) => [id, informationUrls[`./information-signs/${id}.svg`]])),
  ...Object.fromEntries(FIRE_DANGER_IDS.map((id) => [id, fireDangerUrls[`./fire-danger/${id}.svg`]])),
  'fire-day': fireDayThumb,
  lookout: lookoutThumb,
  'forest-closure': forestClosureThumb,
  'super-natural': superNaturalThumb,
  'super-natural-bordered': borderedThumb,
  'cheakamus-notice-to-anglers': cheakamusThumb,
  'proposed-park-symbols': parkSymbolsThumb
}

const signsOf = (series) => series.signs

export const SignsView = () => (
  <ShelfView
    view="signs"
    param="sign"
    title="Signs"
    noun="sign"
    series={SIGN_SERIES}
    itemsOf={signsOf}
    items={SIGNS}
    loaders={LOADERS}
    thumbnails={THUMBNAILS}
    aliases={MERGED_INTO}
    facets={[{ key: 'plaqueDesign', label: 'Stop of Interest design' }]}
    search="Wording, place, series or year"
  />
)
