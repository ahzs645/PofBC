// Dated events, read at the precision their sources give.
//
// Every event keeps the precision its source gave it. A year stays a year — "1957", never 1 January
// 1957 — so it is shown as a year, counted in its year, and never placed on a day it was not
// recorded on. Scheduled events (the 2026 election's milestones) are kept apart from past ones:
// before their day they are shown as scheduled, and nothing is inferred from them.

import { EVENTS, EVENT_SOURCES } from './eventsData.js'

export { EVENTS, EVENT_SOURCES }

/** What each type of event is called, and which kind of change it is. */
export const EVENT_TYPES = {
  function_milestone: { label: 'Origin of the function', kind: 'origin' },
  retrospective_origin_claim: { label: 'Origin, as the body traces it', kind: 'origin' },
  operational_origin: { label: 'Began operating', kind: 'origin' },
  organizational_milestone: { label: 'Organizational change', kind: 'structure' },
  established: { label: 'Established', kind: 'structure' },
  legal_establishment: { label: 'Established in law', kind: 'structure' },
  legal_identity_attested: { label: 'Legal identity recorded', kind: 'law' },
  ownership_observed: { label: 'Ownership recorded', kind: 'relationship' },
  transfer_authorized: { label: 'Transfer authorized', kind: 'relationship' },
  dissolved: { label: 'Dissolved', kind: 'structure' },
  ended: { label: 'Ended', kind: 'structure' },
  replaced: { label: 'Replaced', kind: 'structure' },
  continued: { label: 'Continued under a new name', kind: 'name' },
  renamed: { label: 'Renamed', kind: 'name' },
  operations_transferred: { label: 'Operations transferred', kind: 'relationship' },
  reported_end: { label: 'End, as a compilation reports it', kind: 'structure' },
  merged: { label: 'Merged', kind: 'structure' },
  split: { label: 'Split', kind: 'structure' },
  legal_name_change: { label: 'Legal name changed', kind: 'name' },
  operating_name_change: { label: 'Operating name adopted', kind: 'name' },
  name_change: { label: 'Renamed', kind: 'name' },
  logo_change: { label: 'New logo', kind: 'identity' },
  identity_change: { label: 'New identity', kind: 'identity' },
  executive_appointment: { label: 'Chief executive appointed', kind: 'people' },
  commission_issued: { label: 'Commission issued', kind: 'people' },
  sworn_into_office: { label: 'Sworn into office', kind: 'people' },
  funding_announced: { label: 'Funding announced', kind: 'relationship' },
  agreement_signed: { label: 'Agreement signed', kind: 'relationship' },
  functions_transferred: { label: 'Functions transferred', kind: 'relationship' },
  election_called: { label: 'Election called', kind: 'election' },
  nominations_close: { label: 'Nominations close', kind: 'election' },
  advance_voting: { label: 'Advance voting', kind: 'election' },
  final_voting_day: { label: 'Final Voting Day', kind: 'election' },
  final_count: { label: 'Final count', kind: 'election' },
  return_day: { label: 'Return Day', kind: 'election' },
  general_election_period: { label: 'General election', kind: 'election' },
  electoral_system_context: { label: 'Electoral history', kind: 'election' },
  policy_investigation: { label: 'Policy investigation', kind: 'policy' },
  policy_announced: { label: 'Policy announced', kind: 'policy' },
  site_provided: { label: 'Site provided', kind: 'relationship' },
  operational_milestone: { label: 'Operational milestone', kind: 'origin' },
  logo_observed: { label: 'Logo seen', kind: 'identity' },
  identity_observed: { label: 'Identity seen', kind: 'identity' },
  symbol_adopted: { label: 'Symbol adopted', kind: 'symbol' },
  symbol_granted: { label: 'Symbol granted', kind: 'symbol' },
  // Inquiries into a body: by a Royal Commission, a committee of the Legislature, the Auditor
  // General or a policy review. Named explicitly, since "commission" would otherwise read as people.
  royal_commission: { label: 'Royal Commission', kind: 'inquiry' },
  royal_commission_appointed: { label: 'Royal Commission appointed', kind: 'inquiry' },
  legislative_inquiry: { label: 'Legislative committee inquiry', kind: 'inquiry' },
  inquiry_reported: { label: 'Inquiry reported', kind: 'inquiry' },
  audit_report: { label: 'Auditor General reported', kind: 'inquiry' },
  policy_review: { label: 'Policy review', kind: 'inquiry' },
  regulatory_hearing: { label: 'Regulatory hearing', kind: 'inquiry' },
  regulatory_decision: { label: 'Regulatory decision', kind: 'inquiry' },
  // What happened to a body in its work: strikes, accidents, rates, its fleet and plant.
  labour_dispute: { label: 'Labour dispute', kind: 'operations' },
  labour_agreement: { label: 'Labour agreement', kind: 'operations' },
  incident: { label: 'Incident', kind: 'operations' },
  rate_change: { label: 'Rates changed', kind: 'operations' },
  rate_freeze: { label: 'Rates frozen', kind: 'operations' },
  workforce_change: { label: 'Workforce change', kind: 'operations' },
  fleet_addition: { label: 'Fleet addition', kind: 'operations' },
  infrastructure_completed: { label: 'Infrastructure completed', kind: 'operations' },
  operational_restriction: { label: 'Operations restricted', kind: 'operations' },
  program_ended: { label: 'Program ended', kind: 'operations' },
  // Its dealings with others: what it sold, and the contracts it let.
  asset_sale: { label: 'Assets sold', kind: 'relationship' },
  asset_sale_announced: { label: 'Sale announced', kind: 'relationship' },
  contract_awarded: { label: 'Contract awarded', kind: 'relationship' },
  agreement_announced: { label: 'Agreement announced', kind: 'relationship' },
  agreement_ratified: { label: 'Agreement ratified', kind: 'relationship' },
  membership_ended: { label: 'Membership ended', kind: 'relationship' },
  private_service_context: { label: 'Private service (context)', kind: 'origin' },
  court_decision: { label: 'Court decision', kind: 'law' },
  referendum: { label: 'Referendum', kind: 'policy' },
  policy_change: { label: 'Policy changed', kind: 'policy' },
  mandate_change: { label: 'Mandate changed', kind: 'structure' }
}

/**
 * The research uses a richer vocabulary than the table above — "enabling_statute_assented",
 * "name_first_observed", "executive_departure" — so a type the table does not name is sorted by what
 * its name says, and labelled in plain words.
 */
const KIND_BY_NAME = [
  [/origin|operational_start|service_launch|program_launch|function_added/, 'origin'],
  [/name|retitled/, 'name'],
  [/logo|identity/, 'identity'],
  [/executive|appoint|sworn|commission|attested/, 'people'],
  [/policy|strategy/, 'policy'],
  [/statute|legislation|legal_basis|legal_instrument|act_/, 'law'],
  [/transfer|placement|grouping|partner|agreement|acquisition|jurisdiction/, 'relationship'],
  [/establish|reorgani|amalgamation|merger|succession|governance|status|dissol|repeal|headquarters/, 'structure'],
  [/election|voting|nomination|writ|return_day|count/, 'election']
]

const plain = (type) => {
  const text = type.replace(/_/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export const typeOf = (event) => EVENT_TYPES[event.type] ??
  { label: plain(event.type), kind: KIND_BY_NAME.find(([pattern]) => pattern.test(event.type))?.[1] ?? 'other' }

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const part = (value) => {
  const [year, month, day] = String(value).split('-').map(Number)
  return { year, month: month || null, day: day || null }
}

const one = (value) => {
  const { year, month, day } = part(value)
  if (day) return `${day} ${MONTHS[month - 1]} ${year}`
  if (month) return `${MONTHS[month - 1]} ${year}`
  return String(year)
}

/** A date as precisely as it is known, and no more precisely: "1957", "March 1911", "16–21 October 2026". */
export const formatEventDate = ({ start, end }) => {
  if (!end) return one(start)
  const a = part(start)
  const b = part(end)
  if (a.year === b.year && a.month && a.month === b.month && a.day && b.day) return `${a.day}–${b.day} ${MONTHS[a.month - 1]} ${a.year}`
  if (a.year === b.year && a.month && b.month && !a.day && !b.day) return `${MONTHS[a.month - 1]}–${MONTHS[b.month - 1]} ${a.year}`
  return `${one(start)} – ${one(end)}`
}

export const yearOfEvent = (event) => part(event.date.start).year

/** Whether a scheduled event is still ahead on `day`; a past event never is. */
export const isAhead = (event, day) => event.status !== 'source_reported_past' && String(event.date.start) > day

/**
 * Whether the sources disagree about this event. Kept apart from its status: an event can be in the
 * past and still have competing dates. Two assertions under one ID that disagree are marked by the
 * collector; a claim the research itself records as disputed carries certainty "conflicting".
 */
export const isConflicting = (event) => event.status === 'conflicting' || event.certainty === 'conflicting' || Boolean(event.conflictGroup)

// Where each subject's events are in EVENTS, as its subject or among its related bodies. The
// diagram asks for every body's events each time a year is opened, and reading the whole list for
// each of them was most of that work.
let positions = null
const positionsOf = (subject) => {
  if (!positions) {
    positions = new Map()
    EVENTS.forEach((event, at) => {
      for (const id of new Set([event.subject, ...(event.related ?? [])])) {
        if (!positions.has(id)) positions.set(id, [])
        positions.get(id).push(at)
      }
    })
  }
  return positions.get(subject) ?? []
}

/** Events about any of these subjects, oldest first. */
export const eventsFor = (subjects) => {
  const wanted = [...new Set(subjects)]
  if (wanted.length === 1) return positionsOf(wanted[0]).map((at) => EVENTS[at])
  const found = new Set(wanted.flatMap(positionsOf))
  return [...found].sort((a, b) => a - b).map((at) => EVENTS[at])
}

/** Events that fall in `year` — a range counts in every year it touches. */
export const eventsInYear = (year) => EVENTS.filter((event) => {
  const from = part(event.date.start).year
  const to = event.date.end ? part(event.date.end).year : from
  return from <= year && year <= to
})

/**
 * Names a body has been known by other than its own — a legal name kept while it operated under
 * another. Kept as uses of a name, not as new bodies: WorkSafeBC is the Workers' Compensation Board.
 */
export const NAME_USES = [
  {
    subject: 'workers-compensation-board',
    name: 'WorkSafeBC',
    use: 'operating',
    from: '2005',
    note: 'Operating name since 2005; the legal name remains Workers’ Compensation Board.',
    event: 'pkg:worksafebc-name-2005'
  }
]

/** The operating name a body used in `year`, if it used one other than its own. */
export const operatingNameIn = (subject, year) => NAME_USES
  .filter((use) => use.subject === subject && part(use.from).year <= year && (!use.to || part(use.to).year > year))
  .at(-1) ?? null

/**
 * An election's stages on `day`: each milestone, whether it has passed, and which is next. Nothing
 * past the milestones is inferred — no results before they are published, no cabinet change on
 * voting day.
 */
export const electionStages = (day, subject = 'legislative-assembly', year = 2026) => {
  const stages = EVENTS
    .filter((event) => event.subject === subject && typeOf(event).kind === 'election' && yearOfEvent(event) === year)
    .map((event) => ({ ...event, ahead: isAhead(event, day) || String(event.date.end ?? event.date.start) > day }))
  const next = stages.find((stage) => stage.ahead)
  return stages.map((stage) => ({ ...stage, next: stage === next }))
}
