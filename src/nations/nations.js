import { NATION_DATA } from './nationData.js'

export const NATIONS = NATION_DATA.nations
export const NATIONS_RESEARCHED = NATION_DATA.researched
export const NATIONS_NOTICE = NATION_DATA.notice
export const FEDERAL_LISTING = NATION_DATA.federalSource
export const PROVINCIAL_LISTING = {
  title: 'First Nations A–Z listing (Province of British Columbia)',
  url: 'https://www2.gov.bc.ca/gov/content/environment/natural-resource-stewardship/consulting-with-first-nations/first-nations-negotiations/first-nations-a-z-listing'
}
/** Where the list, the names, the languages and the acknowledgement wording were first put together. */
export const ACKNOWLEDGEMENT_TOOL = { title: 'PGMaps: land acknowledgement research', url: 'https://pgmaps.ahmadjalil.com/dev/acknowledgement' }

export { NATION_PLACE_KEYS } from './nationPlace.js'

const inOrder = (values) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'en-CA'))
export const NATION_LANGUAGES = inOrder(NATIONS.flatMap((nation) => nation.languageGroups))
export const NATION_COUNCILS = inOrder(NATIONS.flatMap((nation) => nation.tribalCouncils))
export const NATION_SHOW_OPTIONS = [
  { value: 'all', label: 'All Nations' },
  { value: 'logo', label: 'With artwork' },
  { value: 'vector', label: 'With a source vector' },
  { value: 'drawing', label: 'With a reconstruction' },
  { value: 'review', label: 'Needs closer review' },
  { value: 'open', label: 'Artwork not yet collected' }
]
// Both orders run A to Z; by default the Nations with a logo come before the rest.
export const NATION_SORT_OPTIONS = [
  { value: 'logo', label: 'Artwork first' },
  { value: 'name', label: 'Name, A to Z' }
]

// What was found where no logo is held, in the reader's terms.
export const LOGO_STATUS_NOTES = {
  'site-blocked': 'The Nation’s site refused automated requests, so its logo has not been collected.',
  'file-blocked': 'The Nation’s site shows a logo but refused the request for the file, so it has not been collected.',
  unreachable: 'The Nation’s site could not be opened, so its logo has not been collected.',
  'not-found': 'No logo of the Nation’s own was found on its site.',
  'no-site': 'No working website was found for the Nation, so its logo has not been collected.'
}
export const ACKNOWLEDGEMENT_KINDS = {
  suggested_wording: 'Suggested wording', published_wording: 'Published wording', guidance: 'Guidance', request_process: 'Requests'
}

const byId = new Map(NATIONS.map((nation) => [nation.id, nation]))
export const nationById = (id) => byId.get(String(id ?? '')) ?? null
export const nationPlace = (nation, extra = {}) => ({
  view: 'first-nations', ...(nation ? { nation: typeof nation === 'object' ? nation.id : nation } : {}), ...extra
})
export { primaryNationLogo, nationDesigns } from './primaryLogo.js'
// Prefer the published vector. The card for a bitmap uses the drawing,
// while PGMaps and the publisher download continue to use the published file.
export const nationPreview = (logo) => logo.reconstruction?.previewFile ?? logo.previewFile
/** The village governments of a nation-level government. */
export const nationMembers = (nation) => NATIONS.filter((other) => other.partOf === nation.id)

// Search reads names as they are typed on an English keyboard: accents, glottal stops and
// apostrophes are optional, and the letters of the Indigenous alphabets match their nearest Latin ones.
const LETTERS = { ʔ: '', ʕ: '', Ɂ: '', ʷ: 'w', ə: 'e', θ: 'th', ł: 'l', ɬ: 'l', ƛ: 'tl', ɫ: 'l', ⱡ: 'l', ɣ: 'g', χ: 'x' }
const fold = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('en-CA')
  .replace(/[ʔʕɂɁʷəθłɬƛɫⱡɣχ]/g, (letter) => LETTERS[letter] ?? '').replace(/[’'‘ʼ·:]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ')
const searchText = new Map(NATIONS.map((nation) => [nation.id, fold([
  nation.name, nation.id.replace(/-/g, ' '), ...nation.aliases, nation.federalName, ...nation.languages, ...nation.languageGroups, ...nation.tribalCouncils
].join(' '))]))

export const searchNations = ({ query = '', language = '', council = '', show = 'all', sort = 'logo' } = {}) => {
  const words = fold(query).trim().split(/\s+/).filter(Boolean)
  const found = NATIONS.filter((nation) => {
    if (language && !nation.languageGroups.includes(language)) return false
    if (council && !nation.tribalCouncils.includes(council)) return false
    if (show === 'logo' && !nation.logos.length || show === 'open' && nation.logos.length) return false
    if (show === 'vector' && !nation.logos.some(logo => logo.isVector)) return false
    if (show === 'drawing' && !nation.logos.some(logo => logo.reconstruction)) return false
    if (show === 'review' && !nation.logos.some(logo => logo.reconstruction?.attention)) return false
    const text = searchText.get(nation.id)
    return words.every((word) => text.includes(word))
  })
  if (sort === 'name') return found
  return [...found.filter(({ logos }) => logos.length), ...found.filter(({ logos }) => !logos.length)]
}

/**
 * The names a Nation is also listed under. A listing that only joins names already given, as
 * "Heiltsuk Nation (Bella Bella Indian Band)" does, or shortens the Nation's own, is left out.
 */
export const nationOtherNames = (nation) => {
  const key = (name) => fold(name).trim()
  const partsOf = (name) => name.split(/[()]/).map(key).filter(Boolean)
  const names = [nation.federalName, ...nation.aliases].filter(Boolean)
  const kept = []
  const given = [key(nation.name)]
  for (const name of [...names.filter((name) => !name.includes('(')), ...names.filter((name) => name.includes('('))]) {
    if (partsOf(name).every((part) => given.some((other) => ` ${other} `.includes(` ${part} `)))) continue
    kept.push(name)
    given.push(...partsOf(name))
  }
  return kept
}

export const nationSources = (nation) => {
  const sources = [
    ...(nation.website ? [{ title: `${nation.name} website`, url: nation.website }] : []),
    ...(nation.logoUse ? [nation.logoUse] : []),
    ...nation.logos.map((logo) => ({ title: `${logo.publisher}: ${logo.kindLabel.toLowerCase()} source`, url: logo.sourcePage })),
    ...nation.acknowledgement.map(({ url }) => ({ title: `Acknowledgement wording (${new URL(url).hostname.replace(/^www\./, '')})`, url })),
    ...(nation.federalName ? [{
      title: 'First Nation profile (Government of Canada)', url: `https://fnp-ppn.aadnc-aandc.gc.ca/fnp/Main/Search/FNMain.aspx?BAND_NUMBER=${nation.bandNumber}&lang=eng`
    }, { title: FEDERAL_LISTING.title, url: FEDERAL_LISTING.url }] : []),
    ...(nation.treaty ? [{ title: 'First Nations Treaty Lands (Province of British Columbia)', url: 'https://catalogue.data.gov.bc.ca/dataset/first-nations-treaty-lands' }] : []),
    PROVINCIAL_LISTING, ACKNOWLEDGEMENT_TOOL
  ]
  return sources.filter(({ url }, at) => sources.findIndex((source) => source.url === url) === at)
}

export const NATION_COUNTS = {
  nations: NATIONS.length,
  withLogos: NATIONS.filter((nation) => nation.logos.length).length,
  vectors: NATIONS.filter(nation => nation.logos.some(logo => logo.isVector)).length,
  drawings: NATIONS.reduce((count, nation) => count + nation.logos.filter(logo => logo.reconstruction).length, 0),
  logos: NATIONS.reduce((sum, nation) => sum + nation.logos.length, 0)
}
