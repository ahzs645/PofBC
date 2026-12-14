// One entry in a series supplies the shelf card, drawing, model and story.
// The shelf loads only thumbnails. Three.js and the drawing load on opening a piece.
import { lazy } from 'react'
import { ShelfView } from '../posters/ShelfView.jsx'
import { PINS, PIN_SERIES, PIN_RECORDS, pinIds } from './catalogue.js'
import { eTeamPinPhoto, eTeamPinReverse } from '../initiatives/environmentYouthTeamArtwork.js'
import { prefixIds } from './prefixIds.js'
import treeFrontPhoto from '../../artwork/pins/three-billionth-tree/reference-front.webp?url'
import treeBackPhoto from '../../artwork/pins/three-billionth-tree/reference-back.webp?url'
import treeReference from '../../artwork/pins/three-billionth-tree/qa/reference-rectified.webp?url'
import anniversaryFrontPhoto from '../../artwork/pins/forest-service-75-years-1987/reference-front.webp?url'
import anniversaryBackPhoto from '../../artwork/pins/forest-service-75-years-1987/reference-back.webp?url'
import anniversaryCleanReference from '../../artwork/pins/forest-service-75-years-1987/qa/reference-clean-registered.webp?url'
import anniversaryPhotoReference from '../../artwork/pins/forest-service-75-years-1987/qa/reference-photo-registered.webp?url'

const BASE = import.meta.env?.BASE_URL ?? '/'
const PinModel = lazy(() => import('./PinModel.jsx'))

// Only pieces with a registered comparison or original photos need an entry here.
const REFERENCES = {
  'forest-service-75-years-1987': {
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
  },
  'three-billionth-tree-1993': {
    figures: { 'front-photo': treeFrontPhoto, 'back-photo': treeBackPhoto },
    reference: {
      src: treeReference, box: PINS['three-billionth-tree-1993'].view,
      caption: 'The front photograph with estimated tilt and scale correction. The shared Forest Service vector intentionally differs from the photographed oval.'
    }
  },
  'bc-e-team': {
    figures: { 'front-photo': BASE + eTeamPinPhoto.file, 'back-photo': BASE + eTeamPinReverse.file }
  }
}

const localArt = import.meta.glob('./*/*.svg', { eager: true, query: '?url', import: 'default' })
const artworkUrl = (id) => {
  const { series } = PINS[id]
  const { construction, file } = PIN_RECORDS[id]
  if (series === 'interior-university') return BASE + 'unbc-origins/svg/' + file
  if (file) return BASE + file
  return localArt[`./${series}/${construction.face.svg}`]
}
const THUMBNAILS = Object.fromEntries(pinIds().map((id) => [id, artworkUrl(id)]))

const loadPin = async (id) => {
  const record = PIN_RECORDS[id]
  const response = await fetch(THUMBNAILS[id])
  if (!response.ok) throw new Error(`${id} artwork: ${response.status}`)
  const drawing = await response.text()
  const svgRaw = record.prefix ? prefixIds(drawing, record.prefix) : drawing
  return { ...record, ...REFERENCES[id], svgRaw, model: PinModel, defaultView: 'model' }
}
const LOADERS = Object.fromEntries(pinIds().map((id) => [id, () => loadPin(id)]))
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
    facets={[{ key: 'format', label: 'Format' }]}
    storyLinks
  />
)
