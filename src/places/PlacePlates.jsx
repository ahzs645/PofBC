import { useEffect } from 'react'
import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { PlateDrawing, samplePlate, setupPlates } from 'plateforge'
import { localPlates } from './platePlaces.js'

function Drawing({ row }) {
  const plate = samplePlate(BRITISH_COLUMBIA, row.format)
  return <PlateDrawing plate={{ ...plate, parts: { ...plate.parts, ...row.specimen?.parts } }} detail={400} />
}

// Keep PlateForge off the gallery index and places without plate specimens.
export default function PlacePlates({ id, children }) {
  useEffect(() => { setupPlates() }, [])
  return children(localPlates(id, BRITISH_COLUMBIA.formats), Drawing)
}
