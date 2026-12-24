import { FIRE_DEPARTMENT_DATA } from './departmentData.js'

export const FIRE_DEPARTMENTS = FIRE_DEPARTMENT_DATA.departments
export const FIRE_ROSTER_AS_OF = FIRE_DEPARTMENT_DATA.asOf
export const FIRE_ROSTER_RETRIEVED = FIRE_DEPARTMENT_DATA.retrieved
export const FIRE_RESEARCHED = FIRE_DEPARTMENT_DATA.researched
export const FIRE_ROSTER_SOURCE = FIRE_DEPARTMENT_DATA.rosterSource
export const FIRE_GEOGRAPHY_SOURCES = FIRE_DEPARTMENT_DATA.geographySources

export { FIRE_PLACE_KEYS } from './firePlace.js'

export const FIRE_REGIONS = [...new Set(FIRE_DEPARTMENTS.map((department) => department.region))]
  .sort((a, b) => a.localeCompare(b, 'en-CA'))
export const FIRE_SHOW_OPTIONS = [
  { value: 'all', label: 'All departments' },
  { value: 'emblem', label: 'With an emblem' },
  { value: 'open', label: 'Emblem not yet collected' }
]
// Every order is A to Z; by default the departments with an emblem come before the rest.
export const FIRE_SORT_OPTIONS = [
  { value: 'emblem', label: 'Emblems first' },
  { value: 'name', label: 'Name, A to Z' }
]

// What the research found where no emblem file is held, in the reader's terms.
export const LOGO_STATUS_NOTES = {
  'operator-logo-only': 'Its own pages show only its operator’s logo. No separate department emblem was found on a first-party source.',
  'not-found': 'No emblem was found on a first-party source.',
  'third-party-only': 'An emblem appears only on third-party pages, which are recorded as leads and not copied.',
  blocked: 'The department’s site refused automated requests, so its emblem has not been collected.',
  'not-checked': 'This department has not been researched yet.'
}

const byId = new Map(FIRE_DEPARTMENTS.map((department) => [department.id, department]))
export const fireDepartmentById = (id) => byId.get(String(id ?? '')) ?? null
export const fireDepartmentPlace = (department, extra = {}) => ({
  view: 'fire-departments', ...(department ? { fire: typeof department === 'object' ? department.id : department } : {}), ...extra
})
export const primaryFireLogo = (department) => department.logos.find((logo) => logo.isVector) ?? department.logos[0] ?? null

const fold = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('en-CA').replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ')
const searchText = new Map(FIRE_DEPARTMENTS.map((department) => [department.id, fold([
  department.name, ...department.rosterNames, department.operator.name, department.region,
  ...department.municipalities, ...department.communities, ...department.halls.map((hall) => hall.name)
].join(' '))]))

export const searchFireDepartments = ({ query = '', region = '', show = 'all', sort = 'emblem' } = {}) => {
  const words = fold(query).trim().split(/\s+/).filter(Boolean)
  const found = FIRE_DEPARTMENTS.filter((department) => {
    if (region && department.region !== region) return false
    if (show === 'emblem' && !department.logos.length || show === 'open' && department.logos.length) return false
    const text = searchText.get(department.id)
    return words.every((word) => text.includes(word))
  })
  if (sort === 'name') return found
  return [...found.filter(({ logos }) => logos.length), ...found.filter(({ logos }) => !logos.length)]
}

/** Where a department is, in a line: its communities, or the municipality its halls stand in. */
export const fireDepartmentPlaceLine = (department) => {
  const places = department.communities.length ? department.communities : department.municipalities
  return places.length > 3 ? `${places.slice(0, 3).join(', ')} and ${places.length - 3} more` : places.join(', ')
}

export const fireDepartmentSources = (department) => {
  const sources = [
    { title: FIRE_ROSTER_SOURCE.title, url: FIRE_ROSTER_SOURCE.url, note: `Hall records updated ${FIRE_ROSTER_AS_OF}` },
    ...(department.operatorSource ? [department.operatorSource] : []),
    ...(department.website ? [{ title: `${department.name} website`, url: department.website }] : []),
    ...department.logos.map((logo) => ({ title: `${logo.publisher}: ${logo.kindLabel.toLowerCase()} source`, url: logo.sourcePage, locator: logo.sourceLocator })),
    ...department.folded.map((row) => row.source),
    ...FIRE_GEOGRAPHY_SOURCES
  ].filter((source) => source?.url)
  return [...new Map(sources.map((source) => [`${source.url}:${source.locator ?? ''}`, source])).values()]
}

export const FIRE_COUNTS = {
  departments: FIRE_DEPARTMENTS.length,
  halls: FIRE_DEPARTMENT_DATA.hallCount,
  researched: FIRE_DEPARTMENTS.filter((department) => department.researched).length,
  withLogos: FIRE_DEPARTMENTS.filter((department) => department.logos.length).length,
  logos: FIRE_DEPARTMENTS.reduce((sum, department) => sum + department.logos.length, 0),
  regions: FIRE_REGIONS.length
}
