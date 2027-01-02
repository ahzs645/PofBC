// Where the road signs view is, as its address says: `?view=road-signs&section=warning`,
// `&sign=R-001-u`, `&section=street-names&family=island`, `&street=victoria`. The forest road
// section has its own design families. The view passes in the other catalogues.

import { families as forestFamilies } from '../signs/forest-roads/evidence.js'
import { FOREST_ROADS } from '../signs/forest-roads/signs.js'

/** The section of street-name signs, beside the ministry catalogue’s own thirteen. */
export const STREET_NAMES = 'street-names'
export const TIMELINE = 'timeline'

/**
 * @param {string} search The address's query string.
 * @param {{ sections: { id: string }[], families: { id: string }[], findSign: (number: string) => { id: string } | undefined, streets: { id: string, examples?: object[], extraSample?: boolean }[] }} known
 */
export const readSignPlace = (search, { sections, families, findSign, streets }) => {
  const params = new URLSearchParams(search)
  const one = (list, key) => list.find(({ id }) => id === params.get(key))?.id ?? null
  // A size's own number (R-001-1) opens the sign it is a size of.
  const selected = params.get('sign') ? findSign(params.get('sign')) : null
  const sign = selected?.id ?? null
  const record = !sign && streets.find(({ id }) => id === params.get('street'))
  const street = record?.id ?? null
  const sample = params.get('example') === 'measured' && record?.extraSample
  const example = Number(params.get('example'))
  const names = !sign && (Boolean(street) || params.get('section') === STREET_NAMES)
  if (!names && !sign && params.get('section') === FOREST_ROADS) {
    const family = params.get('family')
    return { section: FOREST_ROADS, family: Object.hasOwn(forestFamilies, family) ? family : null, sign, street }
  }
  const kind = params.get('kind')
  const timeline = !names && (selected?.year || params.get('section') === TIMELINE)
  return {
    section: names ? STREET_NAMES : timeline ? TIMELINE : one(sections, 'section'),
    family: names ? one(families, 'family') : null,
    ...(names && ['custom', 'regular'].includes(kind) ? { kind } : {}),
    ...(timeline && ['illustrated', 'updates', 'decisions'].includes(kind) ? { kind } : {}),
    ...(sample ? { example: 'measured' } : record?.examples?.[example - 1] && Number.isInteger(example) ? { example } : {}),
    sign,
    street
  }
}

export const signUrl = (base, { section, family, kind, sign, street, example }) => {
  const url = new URL(base)
  url.searchParams.set('view', 'road-signs')
  const names = section === STREET_NAMES
  for (const [key, value] of Object.entries({ section, family: names || section === FOREST_ROADS ? family : null, kind: names || section === TIMELINE ? kind : null, sign, street, example: street ? example : null })) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  return url
}
