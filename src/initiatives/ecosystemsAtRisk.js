// Ecosystems at Risk: the B.C. Conservation Data Centre's brochure series, as an initiative. Its badge
// and both printed specimens are the gallery's own records (src/gallery/ecosystemsAtRisk.js); this
// adapter references them rather than copying their provenance.
import { ecosystemsAtRiskSpecimens } from '../gallery/ecosystemsAtRisk.js'

const [estuaries, garryOak] = ecosystemsAtRiskSpecimens.assets

const sources = [
  { id: 'estuaries', title: 'Estuaries in British Columbia', publisher: estuaries.publisher, date: 'March 2006', url: estuaries.sourceUrl },
  { id: 'garry-oak', title: 'Garry Oak Ecosystems', publisher: garryOak.publisher, date: 'October 1993', url: garryOak.sourceUrl }
]

const specimen = (asset, sourceId) => ({
  file: asset.file, label: asset.versionLabel, alt: `${asset.label} badge from ${asset.versionLabel.replace(' · ', ', ')}`,
  caption: asset.sourceLocator, sourceId, sourcePage: asset.extraction.page, evidenceType: asset.evidenceType,
  date: asset.sourceDate, dateLabel: 'Brochure date'
})

export const ecosystemsAtRiskDetail = (entry) => ({
  id: entry.id, title: entry.title, sources,
  hero: { title: entry.title, eyebrow: entry.subtitle, description: entry.summary, image: entry.cover, caption: entry.cover.caption },
  sections: [
    { id: 'marks', label: 'Logo', type: 'records', layout: 'marks', title: 'The series badge', records: [
      { id: estuaries.id, title: estuaries.label, kind: 'program-identity',
        description: `${estuaries.notes} ${garryOak.notes}`,
        images: [specimen(estuaries, 'estuaries'), specimen(garryOak, 'garry-oak')],
        artworkStatus: 'native-vector-held',
        sourceRefs: [{ sourceId: 'estuaries', page: 1 }, { sourceId: 'garry-oak', page: 1 }] }
    ] },
    { id: 'timeline', label: 'Timeline', type: 'timeline', title: 'Brochures carrying the badge', records: [
      { id: 'garry-oak', date: 'October 1993', title: 'Garry Oak Ecosystems', description: 'The earliest brochure held with the badge. Its colophon is dated October 1993. A sighting, not the badge’s adoption.', sourceRefs: [{ sourceId: 'garry-oak', page: 1 }] },
      { id: 'estuaries', date: 'March 2006', title: 'Estuaries in British Columbia', description: 'The same lettering and arrangement, with an orange-red “AT RISK” and a shallower tilt. A sighting.', sourceRefs: [{ sourceId: 'estuaries', page: 1 }] }
    ] },
    { id: 'sources', label: 'Sources', type: 'sources', title: 'Brochures', records: sources }
  ],
  relatedLinks: [{ label: 'Identity record', to: { view: 'gallery', subject: 'ecosystems-at-risk' } }]
})
