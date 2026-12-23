// The plates that carry a logo, on the logo's own page. PlateForge draws them, and it is a large
// module, so it is loaded only where there are plates to show.
import { Suspense, lazy } from 'react'
import { platesWithMark } from './plateMarks.js'

const Plates = lazy(() => import('./RelatedPlateCards.jsx'))

export const RelatedPlates = ({ collection, mark }) => {
  const ids = platesWithMark(collection, mark)
  return ids.length > 0 && <Suspense fallback={null}><Plates ids={ids} /></Suspense>
}
