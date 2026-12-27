import { MUNICIPAL_SUBJECTS, municipalTarget } from '../gallery/municipalSubjects.js'
import { objectsFor } from '../pins/objectLinks.js'
import { pinPlaces } from './pinPlaces.js'

const names = new Map(MUNICIPAL_SUBJECTS.map(({ id, label }) => [id, label]))
export const placesForPin = pinPlaces(MUNICIPAL_SUBJECTS, objectsFor)

export const placeLinks = (ids) => ids.map((id) => ({ label: names.get(id), to: municipalTarget(id) }))

// A single link for each town. Keep other links such as an event, an agency
// or an exact logo. Do not turn a nearby town into the subject of a pin.
export function withPlaceLinks(links = [], ids) {
  const other = links.filter(({ to }) => !to?.logos?.startsWith('collected-municipality-') || to.mark)
  return [...other, ...placeLinks(ids).map(({ label, to }) => ({ label: label + ' collection', to }))]
}
