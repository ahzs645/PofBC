// Defer the PlateForge catalogue and its type until an event's plates are shown.
import { useEffect } from 'react'
import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { PlateView, samplePlate, setupPlates } from 'plateforge'
import { SiteLink } from '../site/navigation.jsx'

/** The plates of an event, by format id (eventLinks.js), each opening in Licence Plates. */
export default function EventPlates({ ids }) {
  useEffect(() => { setupPlates() }, [])
  const formats = ids.map((id) => BRITISH_COLUMBIA.formats.find((format) => format.id === id)).filter(Boolean)
  return (
    <ul className="events__pieces">
      {formats.map((format) => (
        <li key={format.id}>
          <SiteLink to={{ view: 'plates', plate: format.id }}>
            <div className="events__preview">
              <PlateView plate={samplePlate(BRITISH_COLUMBIA, format)} className="events__plate" />
            </div>
            <strong>{format.label} <span aria-hidden="true">→</span></strong>
          </SiteLink>
        </li>
      ))}
    </ul>
  )
}
