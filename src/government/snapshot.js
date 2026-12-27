// One year of the Government of British Columbia, as nodes and edges to draw.
//
// Every year has its ministries (from the BC Archives diagram), who held each of them (from the
// Legislative Library's Executive Council records), its premier and Lieutenant Governor, the
// Legislature its last election returned and its Speaker, the officers of the Legislature and the
// chief justices then in office, and the Crown corporations and agencies that stood — the ones
// since wound up included. The present adds what only the present records: deputy ministers,
// ministers of state, chief executives and staffing.

import { CURRENT_BODIES, CONTINUING_MINISTRIES, CURRENT_AS_OF, BODY_CHECKED } from './currentData.js'
import { APPOINTMENTS, BODY_TRANSFERS, CABINET, DEPUTIES, HANDOVER, REORGANIZED, TRANSFERS } from './cabinet2026.js'
import { EVENT_SOURCES, eventsFor, operatingNameIn } from './events.js'
import { indexHospitalTransfers, transferClaim } from './hospitalTransfers.js'
import { datesInText, formatDate } from '../site/dates.js'
import { LIEUTENANT_GOVERNORS_OFFICIAL, PARLIAMENT_43, STAFFING } from './atlasData.js'
import { episodesIn, fold, forerunnerIn, MINISTRY_EPISODES, predecessorsOf, slugify, successorsOf } from './episodes.js'
import { ELECTIONS, LIEUTENANT_GOVERNORS, PENDING_ELECTION, PREMIERS } from './timelineData.js'
import { CROWN_CATEGORY_SOURCES, crownCategoryOf } from './crownCategories.js'
import { monarchOn } from './monarchs.js'
import { BODY_LINKS, HISTORICAL_BODIES, HISTORY_SOURCES, MINISTERS, OFFICE_HOLDERS, SUB_AGENCIES as LEGACY_SUB_AGENCIES, LOCAL_BODIES } from './historyData.js'
import { LINK_TYPES, PROVINCE, PROVINCE_NAME, PROVINCE_NODE, linkStands, linkYears } from './bodyLinks.js'
import { JOINT_OWNERSHIP } from './jointOwnership.js'
import { withOrganizationLinks } from './organizationLinks.js'

const SUB_AGENCIES = LEGACY_SUB_AGENCIES.map((entry) => JOINT_OWNERSHIP[entry.id] ? { ...entry, ...JOINT_OWNERSHIP[entry.id] } : entry)

/** The name of an atlas body that is not drawn in the year shown, for a list of its relationships. */
const atlasName = (id) => {
  const record = HISTORICAL_BODIES.find((body) => body.id === id && body.name) ?? CURRENT_BODIES.find((body) => body.id === id) ?? LEGACY_SUB_AGENCIES.find((entry) => entry.id === id)
  return record?.shortName ?? record?.name ?? id
}

/** The BC Archives diagram every ministry episode comes from. */
const ARCHIVES_DIAGRAM = {
  title: 'BC Archives — BC Government Ministry History Diagram (rev. 2024-12-16)',
  url: 'https://bcarchives.ca/wp-content/uploads/sites/2/2026/01/BC-Government-Ministry-History-Diagram.pdf'
}
const historySource = (index) => (index === null || index === undefined ? null : { url: HISTORY_SOURCES[index], title: null })
// Parent labels in the September inventory refer to these episodes, including for historical inference.
const preHandoverEpisodes = episodesIn(2025)
const previousMinistries = new Map(preHandoverEpisodes.map((episode) => [fold(episode.name), episode.id]))

export const FIRST_YEAR = 1871
export const PRESENT_YEAR = Number(CURRENT_AS_OF.slice(0, 4))

/** The day a year is read at: its last, or today for the present year. */
export const dayOf = (year) => (year >= PRESENT_YEAR ? CURRENT_AS_OF : `${year}-12-31`)

/** Whoever held an office on `day`, from a list of {from, to} terms. The later one wins a handover day. */
const holderOn = (terms, day) => {
  let found = null
  for (const term of terms) {
    if (term.from <= day && (term.to === null || term.to > day)) found = term
  }
  return found
}

/**
 * A date as precise as its source, as the first day it could mean. A year alone reads as 1 January
 * and a month as its first, so a handover recorded only by year falls before the year's end — which
 * is where the timeline reads — and the newcomer is the one shown.
 */
export const startOf = (value) => {
  if (!value) return null
  const text = String(value)
  if (text.length === 4) return `${text}-01-01`
  if (text.length === 7) return `${text}-01`
  return text
}

/**
 * Who held a post on `day`, from [name, from, to, …, acting] rows. A substantive holder is preferred
 * to an acting one, and a later appointment to an earlier.
 */
const termOn = (rows, day, actingAt) => {
  let found = null
  for (const row of rows) {
    const from = startOf(row[1])
    const to = startOf(row[2])
    if (!from || from > day || (to && to <= day)) continue
    if (!found || (found[actingAt] && !row[actingAt]) || (Boolean(found[actingAt]) === Boolean(row[actingAt]) && startOf(found[1]) <= from)) found = row
  }
  return found
}

/** An office's holder on `day`, as a head for the panel. */
export const officeHolderOn = (office, day, title) => {
  const record = OFFICE_HOLDERS[office]
  const row = record ? termOn(record.holders, day, 3) : null
  return row ? { title: title ?? record.title, person: row[0], since: row[1], acting: Boolean(row[3]), source: historySource(row[4]) } : null
}

/** Every holder of an office up to `day`, newest first. */
export const officeHoldersTo = (office, day) => (OFFICE_HOLDERS[office]?.holders ?? [])
  .filter((row) => startOf(row[1]) && startOf(row[1]) <= day)
  .map((row) => ({ person: row[0], from: row[1], to: row[2], acting: Boolean(row[3]) }))
  .reverse()

/** Ministers of an episode, as the panel lists them. */
export const ministersOf = (episodeId) => (MINISTERS[episodeId] ?? [])
  .map(([person, from, to, title, party, acting]) => ({ person, from, to, title, party, acting: Boolean(acting) }))

/** The minister of an episode on `day`: whoever held it then, else — for a year it ended in — its last. */
const ministerOn = (episodeId, day) => {
  const rows = MINISTERS[episodeId] ?? []
  const row = termOn(rows, day, 5) ?? rows.filter((entry) => startOf(entry[1]) <= day).at(-1)
  return row ? { title: row[3], person: row[0], since: row[1], party: row[4], acting: Boolean(row[5]), source: historySource(row[6]), corroboratingEvidence: (row[7] ?? []).map((e) => ({ ...e, source: historySource(e.source) })) } : null
}

/** The sources an event gives, as {title, url}. */
const eventSources = (event) => event.sources.map((index) => EVENT_SOURCES[index]).filter(Boolean)

/**
 * Why a node is drawn as it is: one entry per claim, each with the source that supports it and,
 * for what only the present records, the day it was checked. A claim with no source is not listed
 * as though it had one.
 */
const claim = (text, source, extra = {}) => (source?.url ? { claim: text, source, ...extra } : null)
/** What a body's start and end were, where its record says: "the day it was established by …". */
/**
 * A body's life as its sources give it, one reading for every view (the diagram, search, the
 * timeline, the panel), so none of them says more than another.
 *
 * `from` is its start, or failing that `firstSeen`, the earliest day a source shows it. Its end is
 * one of: `ended` (a dated end), `untraced` (no source gives an end, which is not a claim that it
 * still stands), `occurred_date_unknown` (known to have ended, on a day not found) or `open` (no end,
 * because it continues). An untraced body is confirmed only as far as `lastSeen`, the latest day a
 * source shows it standing. `operationalEnd` is the day its operations passed elsewhere, where that
 * is not its legal end (the Metro Transit Operating Company's in 1985).
 * @param {object} record  A HISTORICAL_BODIES record, or a diagram node built from one.
 */
export const lifespanOf = (record) => {
  const seen = Array.isArray(record.firstSeen) ? record.firstSeen[0] : record.firstSeen ?? null
  const from = record.established ? String(record.established) : seen
  const untraced = record.endStatus === 'untraced' || record.endStatus === 'occurred_date_unknown'
  const lastSeen = Array.isArray(record.lastSeen) ? record.lastSeen[0] : record.lastSeen ?? null
  return {
    from,
    fromKind: record.established ? 'established' : seen ? 'firstSeen' : null,
    to: record.ended ? String(record.ended) : null,
    toKind: record.ended ? 'ended' : untraced ? record.endStatus : 'open',
    lastSeen: untraced ? lastSeen : null,
    operationalEnd: Array.isArray(record.operationalEnd) ? record.operationalEnd[0] : record.operationalEnd ?? null
  }
}

/**
 * The earliest day a sourced responsibility row shows a body standing, for a body whose start no source
 * gives. It is when the body is first seen answering to a ministry, never its establishment.
 */
export const responsibilitySighting = (record) => (record?.responsible ?? [])
  .filter(([, from, , source]) => from && source !== null && source !== undefined)
  .map(([, from]) => String(from))
  .sort()[0] ?? null

export const hospitalTransfersFor = indexHospitalTransfers(LOCAL_BODIES, HISTORICAL_BODIES, { dayOf, startOf, lifespanOf })

/** A life in years, for a search result or a list: "1980–1985", "known 1983–1985", "1994–?". */
export const lifeYears = (life) => {
  const y = (value) => (value ? String(value).slice(0, 4) : '?')
  const start = `${life.fromKind === 'firstSeen' ? 'known ' : ''}${y(life.from)}`
  if (life.toKind === 'ended') return `${start}–${y(life.to)}`
  if (life.toKind === 'open') return `${start}–`
  return `${start}–?`
}

const meaningNote = (record) => {
  const said = [
    record.establishedMeaning && `The start is the day it was ${record.establishedMeaning}.`,
    record.ended && record.endedMeaning && `The end is the day it was ${record.endedMeaning}.`
  ].filter(Boolean)
  return said.length ? { note: said.join(' ') } : {}
}

/** The words that name what a ministry is for, as the build matched portfolios by. */
const STOP = new Set(['of', 'and', 'the', 'for', 'minister', 'ministry', 'department', 'dept', 'provincial', 'responsible', 'chief', 'commissioner'])
const ministryKey = (name) => String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  // "Attorney-General's Department" is the Department of the Attorney-General.
  .replace(/[‘’ʼ']s\s+department\b/g, ' department')
  .replace(/[‘’ʼ']/g, '').replace(/&/g, ' and ').replace(/-/g, ' ')
  .replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((word) => word && !STOP.has(word)).join(' ')

/** The ministry of `name` standing in `year`: by its name, or the one near name containing the other. */
export const ministryAt = (name, year) => {
  const standing = episodesIn(year)
  const key = ministryKey(name)
  const exact = standing.find((episode) => ministryKey(episode.name) === key)
  if (exact) return exact.id
  const mine = new Set(key.split(' '))
  const near = standing.filter((episode) => {
    const words = new Set(ministryKey(episode.name).split(' '))
    return [...words].every((word) => mine.has(word)) || [...mine].every((word) => words.has(word))
  })
  return near.length === 1 ? near[0].id : null
}

const rowDate = (row) => (row.coverage === 'observation_only' ? row.observedOn : row.from)
// Two styles of one name ("BC" and "British Columbia", capitals, stops) are not a change of name.
const sameName = (a, b) => {
  const plain = (name) => fold(name).replace(/[^a-z0-9]+/g, ' ').trim().replace(/\bbritish columbia\b/g, 'bc').replace(/\bb c\b/g, 'bc')
  return plain(a) === plain(b)
}
const earlier = (a, b) => (startOf(a) < startOf(b) ? -1 : 1)

/**
 * A sub-agency's dated names or parents, read as one line through time. A period whose end its
 * source does not give runs only until the next later row says otherwise (a later period, or a
 * sighting under another name or parent), never on to today by default; `until` is that day, and
 * `endUnknown` says no dated period follows to end it. Sightings are not periods and are left out.
 */
export const periodsOf = (rows = []) => {
  const dated = rows.filter((row) => rowDate(row))
  return dated.filter((row) => row.coverage !== 'observation_only').map((row) => {
    if (row.to) return { ...row, until: row.to, endUnknown: false }
    const next = dated.filter((other) => !sameName(other.name, row.name) && startOf(rowDate(other)) > startOf(row.from)).sort((a, b) => earlier(rowDate(a), rowDate(b)))[0] ?? null
    // A later dated period is the end of this one; a later sighting only shows it had ended by then.
    return { ...row, until: next ? rowDate(next) : null, endUnknown: !next || next.coverage === 'observation_only' }
  }).sort((a, b) => earlier(a.from, b.from))
}

export const premierOn = (day) => holderOn(PREMIERS, day)
/**
 * The Lieutenant Governor — or an administrator acting between two — on `day`, from the Legislative
 * Library's list: in office from the swearing-in, not from the commission.
 */
export const lieutenantGovernorOn = (day) => holderOn(
  LIEUTENANT_GOVERNORS_OFFICIAL.map((holder) => ({ ...holder, from: startOf(holder.from), to: holder.to ? startOf(holder.to) : null })),
  day
) ?? holderOn(LIEUTENANT_GOVERNORS, day)

/** A body's staffing series: {fiscalYear, basis, value, printedAs, source, locator}, oldest first. */
export const staffingOf = (id) => (STAFFING[id] ?? [])
  .map(([fiscalYear, basis, value, printedAs, source, locator]) => ({ fiscalYear, basis, value, printedAs, source, locator }))

/** The last general election held on or before `day`. */
export const electionBefore = (day) => {
  let found = null
  for (const election of ELECTIONS) {
    if (String(election.date) <= day) found = election
  }
  return found
}

const PEOPLE_ID = 'people-of-british-columbia'

const ELECTORAL_HISTORY = { title: 'Elections BC — Electoral history of British Columbia', url: 'https://elections.bc.ca/voting/outreach-and-education/electoral-history-of-bc/' }

/**
 * Who the provincial franchise left out in `year`, from Elections BC's electoral history: a
 * diagram of 1900 should not imply that everyone then had today's right to vote.
 * @returns {{excluded: string[], source: object}|null}
 */
export const franchiseIn = (year) => {
  const excluded = [
    year < 1917 && 'women',
    year < 1947 && 'Chinese and South Asian Canadians',
    year < 1949 && 'Japanese Canadians',
    year < 1949 && 'First Nations people'
  ].filter(Boolean)
  return excluded.length ? { excluded, source: ELECTORAL_HISTORY } : null
}

/**
 * Bodies that are partners of a ministry rather than part of it. The First Nations Health Authority
 * is governed by First Nations through the First Nations Health Council and Health Directors
 * Association, alongside a tripartite committee with the Province and Canada; its relationship to the
 * Ministry of Health is partnership, not direction.
 */
const PARTNERS = [
  { body: 'first-nations-health-authority', ministry: 'Ministry of Health', from: '2013' }
]

/**
 * The diagram for `year`.
 *
 * @returns {{
 *   year: number, day: string, present: boolean,
 *   premier: object|null, lieutenantGovernor: object|null, election: object|null, dissolved: boolean,
 *   nodes: object[], edges: {from: string, to: string, kind: string}[]
 * }}
 */
/**
 * @param {number} year
 * @param {{includeUndated?: boolean, includeLocal?: boolean}} [options]  Also draw, before today, bodies
 *   whose start no source gives — marked uncertain, since an unknown founding date is not evidence that
 *   a body did not exist; and the local bodies (hospital districts), in a lane of their own.
 */
export const governmentIn = (year, { includeUndated = false, includeLocal = false } = {}) => {
  const day = dayOf(year)
  const present = year >= PRESENT_YEAR
  const premier = premierOn(day)
  const lieutenantGovernor = lieutenantGovernorOn(day)
  // The sovereign the Lieutenant Governor represents: a Queen or a King, by the year.
  const monarch = monarchOn(day)
  const election = electionBefore(day)
  const dissolved = Boolean(present && PENDING_ELECTION && PENDING_ELECTION.dissolved <= day && PENDING_ELECTION.date > day)

  const nodes = []
  const edges = []
  const add = (node) => {
    const entry = present && !node.uncertain ? withOrganizationLinks(node) : node
    nodes.push(entry)
    return entry
  }
  const link = (from, to, kind, extra = {}) => edges.push({ from, to, kind, ...extra })

  add({
    id: PEOPLE_ID,
    kind: 'people',
    branch: null,
    ring: 'seal',
    name: 'People of British Columbia',
    description: 'Those eligible to vote elect a Member of the Legislative Assembly for their electoral district. The people are more than the electors: children, residents who are not citizens, patients, families and communities are served by these bodies and live under their decisions.',
    franchise: franchiseIn(year)
  })

  const assembly = add({
    id: 'legislative-assembly',
    kind: 'assembly',
    branch: 'legislative',
    ring: 'inner',
    name: 'Legislative Assembly of British Columbia',
    seats: election?.totalSeats ?? null,
    election,
    dissolved,
    head: officeHolderOn('speaker', day, 'Speaker'),
    clerk: officeHolderOn('clerk', day, 'Clerk of the Legislative Assembly'),
    events: eventsFor(['legislative-assembly']),
    // The members, where the research has them: the 43rd Parliament so far.
    parliament: election?.parliament === 43 ? PARLIAMENT_43 : null,
    staffing: staffingOf('legislative-assembly'),
    description: 'The elected house of the Legislature, which also includes the Lieutenant Governor. It makes provincial law, votes the government its money, and holds it to account; a government governs only while it has the Assembly’s confidence.',
    officialUrl: 'https://www.leg.bc.ca'
  })
  // How many members the people elect, where the election is known: what the line carries.
  link(PEOPLE_ID, assembly.id, 'elects', election?.totalSeats ? { seats: election.totalSeats } : {})

  const crown = add({
    id: 'lieutenant-governor',
    kind: 'crown',
    branch: 'executive',
    ring: 'inner',
    name: 'Lieutenant Governor of British Columbia',
    head: lieutenantGovernor
      ? {
          title: lieutenantGovernor.category === 'administrator' ? 'Administrator of the Government' : 'Lieutenant Governor',
          person: lieutenantGovernor.name,
          since: lieutenantGovernor.sworn ?? lieutenantGovernor.from,
          commissioned: lieutenantGovernor.commissioned ?? null,
          sequence: lieutenantGovernor.sequence ?? null
        }
      : null,
    events: eventsFor(['lieutenant-governor']),
    evidence: lieutenantGovernor?.source
      ? [claim(
          `${lieutenantGovernor.name}${lieutenantGovernor.sequence ? `, ${lieutenantGovernor.sequence}th in the Library’s numbering` : ''}${lieutenantGovernor.commissioned ? `; commissioned ${lieutenantGovernor.commissioned}` : ''}${lieutenantGovernor.sworn ? `, sworn in ${lieutenantGovernor.sworn}` : ''}`,
          { title: 'Legislative Library of BC — Lieutenant Governors of British Columbia, 1871–Present', url: lieutenantGovernor.source },
          { note: [lieutenantGovernor.locator, lieutenantGovernor.evidence === 'unreviewed' ? 'Review status not supplied.' : lieutenantGovernor.evidence !== 'documented' ? `Evidence status: ${lieutenantGovernor.evidence}` : null].filter(Boolean).join(' · ') }
        )].filter(Boolean)
      : [],
    monarch,
    description: `The ${monarch.title}’s representative in British Columbia. Gives royal assent to laws, summons and dissolves the Legislature, and appoints the Premier: by convention, whoever can hold the Assembly’s confidence.`,
    officialUrl: 'https://ltgov.bc.ca'
  })

  const premierNode = add({
    id: 'premier',
    kind: 'premier',
    branch: 'executive',
    ring: 'inner',
    name: 'Premier of British Columbia',
    head: premier ? { title: 'Premier', person: premier.name, party: premier.party, since: premier.from } : null,
    evidence: premier?.from === HANDOVER ? [claim('Appointed Premier on ' + HANDOVER, APPOINTMENTS)] : [],
    description: 'Head of the government. Chooses the ministers of the Executive Council, who are appointed by the Lieutenant Governor on the Premier’s advice, and decides how the ministries are organised.'
  })
  link(crown.id, premierNode.id, 'appoints')
  link(assembly.id, premierNode.id, 'confidence')

  // The ministries of the year, and who held each. A ministry in office today takes its minister
  // from the present record, which also has its deputy and staffing.
  const standing = episodesIn(year)
  for (const episode of standing) {
    const current = present ? CABINET[episode.name] : null
    const continuing = current ? CONTINUING_MINISTRIES[slugify(episode.name)] : null
    add({
      id: episode.id,
      kind: 'ministry',
      branch: 'executive',
      ring: 'cabinet',
      name: episode.name,
      episode,
      head: ministerOn(episode.id, day),
      ministers: ministersOf(episode.id),
      deputy: current ? { person: current.deputy, title: current.deputyTitle ?? 'Deputy Minister' } : null,
      mandate: current?.mandate,
      parliamentarySecretaries: current?.parliamentarySecretaries ?? [],
      ministersOfState: current?.ministersOfState ?? [],
      employees: continuing?.employees ?? staffingOf(episode.id).find((row) => row.basis === 'actual' && Number(row.fiscalYear.slice(0, 4)) === year)?.value ?? null,
      staffing: staffingOf(episode.id),
      officialUrl: current?.officialUrl ?? null,
      description: continuing?.description ?? null,
      predecessors: predecessorsOf(episode.id),
      successors: successorsOf(episode.id),
      events: eventsFor([episode.id]),
      evidence: [
        claim(REORGANIZED[episode.id] ? `${episode.name}, from ${episode.from}` : `${episode.name}, ${episode.from}–${episode.to ?? ''}`, episode.date === HANDOVER ? TRANSFERS : ARCHIVES_DIAGRAM, episode.inferredEnd ? { note: 'End year inferred from what it became.' } : {}),
        REORGANIZED[episode.id] ? claim('Reorganized on ' + HANDOVER, TRANSFERS, { note: 'Appendix A' }) : null,
        current ? claim(`${current.minister}, ${current.title ?? episode.name.replace('Ministry of', 'Minister of')}`, APPOINTMENTS, { checked: CURRENT_AS_OF }) : null,
        current ? claim(`${current.deputy}, ${current.deputyTitle ?? 'Deputy Minister'}`, DEPUTIES, { note: 'Schedule 2', checked: CURRENT_AS_OF }) : null,
        ...(!current ? (ministerOn(episode.id, day)?.corroboratingEvidence ?? []).map((e) => claim('Corroborating appointment evidence', e.source, { note: e.locator, checked: e.reviewed })) : []),
        !current && ministerOn(episode.id, day) ? claim(`${ministerOn(episode.id, day).person}, ${ministerOn(episode.id, day).title}`, ministerOn(episode.id, day).source) : null
      ].filter(Boolean)
    })
    link(premierNode.id, episode.id, 'appoints')
  }

  // Everything around the ministries: the present's bodies from their own record, back to the year
  // each began, and every body the research found standing in the year — Crown corporations and
  // agencies since wound up included.
  //
  // Which ministry answered for a body is known where a source states it for that period. Where it
  // is not, a body that still exists (or became one that does) is placed beside the forerunner of
  // the ministry that answers for it today, and carries `inferredGroup` so the view can say so.
  const standingByKey = new Map(standing.map((episode) => [ministryKey(episode.name), episode.id]))
  // A named transfer takes precedence over all pre-handover placements. Other functions
  // of a reorganized ministry follow its continuation or the residual transfer in Appendix A.
  const transferFor = (bodyId, previousParent) => {
    if (!present) return null
    const assignment = BODY_TRANSFERS[bodyId]
    const portfolio = assignment?.[0] ?? REORGANIZED[previousParent]?.[0]
    if (!portfolio) return null
    const id = portfolio === 'Premier' ? 'premier' : standingByKey.get(ministryKey(portfolio))
    return { id, evidence: claim(`Assigned to ${portfolio} from ${HANDOVER}`, assignment?.[2] ?? TRANSFERS, { note: assignment?.[1] ?? 'Appendix A, continuation or transfer of functions' }) }
  }
  const research = new Map(HISTORICAL_BODIES.map((body) => [body.id, body]))
  const currentById = new Map(CURRENT_BODIES.map((body) => [body.id, body]))
  const subById = new Map(SUB_AGENCIES.map((entry) => [entry.id, entry]))
  const lineageRecord = (id) => research.get(id)?.name ? research.get(id) : currentById.get(id) ?? subById.get(id) ?? { id, name: id }
  const stands = (established, ended) => {
    const from = startOf(established)
    const to = startOf(ended)
    return Boolean(from) && from <= day && (!to || to > day)
  }
  // A stated ministry is found among the year's by its name, or failing that by the one near name
  // that contains the other — "Energy, Mines" for "Energy, Mines and Petroleum Resources".
  const standingWords = standing.map((episode) => ({ id: episode.id, words: new Set(ministryKey(episode.name).split(' ')) }))
  const ministryNamed = (name) => {
    // Some bodies answered to the Premier directly, as President of the Executive Council.
    if (/\bpremier\b|president of the executive council/i.test(name)) return 'premier'
    const exact = standingByKey.get(ministryKey(name))
    if (exact) return exact
    const mine = new Set(ministryKey(name).split(' '))
    const near = standingWords.filter(({ words }) => [...words].every((word) => mine.has(word)) || [...mine].every((word) => words.has(word)))
    return near.length === 1 ? near[0].id : null
  }
  const statedPeriod = (record) => (record?.responsible ?? []).filter(([, from, to]) => stands(from ?? '1871', to)).at(-1) ?? null
  // Where no period covers the year, or the one that does names a ministry already gone (its end was
  // never found), the latest day in the year that a source shows the body under a standing ministry.
  // It speaks for that year alone and is never carried into the next.
  const observedMinistry = (record) => {
    const period = statedPeriod(record)
    if (period && ministryNamed(period[0])) return null
    return (record?.responsibleObserved ?? []).filter(([name, on]) => on.startsWith(String(year)) && ministryNamed(name)).at(-1) ?? null
  }
  const statedGroup = (record) => {
    const named = (observedMinistry(record) ?? statedPeriod(record))?.[0]
    return named ? ministryNamed(named) : null
  }
  // The present body a record is, or became.
  const presentOf = (record, seen = new Set()) => {
    if (!record || seen.has(record.id)) return null
    seen.add(record.id)
    if (currentById.has(record.id)) return currentById.get(record.id)
    // A body whose services passed to others, not amalgamated into one, is placed by where they went.
    if (!record.became && record.servicesPassedTo?.length) return presentOf(research.get(record.servicesPassedTo[0]) ?? currentById.get(record.servicesPassedTo[0]), seen)
    return presentOf(research.get(record.became), seen)
  }
  const inferredGroup = (body) => {
    const todaysMinistry = body?.responsibleMinistry ? previousMinistries.get(fold(body.responsibleMinistry)) : body?.group
    if (!todaysMinistry) return null
    return present ? todaysMinistry : forerunnerIn(todaysMinistry, year)?.id ?? null
  }
  const lineage = (id) => ({
    cameFrom: HISTORICAL_BODIES.filter((body) => body.became === id || (research.get(id)?.predecessors ?? []).includes(body.id)).map(({ id: from, name, established, ended, firstSeen }) => ({ id: from, name, established, ended, firstSeen: firstSeen?.[0] ?? null })),
    became: research.get(id)?.became ? (({ id: to, name, established, ended }) => ({ id: to, name, established, ended }))(lineageRecord(research.get(id).became)) : null,
    // Where its services went, when it was not amalgamated into one body.
    passedTo: (research.get(id)?.servicesPassedTo ?? []).map((to) => (({ id: at, name, established, ended }) => ({ id: at, name, established, ended }))(lineageRecord(to)))
  })
  const placed = new Set()
  const place = (body, record, { uncertain = false } = {}) => {
    const priorName = (observedMinistry(record) ?? statedPeriod(record))?.[0]
    const previousParent = previousMinistries.get(fold(priorName)) ?? previousMinistries.get(fold(body.responsibleMinistry))
    const transfer = transferFor(body.id, previousParent)
    const stated = transfer ? null : statedGroup(record)
    const sighting = stated ? observedMinistry(record) : null
    const period = stated && !sighting ? statedPeriod(record) : null
    // FNHA is governed by First Nations, not by a ministry: it is a partner, never a child.
    const partnerOnly = PARTNERS.some((partner) => partner.body === body.id)
    // A body drawn outside government answers to a ministry only where a source says so: it is never
    // placed under the ministry of the body its services passed to (the Western Canada Lottery
    // Foundation's to BCLC).
    const outside = Boolean(body.lane) && !transfer && !stated
    const group = partnerOnly || outside ? null : transfer?.id ?? stated ?? (present && currentById.has(body.id) ? inferredGroup(body) : inferredGroup(presentOf(record ?? body)))
    const family = lineage(body.id)
    const subjects = [body.id, ...family.cameFrom.map((entry) => entry.id), family.became?.id].filter(Boolean)
    const foundingName = record?.names?.find(([, from]) => from && from === record.established)?.[0] ?? record?.name
    const operating = operatingNameIn(body.id, year)
    const node = add({
      ...body,
      ...(transfer && { responsibleMinistry: standing.find((episode) => episode.id === transfer.id)?.name }),
      ...(operating ? { shortName: operating.name, operatingName: operating } : {}),
      group,
      inferredGroup: !present && Boolean(group) && !stated,
      // Known to have existed that year, with no ministry named for it in the sources. A body in a
      // lane of its own (outside government) is placed by what it is, not by a missing ministry.
      unattached: !group && body.ring === 'outer' && !partnerOnly && !body.lane,
      uncertain,
      present,
      events: eventsFor(subjects),
      relations: [...(record?.relations ?? []), ...family.cameFrom.flatMap((entry) => research.get(entry.id)?.relations ?? [])]
        .map(([relation, office, holder, from, to, source, locator]) => ({ relation, office, holder, from, to, source: historySource(source), locator })),
      staffing: staffingOf(body.id),
      ...family,
      evidence: [
        record?.source !== undefined && record?.source !== null
          ? claim(`${foundingName}${record.established ? `, from ${record.established}` : ''}${record.ended && record.establishedSource === undefined ? ` to ${record.ended}` : ''}`,
            historySource(record.establishedSource ?? record.source),
            record.establishedSource !== undefined && record.establishedLocator ? { note: `${record.establishedLocator}. ${meaningNote({ establishedMeaning: record.establishedMeaning }).note ?? ''}`.trim() } : meaningNote(record.establishedSource !== undefined ? { establishedMeaning: record.establishedMeaning } : record))
          : null,
        // A start with a source of its own: the end is claimed from the record's.
        record?.establishedSource !== undefined && record.ended
          ? claim(`Ended ${record.ended}`, historySource(record.source), meaningNote({ ended: record.ended, endedMeaning: record.endedMeaning }))
          : null,
        record?.lastSeen
          ? claim(`Last shown standing ${record.lastSeen[0]}${record.lastSeen[3] ? ` (${record.lastSeen[3]})` : ''}; ${record.endStatus === 'occurred_date_unknown' ? 'it ended later, on a day not found' : 'its later legal status is untraced'}`, historySource(record.lastSeen[1]), record.lastSeen[2] ? { note: record.lastSeen[2] } : {})
          : null,
        record?.operationalEnd
          ? claim(`Its operations passed elsewhere ${record.operationalEnd[0].length === 10 ? 'on' : 'in'} ${record.operationalEnd[0]}, which was not its legal end${record.operationalEnd[1] ? `: ${record.operationalEnd[1]}` : ''}`, historySource(record.operationalEnd[2]), record.operationalEnd[3] ? { note: record.operationalEnd[3] } : {})
          : null,
        ...(record?.names ?? []).filter(([, from]) => from).map(([name, from, , source, locator, bounds]) => claim(bounds?.after ? `Known as ${name} by ${from}; renamed on a day after ${bounds.after} that is not known` : `Known as ${name} from ${from}`, historySource(source), locator ? { note: locator } : {})),
        record?.firstSeen && !record.established
          ? claim(`Shown to exist by ${record.firstSeen[0]}; its start is unknown`, historySource(record.firstSeen[1]), record.firstSeen[2] ? { note: record.firstSeen[2] } : {})
          : null,
        transfer?.evidence,
        period ? claim(`Answered to the ${period[0]}${period[1] ? ` from ${period[1]}` : ''}${period[2] ? ` to ${period[2]}` : ''}`, historySource(period[3]), [period[4], period[5]].filter(Boolean).length ? { note: [period[4], period[5]].filter(Boolean).join('. ') } : {}) : null,
        sighting ? claim(`Answered to the ${sighting[0]} (observed ${sighting[1]})`, historySource(sighting[2]), [sighting[3], sighting[4]].filter(Boolean).length ? { note: [sighting[3], sighting[4]].filter(Boolean).join('. ') } : {}) : null,
        present && body.head?.person ? claim(`${body.head.person}, ${body.head.title}`, { title: body.name, url: body.officialUrl }, { checked: BODY_CHECKED }) : null,
        !present && body.head?.source ? claim(`${body.head.person}, ${body.head.title}`, body.head.source) : null
      ].filter(Boolean)
    })
    placed.add(body.id)
    if (group) link(group, node.id, 'responsible')
    // Officers of the Legislature and its committees are the Assembly's own appointments.
    if (body.kind === 'officer' || body.kind === 'committee') link(assembly.id, node.id, 'appoints')
    if (body.kind === 'central-agency' && !group) link(premierNode.id, node.id, 'responsible')
    return node
  }

  const OFFICES = new Set(Object.keys(OFFICE_HOLDERS))
  for (const body of CURRENT_BODIES) {
    const record = research.get(body.id)
    const established = record?.established ?? (body.established ? String(body.established) : null)
    // A body whose start no source gives is drawn before today only when asked, and marked uncertain.
    const undated = !established
    // A body with no start given, but a sourced period of answering to a ministry, is shown from that
    // period's start: a sighting, not a founding (FII's 2003 service-plan row is not its incorporation).
    const sighted = undated ? responsibilitySighting(record) : null
    if (!present && sighted && startOf(sighted) <= day) {
      place({ ...body, established: null, presence: 'seen', firstSeen: sighted, head: null, description: body.description ?? record?.description ?? null }, record)
      continue
    }
    if (!present && !stands(established, null) && !(includeUndated && undated)) continue
    if (!present && undated) {
      place({ ...body, established: null, head: null, description: body.description ?? null }, record, { uncertain: true })
      continue
    }
    // Before today, a head is whoever held the office that year, where the office's holders are known.
    const head = present ? body.head : OFFICES.has(body.id) ? officeHolderOn(body.id, day) : null
    place({ ...body, established, head: head ?? null, description: body.description ?? record?.description ?? null }, record)
  }

  const KIND = { 'crown-corporation': 'crown-corporation', agency: 'agency', tribunal: 'tribunal', 'health-authority': 'health-authority', independent: 'independent', committee: 'committee' }
  // What a body was called on the day: the period an order gave it, or its record's name.
  const nameOn = (record) => (record.names ?? []).find(([, from, to]) => (!from || startOf(from) <= day) && (!to || startOf(to) > day)) ?? null
  // Between the last day the old name is shown and the latest day of the rename, either name may be the
  // right one: the old name is drawn, and the rename's window said.
  const nameTransitionOn = (record) => {
    const next = (record.names ?? []).find(([, from, , , , bounds]) => bounds?.after && from && startOf(bounds.after) < day && startOf(from) > day)
    return next ? { name: next[0], after: next[5].after, by: next[1] } : null
  }
  // Private history and a later ownership observation can be dated views of one legal company.
  // Once the later view is evidenced, do not also draw its earlier view as an unconfirmed company.
  // A later view's untraced end still follows the ordinary includeUndated rule below.
  const identityFacets = new Map()
  for (const record of HISTORICAL_BODIES) {
    if (!record.identityFacetOf) continue
    const from = lifespanOf(record).from
    if (!from || startOf(from) > day) continue
    const held = identityFacets.get(record.identityFacetOf)
    if (!held || startOf(from) > startOf(held.from)) identityFacets.set(record.identityFacetOf, { id: record.id, from })
  }
  for (const record of HISTORICAL_BODIES) {
    if (placed.has(record.id) || record.current || !record.name) continue
    if (identityFacets.has(record.id) || (record.identityFacetOf && identityFacets.get(record.identityFacetOf)?.id !== record.id)) continue
    // A body whose start is unknown is drawn from the first day a source shows it, and says so. One
    // whose end is untraced is drawn as far as a source shows it standing; after that only on the
    // layer for bodies not confirmed that year, never as if it stood to today.
    const life = lifespanOf(record)
    const seenOn = life.fromKind === 'firstSeen' ? life.from : null
    let unconfirmed = false
    if (life.toKind === 'untraced' || life.toKind === 'occurred_date_unknown') {
      if (!life.from || startOf(life.from) > day) continue
      if (year > Number(String(life.lastSeen ?? life.from).slice(0, 4))) {
        if (!includeUndated) continue
        unconfirmed = true
      }
    } else if (!stands(life.from, record.ended)) continue
    const datedName = nameOn(record)
    place({
      id: record.id,
      kind: KIND[record.kind] ?? 'agency',
      // A committee of the Legislature (the Crown corporations committees, 1977-1985 and from 2001)
      // sits in the legislative sector beside the officers; every other body is the executive's.
      branch: record.kind === 'committee' ? 'legislative' : 'executive',
      ring: record.kind === 'committee' ? 'oversight' : 'outer',
      // Not an agent of the government, though the Province holds a stake in it or a lever on it (BC
      // Ferries since 2003): drawn apart from the ministries, in a lane of its own.
      ...(record.kind === 'independent' ? { lane: 'outside' } : {}),
      name: datedName?.[0] ?? record.name,
      ...(datedName && datedName[0] !== record.name ? { laterName: record.name, nameSince: datedName } : {}),
      ...(nameTransitionOn(record) ? { nameTransition: nameTransitionOn(record) } : {}),
      shortName: datedName?.[5]?.shortName ?? record.shortName,
      ...(record.identityFacetOf ? { identityFacetOf: record.identityFacetOf } : {}),
      ...(record.identityFacet ? { identityFacet: record.identityFacet } : {}),
      established: record.established,
      ended: record.ended,
      // Whoever held its office that year, where the holders are recorded (the Liquor Control
      // Board's sole commissioners, 1932-1969).
      head: OFFICES.has(record.id) ? officeHolderOn(record.id, day) : null,
      description: record.description,
      historical: true,
      ...(seenOn ? { presence: 'seen', firstSeen: seenOn } : {}),
      ...(record.endStatus ? { endStatus: record.endStatus, lastSeen: record.lastSeen?.[0] ?? null } : {}),
      // Shown that year by a source, but before its last day: documented during the year, not at its end.
      ...(life.lastSeen && Number(life.lastSeen.slice(0, 4)) === year && startOf(life.lastSeen) < day ? { observedDuringYear: true } : {}),
      ...(record.operationalEnd ? { operationalEnd: record.operationalEnd[0] } : {})
    }, record, { uncertain: unconfirmed })
  }

  // The Merit Commissioner, an officer of the Legislature from 2001 until the office was folded
  // into the Public Service Agency on 30 June 2026.
  if (stands('2001', '2026-06-30')) {
    place({
      id: 'merit-commissioner',
      kind: 'officer',
      branch: 'legislative',
      ring: 'oversight',
      name: 'Merit Commissioner',
      established: '2001',
      ended: '2026-06-30',
      head: officeHolderOn('merit-commissioner', day, 'Merit Commissioner'),
      description: 'Monitored whether appointments in the BC Public Service were made on merit, reporting to the Legislative Assembly. Abolished by the Budget Measures Implementation Act, 2026; its reviews passed to the head of the BC Public Service Agency.',
      historical: true
    }, null)
  }

  // Sub-agencies, as dots beyond their parent: today's, and in earlier years those known to have
  // begun by then and not yet ended (an end is exclusive: the day a successor began).
  //
  // Where it sat is taken from a source where one states it for the year. An observation — a
  // source that shows it under a parent on one day — places it only in that year: it is not a
  // period. Failing both, a body is placed beside its present parent, or that ministry's
  // forerunner, and says the placement is inferred — unless the review has dated its parent and
  // the year falls outside that, when the placement is unknown. A body known to stand with no
  // parent to place it under is drawn apart, in the lane for bodies with no ministry established.
  const drawn = new Map(nodes.map((node) => [node.id, node]))
  // A ministry of exactly that name, then a body of exactly that name, and only then a ministry
  // whose name is near it — "Provincial Health Services Authority" is not the Ministry of Health
  // Services.
  const nodeNamed = (name) => {
    const exact = standingByKey.get(ministryKey(name))
    if (exact) return exact
    const wanted = fold(name)
    const body = nodes.find((node) => node.kind !== 'ministry' && (fold(node.name) === wanted || (node.shortName && fold(node.shortName) === wanted)))
    return body?.id ?? ministryNamed(name)
  }
  const yearOf = (value) => Number(String(value).slice(0, 4))
  const observedIn = (row) => row.coverage === 'observation_only' && row.observedOn && yearOf(row.observedOn) === year
  // The latest period standing on the day (see periodsOf).
  const periodOn = (rows) => periodsOf(rows).filter((row) => stands(row.from, row.until)).at(-1) ?? null
  const brief = (entry) => entry && ({ id: entry.id, name: entry.name, established: entry.established, ended: entry.ended ?? null })
  const SUB_AS_BODY = { tribunal: 'tribunal', board: 'agency', subsidiary: 'crown-corporation' }
  const claimOf = (label, dated, extra = {}) => dated
    ? claim(`${label} ${dated.date}${dated.meaning ? ` (${dated.meaning})` : ''}`,
      historySource(dated.source), { ...(dated.locator ? { note: dated.locator } : {}), ...(dated.checked ? { checked: dated.checked } : {}), ...extra })
    : null

  for (const entry of SUB_AGENCIES) {
    if (entry.ended && startOf(entry.ended) <= day) continue
    // Three states before today. Dated: a source gives a start by the year. Seen: no start is known,
    // but a source shows it by the year (a budget naming it, say) — known to exist, start unknown.
    // Unconfirmed: nothing either way, drawn faint when asked, since no evidence is not absence.
    // Only a start after the year rules a body out.
    const undated = !entry.established
    const seenOn = undated && entry.firstObservedClaim?.date ? startOf(entry.firstObservedClaim.date) : null
    const presence = present || (entry.established && stands(entry.established, null)) ? 'dated' : seenOn && seenOn <= day ? 'seen' : 'unconfirmed'
    if (presence === 'unconfirmed' && !(includeUndated && undated)) continue
    // Ended on a day no source gives (or its end is untraced): drawn to the year a source last shows
    // it, then only when asked for undated bodies, and faintly — not as still standing today.
    const lastYear = entry.endStatus && entry.lastObservedClaim?.date ? Number(String(entry.lastObservedClaim.date).slice(0, 4)) : null
    const pastLastSeen = Boolean(entry.endStatus) && (present || (lastYear !== null && year > lastYear))
    if (pastLastSeen && !includeUndated) continue

    // Where it sat in the year.
    const statedRow = periodOn(entry.parents) ?? (entry.parents ?? []).find(observedIn) ?? null
    // A stated ministry is the one of that name when the period begins, and holds only while that
    // ministry stands: a source that names the Department of Lands does not name what it became.
    // A body named exactly (an authority, a Crown) is that body.
    const statedBody = statedRow ? nodes.find((node) => node.kind !== 'ministry' && fold(node.name) === fold(statedRow.name))?.id ?? null : null
    const statedAt = statedRow && !statedBody && statedRow.coverage !== 'observation_only' ? ministryAt(statedRow.name, yearOf(statedRow.from)) : null
    const statedId = statedBody ?? (statedAt ? (drawn.has(statedAt) ? statedAt : null) : statedRow ? nodeNamed(statedRow.name) : null)
    const datedParents = (entry.parents ?? []).some((row) => row.coverage !== 'observation_only' && row.from)
    let parentId = null
    let placement = null
    const transfer = transferFor(entry.id, entry.parent)
    if (transfer) {
      parentId = transfer.id
      placement = 'transfer'
    } else if (statedId && drawn.has(statedId)) {
      parentId = statedId
      placement = 'stated'
    } else if (present && entry.parent && drawn.has(entry.parent)) {
      parentId = entry.parent
      placement = 'today'
    } else if (!present && !datedParents && entry.parent) {
      parentId = drawn.has(entry.parent) ? entry.parent
        : MINISTRY_EPISODES.some((episode) => episode.id === entry.parent) ? forerunnerIn(entry.parent, year)?.id ?? null : null
      placement = 'inferred'
    }
    const parent = parentId ? drawn.get(parentId) : null
    // The chart anchor is a layout choice, not an ownership or accountability edge.
    const joint = entry.jointOwnership
    const ownershipShown = joint && (present || yearOf(joint.observedOn) === year || (joint.from && joint.from <= day))
    // An unconfirmed body is shown only beside a parent: with nothing to say it stood, it cannot stand apart.
    if ((!parent || !parent.branch) && (presence === 'unconfirmed' || pastLastSeen)) continue

    // What it was called in the year: a dated name, or one observed in this very year.
    const nameRow = present ? null : periodOn(entry.names) ?? (entry.names ?? []).find(observedIn) ?? null
    const name = nameRow?.name ?? entry.name
    const renamed = name !== entry.name

    const successors = (entry.relations ?? []).filter((relation) => relation.type === 'replaced_by' || relation.type === 'merged_into')
    const cameFrom = [
      ...HISTORICAL_BODIES.filter((other) => other.became === entry.id || (other.servicesPassedTo ?? []).includes(entry.id)),
      ...SUB_AGENCIES.filter((other) => (other.relations ?? []).some((relation) => relation.body === entry.id && (relation.type === 'replaced_by' || relation.type === 'merged_into'))),
      ...(entry.relations ?? []).filter((relation) => relation.type === 'formed_from').map((relation) => subById.get(relation.body))
    ].filter(Boolean).filter((other, index, list) => list.findIndex((item) => item.id === other.id) === index)

    const reconcile = entry.status === 'requires_reconciliation'
    const decided = (field) => (entry.decisions ?? []).find((decision) => decision.field === field)
    const decisionNote = (field) => decided(field) ? { note: `Decided ${decided(field).decided}: ${decided(field).reason}` } : {}
    const commissioner = entry.id === 'sub-bc-ferry-commission'
    const placementLabel = commissioner ? 'In the administrative portfolio of' : statedRow?.relation === 'subsidiary_of' ? 'A subsidiary of' : 'Part of'
    const evidence = [
      transfer?.evidence,
      commissioner && present ? claim('The Attorney General’s service plan lists the independent BC Ferry Commission in its portfolio.',
        { title: 'Ministry of Attorney General, 2026/27–2028/29 Service Plan, p. 11', url: 'https://bcbudget.gov.bc.ca/2026/sp/pdf/ministry/ag.pdf#page=11' }) : null,
      claimOf('Began', entry.establishedClaim, decisionNote('established')),
      !entry.establishedClaim && entry.established
        ? claim(`${entry.name}, from ${entry.established}`, joint?.from === entry.established ? { title: 'Columbia Power statement of financial information', url: joint.source } : historySource(entry.establishedSource ?? entry.source), reconcile ? { note: 'Collected, not confirmed: the review left this start unresolved.' } : {})
        : null,
      claimOf('First seen', entry.firstObservedClaim),
      claimOf('Last seen', entry.lastObservedClaim, { note: entry.endStatus === 'untraced' ? 'Its end is not traced.' : 'It has ended; the day is not known.' }),
      claimOf('Ended', entry.endedClaim, decided('ended') ? decisionNote('ended') : { note: 'An exclusive end: it stood until that day.' }),
      nameRow && renamed ? claim(`Known as ${name}${nameRow.coverage === 'observation_only' ? ` in ${nameRow.observedOn}` : ` from ${nameRow.from ?? '?'}${nameRow.to ? ` to ${nameRow.to}` : ''}`}`, historySource(nameRow.source), nameRow.locator ? { note: nameRow.locator } : {}) : null,
      placement === 'stated'
        ? claim(`${placementLabel} ${statedRow.name}${statedRow.coverage === 'observation_only' ? ` (observed ${statedRow.observedOn})` : statedRow.from ? ` from ${statedRow.from}` : ''}`, historySource(statedRow.source), statedRow.locator ? { note: statedRow.locator } : {})
        : placement === 'today' && !joint ? claim(commissioner ? `${entry.name}, in the administrative portfolio of the ${parent.name}` : `${entry.name}, part of the ${parent.name}`, historySource(entry.source), { checked: BODY_CHECKED }) : null,
      ownershipShown ? claim(`Joint ownership: ${joint.shares.map((row) => `${row.name} ${row.percent}%`).join('; ')}`, { title: 'Columbia Power statement of financial information', url: joint.source }, { note: `${joint.locator}; ${joint.from ? `effective ${joint.from}; ` : ''}observed ${joint.observedOn}. Equal board representation; decisions require unanimity.` }) : null,
      ...(ownershipShown ? joint.shares.filter((row) => row.directHolder && (present || !row.holderObservedOn || yearOf(row.holderObservedOn) === year)).map((row) => claim(`Direct shareholder for ${row.name}: ${row.directHolder}`, { title: 'Shareholder financial statements', url: row.holderSource }, { note: row.holderLocator })) : []),
      ownershipShown && (present || year === 2025) ? claim('Columbia Power manages the shared generating assets under shareholder agreements and contracts; management is separate from ownership.', { title: 'Columbia Power asset management policy', url: 'https://columbiapower.org/wp-content/uploads/2025/05/2025_Asset-Management-Policy_FINAL.pdf' }, { note: 'Policy dated March 10, 2025.' }) : null,
      ownershipShown && joint.previousArrangement ? claim(`Before ${joint.previousArrangement.until}: ${joint.previousArrangement.name} had a different ownership structure (${joint.previousArrangement.shares.map((row) => `${row.name} ${row.percent}%`).join('; ')}).`, { title: 'Columbia Power statement of financial information', url: joint.source }, { note: joint.locator }) : null,
      entry.legalBasis ? claim(entry.legalBasis.citation, historySource(entry.legalBasis.source), entry.legalBasis.locator ? { note: entry.legalBasis.locator } : {}) : null
    ].filter(Boolean)

    const common = {
      ...entry,
      name,
      ...(renamed ? { shortName: undefined, laterName: entry.name } : {}),
      subType: entry.type,
      inferredParent: !joint && placement === 'inferred' && Boolean(parent),
      jointOwnership: ownershipShown ? joint : null,
      parentToday: transfer?.id ?? entry.parent ?? null,
      // Not shown by any source to exist by this year.
      uncertain: presence === 'unconfirmed' || pastLastSeen,
      presence,
      firstSeen: presence === 'seen' ? String(entry.firstObservedClaim.date) : null,
      reconcile,
      present,
      events: eventsFor([entry.id, ...cameFrom.map((other) => other.id)]),
      // Succession is shown as what it came from and became; `relations` is for typed
      // responsibility relations, which the review did not record for sub-agencies.
      relations: [],
      succession: entry.relations ?? [],
      cameFrom: cameFrom.map(brief),
      became: successors.length ? brief(subById.get(successors[0].body)) : null,
      evidence
    }

    if (parent && parent.branch) {
      const node = add({
        ...common, kind: 'sub', ring: 'sub', branch: parent.branch,
        ...(entry.type === 'subsidiary' && !joint && parent.lane === 'outside' && { lane: parent.lane }),
        parent: parent.id, parentName: parent.shortName ?? parent.name
      })
      // A subsidiary is owned, which a source can show without showing who answers for it: drawn as
      // ownership, and not a step on the path to the people.
      if (commissioner) link(parent.id, node.id, 'portfolio')
      else if (!joint) link(parent.id, node.id, placement === 'stated' && statedRow.relation === 'subsidiary_of' ? 'owned' : 'part')
      if (ownershipShown) {
        for (const row of joint.shares) {
          if (drawn.has(row.owner)) link(row.owner, node.id, 'owned', { percent: row.percent, indirect: Boolean(row.directHolder && row.directHolder !== row.name) })
        }
      }
    } else {
      // Known to stand, under nothing a source names for the year.
      add({ ...common, kind: SUB_AS_BODY[entry.type] ?? 'agency', ring: 'outer', branch: 'executive', parent: null, group: null, unattached: true, unplacedSub: true })
    }
  }

  // Local bodies: corporations under provincial statute with boards and electors of their own (a
  // regional district's directors, a hospital improvement district's landowning electors), in a
  // lane of their own and under no ministry, when asked. Their lives read as every other body's.
  if (includeLocal) {
    for (const record of LOCAL_BODIES) {
      const life = lifespanOf(record)
      let unconfirmed = false
      if (life.toKind === 'untraced') {
        if (!life.from || startOf(life.from) > day) continue
        if (year > Number(String(life.lastSeen ?? life.from).slice(0, 4))) {
          if (!includeUndated) continue
          unconfirmed = true
        }
      } else if (!stands(life.from, record.ended)) continue
      const nameRow = (record.names ?? []).find(([, from, to]) => (!from || startOf(from) <= day) && (!to || startOf(to) > day))
      const foundingName = record.names?.find(([, from]) => from === record.established)?.[0] ?? record.name
      const governance = (record.governance ?? []).filter(([from]) => startOf(from) <= day).at(-1) ?? null
      add({
        id: record.id,
        kind: record.kind,
        branch: 'executive',
        ring: 'outer',
        lane: 'local',
        group: null,
        local: true,
        name: nameRow?.[0] ?? record.name,
        established: record.established,
        ended: record.ended,
        ...(record.endStatus ? { endStatus: record.endStatus, lastSeen: record.lastSeen?.[0] ?? null } : {}),
        description: record.description,
        governance,
        uncertain: unconfirmed,
        present,
        events: eventsFor([record.id]),
        evidence: [
          claim(`Incorporated as ${foundingName} on ${formatDate(record.established)}`, historySource(record.source), meaningNote({ establishedMeaning: record.establishedMeaning })),
          record.ended && record.endedSource !== undefined ? claim(`Ended ${formatDate(record.ended)}`, historySource(record.endedSource), meaningNote({ ended: record.ended, endedMeaning: record.endedMeaning })) : null,
          record.lastSeen ? claim(`Last confirmed on ${formatDate(record.lastSeen[0])}. ${record.lastSeen[3] ? datesInText(record.lastSeen[3]) + ' ' : ''}Its later legal status is untraced.`, historySource(record.lastSeen[1]), record.lastSeen[2] ? { note: record.lastSeen[2] } : {}) : null,
          ...(record.governance ?? []).map(([from, rule, source, locator]) => claim(`From ${formatDate(from)} · ${datesInText(rule)}`, historySource(source), locator ? { note: locator } : {})),
          ...hospitalTransfersFor(record.id).filter((row) => row.direction === 'To').map((row) =>
            claim(transferClaim(row), historySource(row.source), row.locator ? { note: row.locator } : {}))
        ].filter(Boolean)
      })
    }
  }

  // Partnerships: bodies that work with a ministry without answering to it.
  for (const partner of PARTNERS) {
    if (!stands(partner.from, null) || !drawn.has(partner.body)) continue
    const ministry = standing.find((episode) => fold(episode.name) === fold(partner.ministry))
    if (ministry) link(ministry.id, partner.body, 'partner')
  }

  // Relationships that are not accountability (bodyLinks.js): voting control, shares, regulation,
  // contracts. Each body carries every link it is party to, standing in the year or not; a link that
  // stands, between two bodies on the diagram, of a type that is drawn, is also a line.
  const byNode = new Map(nodes.map((node) => [node.id, node]))
  const nodeOfParty = (party) => (party === PROVINCE ? PROVINCE_NODE : typeof party === 'string' ? party : null)
  const partyName = (party) => {
    if (party === PROVINCE) return PROVINCE_NAME
    if (typeof party !== 'string') return party.name
    const node = byNode.get(party)
    return node?.shortName ?? node?.name ?? atlasName(party)
  }
  const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1)
  const lines = new Map()
  for (const link of BODY_LINKS) {
    const type = LINK_TYPES[link.type]
    if (!type) continue
    const standing = linkStands(link, year, day)
    const ends = [link.from, link.to].map(nodeOfParty)
    const ministry = standing ? link.representedBy?.find((id) => byNode.has(id)) : null
    const forward = ministry ? 'Administers the Province’s contract with' : type.forward
    const reverse = ministry ? 'Under contract to the Province through the' : type.reverse
    const shared = {
      id: link.id,
      type: link.type,
      standing,
      years: ministry ? `contract since ${yearOf(link.start)}` : linkYears(link),
      start: link.start ?? null,
      startMeaning: link.startMeaning ?? null,
      end: link.end ?? null,
      endMeaning: link.endMeaning ?? null,
      lastSeen: link.lastSeen ?? null,
      observed: link.observed ?? [],
      terms: link.terms,
      note: link.note,
      drawnAs: type.edge,
      evidence: link.evidence.map((item) => ({ ...item, source: item.source === null ? null : { url: HISTORY_SOURCES[item.source], title: item.title } }))
    }
    if (ministry) {
      const province = byNode.get(ends[0])
      ;(province.links ??= []).push({ ...shared, asProvince: true, label: type.forward,
        other: { id: ends[1], name: partyName(link.to), drawn: byNode.has(ends[1]) } })
      ends[0] = ministry
    }
    ends.forEach((id, index) => {
      const node = id && byNode.get(id)
      if (!node) return
      const other = index === 0 ? link.to : ministry ?? link.from
      const otherId = nodeOfParty(other)
      ;(node.links ??= []).push({
        ...shared,
        label: index === 0 ? forward : reverse,
        // The Province's own links are read as the Province's, not the Lieutenant Governor's.
        asProvince: !ministry && (index === 0 ? link.from : link.to) === PROVINCE,
        other: { id: otherId, name: partyName(other), drawn: Boolean(otherId && byNode.has(otherId)) }
      })
    })
    if (!standing || !type.edge || !ends.every((id) => id && byNode.has(id))) continue
    const key = `${ends[0]}|${ends[1]}|${type.edge}`
    const title = `${sentence(partyName(ministry ?? link.from))} ${forward.toLowerCase()} ${partyName(link.to)}`
    const line = lines.get(key)
    if (line) line.title = `${line.title}; ${title.charAt(0).toLowerCase()}${title.slice(1)}`
    else lines.set(key, { from: ends[0], to: ends[1], kind: type.edge, link: link.id, title, forward, reverse })
  }
  for (const line of lines.values()) edges.push(line)

  // What kind of Crown corporation each is, from the year the Budget's list is for (crownCategories.js).
  for (const node of nodes) {
    const category = crownCategoryOf(node, year)
    if (!category) continue
    node.crownCategory = category
    const { list } = CROWN_CATEGORY_SOURCES
    node.evidence = [...(node.evidence ?? []), claim(
      category === 'commercial' ? `A commercial Crown corporation in Budget 2025’s fiscal plan` : `Not among the commercial Crown corporations in Budget 2025’s fiscal plan, so a service delivery Crown corporation`,
      { url: list.url, title: list.title }, { note: list.locator, checked: list.checked })]
  }

  return { year, day, present, premier, lieutenantGovernor, election, dissolved, nodes, edges }
}

export { PEOPLE_ID }

// Which way a body answers upwards, most direct first. The Premier holds office on the Assembly's
// confidence and is appointed by the Lieutenant Governor: the path to the people runs through the
// Assembly, which they elect. Partnership, funding and the rest are not a line of accountability.
const ACCOUNTABLE = ['part', 'responsible', 'confidence', 'appoints', 'elects']

/**
 * How a body answers to the people in the year shown, along the lines the diagram draws.
 *
 * Every route is kept, as a reader of the diagram would want to see it: the main route, step by
 * step from the body to the people (`route: 'main'`), and beside any step the other lines into the
 * same body (`route: 'also'`) — the Lieutenant Governor's appointment of the Premier beside the
 * Assembly's confidence. An `also` line is not followed further unless it too reaches the people.
 * Empty when no route reaches the people: a court, the Crown, a partner such as FNHA, or a body no
 * source places under a ministry.
 * @returns {{from: string, to: string, kind: string, route: 'main'|'also', inferred: boolean, seats?: number}[]}
 */
export const pathToPeople = (government, id) => {
  const byId = new Map(government.nodes.map((node) => [node.id, node]))
  const incoming = (at) => government.edges.filter((edge) => edge.to === at && ACCOUNTABLE.includes(edge.kind))
  const rank = (edge) => ACCOUNTABLE.indexOf(edge.kind)
  const steps = []
  const seen = new Set([id])
  let at = id
  while (at && at !== PEOPLE_ID) {
    const lines = incoming(at).sort((a, b) => rank(a) - rank(b))
    const edge = lines[0]
    if (!edge || seen.has(edge.from)) return []
    const node = byId.get(at)
    const inferred = Boolean(node?.inferredGroup || node?.inferredParent)
    steps.push({ ...edge, route: 'main', inferred })
    for (const other of lines.slice(1)) steps.push({ ...other, route: 'also', inferred: false })
    seen.add(edge.from)
    at = edge.from
  }
  return steps
}

/**
 * A body's whole life, whatever year is shown: when it stood, as precisely as known, and every
 * dated event about it. What the timeline draws for the body chosen, so its history can be seen
 * and stepped through even from a year it did not exist in.
 * @returns {{id: string, name: string|null, from: string|null, to: string|null, events: object[]}|null}
 */
export const lifeOf = (id) => {
  if (!id) return null
  const episode = MINISTRY_EPISODES.find((entry) => entry.id === id)
  const sub = SUB_AGENCIES.find((entry) => entry.id === id)
  const body = HISTORICAL_BODIES.find((entry) => entry.id === id && entry.name) ?? LOCAL_BODIES.find((entry) => entry.id === id)
  const current = CURRENT_BODIES.find((entry) => entry.id === id)
  const events = eventsFor([id])
  // `from` is a start a source gives; `firstSeen` the earliest sighting where none does. `toKind` says
  // what the end is (see lifespanOf): only an `open` life runs on to today.
  const record = episode
    ? { name: episode.name, from: String(episode.from), to: episode.to ? String(episode.to) : null, toKind: episode.to ? 'ended' : 'open' }
    : sub ? { name: sub.name, from: sub.established ?? null, firstSeen: sub.established ? null : sub.firstObservedClaim?.date ? String(sub.firstObservedClaim.date) : null, to: sub.ended ?? null, toKind: sub.ended ? 'ended' : 'open' }
      : body ? (() => {
        const life = lifespanOf(body)
        return { name: body.name, from: body.established ?? null, firstSeen: life.fromKind === 'firstSeen' ? life.from : null, to: life.to, toKind: life.toKind, lastSeen: life.lastSeen, operationalEnd: life.operationalEnd }
      })()
        : current ? { name: current.name, from: current.established ? String(current.established) : null, firstSeen: current.established ? null : responsibilitySighting(HISTORICAL_BODIES.find((entry) => entry.id === id)), to: null, toKind: 'open' }
          : null
  if (!record && !events.length) return null
  return { id, name: record?.name ?? null, from: record?.from ?? null, firstSeen: record?.firstSeen ?? null, to: record?.to ?? null, toKind: record?.toKind ?? 'open', lastSeen: record?.lastSeen ?? null, operationalEnd: record?.operationalEnd ?? null, events }
}
