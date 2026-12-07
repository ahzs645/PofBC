import { useId } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { SURVEY_MARKERS } from './catalogue.js'
import { markersForOrganization } from './organizations.js'

const assetUrl = (file) => `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`

/** Reverse links from a government or related-body panel to its survey-marker specimens. */
export const SurveyMarkersCard = ({ node }) => {
  const headingId = useId()
  const markerIds = markersForOrganization(node?.id)
  const markers = markerIds.map((id) => SURVEY_MARKERS.find((marker) => marker.id === id)).filter(Boolean)
  if (!markers.length) return null

  const presentAdministrator = node.id === 'land-title-and-survey-authority'
  return (
    <section className="gov-card gov-survey-markers" aria-labelledby={headingId}>
      <div className="gov-salaries__head">
        <h2 id={headingId} className="gov-card__heading">Survey markers</h2>
        <SiteLink className="gov-salaries__open" to={{ view: 'survey-markers' }}>Open collection →</SiteLink>
      </div>
      <p className="gov-muted">
        {presentAdministrator
          ? 'Legal-survey marker history connected to LTSA’s present administration of the system. Earlier specimens predate the Authority.'
          : 'Documented marker specimens connected to this department’s survey responsibilities.'}
      </p>
      <ul className="gov-links-card__list">
        {markers.map((marker) => (
          <li key={marker.id}>
            <SiteLink
              className="gov-logos__tile"
              to={{ view: 'survey-markers', marker: marker.id }}
              style={{ display: 'grid', gridTemplateColumns: '64px minmax(0, 1fr)', alignItems: 'center', gap: 12, padding: 10, color: 'inherit', textDecoration: 'none' }}
            >
              <img
                src={assetUrl(marker.file)}
                alt=""
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
                style={{ display: 'block', width: 64, height: 64, objectFit: 'contain' }}
              />
              <span style={{ minWidth: 0, lineHeight: 1.4 }}>
                <strong style={{ display: 'block', fontSize: 14 }}>{marker.title}</strong>
                <span className="gov-muted" style={{ display: 'block', marginTop: 3, fontSize: 12 }}>
                  {marker.year ? `Specimen dated ${marker.year}` : 'Undated design'} · Vector reconstruction
                </span>
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
