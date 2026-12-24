import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { SiteLink } from '../site/navigation.jsx'
import EventPlates from './EventPlates.jsx'
import { EXPO_86_PLACE } from './eventPlaces.js'
import { platesOf } from './eventLinks.js'

const decals = BRITISH_COLUMBIA.formats.flatMap(({ id, label, specimens }) =>
  (specimens ?? []).filter(({ parts }) => parts.decal === '1986').map((specimen) => ({
    id: specimen.id, label, to: { view: 'plates', plate: id, specimen: specimen.id }
  })))

export default function ExpoPlates() {
  return (
    <>
      <EventPlates ids={platesOf(EXPO_86_PLACE.event)} />
      {decals.length > 0 && (
        <p>See the Expo 86 renewal decal on {decals.map(({ id, label, to }, index) => (
          <span key={id}>{index > 0 && ' · '}<SiteLink to={to}>{label}</SiteLink></span>
        ))}</p>
      )}
    </>
  )
}
