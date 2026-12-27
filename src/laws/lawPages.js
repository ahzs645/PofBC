// Small helpers for the Laws pages that open without the reader's data (LawsView.jsx).
// scripts/build-law-map.mjs writes that data and uses the same rules.

/** Every law's page data is in one of these files, so a link needs nothing but the law's key. */
export const PAGE_FILES = 32
export const pageFile = (key) => {
  let sum = 7
  for (const letter of key) sum = (sum * 31 + letter.codePointAt(0)) % 9973
  return `law-page-${String(sum % PAGE_FILES).padStart(2, '0')}.json.gz`
}

/** "s. 12" for a section in the body of a law. Schedules and rules carry their printed name instead. */
export const plainSite = (site) => {
  const label = /^body:([^~]+)$/.exec(site)?.[1].replace(/\.$/, '')
  return label ? 's. ' + label : ''
}
export const siteLabel = (site, label) => label || plainSite(site) || 'Opening words'

/** What the four marks in the index stand for. */
export const PREVAILS = 1
export const CONSTITUTION = 2
export const FEDERAL = 4
export const NOT_IN_FORCE = 8
