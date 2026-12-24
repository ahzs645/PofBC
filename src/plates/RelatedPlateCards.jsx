import { useEffect } from 'react'
import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { PlateDrawing, samplePlate, setupPlates } from 'plateforge'
import { SiteLink } from '../site/navigation.jsx'
import '../pins/objectLinks.css'

export default function RelatedPlateCards({ ids }) {
  useEffect(() => { setupPlates() }, [])
  const formats = ids.map((id) => BRITISH_COLUMBIA.formats.find((format) => format.id === id)).filter(Boolean)
  return (
    <nav className="object-links object-links--plates" aria-label="On licence plates">
      <strong>On licence plates</strong>
      <div>
        {formats.map((format) => (
          <SiteLink key={format.id} to={{ view: 'plates', plate: format.id }}>
            <span className="object-links__plate" aria-hidden="true"><PlateDrawing plate={samplePlate(BRITISH_COLUMBIA, format)} detail={400} /></span>
            <span>{format.label}</span>
          </SiteLink>
        ))}
      </div>
    </nav>
  )
}
