import facilities from '../airports/facilityList.js'
import { airportHallPlace } from '../airports/fireHalls.js'
import { NATIONS, nationPlace } from '../nations/nations.js'

// Reverse the links on the other directories' pages by department ID.
// Several halls have names quite different from their operator's name.
const related = new Map()
for (const nation of NATIONS) {
  for (const { id } of nation.fireDepartments) {
    related.set(id, { label: nation.name, to: nationPlace(nation) })
  }
}
for (const { name, code } of facilities) {
  const hall = airportHallPlace(code)
  if (hall) related.set(hall.fire, { label: name, to: { view: 'airports', airport: code } })
}

export const fireDepartmentLinks = ({ id, links }) => related.has(id) ? [...links, related.get(id)] : links
