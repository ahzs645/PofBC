// Gallery pages and register filters are shareable without carrying another page's selection.
import { SEARCH_KEY } from '../site/useAddressText.js'

const COVERAGE_FILTERS = ['family', 'state', 'scope', 'query', 'region', 'category']
export const GALLERY_PLACE_KEYS = ['logos', 'mark', 'mark-file', 'subject', 'place-items', 'coverage', 'gallery-mode', 'gallery-year', 'gallery-category', ...COVERAGE_FILTERS.map((key) => `identity-${key}`)]

export const readCoverageFilters = (search = globalThis.location?.search ?? '') => {
  const params = new URLSearchParams(search)
  return Object.fromEntries(COVERAGE_FILTERS.map((key) => [key, params.get(`identity-${key}`) ?? '']))
}

/**
 * The gallery's address for a place. `browse` is the first page's search, category, mode and timeline year,
 * kept only on the first page: a collection, mark or register link carries none.
 */
export const galleryPlaceUrl = (href, { collection, mark, asFile, subject, coverage = false, filters = {}, browse = {} } = {}) => {
  const url = new URL(href)
  GALLERY_PLACE_KEYS.forEach((key) => url.searchParams.delete(key))
  for (const key of ['year', 'node', 'mode', 'compare', 'undated', 'local', 'instrument', 'initiative', 'section', 'record']) url.searchParams.delete(key)
  url.searchParams.delete('colour')
  url.searchParams.delete(SEARCH_KEY)
  url.searchParams.set('view', 'gallery')
  if (subject) url.searchParams.set('subject', subject)
  else if (coverage) {
    url.searchParams.set('coverage', '1')
    for (const key of COVERAGE_FILTERS) if (filters[key]) url.searchParams.set(`identity-${key}`, filters[key])
  } else {
    if (collection) url.searchParams.set('logos', collection)
    if (mark) url.searchParams.set('mark', mark)
    if (mark && asFile) url.searchParams.set('mark-file', '1')
    if (!collection && !mark && browse.query?.trim()) url.searchParams.set(SEARCH_KEY, browse.query)
    if (!collection && !mark && browse.category) url.searchParams.set('gallery-category', browse.category)
    if (!collection && !mark && browse.mode) {
      url.searchParams.set('gallery-mode', browse.mode)
      if (browse.mode === 'timeline' && browse.year) url.searchParams.set('gallery-year', String(browse.year))
    }
  }
  if (url.hash.startsWith('#era-')) url.hash = ''
  if (/^#railway-(history|connections|evidence)$/.test(url.hash)) url.hash = ''
  if (/^#unbc-origins(?:-(campaign|timeline|sources))?$/.test(url.hash)) url.hash = ''
  if (url.hash === '#council-timeline-heading' || url.hash === '#hydro-title') url.hash = ''
  if (/^#tourism-/.test(url.hash)) url.hash = ''
  return url
}
