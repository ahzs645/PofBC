// Where the organizations on this page are described elsewhere on the site. The places are written by
// scripts/build-career-links.mjs, so this page does not load the atlas or the salary index for them.
import places from './organizationPlaces.json' with { type: 'json' }

const LABELS = { government: 'Government page', gallery: 'Logos', airports: 'Airport listing' }

/** An organization's own page, what to call it, and its employer in Salaries. */
export const hereOf = (id) => {
  const place = places[id]
  return place ? { ...place, label: LABELS[place.page?.view] } : null
}

/**
 * The one employer in Salaries behind a career page: a city that also recruits for its airport, or
 * the public service, for the ministries. Null when its organizations disclose separately.
 */
export const sharedSalariesOf = (organizations) => {
  const employers = new Set(organizations.map(({ id }) => places[id]?.salaries).filter(Boolean))
  return employers.size === 1 ? [...employers][0] : null
}
