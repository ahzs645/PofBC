import { ShelfView } from '../posters/ShelfView.jsx'
import { MARKERS, SURVEY_MARKERS, SURVEY_SERIES, markerAssetUrl } from './catalogue.js'
import { markerModule } from './markerParts.js'

const loadSvg = async (file) => {
  const response = await fetch(markerAssetUrl(file))
  if (!response.ok) throw new Error(`Survey marker artwork: ${response.status}`)
  return response.text()
}

const LOADERS = Object.fromEntries(SURVEY_MARKERS.map((marker) => [marker.id, async () => ({
  ...markerModule(marker), svgRaw: await loadSvg(marker.file)
})]))
const THUMBNAILS = Object.fromEntries(SURVEY_MARKERS.map(({ id, file }) => [id, markerAssetUrl(file)]))
const markersOf = (series) => series.markers

export const SurveyMarkersView = () => (
  <ShelfView
    view="survey-markers"
    param="marker"
    title="Survey markers"
    noun="face"
    record="Survey marker"
    series={SURVEY_SERIES}
    itemsOf={markersOf}
    items={MARKERS}
    loaders={LOADERS}
    thumbnails={THUMBNAILS}
    facets={[{ key: 'kind', label: 'Survey function' }]}
  />
)
