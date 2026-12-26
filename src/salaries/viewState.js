// Where the salaries are lives in the address bar — the search typed, its year and sector filters, the
// person (and the employer it was opened from), employer, title or employer's position open, how an employer's records are set out, and the
// year on that page — so a link opens there, and a body's salary panel links into it. URLs use year
// labels, not positions in an index that can grow when older sources arrive. `personTrack` is which of
// the people a shared name is split into (personTracks.js) is shown, counted from 1. `employerYear` is the
// year on an employer's or a title's page, also retained as the return year for a scoped person.
const PARAMETERS = {
  q: 'q', person: 'person', personAt: 'person-at', personTrack: 'person-track', employer: 'employer', role: 'role', title: 'title', show: 'show', browse: 'browse', layout: 'layout',
  year: 'salary-year', sector: 'salary-sector', employerYear: 'employer-year'
}

// Optional controls on the records view. Leave existing links free of default values.
const explorerParams = {
  payView: ['pay-view', ['distribution', 'percentiles']],
  payTogether: ['pay-together', ['yes']],
  payStat: ['pay-stat', ['mean', 'p10', 'p25', 'p75', 'p90']],
  dollars: ['salary-dollars', ['real']],
  order: ['salary-order', ['largest', 'count', 'median', 'mean', 'raise', 'growth']],
  measure: ['salary-metric', ['employers', 'median']],
  results: ['salary-results', ['people', 'employers', 'positions', 'council']]
}

// These filters belong only to the companion. Keep the main salary filters intact when visiting
// council pay, and remove companion parameters when leaving it.
const COUNCIL_PARAMETERS = {
  councilTab: 'council-tab', councilMunicipality: 'council-municipality', councilYear: 'council-year', councilRole: 'council-role'
}

// The employer's disclosure category is separate from job types and council filters.
// An explicit "all" matters when the default is the employee schedule.
const employerPage = (place) => place.employer && !place.role && place.browse !== 'council'

export const employerCategoryFor = (categories, requested) => {
  if (requested === 'all' || categories.includes(requested)) return requested
  return categories.includes('employee-remuneration') ? 'employee-remuneration' : 'all'
}

export const readSalaryPlace = (search = '') => {
  const params = new URLSearchParams(search)
  const place = Object.fromEntries(Object.entries(PARAMETERS).map(([key, param]) => [key,
    params.get(param) ?? (key === 'q' ? '' : key === 'year' || key === 'sector' ? 'all' : null)
  ]))
  if (employerPage(place) && params.get('employer-category')) place.employerCategory = params.get('employer-category')
  if (place.browse === 'council') for (const [key, param] of Object.entries(COUNCIL_PARAMETERS)) place[key] = params.get(param) ?? (key === 'councilTab' ? 'rates' : 'all')
  if (place.browse === 'workforce') place.workforcePopulation = params.get('workforce-population') ?? 'all'
  // The kind of work the positions are narrowed to (jobCategories.js), only while positions are browsed.
  if (place.browse === 'positions') place.category = params.get('category') ?? 'all'
  for (const [key, [param, choices]] of Object.entries(explorerParams)) {
    const value = params.get(param)
    if (key.startsWith('pay') && place.browse !== 'compare') continue
    if (choices.includes(value) && (key !== 'results' || place.q.trim())) place[key] = value
  }
  const page = Number(params.get('name-page'))
  if (place.q.trim() && Number.isSafeInteger(page) && page > 1) place.namePage = page
  if (place.browse === 'compare') {
    const ids = params.get('compare')
    if (ids) place.compare = [...new Set(ids.split(',').filter(Boolean))].slice(0, 3).join(',')
    if (params.get('pay-year')) place.payYear = params.get('pay-year')
  }
  return place
}

export const salaryPlaceUrl = (href, place) => {
  const url = new URL(href)
  for (const [key, param] of Object.entries(PARAMETERS)) {
    const value = place[key]
    if (value && value !== 'all' && (key !== 'employerYear' || place.employer || place.title || place.personAt) && (key !== 'personTrack' || place.person)) url.searchParams.set(param, value)
    else url.searchParams.delete(param)
  }
  if (employerPage(place) && place.employerCategory) url.searchParams.set('employer-category', place.employerCategory)
  else url.searchParams.delete('employer-category')
  for (const [key, param] of Object.entries(COUNCIL_PARAMETERS)) {
    const value = place[key]
    if (place.browse === 'council' && value && value !== 'all' && !(key === 'councilTab' && value === 'rates')) url.searchParams.set(param, value)
    else url.searchParams.delete(param)
  }
  if (place.browse === 'workforce' && place.workforcePopulation && place.workforcePopulation !== 'all') url.searchParams.set('workforce-population', place.workforcePopulation)
  else url.searchParams.delete('workforce-population')
  if (place.browse === 'positions' && place.category && place.category !== 'all') url.searchParams.set('category', place.category)
  else url.searchParams.delete('category')
  for (const [key, [param, choices]] of Object.entries(explorerParams)) {
    if (choices.includes(place[key]) && (key !== 'results' || place.q?.trim())) url.searchParams.set(param, place[key])
    else url.searchParams.delete(param)
  }
  for (const [key, param] of [['compare', 'compare'], ['payYear', 'pay-year']]) {
    if (place.browse === 'compare' && place[key]) url.searchParams.set(param, place[key])
    else url.searchParams.delete(param)
  }
  if (place.q?.trim() && Number.isSafeInteger(place.namePage) && place.namePage > 1) url.searchParams.set('name-page', String(place.namePage))
  else url.searchParams.delete('name-page')
  if (place.browse !== 'compare') for (const key of ['pay-stat', 'pay-view', 'pay-together']) url.searchParams.delete(key)
  return url
}

/** Old shared person links lack an origin. Use an employer only when the records are unambiguous. */
export const personEmployerForBack = (personAt, rows, employers) => {
  const slugs = new Set(rows.map((row) => employers[row[4]]?.[3]).filter(Boolean))
  if (personAt && slugs.has(personAt)) return personAt
  return slugs.size === 1 ? [...slugs][0] : null
}

/** Unknown or stale shared filters resolve to all years, rather than an empty or broken view. */
export const salaryYearIndex = (label, years) => {
  const at = years.indexOf(label)
  return at < 0 ? 'all' : String(at)
}

const searchText = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const wordsOf = (value) => searchText(value).trim().split(/\s+/).filter(Boolean)

/** Employer search accepts a name in either order, as well as words from a position. */
export const matchesRecordQuery = (row, query) => {
  const text = searchText(`${row[0] ?? ''} ${row[1] ?? ''}`)
  return wordsOf(query).every((word) => text.includes(word))
}

/** A position search also searches its employees; retain the full size for "n of m" labels. */
export const filterPositionGroups = (positions, query) => positions.map((position) => ({
  ...position,
  totalRows: position.rows.length,
  rows: wordsOf(query).every((word) => searchText(position.label ?? 'position not given').includes(word))
    ? position.rows
    : position.rows.filter((row) => matchesRecordQuery(row, query))
})).filter((position) => position.rows.length > 0)

/** A zero amount is a disclosed value. Null and undefined are missing, not zero. */
export const hasExpenseAmount = (value) => value !== null && value !== undefined && Number.isFinite(value)

/**
 * A period filter as [first, last] indexes, or null for every period. It is written as one label
 * ("2020/21") or a range ("2018/19..2023/24"); a label no longer in the catalog is dropped rather
 * than emptying the view, and a range given backwards is read forwards.
 */
export const salaryYearRange = (value, years) => {
  if (!value || value === 'all') return null
  const [from, to = from] = String(value).split('..').map((label) => years.indexOf(label))
  if (from < 0 || to < 0) return null
  return [Math.min(from, to), Math.max(from, to)]
}

/** The address form of a range: one label when it is one period. */
export const salaryYearValue = (range, years) => (range ? (range[0] === range[1] ? years[range[0]] : `${years[range[0]]}..${years[range[1]]}`) : 'all')
