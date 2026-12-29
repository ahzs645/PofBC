// Where the road signs view is, as its address says: `?view=road-signs&section=warning`,
// `&sign=R-001-u`, `&section=street-names&family=island`, `&street=victoria`. No sign data here, so it
// can be tested alone; the view passes in what exists.

/** The section of street-name signs, beside the ministry catalogue's own thirteen. */
export const STREET_NAMES = 'street-names'
export const TIMELINE = 'timeline'

/**
 * @param {string} search The address's query string.
 * @param {{ sections: { id: string }[], families: { id: string }[], findSign: (number: string) => { id: string } | undefined, streets: { id: string }[] }} known
 */
export const readSignPlace = (search, { sections, families, findSign, streets }) => {
  const params = new URLSearchParams(search)
  const one = (list, key) => list.find(({ id }) => id === params.get(key))?.id ?? null
  // A size's own number (R-001-1) opens the sign it is a size of.
  const selected = params.get('sign') ? findSign(params.get('sign')) : null
  const sign = selected?.id ?? null
  const street = sign ? null : one(streets, 'street')
  const names = !sign && (Boolean(street) || params.get('section') === STREET_NAMES)
  return {
    section: names ? STREET_NAMES : selected?.year || params.get('section') === TIMELINE ? TIMELINE : one(sections, 'section'),
    family: names ? one(families, 'family') : null,
    sign,
    street
  }
}

export const signUrl = (base, { section, family, sign, street }) => {
  const url = new URL(base)
  url.searchParams.set('view', 'road-signs')
  for (const [key, value] of Object.entries({ section, family: section === STREET_NAMES ? family : null, sign, street })) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  return url
}
