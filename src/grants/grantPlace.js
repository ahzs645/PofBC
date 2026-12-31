// Keep these keys independent of the directory so the site shell never imports its data.
export const GRANT_FILTERS = ['body', 'recipient', 'agreement', 'department', 'year', 'kind', 'sector', 'value', 'status', 'sources', 'order']
export const GRANT_PLACE_KEYS = ['grant', ...GRANT_FILTERS.map(key => 'grant-' + key)]

export const grantPlace = (filters = {}, query = '', id = '') => {
  const place = { view: 'grants' }
  if (id) place.grant = id
  if (query.trim()) place.q = query
  for (const key of GRANT_FILTERS) if (filters[key]) place['grant-' + key] = filters[key]
  return place
}
