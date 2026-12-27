import { useEffect } from 'react'
import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { samplePlate, setupPlates } from 'plateforge'
import { LazyPlate } from '../plates/PlateCard.jsx'
import { localPlates } from './platePlaces.js'

function Drawing({ row }) {
  const specimen = () => {
    const plate = samplePlate(BRITISH_COLUMBIA, row.format)
    return { ...plate, parts: { ...plate.parts, ...row.specimen?.parts } }
  }
  return <LazyPlate format={row.format} plate={specimen} detail={400} />
}

// Keep PlateForge off the gallery index and places without plate specimens.
export default function PlacePlates({ id, children }) {
  useEffect(() => { setupPlates() }, [])
  return children(localPlates(id, BRITISH_COLUMBIA.formats), Drawing)
}
