/** The URL keys Fire Departments owns, cleared when another view opens (site/App.jsx). */
export const FIRE_PLACE_KEYS = ['fire', 'fire-query', 'fire-region', 'fire-show', 'fire-sort']

// Other directories can link to a hall without loading the whole fire roster.
export const fireDepartmentPlace = (department, extra = {}) => ({
  view: 'fire-departments', ...(department ? { fire: typeof department === 'object' ? department.id : department } : {}), ...extra
})
