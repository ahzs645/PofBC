// Road signs come from SignForge with their history; street-name signs are put together here, from the
// sheetmetalsigns formats and the local research. They share a viewer and a search index.
import { HISTORY_GROUPS, ROAD_GROUPS, ROAD_SIGNS, findSign, fold, historyFor, openSign, recordsIn, signGroupsFor } from 'signforge/bc'
import { britishColumbia, fontsFor, formatPeriod, inOrder, measure, toSVG } from 'sheetmetalsigns/bc'
import { STREET_NAMES } from './place.js'
import { withStreetEvidence } from './streetEvidence.js'
import { notes } from './streets/notes.js'
import { places } from './streets/places.js'
import { formats } from './streets/records.js'
import { localRenderer } from './streets/render.js'
import { iconTerms } from './streets/icons/index.js'

export { HISTORY_GROUPS, ROAD_GROUPS, ROAD_SIGNS, fold, historyFor, recordsIn }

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

/** Values typed so far, with the fields left empty taken out. */
const filled = (values) => Object.fromEntries(Object.entries(values).filter(([, value]) => String(value).trim()))
const millimetres = ({ width, height }) => ({ width: Math.round(width * 1000), height: Math.round(height * 1000) })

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

export const STREET_SIGNS = recordsIn(STREET_GROUPS)
const STREETS = new Map(STREET_SIGNS.map((record) => [record.id, record]))

/** What the address can name (place.js). */
export const KNOWN = { sections: ROAD_GROUPS, families: STREET_GROUPS, findSign, streets: STREET_SIGNS }

/** The sign a place has open, if any. */
export const openIn = ({ sign, street }) => (sign ? openSign(sign) : STREETS.get(street)) ?? null

/** The groups a place lists, cut to a search: every word must be in the sign's text. */
export const groupsFor = ({ section, family, kind }, query = '') => {
  if (section !== STREET_NAMES) return signGroupsFor(section, query)
  const words = fold(query).split(/\s+/).filter(Boolean)
  const found = (record) => (!kind || record.design === kind) && words.every((word) => record.text.includes(word))
  return STREET_GROUPS.filter(({ id }) => !family || id === family).map((group) => ({
    group, records: group.records.filter(found), gaps: group.gaps.filter(found)
  })).filter(({ records, gaps }) => records.length || gaps.length)
}
