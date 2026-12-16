// Defer the PlateForge catalogue and its type until the plates tab is opened.
import { useEffect } from 'react'
import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { PlateView, samplePlate, setupPlates } from 'plateforge'
import { SiteLink } from '../site/navigation.jsx'

const formats = BRITISH_COLUMBIA.formats.filter(({ id }) => id.startsWith('events-expo86-'))

const decals = BRITISH_COLUMBIA.formats.flatMap(({ id, label, specimens }) =>
  (specimens ?? []).filter(({ parts }) => parts.decal === '1986').map((specimen) => ({
    id: specimen.id, label, to: { view: 'plates', plate: id, specimen: specimen.id }
  })))

export default function ExpoPlates() {
  useEffect(() => { setupPlates() }, [])
  return (
    <>
      <ul className="events__pieces">
        {formats.map((format) => (
          <li key={format.id}>
            <SiteLink to={{ view: 'plates', family: 'events', plate: format.id }}>
              <div className="events__preview">
                <PlateView plate={samplePlate(BRITISH_COLUMBIA, format)} className="events__plate" />
              </div>
              <strong>{format.label} <span aria-hidden="true">→</span></strong>
            </SiteLink>
          </li>
        ))}
      </ul>
      {decals.length > 0 && (
        <p>See the Expo 86 renewal decal on {decals.map(({ id, label, to }, index) => (
          <span key={id}>{index > 0 && ' · '}<SiteLink to={to}>{label}</SiteLink></span>
        ))}</p>
      )}
    </>
  )
}
