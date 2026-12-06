// All collection state can be bookmarked, and is removed by App when changing views.
export const FLAG_PLACE_KEYS = ['flag', 'flag-tab', 'flag-query', 'flag-category', 'flag-format', 'flag-component']
export const readFlagPlace = (search = globalThis.location?.search ?? '') => {
  const params = new URLSearchParams(search)
  const category = params.get('flag-category')
  const format = params.get('flag-format')
  return {
    id: params.get('flag'),
    component: params.get('flag-component'),
    tab: params.get('flag-tab') === 'pieces' ? 'pieces' : 'flags',
    query: params.get('flag-query') ?? '',
    category: ['provincial', 'historical', 'municipal', 'regional', 'indigenous', 'institutional', 'maritime', 'commemorative', 'tourism'].includes(category) ? category : 'all',
    format: ['vector', 'raster', 'reconstruction', 'pieces'].includes(format) ? format : 'all'
  }
}

export const flagPlaceParams = ({ id, component, tab = 'flags', query = '', category = 'all', format = 'all' } = {}) => ({
  view: 'flags',
  ...(id ? { flag: id } : {}),
  ...(component ? { 'flag-component': component } : {}),
  ...(tab === 'pieces' ? { 'flag-tab': 'pieces' } : {}),
  ...(query ? { 'flag-query': query } : {}),
  ...(category !== 'all' ? { 'flag-category': category } : {}),
  ...(format !== 'all' ? { 'flag-format': format } : {})
})

export const flagPlaceUrl = (href, place) => {
  const url = new URL(href)
  for (const key of FLAG_PLACE_KEYS) url.searchParams.delete(key)
  for (const [key, value] of Object.entries(flagPlaceParams(place))) url.searchParams.set(key, value)
  return url
}
