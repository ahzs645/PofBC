// One entry in a series supplies the shelf card, drawing, model and story.
// The shelf loads only thumbnails. Three.js and the drawing load on opening a piece.
import { lazy, useMemo } from 'react'
import { archivePinModule } from './archivePin.js'
import { archiveShelf } from './archiveShelf.js'
import { Photographs } from './Photographs.jsx'
import { photoPinModule } from './photoPinModule.js'
import { photoPinShelf } from './photoRecords.js'
import { AlsoElsewhere, PinFilters, matchesPin } from './PinFilters.jsx'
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

// Keep the Canada Modern photographs intact. Position each 1300 × 953 image
// by the bounds of the object on its black ground, in drawing coordinates.
function expoReference(id, left, top, width, height) {
  const { w, h } = PINS[id].view
  const src = BASE + PIN_RECORDS[id].photo
  return {
    figures: { 'front-photo': src },
    reference: {
      src, box: { x: -left * w / width, y: -top * h / height, w: 1300 * w / width, h: 953 * h / height },
      caption: 'Canada Modern · Front photograph aligned by the outer edges. Lighting and perspective differ from the drawing.'
    }
  }
}

// Only pieces with a registered comparison or original photos need an entry here.
const REFERENCES = {
  'expo-86-button': expoReference('expo-86-button', 286, 116, 729, 726),
  'expo-86-lapel-pin': expoReference('expo-86-lapel-pin', 389, 145, 517, 655),
  'forest-service-75-years-1987': {
    figures: { 'front-photo': anniversaryFrontPhoto, 'back-photo': anniversaryBackPhoto },
    reference: {
      defaultId: 'photograph',
      sources: [
        {
          id: 'photograph', label: 'Pin photograph', src: anniversaryPhotoReference,
          box: PINS['forest-service-75-years-1987'].view,
          caption: 'The drawing follows the photographed button. The rims are aligned, with glare, curvature and the seller watermark still visible.'
        },
        {
          id: 'clean-guide', label: 'Clean guide', src: anniversaryCleanReference,
          box: PINS['forest-service-75-years-1987'].view,
          caption: 'This modern colour guide places the oval, ribbon and slogan lower than the photographed button.'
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

const textOf = async (url) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  return response.text()
}

const loadPin = async (id) => {
  const record = PIN_RECORDS[id]
  const drawing = await textOf(THUMBNAILS[id])
  const svgRaw = record.prefix ? prefixIds(drawing, record.prefix) : drawing
  return { ...record, ...REFERENCES[id], svgRaw, model: PinModel, defaultView: 'model' }
}
const LOADERS = Object.fromEntries(pinIds().map((id) => [id, () => loadPin(id)]))

// A pin drawn from the collector's photographs.
const loadPhotoPin = async (item, data) => {
  const [svg, reverse] = await Promise.all([
    textOf(`${BASE}pins/svg/${item.id}.svg`),
    item.reverse ? textOf(`${BASE}pins/${item.reverse}`) : null
  ])
  return { ...photoPinModule(item, { data, svg, reverse, base: BASE }), model: PinModel }
}
// A pin from the archive is one record and one drawing.
const loadArchivePin = async (id) => {
  const [svg, record] = await Promise.all(['svg', 'json'].map((type) => textOf(`${BASE}pins/archive/${id}.${type}`)))
  return { ...archivePinModule(JSON.parse(record), svg), model: PinModel }
}
const pinsOf = (series) => series.pins

function combinedShelf(data) {
  const photos = photoPinShelf(data, BASE)
  const archive = archiveShelf(data.archive ?? [], BASE)
  const items = { ...photos.items, ...archive.items }
  const loaders = { ...LOADERS }
  for (const series of PIN_SERIES) {
    for (const id of series.pins) {
      const pin = PINS[id]
      const recipe = PIN_RECORDS[id].construction
      const size = recipe.widthMm ?? recipe.diameterMm * (recipe.aspect ?? 1)
      items[id] = {
        ...pin, size, topic: series.title, construction: recipe.kind === 'enamel-pin' ? 'Metal relief' : 'Domed pinback',
        search: [id, pin.title, pin.blurb, pin.format, pin.when, series.title, size + ' mm'].join(' ').toLowerCase()
      }
    }
  }
  for (const [id, card] of Object.entries(photos.items)) loaders[id] = () => loadPhotoPin(card.photo, data)
  for (const id of Object.keys(archive.items)) loaders[id] = () => loadArchivePin(id)
  return {
    series: [...PIN_SERIES, ...photos.series, ...archive.series], items, loaders,
    thumbnails: { ...THUMBNAILS, ...photos.thumbnails, ...archive.thumbnails }
  }
}

function PinShelf({ data }) {
  const shelf = useMemo(() => combinedShelf(data), [data])
  return (
    <ShelfView
      view="pins"
      param="pin"
      title="Pins"
      noun="pin"
      {...shelf}
      itemsOf={pinsOf}
      facets={[{ key: 'topic', label: 'Series' }, { key: 'format', label: 'Format' }]}
      FilterTools={PinFilters}
      matchesItem={matchesPin}
      afterShelf={(filters) => <AlsoElsewhere data={data} filters={filters} />}
      storyLinks
    />
  )
}

export const PinsView = () => <Photographs>{data => <PinShelf data={data} />}</Photographs>
