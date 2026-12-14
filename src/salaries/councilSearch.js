import { nameSearchTokens } from './nameSearch.js'
import { councilMunicipalities } from './councilPay.js'

// Keep generic labels out of prefix matching. Typing "ma" or "pa" should
// not match every mayor or every row of council pay.
const termsOf = (query) => nameSearchTokens(query)
  .filter((word) => !['council', 'pay', 'councils'].includes(word))
  .map((word) => ['councilor', 'councilors', 'councillors'].includes(word) ? 'councillor' : word === 'mayors' ? 'mayor' : word)
const matches = (terms, row) => {
  const fields = nameSearchTokens([row.municipality, row.employerSlug, row.year, row.name].join(' '))
  return terms.every((term) => term === row.role?.toLowerCase() || fields.some((field) => field.startsWith(term)))
}

export const matchesCouncilPlace = (query, place) => matches(termsOf(query), { municipality: place.name, employerSlug: place.employerSlug })

// Council dates refer to calendar years. Never assign an office rate to a
// fiscal year just because the two periods start with the same four digits.
export const councilYearFromRange = (years, range) => {
  if (!range) return null
  const calendar = years.slice(range[0], range[1] + 1).filter((label) => /^\d{4}$/.test(label))
  if (!calendar.length) return false
  return calendar.length === 1 ? calendar[0] : calendar[0] + '..' + calendar.at(-1)
}

// Match words on one disclosure at a time. A place, office and name in the
// same query must never be assembled from unrelated years or different people.
export const councilSearch = (data, query, { municipality, year, role } = {}) => {
  if (!data) return null
  const terms = termsOf(query)
  const [from, to = from] = String(year).split('..').map(Number)
  const accept = (row) => (!municipality || row.municipality === municipality)
    && (!role || role === 'all' || role === row.role)
    && (year == null || year === 'all' || (row.year >= from && row.year <= to))
    && matches(terms, row)
  const observations = data.observations.filter(accept)
  const payments = data.payments.filter(accept)
  const places = councilMunicipalities({ observations, payments })
  // The exact town should precede nearby places with the same word in their name.
  const exact = (place) => nameSearchTokens(place.name).every((word) => terms.includes(word))
  places.sort((a, b) => Number(exact(b)) - Number(exact(a)))
  return { ...data, observations, payments, places }
}
