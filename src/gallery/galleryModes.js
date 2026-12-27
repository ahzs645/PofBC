// The gallery's other ways through its collections: every logo at once, the organizations that
// stand today, and a timeline that shows which logo each organization was using in a year.
//
// Everything here reads the dates the collections already give, as text ("1961–1990", "Seen
// 2015", "1972–73 synopsis", "2016–present"). Nothing is inferred beyond two stated rules:
//   · a mark is "documented" in a year its own dates cover;
//   · a mark is "carried forward" past its last documented year only while its organization is
//     known to stand (its dates run to the present, or end later), and only until a later mark of
//     the same organization is documented. The timeline says which of the two each card is.
// A mark whose dates are unestablished is left off the timeline and counted, not placed.
//
// What is counted, dated and compared is a logo, not a file: entries the register joins as one family
// (logoFamilies.js) share their dates, and what it marks as an application is no logo and is left out.

import { APPLICABILITY, FIDELITY, GALLERY_COLLECTIONS, PROVENANCE, entriesOf } from './collections.js'
import { IDENTITY_COVERAGE } from './identityCoverage.js'
import { nodesOf } from './collectedCollections.js'
import { familyOf, isLogo, logoKeyOf, preferredEntry } from './logoFamilies.js'
import { isCoatOfArms } from './markRoles.js'
import { CURRENT_AS_OF, CURRENT_BODIES } from '../government/currentData.js'

export const PRESENT_YEAR = Number(CURRENT_AS_OF.slice(0, 4))

// A year, then optionally its range's end: "1972–73" and "2023/24" (two digits after an en dash or a
// slash), or "1961–1990" (four after either dash). "2024-04" is a month, not a range.
const YEAR = /(1[89]\d{2}|20\d{2})(?:\s*[–/]\s*(\d{2})(?!\d)|\s*[–-]\s*(1[89]\d{2}|20\d{2}))?/g
const UNDATED = /unestablished|undated|unknown|reproduced/i

/**
 * The years a date text spans, or null when it gives none. `open` is a span that runs to the
 * present; `openStart` and `openEnd` are a "?" at either end ("?–1996", "2003–?").
 * @returns {{from: number|null, to: number|null, open: boolean} | null}
 */
export const yearsOf = (text) => {
  if (!text || UNDATED.test(text)) return null
  const years = []
  for (const [, first, short, long] of String(text).matchAll(YEAR)) {
    years.push(Number(first))
    if (short) years.push(Number(first.slice(0, 2) + short))
    if (long) years.push(Number(long))
  }
  const open = /present|today/i.test(text)
  if (!years.length) return null
  const openStart = /^\s*\?\s*[–-]/.test(text)
  const openEnd = /[–-]\s*\?\s*$/.test(text)
  return {
    from: openStart ? null : Math.min(...years),
    to: open ? PRESENT_YEAR : openEnd ? null : Math.max(...years),
    open
  }
}

// ── Whose each collection is, and whether that organization stands today ─────────────────────────

const ownCollection = (subject, collection) => subject.collectionIds?.includes(collection.id) ||
  collection.id === `collected-${subject.id}` || nodesOf(collection).includes(subject.entryOwner ?? subject.id)

let subjectsByCollection
const subjectOf = (collection) => {
  if (!subjectsByCollection) {
    subjectsByCollection = new Map()
    for (const subject of IDENTITY_COVERAGE) {
      for (const owned of subject.collections) {
        if (ownCollection(subject, owned) && !subjectsByCollection.has(owned.id)) subjectsByCollection.set(owned.id, subject)
      }
    }
  }
  return subjectsByCollection.get(collection.id)
}

const currentNodes = new Set(CURRENT_BODIES.map(({ id }) => id))

/**
 * Whether a collection's organization stands today, and what says so.
 * @returns {{status: 'current'|'former'|'unconfirmed', reason: string}}
 */
export const organizationStatus = (collection) => {
  const life = yearsOf(collection.years)
  const subject = subjectOf(collection)
  if (life?.open) return { status: 'current', reason: `Its dates run to the present (${collection.years}).` }
  if (life?.to && life.to < PRESENT_YEAR) return { status: 'former', reason: `Its dates end in ${life.to}.` }
  if (subject?.current === true) return { status: 'current', reason: 'The identity register records it as current.' }
  if (subject?.current === false || subject?.to) return { status: 'former', reason: 'The identity register records it as a former body.' }
  if (subject?.municipal || subject?.regionalDistrict || subject?.schoolDistrict) {
    return { status: 'current', reason: 'A local government or school district in the register.' }
  }
  if (currentNodes.has(collection.graphNode)) return { status: 'current', reason: 'In the government atlas as a body today.' }
  return { status: 'unconfirmed', reason: 'No source here says whether it stands today.' }
}

// ── Dated marks ──────────────────────────────────────────────────────────────────────────────────

const datedCache = new Map()

/** A collection's marks with the years their own dates (or their era's) give, oldest first. */
export const datedMarksOf = (collection) => {
  if (datedCache.has(collection.id)) return datedCache.get(collection.id)
  const placed = (collection.eras ?? [{ years: null, entries: collection.entries ?? [] }]).flatMap((era) => era.entries.map((entry) => {
    // A later reproduction is dated by the design's own use (collectedCollections.js), never by itself.
    // An era of unknown dates gives the years of the body's name, not of its logos.
    const own = entry.datedYears !== undefined ? yearsOf(entry.datedYears)
      : yearsOf(entry.years) ?? yearsOf(entry.identity?.applicability?.years)
    const span = own ?? (era.applicability?.kind === 'unknown' ? null : yearsOf(era.years))
    return span?.from ? { entry, from: span.from, to: span.to ?? span.from, open: span.open } : null
  })).filter(Boolean).sort((a, b) => a.from - b.from)
  datedCache.set(collection.id, placed)
  return placed
}

/** A logo's or an entry's dated span, as a card says it. */
export const spanOf = ({ from, to, open }) => (from === to ? `${from}` : open ? `${from}–present` : `${from}–${to}`)

/** The entries that can stand for a logo: its anniversary version, say, only where it has no other. */
const ownFirst = (members) => {
  const entries = members.map(({ entry }) => entry)
  const own = entries.filter((entry) => !entry.markRole)
  return own.length ? own : entries
}

const logoCache = new Map()

/**
 * A collection's logos with the years they are dated to, oldest first: each family's span runs from
 * its first dated entry to its last, and `members` are those entries with their own. `entry` is the
 * one that stands for the logo.
 */
export const datedLogosOf = (collection) => {
  if (logoCache.has(collection.id)) return logoCache.get(collection.id)
  const logos = new Map()
  for (const mark of datedMarksOf(collection)) {
    if (!isLogo(mark.entry)) continue
    const key = logoKeyOf(mark.entry)
    if (!logos.has(key)) logos.set(key, [])
    logos.get(key).push(mark)
  }
  const placed = [...logos.values()].map((members) => ({
    entry: preferredEntry(ownFirst(members), collection),
    from: Math.min(...members.map(({ from }) => from)),
    to: Math.max(...members.map(({ to }) => to)),
    open: members.some(({ open }) => open),
    label: familyOf(members[0].entry)?.label ?? members[0].entry.label,
    // A family that holds the body's own logo is its logo, though one version is an anniversary's.
    secondary: members.every(({ entry }) => entry.markRole),
    members
  })).sort((a, b) => a.from - b.from)
  logoCache.set(collection.id, placed)
  return placed
}

/** A logo as it was in a year: shown by an entry dated to it, where the one that stands for it is not. */
const inYear = (logo, year) => {
  const own = ownFirst(logo.members)
  const dated = logo.members.filter(({ entry, from, to }) => from <= year && year <= to && own.includes(entry)).map(({ entry }) => entry)
  return !dated.length || dated.includes(logo.entry) ? logo : { ...logo, entry: preferredEntry(dated) }
}

/**
 * The mark to show for an organization today: the newest one whose dates run to the present, or
 * else none, so its card keeps the cover its collection chose (often today's logo, left undated).
 */
export const currentMarkOf = (collection) => {
  const logo = datedLogosOf(collection).filter(({ open }) => open).at(-1)
  return logo && preferredEntry(logo.members.filter(({ open }) => open).map(({ entry }) => entry), collection)
}

/**
 * Each organization's logo in a year: those its own dates place there ("documented"), or else its
 * last earlier mark, carried forward while the organization is known to stand ("carried").
 * @param {object[]} collections
 * @param {number} year
 * @param {{documentedOnly?: boolean}} [options]
 */
export const logosInYear = (collections, year, { documentedOnly = false } = {}) => {
  const shown = []
  for (const collection of collections) {
    const life = yearsOf(collection.years)
    if (life?.from && year < life.from) continue
    if (life?.to && year > life.to) continue
    const marks = datedLogosOf(collection)
    const documented = marks.filter(({ from, to }) => from <= year && year <= to).map((mark) => inYear(mark, year))
    if (documented.length) {
      shown.push({ collection, marks: documented, documented: true })
      continue
    }
    if (documentedOnly) continue
    const last = marks.filter(({ to }) => to < year).at(-1)
    const earlier = last && inYear(last, last.to)
    const stands = life?.open || (life?.to && year <= life.to) || organizationStatus(collection).status === 'current'
    if (earlier && stands) shown.push({ collection, marks: [earlier], documented: false })
  }
  return shown
}

/** How many organizations have a documented logo in each year, for the timeline's strip. */
export const documentedCounts = (collections, from, to) => {
  const counts = new Array(to - from + 1).fill(0)
  for (const collection of collections) {
    // The same bounds logosInYear keeps: nothing before the organization begins or after it ends.
    const life = yearsOf(collection.years)
    const first = Math.max(from, life?.from ?? from)
    const last = Math.min(to, life?.to ?? to)
    const years = new Set()
    for (const mark of datedLogosOf(collection)) {
      for (let year = Math.max(mark.from, first); year <= Math.min(mark.to, last); year++) years.add(year)
    }
    for (const year of years) counts[year - from]++
  }
  return counts
}

/** The first year any of these collections has a dated mark. */
export const firstMarkYear = (collections) => Math.min(...collections.flatMap((collection) =>
  datedLogosOf(collection).map(({ from }) => from)), PRESENT_YEAR)

/** Every entry in these collections that is a logo or a version of one, each with the collection it opens in. */
export const allLogosOf = (collections) => {
  const seen = new Set()
  return collections.flatMap((collection) => entriesOf(collection)
    .filter((entry) => isLogo(entry) && !seen.has(entry.id) && seen.add(entry.id))
    .map((entry) => {
      const span = datedMarksOf(collection).find((mark) => mark.entry === entry)
      return { entry, collection, from: span?.from ?? null }
    }))
}

/** How many logos these collections hold that no date places on a timeline. */
export const undatedLogos = (collections) => {
  const dated = new Set(collections.flatMap(datedLogosOf).flatMap(({ members }) => members.map(({ entry }) => logoKeyOf(entry))))
  return new Set(allLogosOf(collections).map(({ entry }) => logoKeyOf(entry)).filter((key) => !dated.has(key))).size
}

// ── Former organizations ─────────────────────────────────────────────────────────────────────────

/** The newest dated logo an organization had, as last seen: the one ending latest, the later-begun on a tie. */
export const lastMarkOf = (collection) => {
  const last = datedLogosOf(collection)
    .reduce((newest, logo) => (!newest || logo.to > newest.to || (logo.to === newest.to && logo.from >= newest.from) ? logo : newest), undefined)
  return last && inYear(last, last.to)
}

// ── Logo changes ─────────────────────────────────────────────────────────────────────────────────

/**
 * Every time an organization's own logo changed, as its dates have it: the year a newly dated logo
 * begins, and the one in use before it. Another layout or colour of the same logo is no change
 * (logoFamilies.js). A commemorative, campaign, event, partner, agency or decorative mark stands
 * beside an organization's logo rather than replacing it, and so do its arms (markRoles.js), so
 * neither is compared with it. The year
 * is the first one the new mark is dated to, which is an adoption only where its record says so.
 * `alongside` is a new mark whose predecessor stays dated for more than a year after it begins.
 */
export const logoChanges = (collections) => {
  const changes = []
  for (const collection of collections) {
    const marks = datedLogosOf(collection).filter(({ entry, secondary }) => !secondary && !isCoatOfArms(entry))
    const starts = [...new Set(marks.map(({ from }) => from))]
    for (const year of starts.slice(1)) {
      const after = marks.filter(({ from }) => from === year)
      const earlier = marks.filter(({ from }) => from < year)
      const inUse = earlier.filter(({ to }) => to >= year - 1)
      const before = (inUse.length ? inUse : earlier)
        .reduce((last, mark) => (mark.from > last.from || (mark.from === last.from && mark.to > last.to) ? mark : last))
      changes.push({
        collection, year,
        // Each side as it was: the old logo as last seen before the new one, the new as first seen.
        before: inYear(before, Math.min(before.to, year - 1)), after: after.map((logo) => inYear(logo, year)),
        adopted: after.some(({ members }) => members.some(({ entry, from }) => from === year && entry.identity?.applicability?.kind === 'documented_adoption')),
        alongside: before.to > year + 1
      })
    }
  }
  return changes
}

// ── What the gallery's artwork and dates rest on ────────────────────────────────────────────────

/** The ways to group logos by their identity record, each with its groups in the record's order. */
export const SOURCE_GROUPINGS = [
  { value: 'provenance', label: 'Where the artwork came from', keyOf: (entry) => entry.identity?.provenance, labels: PROVENANCE },
  { value: 'dates', label: 'What the date rests on', keyOf: (entry) => entry.identity?.applicability?.kind, labels: APPLICABILITY },
  { value: 'fidelity', label: 'How closely it is checked', keyOf: (entry) => entry.identity?.fidelity, labels: FIDELITY }
]

export const GALLERY_MODES = [
  { value: '', label: 'Collections', title: 'Each organization’s collection, by type' },
  { value: 'all', label: 'All logos', title: 'Every logo in the gallery at once, by category or by date' },
  { value: 'archive', label: 'From the archives', title: 'Artwork from reports and calendars, with preliminary drawings beside the print versions' },
  { value: 'current', label: 'Current organizations', title: 'Organizations that stand today, with their newest logo' },
  { value: 'former', label: 'Former organizations', title: 'Organizations that no longer stand, with the last logo dated to them' },
  { value: 'timeline', label: 'Timeline', title: 'Scrub through the years to see each organization’s logo at the time' },
  { value: 'changes', label: 'Logo changes', title: 'Each time an organization’s logo changed, the old beside the new' },
  { value: 'sources', label: 'Sources', title: 'Every logo by where its artwork came from, what its date rests on, or how closely it is checked' }
]

export const isGalleryMode = (value) => GALLERY_MODES.some((mode) => mode.value === value)

// For tests and the gallery's own counts.
export const indexedCollections = () => GALLERY_COLLECTIONS.filter(({ showInGalleryIndex }) => showInGalleryIndex !== false)
