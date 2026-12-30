// The library's archive, catalogue and street-name formats share a viewer and a search index.
import { findRoadSign, gapReasons, roadFields, roadSections } from 'sheetmetalsigns/roads'
import { britishColumbia, fontsFor, formatPeriod, inOrder, measure, toSVG } from 'sheetmetalsigns/bc'
import { STREET_NAMES } from './place.js'
import { atEvent, historySigns, signEvents } from './history/catalogue.js'
import { indexHistory } from './history/search.js'
import { withStreetEvidence } from './streetEvidence.js'
import { originalPlates, plateSource } from './history/plateIndex.js'
import { largeRouteOrders, largeRouteCode } from './circleRoutes.js'
import { loadArtwork } from './loadArtwork.js'
import { faceSVG } from './face.js'
import { customFields } from './customFields.js'
import { notes } from './streets/notes.js'
import { places } from './streets/places.js'
import { formats } from './streets/records.js'
import { localRenderer } from './streets/render.js'
import { iconTerms } from './streets/icons/index.js'
import scores from './artwork/scores.json'
import pedestrian from './artwork/pedestrian-index.json'
import supplement from './artwork/supplement.json'

const extraSigns = [...pedestrian.map(sign => ({ ...sign, section: 'pedestrian' })), ...supplement]
const extraSizes = new Map()
for (const sign of extraSigns) for (const [code] of sign.sizes) {
  if (!extraSizes.has(code)) extraSizes.set(code, sign)
}

/** Fold Latin accents only. Vowel signs are significant in Gurmukhi. */
export const fold = (text) => text.normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').replace(/[’‘]/g, "'").toLowerCase()

// Keep geographic searches separate from a search through the sign lettering.
// In particular a place with a source lead should not count as a drawn sign.
const aliases = { 'Northern Rockies': 'Fort Nelson', 'Daajing Giids': 'Queen Charlotte' }
const placeIndex = places.map((row) => ({
  ...row, text: fold([row.name, aliases[row.name]].filter(Boolean).join(' '))
}))
export const placesFor = (query = '') => {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return placeIndex.filter(({ text }) => words.every((word) => text.includes(word)))
}

const FIELD_NAMES = { number: 'Number', distance: 'Distance', time: 'Time', text: 'Wording' }
const fieldName = (key) => `${FIELD_NAMES[key.replace(/\d+$/, '')] ?? key} ${key.replace(/^\D+/, '')}`.trim()
/** Everything a sign says, with the signs shown on it. */
const wording = (sign) => sign.items.flatMap((item) => ('sign' in item ? [wording(findRoadSign(item.sign))] : item.t && 'f' in item ? [item.t] : [])).join(' ')
/** Values typed so far, with the fields left empty taken out. */
const filled = (values) => Object.fromEntries(Object.entries(values).filter(([, value]) => String(value).trim()))
const millimetres = ({ width, height }) => ({ width: Math.round(width * 1000), height: Math.round(height * 1000) })

const roadSign = (section) => (sign) => {
  let face
  const archived = originalPlates.get(sign.id)
  const route = section.id === 'circle'
  const sizes = sign.sizes.map(([code, width, height], index) => ({
    code: route ? (index ? largeRouteCode(sign.id) : sign.id) : code, width, height
  }))
  const sources = [{ title: `Catalogue of Standard Traffic Signs, ${section.label}, PDF page ${sign.page}`, url: `${section.url}#page=${sign.page}` }]
  if (route) {
    const page = sign.id === 'CR-001' || sign.id[8] <= 'c' ? 3 : sign.id[8] <= 'j' ? 4 : 5
    sources.push({ title: 'Circle Route order numbers, PDF page ' + page, url: section.url + '#page=' + page })
  }
  if (archived) sources.push(plateSource(archived.edition, archived.page))
  else if (['G-011-1', 'G-011-2', 'G-011-4'].includes(sign.id)) sources.push(plateSource('2016', 30))
  return {
    key: `sign:${sign.id}`, kind: 'sign', id: sign.id, name: sign.title, number: sign.id,
    text: fold([sign.id, section.label, sign.title, wording(sign), ...sizes.map(size => size.code)].join(' ')),
    // An empty field shows the catalogue's own example.
    fields: roadFields(sign).map(({ key, example }) => ({ key, label: fieldName(key), placeholder: example, maxLength: 40 })),
    example: {},
    load: async () => {
      face = await loadArtwork(section.id, sign)
    },
    draw: (values) => faceSVG(sign, face, customFields(sign, filled(values))),
    fonts: () => [],
    size: () => ({ width: sign.sizes[0]?.[1] ?? Math.round(sign.width), height: sign.sizes[0]?.[2] ?? Math.round(sign.height) }),
    measured: Boolean(sign.sizes.length),
    note: sign.id === 'CV-030' ? 'Small axle diagrams and examples are simplified. Consult the linked ministry publication and current regulations before fitting chains.'
      : sign.id.startsWith('CR-001-T') ? 'The dimension table groups the larger tabs under CR-001-x. The order list gives each design its own number.'
      : sign.heightsMm ? 'Height in mm · ' + sign.heightsMm.join(' or ') + '. The width depends on the wording.'
      : sign.widthsMm ? 'Width in mm · ' + sign.widthsMm.join(' or ') + '. The height depends on the wording.'
      : sign.corners ? 'The overlay was straightened using its four corners on the catalogue page.'
      : sign.id === 'R-002-u' ? 'The stated size is the length of one side of the triangle.' : null,
    sizes,
    get method() {
      return typeof face === 'function' ? 'reconstruction' : face?.[2]
    },
    match: scores[sign.id],
    sources
  }
}

const standardRenderer = { toSVG, fontsFor, measure }
const rendererFor = (id, render) => ({
  draw: (values) => render.toSVG(id, filled(values)),
  fonts: (values) => render.fontsFor(id, filled(values)),
  size: (values) => millimetres(render.measure(id, filled(values)))
})
const design = (custom) => custom ? 'custom' : 'regular'

// Both 176 A Street and 176A Street occur in records of the same Surrey sign.
const exampleText = (example, aliases) => {
  const wording = fold([...Object.values(example), aliases?.[example.name]].join(' ').trim())
  const compact = wording.replace(/\b(\d+) ([a-z])\b/g, '$1$2')
  return compact === wording ? wording : [wording, compact].join(' ')
}

/** Show the example that best matches a search, even if the match is on the second line. */
export const matchingExample = (record, query = '') => {
  if (!query.trim() || !record.examples || record.examples.length < 2) return record.example
  const words = fold(query).split(/\s+/).filter(Boolean)
  let best = record.example
  let score = 0
  for (const [index, text] of record.exampleTerms.entries()) {
    const tokens = text.split(/\s+/)
    // A word printed on the street name takes priority over a shared icon tag.
    // Every UBC example has a university shield, only one reads University Way.
    const name = fold(record.examples[index].name).split(/\s+/)
    const found = words.reduce((sum, word) =>
      sum + (name.includes(word) ? 3 : tokens.includes(word) ? 2 : text.includes(word) ? 1 : 0), 0)
    if (found > score) {
      best = record.examples[index]
      score = found
    }
  }
  return best
}

const streetSign = (family) => (format) => {
  const { id, place, examples, custom, period } = format
  const local = localRenderer.handles(id)
  const language = family.id === 'languages'
  const exampleTerms = examples.map((example, index) =>
    exampleText(example, format.aliases) + fold(iconTerms(id, index + 1)))
  const record = {
    key: `street:${id}`, kind: 'street', id, place, name: format.label, design: design(custom),
    number: period ? formatPeriod(period) : null,
    text: fold([id, format.label, place, family.label, format.description, format.keywords, design(custom),
      language ? 'bilingual' : '', ...exampleTerms].join(' ')),
    fields: [{ key: 'name', label: 'Street name', maxLength: 60 }, ...format.fields],
    example: examples[0], examples, exampleTerms,
    ...rendererFor(id, local ? localRenderer : standardRenderer),
    description: format.description, limitations: format.limitations, evidence: format.evidence, observed: format.observed,
    note: language ? family.summary : null,
    sources: format.references
  }
  return withStreetEvidence(record, local ? rendererFor(id, standardRenderer) : null)
}

/** The ministry's catalogue. `gaps` are the numbers in it that are not drawn, with the reason. */
export const ROAD_GROUPS = roadSections.map(section => {
  const drawings = [...section.signs, ...extraSigns.filter(sign => sign.section === section.id)]
    .sort((a,b) => section.id === 'circle' ? a.id.localeCompare(b.id, 'en-CA') : a.page - b.page)
  // Some groups share a single order code between two arrows or several sizes.
  const covered = new Set(drawings.flatMap(sign => [sign.id, ...sign.sizes.map(([code]) => code), ...(sign.covers ?? [])]))
  return {
    id: section.id, label: section.label, records: drawings.map(roadSign(section)),
    gaps: section.gaps.map(({ reason, signs }) => ({
      label: reason === 'pictogram' ? 'No verified drawing of this pictogram yet' : gapReasons[reason],
      signs: signs.filter(([id]) => !covered.has(id))
        .map(([number, title]) => ({ number, title, text: fold(`${number} ${title}`) }))
    })).filter(gap => gap.signs.length)
  }
})

/** Keep each place's variants together. Keep the ministry catalogue's historical order. */
export const STREET_GROUPS = britishColumbia.families.map((family) => {
  const members = formats.filter((format) => format.family === family.id)
  const ordered = family.id === 'provincial' ? inOrder(members) : members.sort((a, b) => a.place.localeCompare(b.place, 'en-CA'))
  return {
    id: family.id, label: family.label, summary: family.summary,
    records: ordered.map(streetSign(family)),
    gaps: notes.filter((gap) => gap.family === family.id).map(({ id, label, note, sources, custom }) => ({
      id, label, note, sources, design: design(custom), text: fold(`${label} ${note} ${design(custom)} ${family.label}`)
    }))
  }
})

export const recordsIn = (groups) => groups.flatMap(({ records }) => records)
export const ROAD_SIGNS = recordsIn(ROAD_GROUPS)
export const STREET_SIGNS = recordsIn(STREET_GROUPS)

export const HISTORY_GROUPS = signEvents.flatMap(event => {
  const records = atEvent(event)
  return records.length ? [{ id: event.date, label: 'Historical signs', records }] : []
})
const BY_KEY = new Map([...ROAD_SIGNS, ...STREET_SIGNS, ...historySigns].map((record) => [record.key, record]))

/** What the address can name (place.js). */
export const KNOWN = { sections: ROAD_GROUPS, families: STREET_GROUPS, findSign: id => BY_KEY.get('sign:' + (largeRouteOrders.get(id) ?? id)) ?? findRoadSign(id) ?? extraSizes.get(id), streets: STREET_SIGNS }

/** The sign a place has open, if any. */
export const openIn = ({ sign, street }) => BY_KEY.get(sign ? `sign:${sign}` : `street:${street}`) ?? null

/** The groups a place lists, cut to a search: every word must be in the sign's text. */
export const groupsFor = ({ section, family, kind }, query = '') => {
  const words = fold(query).split(/\s+/).filter(Boolean)
  const names = section === STREET_NAMES
  const found = (record) => (!names || !kind || record.design === kind) && words.every((word) => record.text.includes(word))
  const only = names ? family : section
  return (names ? STREET_GROUPS : ROAD_GROUPS).filter(({ id }) => !only || id === only).map((group) => ({
    group,
    records: group.records.filter(found),
    gaps: names ? group.gaps.filter(found) : group.gaps.map((gap) => ({ ...gap, signs: gap.signs.filter(found) })).filter(({ signs }) => signs.length)
  })).filter(({ records, gaps }) => records.length || gaps.length)
}

// The same event and record search powers the directory and the sign viewer.
export const historyFor = indexHistory(fold, openIn)
