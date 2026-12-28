// Lightweight destinations used by both the gallery and the app's deep-link reader.
export const TRAVEL_LOGO = 'bc-travel-industry-ca-1970'
export const TRAVEL_COLLECTION = 'specimens-travel-industry'
// The Forest Service's marks held as published; they open on Forests' page in Departmental Logos,
// beside its reconstructions, rather than as a department of their own.
export const FOREST_SERVICE_COLLECTION = 'collected-sub-bc-forest-service'

// Former departments, ministries and government branches open in Departmental Logos. Each
// collection stays in the gallery's data, unlisted (collections.js), so marks shared with other
// collections, and the register's links, still resolve. Each lists its marks, so a bare link to one
// opens there too; movedGalleryPlaces.test.js keeps these lists in step with the collections.
export const DEPARTMENTAL_MARKS = {
  'recreation-conservation': [
    'drc-dogwood-oval-1970', 'drc-department', 'drc-fish-wildlife', 'drc-parks', 'drc-museum', 'drc-fisheries',
    'drc-fw-oval-1973', 'drc-fw-lockup-1973', 'drc-parks-shield-1973'
  ],
  'fish-wildlife-branch': ['fwb-1971-square', 'fwb-1973-oval', 'fwb-1973-lockup'],
  'collected-bc-public-health-service': ['bc-public-health-service-green-badge'],
  'tourism-recreation-culture': ['tourism-recreation-culture-1986'],
  'bc-lands': ['bc-lands'],
  'bc-environment': ['bc-environment-flag-years'],
  'collected-shared-services-bc': [
    'solutions-bc-2003-vector', 'solutions-bc-2006-letterhead-rebuilt', 'shared-services-bc-2006-07-rebuilt', 'shared-services-bc-2015-rebuilt'
  ],
  [TRAVEL_COLLECTION]: [TRAVEL_LOGO],
  [FOREST_SERVICE_COLLECTION]: ['bcfs-tree-oval-2002', 'bcfs-evergreen-emblem-government-lockup', 'bcfs-evergreen-emblem-1973']
}
export const DEPARTMENTAL_COLLECTIONS = Object.keys(DEPARTMENTAL_MARKS)

// The Province's own programs and services, and its one-offs on the BC mark, open in Departmental
// Logos beside the departments, at their collection's id. Like the departments they stay in the
// gallery's data, unlisted (collections.js). A mark is checked against its collection when the page
// draws it (DepartmentCollection.jsx), so these need no list of marks here.
export const PROGRAM_COLLECTIONS = ['bc-mark', 'collected-sub-cleanbc', 'collected-sub-actnow-bc', 'collected-sub-bc-online', 'collected-drivebc']
export const isProgramCollection = (id) => PROGRAM_COLLECTIONS.includes(id)

/** The first step of every trail in Departmental Logos. */
export const DEPARTMENTAL_ROOT = { label: 'All departmental logos', to: { view: 'internal' } }
export const departmentOfMark = new Map(Object.entries(DEPARTMENTAL_MARKS).flatMap(([id, marks]) => marks.map((mark) => [mark, id])))

// A department whose address is not its collection's id: the Department of Travel Industry had its
// own page, at `internal=travel-industry`, before it was a collection here. Both name it. The Forest
// Service's published marks are part of Forests, so they share its address.
const DEPARTMENT_ADDRESSES = { [TRAVEL_COLLECTION]: 'travel-industry', [FOREST_SERVICE_COLLECTION]: 'forests' }
const DEPARTMENT_OF_ADDRESS = Object.fromEntries(Object.entries(DEPARTMENT_ADDRESSES).map(([id, address]) => [address, id]))
/** The collection a department's or program's address names, or undefined for one that is neither. */
export const departmentOfAddress = (address) => {
  const id = DEPARTMENT_OF_ADDRESS[address] ?? address
  return DEPARTMENTAL_MARKS[id] || isProgramCollection(id) ? id : undefined
}

/** A departmental collection's place in Departmental Logos, at one of its marks if given. */
export const departmentalPlace = (id, mark) => ({
  view: 'internal',
  internal: DEPARTMENT_ADDRESSES[id] ?? id,
  ...(mark ? { 'internal-logo': mark } : {})
})

// The older departments accept only a design ID in internal-logo. Keep that
// address valid and name an alternate file separately when one is selected.
export const departmentalArtwork = (id, entryId, { mark, asFile }) => {
  const design = isProgramCollection(id) ? mark : entryId
  const file = mark !== design ? mark : asFile ? '1' : null
  return { ...departmentalPlace(id, design), ...(file ? { 'mark-file': file } : {}) }
}
export const TRAVEL_PLACE = departmentalPlace(TRAVEL_COLLECTION, TRAVEL_LOGO)

// Kept for the links written before the other departments moved.
export const RECREATION_COLLECTION = 'recreation-conservation'
export const RECREATION_PLACE = departmentalPlace(RECREATION_COLLECTION)
export const RECREATION_MARKS = new Set(DEPARTMENTAL_MARKS[RECREATION_COLLECTION])

// Campaigns, programs and brochure series that open in Initiatives rather than the gallery, which
// holds organizations' logos. Each collection stays in the gallery's data, unlisted, so the register
// and search still find its marks; each mark is a record in its initiative's Logos section.
export const INITIATIVE_MARKS = {
  'specimens-bear-aware-1997': { initiative: 'bear-aware-1997', marks: ['be-bear-aware-paw-lockup'] },
  'specimens-environment-youth-corps': { initiative: 'environment-youth-corps', marks: ['environment-youth-corps-lockup'] },
  'specimens-environment-youth-team': { initiative: 'environment-youth-team', marks: ['bc-e-team-pin-photograph', 'bc-e-team-period-print-2001'] },
  'specimens-firesmart-bc': {
    initiative: 'firesmart-bc',
    marks: ['firesmart-bc-signature', 'firesmart-bc-wildfire-mitigation', 'firesmart-bc-local-collective', 'firesmart-bc-plant-program',
      'firesmart-bc-ember-front', 'firesmart-bc-training-summit']
  },
  'specimens-buy-bc': { initiative: 'buy-bc', marks: ['buy-bc-vertical-colour', 'buy-bc-horizontal-colour', 'buy-bc-icon-colour'] },
  'specimens-ecosystems-at-risk': { initiative: 'ecosystems-at-risk', marks: ['ecosystems-at-risk-badge'] }
}
export const INITIATIVE_COLLECTIONS = Object.keys(INITIATIVE_MARKS)
const initiativeOfMark = new Map(Object.entries(INITIATIVE_MARKS).flatMap(([id, { marks }]) => marks.map((mark) => [mark, id])))
/** An initiative collection's place in Initiatives, at one of its marks' records if given. */
export const initiativeCollectionPlace = (id, mark) => ({
  view: 'initiatives',
  initiative: INITIATIVE_MARKS[id].initiative,
  ...(mark && INITIATIVE_MARKS[id].marks.includes(mark) ? { section: 'marks', record: mark } : {})
})

const youthMarks = new Set(['bc-youth-left-flag', 'bc-youth-right-flag'])
const bcMarkDestinations = new Map([
  ['collected-endorsed-marks-2019', null],
  ['collected-office-of-the-premier', null],
  ['collected-government-communications-and-public-engagement', 'gcpe-estimate-notes-2024-rebuilt'],
  ['collected-sub-emergency-management-bc', 'emergency-management-bc'],
  ['specimens-public-service', 'vector-bc-public-service-where-ideas-work-2023-reverse'],
  ['specimens-welcome-bc', 'welcome-bc'],
  ['specimens-work-bc', 'work-bc'],
  ['specimens-stronger-bc', 'stronger-bc'],
  ['specimens-prepared-bc', 'prepared-bc']
])

export function movedGalleryPlace({ view, logos, mark, subject, coverage }) {
  if (view !== 'gallery' || subject || coverage) return null
  if (logos === 'raster-review') return { view }
  if (mark === 'icet-lowercase-teal-specimen') return { view, logos: 'collected-island-coastal-economic-trust', mark: 'icet-lowercase-report' }
  if (logos === 'collected-forrex' && mark === 'forrex-siferp') return { view, logos: 'collected-siferp', mark }
  if (mark === TRAVEL_LOGO) return TRAVEL_PLACE
  if (DEPARTMENTAL_MARKS[logos] || isProgramCollection(logos)) return departmentalPlace(logos, mark)
  // A bare link to one of a department's marks; the same mark under another collection stays there.
  if (!logos && departmentOfMark.has(mark)) return departmentalPlace(departmentOfMark.get(mark), mark)
  if (INITIATIVE_MARKS[logos]) return initiativeCollectionPlace(logos, mark)
  if (!logos && initiativeOfMark.has(mark)) return initiativeCollectionPlace(initiativeOfMark.get(mark), mark)
  if (logos === 'collected-bc-youth' || youthMarks.has(mark)) {
    return { view: 'initiatives', initiative: 'bc-youth', ...(youthMarks.has(mark) ? { section: 'marks', record: mark } : {}) }
  }
  if (logos === 'specimens-pacific-gateway') {
    return { view: 'initiatives', initiative: 'pacific-gateway', section: 'marks', ...(mark ? { record: mark } : {}) }
  }
  if (logos === 'specimens-bc-the-education-province') {
    return { view: 'initiatives', initiative: 'bc-the-education-province', ...(mark ? { section: 'marks', record: mark } : {}) }
  }
  if (bcMarkDestinations.has(logos)) {
    return departmentalPlace('bc-mark', mark || bcMarkDestinations.get(logos))
  }
  return null
}

export function movedGalleryUrl(href) {
  const url = new URL(href)
  // Bookmarks for the former combined feature open the relevant collection.
  if (url.searchParams.get('view') === 'gallery' && url.searchParams.get('story') === 'design-history') {
    const place = url.hash === '#objects-title' ? { view: 'events' }
      : ['#province-title', '#variant-title'].includes(url.hash) ? departmentalPlace('bc-mark')
        : { view: 'gallery', logos: 'bc-hydro' }
    url.searchParams.delete('story')
    url.hash = ''
    for (const [key, value] of Object.entries(place)) url.searchParams.set(key, value)
    return url
  }
  const dest = movedGalleryPlace(Object.fromEntries(url.searchParams))
  if (!dest) return null
  for (const key of ['view', 'logos', 'mark']) url.searchParams.delete(key)
  for (const [key, value] of Object.entries(dest)) url.searchParams.set(key, value)
  return url
}
