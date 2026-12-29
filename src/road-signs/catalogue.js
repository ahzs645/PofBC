// The library's archive, catalogue and street-name formats share a viewer and a search index.
import { findRoadSign, gapReasons, roadFields, roadSections } from 'sheetmetalsigns/roads'
import { britishColumbia, fontsFor, formatPeriod, inOrder, measure, toSVG } from 'sheetmetalsigns/bc'
import { STREET_NAMES } from './place.js'
import { atEvent, historySigns, signEvents } from './history/catalogue.js'
import { withStreetEvidence } from './streetEvidence.js'
import { loadArtwork } from './loadArtwork.js'
import { faceSVG } from './face.js'
import { customFields } from './customFields.js'
import scores from './artwork/scores.json'
import pedestrian from './artwork/pedestrian-index.json'
import supplement from './artwork/supplement.json'

const extraSigns = [...pedestrian.map(sign => ({ ...sign, section: 'pedestrian' })), ...supplement]
const extraSizes = new Map()
for (const sign of extraSigns) for (const [code] of sign.sizes) {
  if (!extraSizes.has(code)) extraSizes.set(code, sign)
}

/** Text as the search compares it: no accents, no capitals. */
export const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const FIELD_NAMES = { number: 'Number', distance: 'Distance', time: 'Time', text: 'Wording' }
const fieldName = (key) => `${FIELD_NAMES[key.replace(/\d+$/, '')] ?? key} ${key.replace(/^\D+/, '')}`.trim()
/** Everything a sign says, with the signs shown on it. */
const wording = (sign) => sign.items.flatMap((item) => ('sign' in item ? [wording(findRoadSign(item.sign))] : item.t && 'f' in item ? [item.t] : [])).join(' ')
/** Values typed so far, with the fields left empty taken out. */
const filled = (values) => Object.fromEntries(Object.entries(values).filter(([, value]) => String(value).trim()))
const millimetres = ({ width, height }) => ({ width: Math.round(width * 1000), height: Math.round(height * 1000) })

const roadSign = (section) => (sign) => {
  let face
  return {
    key: `sign:${sign.id}`, kind: 'sign', id: sign.id, name: sign.title, number: sign.id,
    text: fold([sign.id, sign.title, wording(sign), ...sign.sizes.map(([code]) => code)].join(' ')),
    // An empty field shows the catalogue's own example.
    fields: roadFields(sign).map(({ key, example }) => ({ key, label: fieldName(key), placeholder: example, maxLength: 40 })),
    example: {},
    load: async () => {
      const chunk = !sign.section ? section.id : sign.section === 'pedestrian' ? 'pedestrian-extra' : 'additional-' + sign.section
      face = (await loadArtwork(chunk))[sign.id]
      if (!face) throw new Error('No artwork for ' + sign.id)
    },
    draw: (values) => faceSVG(sign, face, customFields(sign, filled(values))),
    fonts: () => [],
    size: () => ({ width: sign.sizes[0]?.[1] ?? Math.round(sign.width), height: sign.sizes[0]?.[2] ?? Math.round(sign.height) }),
    measured: Boolean(sign.sizes.length),
    note: sign.heightsMm ? 'Height in mm · ' + sign.heightsMm.join(' or ') + '. The width depends on the wording.'
      : sign.widthsMm ? 'Width in mm · ' + sign.widthsMm.join(' or ') + '. The height depends on the wording.'
      : sign.corners ? 'The overlay was straightened using its four corners on the catalogue page.'
      : sign.id === 'R-002-u' ? 'The stated size is the length of one side of the triangle.' : null,
    sizes: sign.sizes.map(([code, width, height]) => ({ code, width, height })),
    match: scores[sign.id],
    sources: [{ title: `Catalogue of Standard Traffic Signs, ${section.label}, PDF page ${sign.page}`, url: `${section.url}#page=${sign.page}` }]
  }
}

const streetSign = (family) => (format) => ({
  key: `street:${format.id}`, kind: 'street', id: format.id, name: format.label, number: format.period ? formatPeriod(format.period) : null,
  text: fold([format.id, format.label, format.place, family.label, format.description, ...format.examples.flatMap(({ name, name2 }) => [name, name2 ?? ''])].join(' ')),
  fields: [{ key: 'name', label: 'Street name', maxLength: 60 }, ...format.fields],
  example: format.examples[0],
  examples: format.examples,
  draw: (values) => toSVG(format.id, filled(values)),
  fonts: (values) => fontsFor(format.id, filled(values)),
  size: (values) => millimetres(measure(format.id, filled(values))),
  match: format.match ?? null,
  description: format.description, limitations: format.limitations, evidence: format.evidence, observed: format.observed,
  note: family.id === 'languages' ? family.summary : null,
  sources: format.references
})

/** The ministry's catalogue. `gaps` are the numbers in it that are not drawn, with the reason. */
export const ROAD_GROUPS = roadSections.map(section => {
  const drawings = [...section.signs, ...extraSigns.filter(sign => sign.section === section.id)]
    .sort((a,b) => a.page - b.page)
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

/** Street-name signs. A gap is a place whose sign is known but not drawn. */
export const STREET_GROUPS = britishColumbia.families.map((family) => ({
  id: family.id, label: family.label, summary: family.summary,
  records: inOrder(britishColumbia.formats.filter((format) => format.family === family.id)).map(streetSign(family)).map(withStreetEvidence),
  gaps: britishColumbia.gaps.filter((gap) => gap.family === family.id).map(({ label, note, sources }) => ({ label, note, sources, text: fold(`${label} ${note}`) }))
}))

export const recordsIn = (groups) => groups.flatMap(({ records }) => records)
export const ROAD_SIGNS = recordsIn(ROAD_GROUPS)
export const STREET_SIGNS = recordsIn(STREET_GROUPS)

export const HISTORY_GROUPS = signEvents.flatMap(event => {
  const records = atEvent(event)
  return records.length ? [{ id: event.date, label: 'Historical signs', records }] : []
})
const BY_KEY = new Map([...ROAD_SIGNS, ...STREET_SIGNS, ...historySigns].map((record) => [record.key, record]))

/** What the address can name (place.js). */
export const KNOWN = { sections: ROAD_GROUPS, families: STREET_GROUPS, findSign: id => BY_KEY.get('sign:' + id) ?? findRoadSign(id) ?? extraSizes.get(id), streets: STREET_SIGNS }

/** The sign a place has open, if any. */
export const openIn = ({ sign, street }) => BY_KEY.get(sign ? `sign:${sign}` : `street:${street}`) ?? null

/** The groups a place lists, cut to a search: every word must be in the sign's text. */
export const groupsFor = ({ section, family }, query = '') => {
  const words = fold(query).split(/\s+/).filter(Boolean)
  const found = ({ text }) => words.every((word) => text.includes(word))
  const names = section === STREET_NAMES
  const only = names ? family : section
  return (names ? STREET_GROUPS : ROAD_GROUPS).filter(({ id }) => !only || id === only).map((group) => ({
    group,
    records: group.records.filter(found),
    gaps: names ? group.gaps.filter(found) : group.gaps.map((gap) => ({ ...gap, signs: gap.signs.filter(found) })).filter(({ signs }) => signs.length)
  })).filter(({ records, gaps }) => records.length || gaps.length)
}
