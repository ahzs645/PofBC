import { fireDepartmentPlace } from '../fire/firePlace.js'

// Specific airport halls on the provincial roster. The Cranbrook listing
// identifies the hall at the airport, but doesn't establish who staffs it.
const halls = new Map([
  ['CYVR', 'yvr-fire-and-rescue'],
  ['CYXC', 'canadian-rockies-international-airport-fire-hall'],
  ['CYYJ', 'victoria-airport-authority-airport-fire-service']
])

export const airportHallPlace = (code) => halls.has(code) ? fireDepartmentPlace(halls.get(code)) : null
