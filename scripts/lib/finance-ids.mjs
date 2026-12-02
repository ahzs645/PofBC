// Shared by scripts/build-finance.mjs and scripts/build-money.mjs: reading the research CSVs, the
// site's bodies, and joining a ministry's printed name to its atlas episode for a fiscal year.
//
// Nothing here writes or reads a research file on import; each script passes its own decision
// tables (estimates/ids.csv, transfers/payer-ids.csv) to ministryJoiner.

import { HISTORICAL_BODIES, SUB_AGENCIES, LOCAL_BODIES } from '../../src/government/historyData.js'
import { CURRENT_BODIES } from '../../src/government/currentData.js'
import { RELATED_BODIES } from '../../src/government/relatedBodies.js'
import { MINISTRY_EPISODES } from '../../src/government/episodes.js'

/** RFC 4180 CSV, as Python's csv module writes it. */
export const parseCsv = (text) => {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i += 1 } else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') { row.push(field); field = '' } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i += 1
      row.push(field); rows.push(row); row = []; field = ''
    } else field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  const [head, ...body] = rows.filter((each) => each.length > 1 || each[0])
  return body.map((each) => Object.fromEntries(head.map((key, at) => [key, each[at] ?? ''])))
}

/** A name reduced to its words, so "B.C. Games Society" and "BC Games Society" meet. */
export const nameKey = (name) => String(name).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/\(pdf[^)]*\)/g, ' ').replace(/[’'.]/g, '').replace(/&/g, ' and ').replace(/[–—-]/g, ' ')
  .replace(/\bbritish columbia\b/g, 'bc').replace(/\bb c\b/g, 'bc').replace(/^the /, '')
  .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/ (ltd|inc|limited|corp|corporation|society)$/g, '').trim()

/** The last day of a fiscal year written "2024-25". */
/**
 * A payee spelling reduced to its words, as research/finance/scripts/transfers_common.py payee_key
 * reduces it, so a decision keyed there is found here: "B.C." and "BC", "&" and "AND" meet.
 */
export const payeeKey = (name) => {
  let text = String(name).toUpperCase().replace(/’/g, "'").replace(/`/g, "'")
  text = text.replace(/[.'"]/g, '').replace(/&/g, ' AND ')
  text = text.replace(/\bBRITISH COLUMBIA\b/g, 'BC').replace(/\bB C\b/g, 'BC')
  text = text.replace(/[^A-Z0-9]+/g, ' ').trim().replace(/^THE |\sTHE$/g, '')
  return text.replace(/\s+/g, ' ').trim()
}

export const fyEnd = (year) => `${Number(year.slice(0, 4)) + 1}-03-31`

// ── The site's bodies ────────────────────────────────────────────────────────────────────────────

export const atlas = new Map()
for (const body of [...HISTORICAL_BODIES, ...SUB_AGENCIES, ...LOCAL_BODIES]) if (body.name && !atlas.has(body.id)) atlas.set(body.id, body)
for (const body of CURRENT_BODIES) if (!atlas.has(body.id)) atlas.set(body.id, body)
export const related = new Map(RELATED_BODIES.map((body) => [body.id, body]))
export const isSiteBody = (id) => atlas.has(id) || related.has(id)
export const nameOf = (id) => atlas.get(id)?.name ?? related.get(id)?.name ?? id

// A date has a precision: "2013" is some day in 2013, "2013-06" some day in June 2013. A body's
// lifetime is read generously at both ends, as research/finance/scripts/finance_identity.py reads
// it: established on the first day the date can mean, ended on the last.
const firstDay = (date) => (date.length === 4 ? `${date}-01-01` : date.length === 7 ? `${date}-01` : date)
const lastDay = (date) => {
  if (date.length === 4) return `${date}-12-31`
  if (date.length === 7) return `${date}-${String(new Date(Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)), 0)).getUTCDate()).padStart(2, '0')}`
  return date
}
const datesOf = (id) => {
  const body = atlas.get(id)
  return { start: body?.established ? firstDay(String(body.established)) : null, end: body?.ended ? lastDay(String(body.ended)) : null }
}

/**
 * Whether a body stood on a day, from its atlas record; a related body, or one with no dates, does.
 * This picks the one body standing on a day (a statement's year end), so it reads a year-only end
 * strictly, as its first day: a body renamed in a year is not also its successor on 31 March.
 */
export const standsOn = (id, day) => {
  if (!atlas.has(id)) return true
  const body = atlas.get(id)
  const start = body?.established ? firstDay(String(body.established)) : null
  const end = body?.ended ? firstDay(String(body.ended)) : null
  return (!start || start <= day) && (!end || end > day)
}

/** Whether a body stood on any day from first to last (ISO dates); a related body, or one with no dates, does. */
export const standsDuring = (id, first, last) => {
  if (!atlas.has(id)) return true
  const { start, end } = datesOf(id)
  return (!start || start <= last) && (!end || end > first)
}

const historicalIds = new Set(HISTORICAL_BODIES.map((body) => body.id))
const subIds = new Set(SUB_AGENCIES.map((body) => body.id))
const localIds = new Set(LOCAL_BODIES.map((body) => body.id))
const OFFICE_KINDS = new Set(['officer', 'central-agency'])
/** What a site body is, for labelling: office, sub-agency, local, related or body. */
export const bodyType = (id) => {
  if (id === 'legislative-assembly' || OFFICE_KINDS.has(atlas.get(id)?.kind)) return 'office'
  if (atlas.has(id)) return historicalIds.has(id) ? 'body' : subIds.has(id) ? 'sub-agency' : localIds.has(id) ? 'local' : 'body'
  return related.has(id) ? 'related' : null
}

// ── Ministries to atlas episodes ─────────────────────────────────────────────────────────────────
//
// A ministry is printed by its short name ("Health", "Jobs, Tourism and Skills Training") in a fiscal
// year's schedule. It is joined to the episode of that name standing at the fiscal year's end, else
// the one standing at its start, else the only episode ever to bear the name; a decision table names
// the offices and settles the rest.

const STOP = new Set(['of', 'and', 'the', 'for', 'minister', 'ministry', 'department', 'dept', 'provincial', 'responsible'])
export const ministryKey = (name) => String(name).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[‘’ʼ']/g, '')
  .replace(/&/g, ' and ').replace(/[–—-]/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((word) => word && !STOP.has(word)).join(' ')
const episodesByKey = new Map()
for (const episode of MINISTRY_EPISODES) {
  const key = ministryKey(episode.name)
  if (!episodesByKey.has(key)) episodesByKey.set(key, [])
  episodesByKey.get(key).push(episode)
}
export const EPISODES = new Map(MINISTRY_EPISODES.map((episode) => [episode.id, episode]))
export const OFFICE_IDS = new Set([...atlas.keys(), 'legislative-assembly'])
const spends = (episode, year) => episode.from <= year && (episode.to === null || episode.to >= year)

/**
 * A joiner over a decision table: rows of { as_printed, fiscal_year ('' for every year), body_id,
 * note }. match(printed, year) gives { id, how, note } or null, where how is
 *
 *   decision    the table names it (a blank body_id is a deliberate "not joined": id is null);
 *   name-end    the one episode of that name standing in the calendar year the fiscal year ends;
 *   name-start  else the one standing in the calendar year it starts;
 *   name-only   else the only episode ever to bear the name, whether or not it stands that year.
 *
 * ministryFor(printed, year) is the id alone, as the Money card's estimates join it.
 */
export const ministryJoiner = (decisions, label) => {
  for (const row of decisions) if (row.body_id && !EPISODES.has(row.body_id) && !OFFICE_IDS.has(row.body_id)) throw new Error(`${label}: ${row.body_id} is not a ministry episode or an atlas body`)
  const match = (printed, year) => {
    const named = decisions.find((row) => row.as_printed === printed && (!row.fiscal_year || row.fiscal_year === year))
    if (named) return { id: named.body_id || null, how: 'decision', note: named.note ?? '' }
    const end = Number(year.slice(0, 4)) + 1
    const candidates = episodesByKey.get(ministryKey(printed)) ?? []
    const tiers = [['name-end', candidates.filter((episode) => spends(episode, end))], ['name-start', candidates.filter((episode) => spends(episode, end - 1))], ['name-only', candidates]]
    for (const [how, pick] of tiers) if (pick.length === 1) return { id: pick[0].id, how, note: '' }
    return null
  }
  return { match, ministryFor: (printed, year) => match(printed, year)?.id ?? null }
}

/** Whether an episode's years overlap a fiscal year ("2024-25" runs from 1 April 2024 to 31 March 2025). */
export const episodeStandsIn = (id, year) => {
  const episode = EPISODES.get(id)
  const start = Number(year.slice(0, 4))
  return Boolean(episode) && episode.from <= start + 1 && (episode.to === null || episode.to >= start)
}

/**
 * Whether an episode's years overlap a period from first to last (ISO dates), for a schedule whose
 * period is not a fiscal year (a municipality's calendar year). Episodes are dated by year only, so
 * an episode standing in any part of the period's first or last calendar year counts.
 */
export const episodeStandsDuring = (id, first, last) => {
  const episode = EPISODES.get(id)
  return Boolean(episode) && episode.from <= Number(last.slice(0, 4)) && (episode.to === null || episode.to >= Number(first.slice(0, 4)))
}

// ── Searching ────────────────────────────────────────────────────────────────────────────────────

/** A name folded for search: lower case, no accents or apostrophes, words separated by one space. */
export const searchFold = (text) => String(text).toLocaleLowerCase('en-CA').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

/**
 * The other names a reader may look an organization up by: the atlas's or catalogue's short name,
 * aliases and recorded names, then any `extra` spellings (accepted payee spellings, an entity's own
 * names). The display name and repeats (once folded) are left out, so a search index stays small.
 */
export const searchNamesOf = (id, display, extra = []) => {
  const body = atlas.get(id) ?? related.get(id)
  const recorded = body ? [body.name, body.shortName, ...(body.aliases ?? []), ...(body.names ?? []).flatMap((each) => Array.isArray(each) ? [each[5]?.shortName, each[0]] : [typeof each === 'string' ? each : each?.name])] : []
  // Left out as well, since the search finds them anyway: a name whose words are all words of the
  // display name or the id ("School District 42" beside "School District No. 42 (Maple Ridge)"), a
  // spacing of one already kept ("SD 42" beside "SD42": the search reads both), and a web address.
  const own = new Set(`${searchFold(display)} ${id.replace(/-/g, ' ')}`.split(' '))
  const seen = new Set([searchFold(display).replace(/ /g, '')])
  const out = []
  for (const name of [...recorded, ...extra]) {
    if (typeof name !== 'string' || !name.trim() || /^[\w-]+(\.[\w-]+)+$/.test(name.trim())) continue
    const folded = searchFold(name)
    const squeezed = folded.replace(/ /g, '')
    if (!folded || seen.has(squeezed) || folded.split(' ').every((word) => own.has(word))) continue
    seen.add(squeezed)
    out.push(name.trim())
  }
  return out
}

// ── Reporting entities ───────────────────────────────────────────────────────────────────────────

/**
 * The reporting entities the atlas does not hold (research/finance/suppliers/entities.csv): a
 * municipality, the Consolidated Revenue Fund. They are financial identities like the site's bodies,
 * for every importer (research/finance/scripts/finance_identity.py), so a payee or payer may be one.
 * Read only when a script asks: { id → row }, empty when the file is absent.
 */
export const readEntities = (financeDir, read) => {
  const path = `${financeDir}/suppliers/entities.csv`
  const text = read(path)
  return new Map(text === null ? [] : parseCsv(text).map((row) => [row.entity_id, row]))
}
