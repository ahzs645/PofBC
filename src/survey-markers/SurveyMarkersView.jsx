import { Disclosure } from '../site/Disclosure.jsx'
import { ShelfView } from '../posters/ShelfView.jsx'
import { MARKERS, SURVEY_MARKERS, SURVEY_SERIES, SURVEY_OPEN_LEADS, markerAssetUrl } from './catalogue.js'
import { markerModule } from './markerParts.js'
import './surveyMarkers.css'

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

export const SurveyMarkersView = () => <>
  <ShelfView
    view="survey-markers"
    param="marker"
    title="Survey markers"
    intro="British Columbia’s survey caps and tablets, reconstructed from photographs. Open a face to explore its crown, inscriptions, sources and organizations; download bronze or monochrome SVG artwork. Dates identify specimens, not design adoptions."
    noun="face"
    series={SURVEY_SERIES}
    itemsOf={markersOf}
    items={MARKERS}
    loaders={LOADERS}
    thumbnails={THUMBNAILS}
    facets={[{ key: 'kind', label: 'Survey function' }]}
  />
  <section className="survey-notes" aria-labelledby="survey-coverage-heading">
    <h2 id="survey-coverage-heading">What the collection covers</h2>
    <p>{SURVEY_MARKERS.length} specimen and base-face reconstructions across {new Set(SURVEY_MARKERS.map(({ family }) => family)).size} face families. Dated examples of the same face share a card and a specimen selector.</p>
    <p>The drawings preserve the readable inscriptions and distinguish manufactured lettering from individual stamps. Crown detail, type, spacing and bronze colours are interpretations of photographs. These are reconstructed objects; original manufacturing drawings have not been verified.</p>
    <Disclosure summary="Other documented forms and open reference leads">
      <p>A cap’s face and the post beneath it are separate variations. This inventory keeps the remaining references visible without guessing unreadable artwork.</p>
      <dl>
        {SURVEY_OPEN_LEADS.map(({ title, note, source }) => <div key={title}>
          <dt>{title}</dt>
          <dd>{note} <a href={source.href} target="_blank" rel="noopener noreferrer">Reference ↗</a></dd>
        </div>)}
      </dl>
    </Disclosure>
  </section>
</>
