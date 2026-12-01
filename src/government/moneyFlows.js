// The Money flows mode's logic (?view=government&mode=money), kept apart from React so it can be
// tested against the real year files.
//
// A year file (public/money/<fiscal-year>.json, research/finance/README.md section E) holds reported
// relationships: one printed row of one published schedule, payer to payee. This module picks the
// rows a reader is looking at — one organization, one perspective, one direction — and groups them
// so that nothing is ever summed across schedules of different periods, nothing published but not
// matched is drawn as if it were a recipient, and a missing schedule reads as "not collected", never
// as "paid nobody". The five data rules in the feature's contract are the brief; each function says
// which one it serves.

import { MONEY_NODES, MONEY_RELEASE, MONEY_YEARS } from './moneyIndex.js'
import { FINANCE_INDEX, FINANCE_TABLE_YEARS } from './financeIndex.js'
import { episodeById, predecessorsOf, successorsOf } from './episodes.js'

/**
 * Every organization the mode can open: each one with a reported payment (MONEY_NODES), and each
 * one with only financial records (statements, the Adjusted Net Income table, estimates) in the
 * finance index, which opens on its accounts (`f`: no payment relationship is matched to it). One
 * shape: n name, t type, a other names, and the payment runs where there are any.
 */
export const ORG_NODES = { ...MONEY_NODES }
for (const [id, record] of Object.entries(FINANCE_INDEX)) {
  if (Object.hasOwn(ORG_NODES, id) || !record.n) continue
  ORG_NODES[id] = { n: record.n, t: record.o ?? 'body', ...(record.a ? { a: record.a } : {}), f: 1 }
}

// ── Vocabulary ──────────────────────────────────────────────────────────────────────────────────

export const MEASURES = [
  { id: 'overview', label: 'Province overview', short: 'Overview' },
  { id: 'transfers', label: 'Transfers', short: 'Transfers' },
  { id: 'accounts', label: 'Organization accounts', short: 'Accounts' },
  { id: 'suppliers', label: 'Suppliers and grants', short: 'Suppliers' }
]
const MEASURE_IDS = MEASURES.map((measure) => measure.id)
export const DIRECTIONS = ['in', 'out']
/** How a perspective's rows are shown: as the flow (rows with ribbons, or a ranked list on a phone), or as a table. */
export const SHOW_AS = ['flow', 'table']

/** How many counterparts are drawn one by one before the rest become one "other" band. */
export const TOP = 10

export const TYPE_LABELS = {
  ministry: 'Ministry',
  office: 'Office',
  body: 'Public body',
  'sub-agency': 'Sub-agency',
  local: 'Hospital district',
  related: 'Related body',
  entity: 'Reporting entity'
}

/** What an entity outside the atlas is (suppliers/entities.csv `kind`): its own legal form, never "a body". */
export const ENTITY_KIND_LABELS = {
  municipality: 'Municipality',
  'provincial-fund': 'Provincial fund',
  province: 'The Province',
  'municipal-finance-authority': 'Municipal finance authority',
  'municipal-library': 'Municipal library',
  'public-library-association': 'Public library association'
}
/** How an entity stands to government (suppliers/entities.csv `control`), in words. */
export const CONTROL_LABELS = {
  province: 'The Province of British Columbia itself.',
  'local-government': 'A local government.',
  'local-government-members': 'A statutory corporation whose members the regional districts appoint; not a provincial body.',
  'municipal-board': 'Its board is appointed by the municipal council.',
  association: 'A corporation of its members, which elect its board: publicly funded, not a government body.'
}
/** An organization's type in words: an entity by its own legal form, anything else by its atlas type. */
export const typeLabel = (type, entityKind = null) => (type === 'entity' && ENTITY_KIND_LABELS[entityKind]) || TYPE_LABELS[type] || 'Organization'

/** What a printed row is, where a schedule lists it but it is not a payment for goods or services. */
export const RELATIONSHIP_LABELS = { remittance: 'Remittance' }
export const RELATIONSHIP_TEXT = {
  remittance: 'A remittance: taxes, fees or fines paid over to a government, as the schedule prints the account. Listed in the payer’s schedule of payments, but not a payment for goods or services.'
}

/** What a figure is (rule A). A schedule's `basis` and the statement's accrual lines. */
export const FIGURE_KINDS = {
  cash: 'Cash paid during the period',
  'payments-and-invoices': 'Payments made and/or invoices received in the period, as the schedule says',
  unspecified: 'Amount listed for the period: the schedule does not say whether paid',
  grant: 'Grant or contribution paid: cash during the period',
  'grant-unspecified': 'Grant or contribution listed for the period: the schedule does not say whether paid',
  revenue: 'Revenue recognized (accrual)',
  expense: 'Expense recorded (accrual)',
  summary: 'Summary figure, $ millions as printed'
}

/** What kind of relationship a schedule reports: a grant is not a payment for goods or services. */
export const KIND_LABELS = {
  transfer: 'Government transfers',
  'supplier-payment': 'Supplier payments',
  grant: 'Grants and contributions'
}
/** A schedule's figure in words: its basis, and for a grants schedule that it is a grant. */
export const figureKind = (schedule) => {
  if (schedule.kind === 'grant' && schedule.basis === 'cash') return FIGURE_KINDS.grant
  if (schedule.kind === 'grant' && schedule.basis === 'unspecified') return FIGURE_KINDS['grant-unspecified']
  return FIGURE_KINDS[schedule.basis] ?? schedule.basis
}
/**
 * Where a schedule's basis comes from, in words: the document's own statement, or what it was read
 * from where the document states none. Null for the Province's schedules, which carry no such record.
 */
export const basisSource = (schedule) => (schedule.basisWording ? `${schedule.basisStated ? 'Stated by the document' : 'Not stated by the document; read from its words'}. ${schedule.basisWording}` : null)

const FROM_JOINS = {
  'name-end': 'Joined by name: the one ministry of this name standing in the calendar year the fiscal year ends.',
  'name-start': 'Joined by name: the one ministry of this name standing in the calendar year the fiscal year starts.',
  decision: 'Joined by a hand decision recorded in the research.',
  unjoined: 'Not joined to an atlas identity: the printed payer names no single ministry or office.',
  schedule: 'The schedule’s own payer: the organization that published it.'
}
const TO_JOINS = {
  name: 'Matched by name: the printed payee’s words equal one of the organization’s names.',
  'school-district': 'Matched by school district number.',
  decision: 'Matched by a hand decision recorded in the research.'
}
/**
 * The hand decision a join rests on, from the year file's `decisions` (build-money): the file it is
 * recorded in, its reason, its dates where it is dated, and its source where it cites one. Null when
 * the join was made by a rule.
 */
export const decisionOf = (data, ref) => (ref && data?.decisions?.[ref]) || null
/** A transfer kept outside its body's atlas dates, as reviewed by hand (transfers/date-review.csv). */
export const REVIEW_LABELS = {
  'same-organization': 'Outside the atlas dates: the same organization, which the atlas dates from a later event',
  'winding-up': 'Outside the atlas dates: a payment after the body ended, settling its affairs'
}
/** The days a dated decision holds, in words: "from 2008-04-01", "until 2017-09-19", or both. */
export const decisionDates = (decision) => (decision?.from && decision?.to
  ? `from ${decision.from} to ${decision.to}`
  : decision?.from ? `from ${decision.from}` : decision?.to ? `until ${decision.to}` : null)
/** A decision in one line, for the CSV: "transfers/alias-decisions.csv: <reason>". */
export const decisionLine = (decision) => (decision
  ? `${decision.file}: ${decision.note}${decisionDates(decision) ? ` (holds ${decisionDates(decision)})` : ''}${decision.source ? ` Source: ${decision.source.title}, ${decision.source.url}` : ''}`
  : '')
export const fromJoinText = (join) => FROM_JOINS[join] ?? `Joined by rule “${join}”.`
export const toJoinText = (join) => TO_JOINS[join] ?? `Matched by rule “${join}”.`

// ── Years ───────────────────────────────────────────────────────────────────────────────────────

export const FISCAL_YEARS = MONEY_YEARS.map((entry) => entry.year)
/**
 * The year the mode opens on: the latest with the Province's Government Transfers schedule. A later
 * year can exist with only bodies' own schedules (a school district's July-to-June year ending after
 * the last provincial year published); it is shown when chosen, never by default.
 */
export const LATEST_FISCAL_YEAR = MONEY_YEARS.filter((entry) => entry.transfer).at(-1)?.year ?? FISCAL_YEARS.at(-1)
/** The years with the Province's schedules (Government Transfers): the overview's years. */
export const PROVINCIAL_YEARS = MONEY_YEARS.filter((entry) => entry.transfer).map((entry) => entry.year)
/**
 * The years the accounts perspective can show: every year with a reported payment, and every year
 * of the Public Accounts' records (from 1999-00), which reach further back than the payment files.
 */
export const ACCOUNT_YEARS = [...new Set([...FINANCE_TABLE_YEARS, ...FISCAL_YEARS])].sort()
/** The years a perspective can be shown in. */
export const yearsFor = (measure) => (measure === 'accounts' ? ACCOUNT_YEARS : FISCAL_YEARS)
/** A year a perspective can show: the year itself, else the nearest such year (the latest after it). */
export const clampYear = (fy, measure) => {
  const list = yearsFor(measure)
  if (list.includes(fy)) return fy
  return list.find((year) => year > fy) ?? (list.includes(LATEST_FISCAL_YEAR) ? LATEST_FISCAL_YEAR : list.at(-1))
}
export const yearEntry = (year, years = MONEY_YEARS) => years.find((entry) => entry.year === year) ?? null

/** "2024-25" from the calendar year it starts in; "1999-00" keeps its century turn. */
export const fiscalLabel = (start) => `${start}-${String(start + 1).slice(2)}`
export const fiscalStart = (label) => Number(String(label).slice(0, 4))
/** The calendar year a provincial fiscal year ends in: the atlas's year for it. */
export const fiscalEnd = (label) => fiscalStart(label) + 1

/** Every fiscal year in runs of `[first, last]`, as a set. */
export const yearsOfRuns = (runs = []) => {
  const years = new Set()
  for (const [first, last] of runs) {
    for (let start = fiscalStart(first); start <= fiscalStart(last); start++) years.add(fiscalLabel(start))
  }
  return years
}

/**
 * The fiscal years an organization has something for in a perspective, each with what it has:
 * `paid`/`received` for the schedules; for accounts `lines` (transcribed), `summary` (the Adjusted
 * Net Income table's row), `statement` (a published statement, not transcribed) and `estimates` (a
 * ministry's or office's votes, estimates against actual expense). The picker
 * shows the rest as gaps, so a year with nothing collected is visibly a gap and not a zero.
 */
export const yearsWithData = (id, measure, { nodes = ORG_NODES, finance = null, years = yearsFor(measure), index = MONEY_YEARS } = {}) => {
  const out = new Map()
  const node = id ? nodes[id] : null
  if (measure === 'overview') {
    // The overview is the Province's Government Transfers schedule: a year whose file holds only
    // organizations' own schedules (a school district's July-to-June year) is marked as such.
    for (const year of years) out.set(year, [yearEntry(year, index)?.transfer ? 'schedule' : 'own'])
    return out
  }
  if (!node) return out
  const add = (set, what) => { for (const year of set) if (years.includes(year)) out.set(year, [...(out.get(year) ?? []), what]) }
  if (measure === 'transfers') { add(yearsOfRuns(node.tp), 'paid'); add(yearsOfRuns(node.tr), 'received') }
  if (measure === 'suppliers') { add(yearsOfRuns([...(node.sp ?? []), ...(node.gp ?? [])]), 'paid'); add(yearsOfRuns([...(node.sr ?? []), ...(node.gr ?? [])]), 'received') }
  if (measure === 'accounts' && finance) {
    const lines = new Set(finance.b ?? [])
    add(lines, 'lines')
    if (finance.ty) add(yearsOfRuns([finance.ty]), 'summary')
    // A published statement counts where its lines are not transcribed: the year is not empty.
    if (finance.sl) add([...yearsOfRuns(finance.sl)].filter((year) => !lines.has(year)), 'statement')
    // A ministry's or office's votes: estimates against actual expense, its own kind of record.
    if (finance.e) add(yearsOfRuns(finance.el ?? [finance.e]), 'estimates')
  }
  return out
}

/** Which side an organization is looked at from first: what it paid, if it paid in this year's schedule. */
export const defaultDirection = (id, measure, year, nodes = ORG_NODES) => {
  const node = id ? nodes[id] : null
  if (!node || (measure !== 'transfers' && measure !== 'suppliers')) return 'in'
  const paid = yearsOfRuns(measure === 'transfers' ? node.tp : [...(node.sp ?? []), ...(node.gp ?? [])])
  const received = yearsOfRuns(measure === 'transfers' ? node.tr : [...(node.sr ?? []), ...(node.gr ?? [])])
  if (paid.has(year)) return 'out'
  if (received.has(year)) return 'in'
  // Neither this year: the side it has in any year, so the not-collected state names the right thing.
  return paid.size && !received.size ? 'out' : 'in'
}

/**
 * The perspective an organization opens in when a reader goes to it: the one they are in, unless that
 * is the province overview; then its transfers, or its supplier and grants schedules when it has
 * those in the year and no transfers.
 */
export const measureFor = (id, current, year, nodes = ORG_NODES) => {
  if (current !== 'overview') return current
  const node = id ? nodes[id] : null
  if (!node) return 'transfers'
  // An organization with financial records and no payment relationship opens on its accounts.
  if (node.f) return 'accounts'
  const has = (runs) => yearsOfRuns(runs ?? []).has(year)
  const transfers = has(node.tp) || has(node.tr)
  const suppliers = has(node.sp) || has(node.sr) || has(node.gp) || has(node.gr)
  return !transfers && suppliers ? 'suppliers' : 'transfers'
}

/**
 * What financial information the site holds for an organization, and where a Money entry point to it
 * opens: the one rule the organization pages (atlas panel, related bodies), the atlas toolbar and the
 * explorer share, so a body the explorer can open is never without a way into it. Null when the
 * site holds nothing: no reported payment and no Public Accounts record. Otherwise:
 *
 *   measures   the years each perspective holds for it (transfers, suppliers and grants, accounts);
 *   measure    the perspective its entry point opens: accounts for a body with records only, else
 *              transfers, or its supplier and grants schedules when those are what it has;
 *   fy         the year it opens on: `year` (a fiscal year such as "2024-25") when held, else the
 *              latest held year before it, else the earliest held;
 *   to         the address, for a SiteLink.
 */
export const moneyAvailability = (id, { year = null, nodes = ORG_NODES, finance = FINANCE_INDEX } = {}) => {
  const node = id ? nodes[id] : null
  if (!node) return null
  const record = finance[id] ?? null
  const runs = (...keys) => [...yearsOfRuns(keys.flatMap((key) => node[key] ?? []))].sort()
  const measures = {
    transfers: runs('tp', 'tr'),
    suppliers: runs('sp', 'sr', 'gp', 'gr'),
    accounts: record ? [...yearsWithData(id, 'accounts', { nodes, finance: record }).keys()].sort() : []
  }
  if (!record && !measures.transfers.length && !measures.suppliers.length) return null
  const wanted = year ?? LATEST_FISCAL_YEAR
  let measure = node.f ? 'accounts' : measureFor(id, 'overview', wanted, nodes)
  if (!measures[measure].length) measure = ['transfers', 'suppliers', 'accounts'].find((each) => measures[each].length) ?? 'accounts'
  const list = measures[measure]
  const fy = list.length
    ? (list.includes(wanted) ? wanted : list.filter((each) => each < wanted).at(-1) ?? list[0])
    : clampYear(wanted, measure)
  return { measures, measure, fy, to: moneyParams({ fy, node: id, measure, dir: defaultDirection(id, measure, fy, nodes) }) }
}

// ── The address ─────────────────────────────────────────────────────────────────────────────────

/**
 * The mode's place from the address bar. Every value is checked against what exists; anything
 * unknown or stale falls back to a safe default rather than an empty view.
 */
export const readMoneyPlace = (search = '', { nodes = ORG_NODES, years = FISCAL_YEARS, release = MONEY_RELEASE, latest: opening = years === FISCAL_YEARS ? LATEST_FISCAL_YEAR : years.at(-1) } = {}) => {
  const params = new URLSearchParams(search)
  const node = Object.hasOwn(nodes, params.get('node') ?? '') ? params.get('node') : null
  const requested = params.get('measure')
  const latest = opening
  const measure = MEASURE_IDS.includes(requested) ? (node || requested === 'overview' ? requested : 'overview') : (node ? measureFor(node, 'overview', years.includes(params.get('fy')) ? params.get('fy') : latest, nodes) : 'overview')
  // The accounts perspective keeps a year before the payment files begin (from 1999-00): a request
  // for 2002-03 is not turned into the latest year.
  const allowed = measure === 'accounts' ? [...new Set([...years, ...ACCOUNT_YEARS])] : years
  const fy = allowed.includes(params.get('fy')) ? params.get('fy') : latest
  const dir = DIRECTIONS.includes(params.get('dir')) ? params.get('dir') : defaultDirection(node, measure, fy, nodes)
  const vs = allowed.includes(params.get('vs')) && params.get('vs') !== fy ? params.get('vs') : null
  const data = params.get('data') || null
  return {
    fy,
    node,
    measure,
    dir,
    vs,
    per100: params.get('per100') === '1',
    all: params.get('all') === '1',
    edge: params.get('edge') || null,
    show: SHOW_AS.includes(params.get('show')) ? params.get('show') : 'flow',
    data,
    // A link names the release it was made from; another release (or a date, as links named before
    // releases had fingerprints) means the figures may have changed since.
    stale: Boolean(data && data !== release),
    // An unknown organization in the link is reported, not silently swapped for another.
    unknownNode: params.get('node') && !node ? params.get('node') : null,
    // A perspective the link names without an organization: kept for the organization chosen next.
    want: !node && MEASURE_IDS.includes(requested) && requested !== 'overview' ? requested : null
  }
}

/** The mode's parameters, for a link or the address bar; defaults are left out. */
export const moneyParams = ({ fy, node, measure, dir, vs, per100, all, edge, show }, { withData = false, release = MONEY_RELEASE } = {}) => {
  // The overview is the default only without an organization: with one, a link that left it out
  // would reopen that organization's own perspective, so it is named.
  const params = { view: 'government', mode: 'money', fy, node: node ?? null, measure: measure && (measure !== 'overview' || node) ? measure : null }
  if (node && (measure === 'transfers' || measure === 'suppliers')) params.dir = dir
  if (vs) params.vs = vs
  if (per100) params.per100 = 1
  if (all) params.all = 1
  if (edge) params.edge = edge
  if (show === 'table') params.show = 'table'
  if (withData) params.data = release
  return params
}

// ── Formatting ──────────────────────────────────────────────────────────────────────────────────

const whole = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 0 })
const cents = new Intl.NumberFormat('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
/**
 * Dollars as printed: whole dollars, or cents where the schedule prints them. `inCents` is the
 * schedule's own `cents`: a schedule printed in dollars and cents shows every amount, its whole ones
 * too, with two decimals. Sums are rounded to the cent first, so 0.1 + 0.2 reads $0.30.
 */
export const formatDollars = (value, inCents = false) => {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  const size = Math.round(Math.abs(value) * 100) / 100
  return `${value < 0 && size ? '−' : ''}$${(inCents || !Number.isInteger(size) ? cents : whole).format(size)}`
}
/** "$1.63 billion", "$11.6 million", "$80,000": for labels beside a band. */
export const formatCompact = (value) => {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  const sign = value < 0 ? '−' : ''
  const size = Math.abs(value)
  if (size >= 1e9) return `${sign}$${(size / 1e9).toFixed(size >= 1e10 ? 1 : 2)} billion`
  if (size >= 1e6) return `${sign}$${(size / 1e6).toFixed(size >= 1e8 ? 0 : 1)} million`
  return `${sign}$${whole.format(Math.round(size))}`
}
/** "12 April 2024", from an ISO date. */
export const formatDate = (iso) => {
  if (!iso) return '—'
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month - 1]} ${year}`
}
export const periodText = (period) => `${period.label} (${formatDate(period.start)} to ${formatDate(period.end)})`
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** "1 Apr 2024", from an ISO date: for the short labels on a total. */
export const formatShortDate = (iso) => {
  if (!iso) return '—'
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${MONTHS_SHORT[month - 1]} ${year}`
}
/** "1 Apr 2024 – 31 Mar 2025": a schedule's real dates, whatever its label. */
export const periodRange = (period) => `${formatShortDate(period.start)} – ${formatShortDate(period.end)}`

/** The fiscal year `delta` steps from `fy`, or null past either end. */
export const stepYear = (fy, delta, years = FISCAL_YEARS) => {
  const at = years.indexOf(fy)
  if (at < 0) return null
  return years[at + delta] ?? null
}

/** An amount as a share of $100 of `base`: the "per $100" display. Never of total government spending. */
export const perHundred = (amount, base) => (base > 0 ? (amount / base) * 100 : null)
export const formatPerHundred = (value) => (value === null ? '—' : `$${value.toFixed(2)}`)

// ── Organizations ───────────────────────────────────────────────────────────────────────────────

/** An id's name: the year file's (as the episode or body was named), else the index's. */
export const nameOf = (id, data, nodes = ORG_NODES) => data?.nodes?.[id]?.name ?? nodes[id]?.n ?? id
export const typeOf = (id, data, nodes = ORG_NODES) => data?.nodes?.[id]?.type ?? nodes[id]?.t ?? null

/**
 * Where an organization's own record is: the atlas in the year the fiscal year ends (the atlas
 * moves a retired ministry to its last year itself), a related body's catalogue page, or nowhere
 * for a reporting entity the atlas does not hold.
 */
export const atlasPlace = (id, type, fy, { relatedPlace = () => null, presentYear = Infinity } = {}) => {
  if (!id) return null
  if (type === 'related') return relatedPlace(id)
  if (type === 'entity') return null
  const year = Math.min(presentYear, fiscalEnd(fy))
  return { view: 'government', node: id, year, ...(type === 'local' ? { local: 1 } : {}) }
}

/**
 * Organization search over every organization the mode holds: by its name, its id, and the other
 * names it is recorded under (short name and abbreviation, aliases, former and legal names), so
 * “UNBC”, “WorkSafeBC” or “SD57” find it. Every word must appear in one name; a name starting with
 * the query ranks first, then an exact other name. A result found by another name carries it
 * (`via`), so the reader sees why it matched.
 */
export const searchMoneyNodes = (query, { nodes = ORG_NODES, limit = 12 } = {}) => {
  const fold = (text) => String(text).toLocaleLowerCase('en-CA').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const words = fold(query).split(' ').filter(Boolean)
  if (!words.length) return []
  const phrase = words.join(' ')
  const squeezed = words.join('')
  const found = []
  for (const [id, node] of Object.entries(nodes)) {
    const name = fold(node.n)
    const bare = name.replace(/^ministry of /, '')
    const own = `${name} ${id.replace(/-/g, ' ')}`
    let rank = null
    let via = null
    if (words.every((word) => own.includes(word))) rank = name.startsWith(phrase) || bare.startsWith(phrase) ? 0 : 2
    for (const other of node.a ?? []) {
      const folded = fold(other)
      // "sd 57" finds "SD57" and the reverse: an abbreviation is matched with its spaces taken out.
      const exact = folded === phrase || folded.replace(/ /g, '') === squeezed
      const hit = exact || words.every((word) => folded.includes(word))
      if (!hit) continue
      const otherRank = exact ? 1 : folded.startsWith(phrase) ? 2 : 3
      if (rank === null || otherRank < rank) { rank = otherRank; via = other }
    }
    if (rank !== null) found.push({ id, node, rank, ...(via ? { via } : {}) })
  }
  return found
    .sort((a, b) => a.rank - b.rank || latestYearOf(b.node).localeCompare(latestYearOf(a.node)) || a.node.n.localeCompare(b.node.n))
    .slice(0, limit)
}

const latestYearOf = (node) => [node.tp, node.tr, node.sp, node.sr, node.gp, node.gr].flat().filter(Boolean).map((run) => run[1]).sort().at(-1) ?? ''

/**
 * "Transfers 2006-07 to 2025-26 · own supplier schedule 2024-25 · paid as a supplier 2006-07 to
 * 2025-26": the years an organization is covered. Its own schedules and its appearances in other
 * bodies' schedules are named apart, so a long run of appearances as a recipient is never read as
 * a long run of its own published schedules.
 */
export const coverageSummary = (node, id = null) => {
  if (!node) return ''
  const span = (runs) => runs.map(([first, last]) => (first === last ? first : `${first} to ${last}`)).join(', ')
  const parts = []
  const transfers = [...(node.tp ?? []), ...(node.tr ?? [])]
  if (transfers.length) parts.push(`Transfers ${span(mergeRuns(transfers))}`)
  // Own schedules by their own labels where the id is known (a July-to-June year is not filed under its label).
  const own = (key, runs) => (id && ownScheduleText(id, key)) || span(mergeRuns(runs))
  if (node.sp?.length) parts.push(`own supplier schedule ${own('supplierPayment', node.sp)}`)
  if (node.gp?.length) parts.push(`own grants schedule ${own('grant', node.gp)}`)
  if (node.sr?.length) parts.push(`paid as a supplier ${span(mergeRuns(node.sr))}`)
  if (node.gr?.length) parts.push(`granted ${span(mergeRuns(node.gr))}`)
  if (!parts.length && node.f) return 'Financial records only: no payment relationship matched'
  return parts.join(' · ').replace(/^./, (first) => first.toUpperCase())
}
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
/**
 * An organization's own schedules of a kind (`supplierPayment` or `grant` in MONEY_YEARS) by their own
 * labels, with their period where it is not April to March or a calendar year: "2024-25, 2025-26 (2
 * schedules, each July to June)". Null when it publishes none of that kind.
 */
export const ownScheduleText = (id, key, index = MONEY_YEARS) => {
  const list = index.flatMap((entry) => entry[key] ?? []).filter((schedule) => schedule.payer === id)
  if (!list.length) return null
  const labels = [...new Set(list.map((schedule) => schedule.label))]
  const shapes = [...new Set(list.map((schedule) => `${schedule.start.slice(5)}|${schedule.end.slice(5)}`))]
  const [start, end] = shapes[0].split('|')
  const usual = (start === '04-01' && end === '03-31') || (start === '01-01' && end === '12-31')
  const period = shapes.length === 1 && !usual ? `, ${labels.length === 1 ? '' : 'each '}${MONTH_NAMES[Number(start.slice(0, 2)) - 1]} to ${MONTH_NAMES[Number(end.slice(0, 2)) - 1]}` : ''
  return `${labels.join(', ')} (${labels.length} ${labels.length === 1 ? 'schedule' : 'schedules'}${period})`
}

/**
 * What the site holds for an organization, kind by kind, for its holdings panel: published statements
 * (and how many years are transcribed), the Adjusted Net Income table, transfers received and paid,
 * its own supplier and grants schedules, its appearances in other bodies' schedules, estimates (a
 * ministry or office), and salaries. Each item: { key, label, value (text, or null when none is
 * collected), short (the years or labels alone, for a row), measure and dir to open it in, years
 * (the Money years it is held in), salaries (the employer key) }. A ministry lists what a
 * ministry has; other organizations what they have. Each kind is its own measure: none is summed into
 * another.
 */
export const holdingsOf = (id, { nodes = ORG_NODES, finance = FINANCE_INDEX, salaries = {}, years: index = MONEY_YEARS } = {}) => {
  const node = nodes[id]
  if (!node) return []
  // An organization's own schedules by their own labels and periods (a school district's "2024-25"
  // runs July to June and is filed under the Money year its period ends in, 2025-26): never by the
  // Money years they are filed under.
  const ownSchedules = (key) => ownScheduleText(id, key, index)
  const record = finance[id] ?? null
  const span = (runs) => (runs?.length ? mergeRuns(runs).map(([first, last]) => (first === last ? first : `${first} to ${last}`)).join(', ') : null)
  const count = (runs) => yearsOfRuns(runs ?? []).size
  const years = (runs) => { const n = count(runs); return n ? `${span(runs)} (${n} ${n === 1 ? 'year' : 'years'})` : null }
  const items = []
  const ministry = node.t === 'ministry' || node.t === 'office'
  // The years each accounts record is held in, so a holding opens a year that holds it rather than
  // the year on screen (a statement from 2016-17 is not in 2025-26's accounts).
  const accountYears = (set) => [...set].filter((year) => ACCOUNT_YEARS.includes(year)).sort()
  if (!ministry || record?.s) {
    const statements = record?.s ? `${record.s} published${record.sy ? `, ${record.sy[0] === record.sy[1] ? record.sy[0] : `${record.sy[0]} to ${record.sy[1]}`}` : ''}${record.b?.length ? `; detailed figures for ${record.b.length} ${record.b.length === 1 ? 'year' : 'years'}` : '; none transcribed'}` : null
    items.push({ key: 'statements', label: 'Financial statements', value: statements, measure: 'accounts', years: accountYears(new Set([...(record?.b ?? []), ...yearsOfRuns(record?.sl ?? [])])) })
    if (record?.ty) items.push({ key: 'summary', label: 'Public Accounts summary row', value: years([record.ty]), measure: 'accounts', years: accountYears(yearsOfRuns([record.ty])) })
  }
  // The Money years each kind is held in (`years`), and an organization's own schedules one by one
  // with the year each is filed under (`schedules`), so a holding opens a year that has it.
  const held = (runs) => [...yearsOfRuns(runs ?? [])].sort()
  const filed = (key) => index.flatMap((entry) => (entry[key] ?? []).filter((schedule) => schedule.payer === id).map((schedule) => ({ fy: entry.year, label: schedule.label })))
  if (ministry) {
    items.push({ key: 'transfers-out', label: 'Transfers paid', value: years(node.tp), measure: 'transfers', dir: 'out', years: held(node.tp) })
    if (record?.e) items.push({ key: 'estimates', label: 'Estimates against actual', value: years(record.el ?? [record.e]), measure: 'accounts', years: accountYears(yearsOfRuns(record.el ?? [record.e])) })
  } else {
    items.push({ key: 'transfers-in', label: 'Transfers received', value: years(node.tr), measure: 'transfers', dir: 'in', years: held(node.tr) })
    if (node.tp?.length) items.push({ key: 'transfers-out', label: 'Transfers paid', value: years(node.tp), measure: 'transfers', dir: 'out', years: held(node.tp) })
  }
  if (!ministry || node.sp?.length) items.push({ key: 'suppliers-out', label: 'Own supplier schedules', value: ownSchedules('supplierPayment') ?? years(node.sp), measure: 'suppliers', dir: 'out', years: held(node.sp), schedules: filed('supplierPayment') })
  if (node.gp?.length) items.push({ key: 'grants-out', label: 'Own grants schedules', value: ownSchedules('grant') ?? years(node.gp), measure: 'suppliers', dir: 'out', years: held(node.gp), schedules: filed('grant') })
  if (!ministry) items.push({ key: 'suppliers-in', label: 'Listed in others’ schedules', value: years([...(node.sr ?? []), ...(node.gr ?? [])]), measure: 'suppliers', dir: 'in', years: held([...(node.sr ?? []), ...(node.gr ?? [])]) })
  const pay = salaries[id] ?? (node.l ? { l: node.l } : null)
  if (pay || !ministry) items.push({ key: 'salaries', label: 'Salaries', value: pay ? (pay.y ? `${pay.y[0] === pay.y[1] ? pay.y[0] : `${pay.y[0]} to ${pay.y[1]}`} (${pay.y[2]} ${pay.y[2] === 1 ? 'year' : 'years'})` : 'held in the Salaries view') : null, salaries: pay?.l ?? null })
  // A short form for the panel's row: the years or labels alone, without the counts and notes (the
  // full value stays, said in its tooltip and to a screen reader).
  // More than two runs read as their first and last year, said to have gaps.
  const brief = (text) => {
    const parts = text.split(', ')
    return parts.length > 2 ? `${parts[0].split(' to ')[0]} to ${parts.at(-1).split(' to ').at(-1)}, with gaps` : text
  }
  for (const item of items) {
    if (!item.value) item.short = null
    else if (item.key === 'statements') item.short = brief(span(record?.sl) ?? (record?.sy ? `${record.sy[0]} to ${record.sy[1]}` : item.value))
    else item.short = brief(item.value.replace(/\s*\([^)]*\)$/, ''))
  }
  return items
}

const SCHEDULE_WORDS = { 'suppliers-out': 'supplier schedule', 'grants-out': 'grants schedule' }
const HOLDING_WORDS = { statements: 'statement', summary: 'summary row', estimates: 'estimates' }
/**
 * Where a held kind in the holdings panel opens, when the year on screen does not hold it. Ordinary
 * switching keeps the year; a holding names what is held, so it opens a year that holds it, saying
 * which: [] when the year on screen holds it (or it has no years, as accounts reach every year);
 * each of an organization's own schedules, newest first, by its own label ("Open 2024 supplier
 * schedule"); else the nearest held year (the latest before the one on screen, or the earliest after),
 * by what it holds there ("Open 2016-17 statement").
 */
export const holdingTargets = (item, fy) => {
  if (!item?.value || !item.measure || !item.years?.length || item.years.includes(fy)) return []
  if (item.schedules?.length) {
    const words = SCHEDULE_WORDS[item.key] ?? 'schedule'
    return [...item.schedules].sort((a, b) => b.fy.localeCompare(a.fy) || b.label.localeCompare(a.label))
      .map((schedule) => ({ fy: schedule.fy, text: `Open ${schedule.label} ${words}`, note: schedule.label !== schedule.fy ? `filed under ${schedule.fy}` : null }))
  }
  const before = item.years.filter((year) => year < fy).at(-1)
  const target = before ?? item.years.find((year) => year > fy)
  return target ? [{ fy: target, text: `Open ${target}${HOLDING_WORDS[item.key] ? ` ${HOLDING_WORDS[item.key]}` : ''}`, note: null }] : []
}

const mergeRuns = (runs) => {
  const sorted = [...runs].sort((a, b) => a[0].localeCompare(b[0]))
  const out = []
  for (const run of sorted) {
    const last = out.at(-1)
    if (last && fiscalStart(run[0]) <= fiscalStart(last[1]) + 1) { if (run[1] > last[1]) last[1] = run[1] } else out.push([...run])
  }
  return out
}

// ── Flows ───────────────────────────────────────────────────────────────────────────────────────

/** The schedule kinds behind each perspective: a body's grants are shown beside its supplier payments, as their own groups. */
export const KINDS_OF_MEASURE = { transfers: ['transfer'], suppliers: ['supplier-payment', 'grant'] }
const KIND_ORDER = ['transfer', 'supplier-payment', 'grant']
export const edgeKey = (edge) => `${edge.schedule}~${edge.row}`

/** A group's heading: what kind of relationship it is, and its real period. */
export const groupTitle = (group) => `${KIND_LABELS[group.kind] ?? group.kind} · ${periodText(group.period)}`

/** What a group's total is, in words (rule B): every total on the page carries one of these. */
export const scopeLabel = (group) => {
  const schedules = group.schedules.length
  if (group.kind === 'transfer') {
    return group.direction === 'out'
      ? `payments from this ministry to organizations the site holds, in the ${group.period.label} Government Transfers schedule`
      : `payments to this organization from ministries, in the ${group.period.label} Government Transfers schedule`
  }
  if (group.kind === 'grant') {
    return group.direction === 'out'
      ? `grants and contributions from this organization to organizations the site holds, in its own grants schedule for ${group.period.label}`
      : `grants and contributions received by this organization, reported in ${schedules === 1 ? 'one grants schedule' : `${schedules} grants schedules`} for ${group.period.label}`
  }
  return group.direction === 'out'
    ? `payments from this organization to suppliers the site holds, in its own schedule for ${group.period.label}`
    : `payments received by this organization reported in ${schedules === 1 ? 'one supplier schedule' : `${schedules} supplier schedules`} for ${group.period.label}`
}

const plural = (count, one, many) => `${count.toLocaleString('en-CA')} ${count === 1 ? one : many}`

/**
 * The same scope in a few words, for the line under a group's total: whom it counts and which
 * schedule. "to 28 suppliers the site holds · its own schedule".
 */
export const scopeShort = (group) => {
  const count = group.rows.length
  const schedules = group.schedules.length
  if (group.kind === 'transfer') {
    return group.direction === 'out'
      ? `to ${plural(count, 'organization', 'organizations')} the site holds · Government Transfers schedule`
      : `from ${plural(count, 'ministry or payer', 'ministries and payers')} · Government Transfers schedule`
  }
  if (group.kind === 'grant') {
    return group.direction === 'out'
      ? `to ${plural(count, 'recipient', 'recipients')} the site holds · its own grants schedule`
      : `reported in ${plural(schedules, 'grants schedule', 'grants schedules')}`
  }
  return group.direction === 'out'
    ? `to ${plural(count, 'supplier', 'suppliers')} the site holds · its own supplier schedule`
    : `reported in ${plural(schedules, 'supplier schedule', 'supplier schedules')}`
}

/** What a group's figures are (rule A) and their real dates (rule D): "Cash paid · 1 Apr 2024 – 31 Mar 2025". */
export const figureLine = (group) => {
  const bases = [...new Set(group.schedules.map((schedule) => schedule.basis ?? 'cash'))]
  const what = bases.length === 1 && bases[0] === 'cash'
    ? (group.kind === 'grant' ? 'Grants paid, cash' : 'Cash paid')
    : [...new Set(group.schedules.map(figureKind))].join(' / ')
  return `${what} · ${periodRange(group.period)}`
}
/**
 * The reported rows for one organization, perspective and direction, as groups (rule D): what it
 * paid, one group per schedule; what it was paid, one group per period, so a municipality's calendar
 * 2024 and a March year-end schedule are two groups, each with its own dates and total, never one
 * sum (rule B).
 *
 * Within a group, each counterpart is one row: the edges between it and the organization, which
 * are rows of the same schedule (a payee printed under two spellings stays two edges in the row).
 * `direction` 'out' is what the organization paid; 'in' what others reported paying it.
 */
export const flowGroups = (data, id, measure, direction) => {
  const kinds = KINDS_OF_MEASURE[measure]
  if (!data || !id || !kinds) return []
  const schedules = data.schedules.filter((schedule) => kinds.includes(schedule.kind))
  const byId = new Map(schedules.map((schedule) => [schedule.id, schedule]))
  const edges = data.edges.filter((edge) => byId.has(edge.schedule) && (direction === 'out' ? edge.from === id : edge.to === id))
  // Paying: every schedule that prints the organization as a payer, even with no matched row, so a
  // ministry whose payees are none of them site bodies still shows its published total.
  const payerSchedules = direction === 'out'
    ? schedules.filter((schedule) => schedule.payer === id || schedule.payers?.some((payer) => payer.id === id))
    : []
  const groups = new Map()
  // What an organization paid is one group per schedule: "payments from this organization in this
  // schedule". What it was paid is one group per period (its dates): schedules of several payers
  // over the same dates may share a diagram, each payer its own band, each schedule's label kept.
  // Grants and supplier payments are never one group: a grant is not a payment for goods or services.
  // Nor are schedules of different measures (cash paid, payments and invoices, a basis not stated):
  // their amounts are not one sum even over the same dates.
  const groupFor = (schedule) => {
    const { kind } = schedule
    const key = direction === 'out' ? `${kind}:out:${schedule.id}` : `${kind}:in:${schedule.period.start}|${schedule.period.end}|${schedule.basis ?? 'cash'}`
    if (!groups.has(key)) groups.set(key, { key, kind, direction, period: { ...schedule.period }, schedules: [], rows: new Map(), cents: false })
    const group = groups.get(key)
    if (!group.schedules.includes(schedule)) {
      group.schedules.push(schedule)
      if (schedule.cents) group.cents = true
      const labels = [...new Set(group.schedules.map((each) => each.period.label))]
      group.period.label = labels.join(' / ')
    }
    return group
  }
  for (const schedule of payerSchedules) groupFor(schedule)
  for (const edge of edges) {
    const group = groupFor(byId.get(edge.schedule))
    const otherId = direction === 'out' ? edge.to : edge.from
    const printed = direction === 'out' ? edge.toName : edge.fromName
    // A row typed as other than a payment for goods or services (a remittance) is its own row, never
    // added into the counterpart's ordinary payments.
    const rel = edge.rel ?? null
    const key = `${otherId ? `${edge.schedule}|${otherId}` : `${edge.schedule}|printed:${printed}`}${rel ? `|${rel}` : ''}`
    if (!group.rows.has(key)) {
      group.rows.set(key, {
        key,
        id: otherId,
        name: otherId ? nameOf(otherId, data) : printed,
        type: otherId ? typeOf(otherId, data) : null,
        ...(otherId && data.nodes?.[otherId]?.kind ? { entityKind: data.nodes[otherId].kind } : {}),
        ...(rel ? { rel } : {}),
        schedule: edge.schedule,
        kind: group.kind,
        cents: Boolean(byId.get(edge.schedule).cents),
        printed: [],
        amount: 0,
        edges: []
      })
    }
    const row = group.rows.get(key)
    row.edges.push(edge)
    row.amount += edge.amount
    if (!row.printed.includes(printed)) row.printed.push(printed)
  }
  return [...groups.values()].map((group) => {
    const rows = [...group.rows.values()]
      .map((row) => ({ ...row, amount: roundCents(row.amount), edges: [...row.edges].sort((a, b) => b.amount - a.amount || a.row - b.row) }))
      .sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name))
    return { ...group, rows, total: roundCents(rows.reduce((sum, row) => sum + row.amount, 0)) }
  }).sort((a, b) => b.period.end.localeCompare(a.period.end) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || b.total - a.total)
}

const roundCents = (value) => Math.round(value * 100) / 100

/**
 * The rows drawn one by one, and the rest as one "other" band: exactly the sum of the collected,
 * matched rows not drawn individually. Rows at or under zero are never drawn as a band (a band
 * cannot be negative); they stay in the table, listed as `notDrawn`.
 */
export const visibleRows = (rows, { all = false, top = TOP } = {}) => {
  const positive = rows.filter((row) => row.amount > 0)
  const notDrawn = rows.filter((row) => !(row.amount > 0))
  if (all || positive.length <= top + 1) return { shown: positive, other: null, notDrawn }
  const rest = positive.slice(top)
  return {
    shown: positive.slice(0, top),
    other: { key: 'other', count: rest.length, amount: roundCents(rest.reduce((sum, row) => sum + row.amount, 0)), rows: rest },
    notDrawn
  }
}

// ── Coverage (rule E) ───────────────────────────────────────────────────────────────────────────

/**
 * What is and is not behind a perspective's diagram, as distinct states: `matched` (collected and
 * drawn), `unmatched` (published but the payee is not a site body), `aggregate` (a listed line that
 * is not one payee: debt servicing, refunds), `threshold` (under the disclosure threshold, printed
 * only as a total if at all), `published` (a printed total), `not-collected` (no schedule held),
 * `none` (collected, but no row matched this organization) and `note` (a reconciliation). An amount
 * is given only where the schedule prints or the research counts one; otherwise `amount` is null and
 * the text says why. A state that belongs to one schedule or group carries its `scope` ({ key,
 * label, cents }): the coverage of two schedules is shown as two blocks, never one sum (rule B). An
 * amount printed in thousands carries `thousands`, the printed figure.
 */
export const coverageStates = ({ data, id, measure, direction, groups, nodes = ORG_NODES }) => {
  const states = []
  const kinds = KINDS_OF_MEASURE[measure]
  if (!data || !kinds) return states
  const schedules = data.schedules.filter((schedule) => kinds.includes(schedule.kind))
  const yearLabel = data.year
  if (measure === 'transfers') {
    const schedule = schedules[0]
    if (!schedule) return [{ state: 'not-collected', text: `No Government Transfers schedule is held for ${yearLabel}.` }]
    const threshold = { state: 'threshold', amount: null, text: `Payees paid less than ${formatDollars(schedule.threshold)} in the year are not listed in the schedule; their payments are not published one by one.` }
    if (direction === 'out') {
      const payers = (schedule.payers ?? []).filter((payer) => payer.id === id)
      if (!payers.length) return [{ state: 'none', text: `${nameOf(id, data, nodes)} is not printed as a paying ministry in the ${yearLabel} schedule.` }, threshold]
      const sum = (key) => payers.reduce((total, payer) => total + payer[key], 0)
      const printed = payers.map((payer) => `“${payer.name}”`).join(', ')
      states.push({ state: 'matched', amount: sum('matchedTotal'), rows: sum('matchedRows'), text: `Paid to organizations the site holds (printed as ${printed}).` })
      const parts = unmatchedParts(payers.flatMap((payer) => payer.unmatched ?? []))
      states.push({ state: 'unmatched', amount: roundCents(sum('total') - sum('matchedTotal')), rows: sum('rows') - sum('matchedRows'), text: 'Published, paid to payees the site does not hold: other organizations and individuals. Not drawn.', ...(parts ? { parts } : {}) })
      states.push({ state: 'published', amount: sum('total'), rows: sum('rows'), text: 'Everything the schedule prints for this ministry.' })
      states.push(threshold)
      return states
    }
    const total = roundCents(groups.reduce((sum, group) => sum + group.total, 0))
    const count = groups.reduce((sum, group) => sum + group.rows.reduce((n, row) => n + row.edges.length, 0), 0)
    if (!count) states.push({ state: 'none', text: `No row of the ${yearLabel} schedule is matched to this organization. That is not the same as receiving nothing: a payment under a spelling the research did not match, or under the threshold, would not be here.` })
    else states.push({ state: 'matched', amount: total, rows: count, text: 'Every row the schedule prints under a spelling matched to this organization.' })
    states.push({ state: 'unmatched', amount: null, text: 'Rows printed under a spelling not matched to this organization are not counted; how much, if any, is not known here.' })
    states.push(threshold)
    return states
  }
  // Supplier and grants schedules: each of the organization's own is one block.
  if (direction === 'out') {
    const own = schedules.filter((schedule) => schedule.payer === id)
    if (!own.length) {
      const node = nodes[id]
      const other = [...yearsOfRuns([...(node?.sp ?? []), ...(node?.gp ?? [])])].filter((each) => each !== yearLabel)
      return [{ state: 'not-collected', text: `Supplier data not collected for this organization for ${yearLabel}.${other.length ? ` Collected for ${other.join(', ')}.` : ''} This does not mean it paid nobody.` }]
    }
    for (const schedule of own) states.push(...scheduleStates(schedule))
    return states
  }
  const count = groups.reduce((sum, group) => sum + group.rows.reduce((n, row) => n + row.edges.length, 0), 0)
  const payers = [...new Set(schedules.map((schedule) => nameOf(schedule.payer, data, nodes)))]
  if (count) {
    for (const group of groups) {
      const n = group.schedules.length
      const what = group.kind === 'grant' ? (n === 1 ? 'one grants schedule' : `${n} grants schedules`) : (n === 1 ? 'one supplier schedule' : `${n} supplier schedules`)
      states.push({
        state: 'matched', amount: group.total, rows: group.rows.reduce((sum, row) => sum + row.edges.length, 0),
        scope: { key: group.key, kind: group.kind, label: groupTitle(group), cents: group.cents },
        text: `${group.kind === 'grant' ? 'Grants and contributions reported paid to it' : 'Payments to it as a supplier'}, in ${what} for ${group.period.label}.`
      })
    }
  } else if (schedules.length) {
    states.push({ state: 'none', text: `None of the ${schedules.length === 1 ? 'one schedule' : `${schedules.length} supplier and grants schedules`} collected for ${yearLabel} (${payers.join(', ')}) lists this organization as a matched payee.` })
  }
  states.push({ state: 'not-collected', text: schedules.length
    ? `Supplier and grants schedules are collected for ${payers.length === 1 ? 'one organization' : `${payers.length} organizations`} in ${yearLabel}: ${payers.join(', ')}. Payments to this organization in any other body’s schedule are not collected.`
    : `No supplier schedule is collected for ${yearLabel}. Payments to this organization in other bodies’ schedules are not collected.` })
  return states
}

/**
 * One schedule's coverage, for what its payer paid: the matched rows, the listed rows not matched,
 * lines that are not one payee, the part under the threshold and the printed totals, each as the
 * schedule prints it. A schedule that prints its summary in thousands (the Province's Other Supplier
 * Payments, `coverage.printed`) is shown in thousands, never restated as exact dollars.
 */
const scheduleStates = (schedule) => {
  const coverage = schedule.coverage
  const grant = schedule.kind === 'grant'
  const scope = { key: schedule.id, kind: schedule.kind, label: `${KIND_LABELS[schedule.kind]} · ${periodText(schedule.period)}`, cents: Boolean(schedule.cents) }
  const printed = coverage.printed?.unit === 'thousands' ? coverage.printed : null
  const aggregate = coverage.aggregateTotal ?? 0
  const threshold = schedule.threshold === null || schedule.threshold === undefined ? 'the threshold' : formatDollars(schedule.threshold)
  const payees = grant ? 'grant recipients' : 'suppliers'
  const states = [
    { state: 'matched', scope, amount: coverage.matchedTotal, rows: coverage.matchedRows, text: grant ? 'Grants and contributions to organizations the site holds.' : 'Paid to suppliers the site holds.' },
    { state: 'unmatched', scope, amount: roundCents(coverage.total - coverage.matchedTotal - aggregate), rows: coverage.rows - coverage.matchedRows - (coverage.aggregateRows ?? 0), text: `Listed ${payees} the site does not hold, and individuals. Published, not drawn.` }
  ]
  if (aggregate) states.push({ state: 'aggregate', scope, amount: aggregate, rows: coverage.aggregateRows, text: 'Listed lines that are not one supplier (public debt servicing, revenue refunds, juror and witness payments and the like). Inside the listed total, never drawn.' })
  if (printed) {
    states.push({ state: 'threshold', scope, amount: printed.underThreshold * 1000, thousands: printed.underThreshold, text: 'Suppliers paid less than $25,000 in the year, printed only as one total, in thousands.' })
    states.push({ state: 'published', scope, amount: printed.total * 1000, thousands: printed.total, text: `The schedule’s printed total, in thousands: listed ${formatThousands(printed.listed)}, under $25,000 ${formatThousands(printed.underThreshold)}, and the transfer of benefits to the salary listing ${formatThousands(printed.benefitsTransfer)}.` })
  } else {
    const under = coverage.underThresholdTotal
    states.push({ state: 'threshold', scope, amount: under ?? null, text: under === null || under === undefined ? `${grant ? 'Grants' : 'Suppliers paid'} ${threshold} or less are not listed, and the schedule prints no total for them.` : `${grant ? 'Grants of' : 'Suppliers paid'} ${threshold} or less, printed only as one total.` })
    if (coverage.grandTotal !== null && coverage.grandTotal !== undefined) states.push({ state: 'published', scope, amount: coverage.grandTotal, text: `The schedule’s printed total paid to all ${payees}.` })
  }
  if (coverage.reconciled === false) {
    const why = schedule.note ? ' The schedule’s note, in the evidence for any of its rows, says why.' : ''
    const text = printed
      ? `The listed rows add to ${formatDollars(coverage.total)}; the schedule’s summary prints ${formatThousands(printed.listed)} for them.${why}`
      : coverage.listedTotal === null || coverage.listedTotal === undefined
        ? `The schedule prints no total of its listed rows; they add to ${formatDollars(coverage.total, scope.cents)}.${why}`
        : `The listed rows add to ${formatDollars(coverage.total, scope.cents)}; the printed listed total is ${formatDollars(coverage.listedTotal, scope.cents)}.${why}`
    states.push({ state: 'note', scope, text })
  }
  return states
}

/**
 * One block of coverage states (one schedule's, or the perspective's) in one line: how much of what
 * the schedule publishes is to organizations the site holds, or why nothing is drawn. The states
 * themselves stay one click away; this line is what a reader sees first.
 */
export const coverageReading = (states) => {
  const find = (name) => states.find((state) => state.state === name)
  const matched = find('matched')
  const known = states.filter((state) => ['matched', 'unmatched', 'aggregate', 'threshold'].includes(state.state) && state.amount > 0)
  const published = find('published')
  const approximate = states.some((state) => state.thousands !== undefined)
  const whole = published?.amount ?? known.reduce((sum, state) => sum + state.amount, 0)
  if (matched && whole > matched.amount) {
    const share = (matched.amount / whole) * 100
    const percent = share > 0 && share < 1 ? 'under 1%' : `${Math.round(share)}%`
    return `${formatCompact(matched.amount)} of ${approximate ? 'about ' : ''}${formatCompact(whole)} published is to organizations the site holds (${percent}). The rest is not drawn.`
  }
  if (matched) return 'Only rows printed under a name matched to an organization the site holds are counted; other spellings and payments under the threshold are not.'
  const none = find('none')
  if (none) return none.text
  const missing = find('not-collected')
  if (missing) return missing.text
  return states[0]?.text ?? ''
}

/** What each class of unmatched transfer rows is (research/finance/transfers/unmatched.csv). */
export const UNMATCHED_LABELS = {
  program: 'Program totals printed as one line',
  'kept-out': 'Kept out by a reviewed decision',
  ambiguous: 'A name more than one organization the site holds bears',
  'organization-form': 'Printed with an organization’s form of name, not matched: outside the site’s catalogue, or awaiting a match',
  other: 'Other payees: individuals, and organizations without such a word in their name (not separated)'
}

/**
 * The transfer rows not drawn, by what they are: program totals (each program named), rows kept out
 * by a decision, ambiguous names, payees printed with an organization's form of name, and the rest.
 * The name-form class is a heuristic, and is said to be one. Null when the breakdown is not held.
 */
export const unmatchedParts = (list) => {
  if (!list?.length) return null
  const parts = []
  for (const each of list) {
    let part = parts.find((one) => one.key === each.class)
    if (!part) { part = { key: each.class, label: UNMATCHED_LABELS[each.class] ?? each.class, amount: 0, rows: 0, programs: [] }; parts.push(part) }
    part.amount += each.total
    part.rows += each.rows
    if (each.program) {
      const program = part.programs.find((one) => one.name === each.program)
      if (program) program.amount += each.total
      else part.programs.push({ name: each.program, amount: each.total })
    }
  }
  for (const part of parts) part.programs.sort((a, b) => b.amount - a.amount)
  return parts
}

/** "$59,408 thousand": a figure printed in thousands, as printed. */
export const formatThousands = (value) => `${value < 0 ? '−' : ''}$${Math.abs(value).toLocaleString('en-CA')} thousand`

// ── Province overview ───────────────────────────────────────────────────────────────────────────

/** The year's paying ministries as printed, largest published total first, with the matched part. */
export const overviewPayers = (data) => {
  const schedule = data?.schedules.find((each) => each.kind === 'transfer')
  if (!schedule) return []
  return [...(schedule.payers ?? [])]
    .map((payer) => ({ ...payer, siteName: payer.id ? nameOf(payer.id, data) : null }))
    .sort((a, b) => b.total - a.total)
}

/**
 * The overview's comparison of two years, paying ministry by paying ministry. A ministry is listed in
 * one year only as a change only when both years hold the Province's Government Transfers schedule:
 * a year without it (not yet published, or a year holding only organizations' own schedules) has no
 * ministry rows to compare, so nothing reads as appeared or disappeared. Returns null without a
 * year to compare; `{ state: 'not-collected', missing }` (the years without the schedule) when the
 * comparison cannot be made; else `{ state: 'compared', rows }`.
 */
export const overviewComparison = (dataA, dataB) => {
  if (!dataA || !dataB) return null
  const missing = [dataA, dataB].filter((data) => !data.schedules.some((schedule) => schedule.kind === 'transfer')).map((data) => data.year)
  if (missing.length) return { state: 'not-collected', missing, rows: [] }
  const rows = (file) => overviewPayers(file).map((payer) => ({ id: payer.id, name: payer.siteName ?? payer.name, type: payer.id ? 'ministry' : null, printed: [payer.name], amount: payer.total, edges: [] }))
  return { state: 'compared', missing: [], rows: alignYears(rows(dataA), rows(dataB), { aYear: dataA.year, bYear: dataB.year }) }
}

/**
 * Real places to start from, for the landing page and the empty search: the year's largest paying
 * ministries joined to an atlas identity, and every organization whose own supplier or grants
 * schedule is collected for the year (one entry per payer, its schedules' published totals kept apart).
 */
export const startingPoints = (data, { top = 5 } = {}) => {
  const ministries = overviewPayers(data).filter((payer) => payer.id).slice(0, top)
  const payers = new Map()
  for (const schedule of data?.schedules ?? []) {
    if ((schedule.kind !== 'supplier-payment' && schedule.kind !== 'grant') || !schedule.payer) continue
    if (!payers.has(schedule.payer)) payers.set(schedule.payer, { id: schedule.payer, name: nameOf(schedule.payer, data), schedules: [] })
    payers.get(schedule.payer).schedules.push(schedule)
  }
  const schedules = [...payers.values()]
    .map((payer) => ({ ...payer, largest: Math.max(...payer.schedules.map((schedule) => schedule.coverage?.total ?? 0)) }))
    .sort((a, b) => b.largest - a.largest || a.name.localeCompare(b.name))
  return { ministries, schedules }
}

// ── The trail ───────────────────────────────────────────────────────────────────────────────────

/**
 * The organizations a reader hopped through to get here, oldest first, kept in the browser's history
 * entry (history.state) rather than the address: a shared link starts a trail of its own, and Back
 * restores the trail that entry had. Each hop is one history entry, so the entry `n` steps back is
 * the one with `n` fewer places in its trail.
 */
export const readTrail = (state) => (Array.isArray(state?.moneyTrail)
  ? state.moneyTrail.filter((entry) => entry && typeof entry === 'object' && typeof entry.name === 'string')
  : [])
export const trailAfter = (trail, { node, measure, fy }, name) => [...trail, { node: node ?? null, measure, fy, name }]

// ── Comparing years ─────────────────────────────────────────────────────────────────────────────

/**
 * The identities in `candidates` that `id` became or came from, walking the atlas's lineage
 * (episodes.js) breadth first, a few steps at most. Ministries are episodes: a renamed or
 * reorganized ministry has another id in another year, and this is how the two are found. Ids
 * that are not episodes (bodies) have no lineage here and match only themselves.
 */
export const lineageMatches = (id, candidates, { predecessors = predecessorsOf, successors = successorsOf, depth = 4 } = {}) => {
  const want = candidates instanceof Set ? candidates : new Set(candidates)
  if (!id) return []
  if (want.has(id)) return [id]
  const found = new Set()
  for (const step of [predecessors, successors]) {
    let frontier = [id]
    const seen = new Set([id])
    for (let level = 0; level < depth && frontier.length; level++) {
      const next = []
      for (const at of frontier) {
        for (const other of step(at)) {
          const otherId = other?.id
          if (!otherId || seen.has(otherId)) continue
          seen.add(otherId)
          if (want.has(otherId)) found.add(otherId)
          else next.push(otherId)
        }
      }
      frontier = next
    }
  }
  return [...found]
}

/**
 * Rows of two years side by side, in one stable order, so each counterpart keeps its slot. Rows
 * with the same id pair up. A ministry with another id in the other year pairs with it only when
 * the lineage joins exactly those two (a rename); a split or merger leaves both rows unpaired, each
 * annotated with what it was reorganized from or into, so a reorganization never reads as a cut
 * and two identities are never silently merged. `a` is the year on screen, `b` the one compared.
 */
export const alignYears = (rowsA, rowsB, options = {}) => {
  // Rows of different kinds (a body's supplier payments and its grants to the same organization)
  // are different relationships: each kind is aligned on its own, and no row is dropped.
  const kinds = [...new Set([...rowsA, ...rowsB].map((row) => row.kind ?? ''))]
  const out = kinds.flatMap((kind) => alignKind(rowsA.filter((row) => (row.kind ?? '') === kind), rowsB.filter((row) => (row.kind ?? '') === kind), options)
    .map((row) => (kind ? { ...row, key: `${kind}|${row.key}` } : row)))
  // One order for both years: the larger of the two amounts, then the name.
  return out.sort((x, y) => Math.max(y.a?.amount ?? 0, y.b?.amount ?? 0) - Math.max(x.a?.amount ?? 0, x.b?.amount ?? 0) || (x.a ?? x.b).name.localeCompare((y.a ?? y.b).name))
}

const alignKind = (rowsA, rowsB, { aYear, bYear, lineage = lineageMatches, held = null } = {}) => {
  const idsA = new Set(rowsA.map((row) => row.id).filter(Boolean))
  const idsB = new Set(rowsB.map((row) => row.id).filter(Boolean))
  const keyOf = (row) => row.id ?? `printed:${row.printed?.[0] ?? row.name}`
  // A counterpart in two groups of one kind (two periods) keeps both rows: the second is keyed apart.
  const keyed = (rows) => {
    const map = new Map()
    for (const row of rows) {
      let key = keyOf(row)
      for (let n = 2; map.has(key); n++) key = `${keyOf(row)}#${n}`
      map.set(key, row)
    }
    return map
  }
  const mapA = keyed(rowsA)
  const mapB = keyed(rowsB)
  const linkAB = new Map()
  const linkBA = new Map()
  for (const row of rowsA) if (row.id && !idsB.has(row.id)) linkAB.set(row.id, lineage(row.id, [...idsB].filter((other) => !idsA.has(other))))
  for (const row of rowsB) if (row.id && !idsA.has(row.id)) linkBA.set(row.id, lineage(row.id, [...idsA].filter((other) => !idsB.has(other))))
  const used = new Set()
  const out = []
  const earlierIsA = aYear && bYear ? aYear < bYear : false
  // A row on one side only is a change only when the other year holds the schedule that would have
  // listed it; otherwise that year's source is simply not collected (`held`, from holdsScheduleFor).
  const status = (a, b) => {
    if (a && !b && held?.b && !held.b(a)) return 'not-collected'
    if (b && !a && held?.a && !held.a(b)) return 'not-collected'
    if (a && !b) return earlierIsA ? 'disappeared' : 'appeared'
    if (b && !a) return earlierIsA ? 'appeared' : 'disappeared'
    const [early, late] = earlierIsA ? [a.amount, b.amount] : [b.amount, a.amount]
    return late > early ? 'grew' : late < early ? 'shrank' : 'unchanged'
  }
  for (const [key, a] of mapA) {
    let b = mapB.get(key) ?? null
    let identity = null
    let reorganized = null
    if (!b && a.id && linkAB.has(a.id)) {
      const matches = linkAB.get(a.id)
      const exclusive = matches.length === 1 && (linkBA.get(matches[0]) ?? []).length === 1 && linkBA.get(matches[0])[0] === a.id
      if (exclusive) {
        b = mapB.get(matches[0])
        identity = { id: b.id, name: b.name, printed: b.printed ?? [] }
      } else if (matches.length) {
        reorganized = matches.map((match) => mapB.get(match)?.name ?? match)
      }
    }
    if (b) used.add([...mapB].find(([, row]) => row === b)[0])
    out.push({ key: `a:${key}`, a, b, identity, reorganized, status: status(a, b), change: b ? roundCents(a.amount - b.amount) : null })
  }
  for (const [key, b] of mapB) {
    if (used.has(key)) continue
    const matches = b.id ? linkBA.get(b.id) ?? [] : []
    out.push({ key: `b:${key}`, a: null, b, identity: null, reorganized: matches.length ? matches.map((match) => mapA.get(match)?.name ?? match) : null, status: status(null, b), change: null })
  }
  return out
}

/**
 * Who the focus organization was in the other year: itself when it has rows there, else the
 * identities the lineage joins it to among that year's payers. The reader is told, by name and
 * id, whenever these differ: the comparison is never a silent merge of two identities.
 */
export const identityInYear = (id, data, measure, direction, { lineage = lineageMatches } = {}) => {
  if (!data || !id) return { ids: [], same: false }
  const kinds = KINDS_OF_MEASURE[measure]
  // Only the side being compared counts: an organization paid in a year is not thereby a payer in
  // it, so finding it as a recipient never stands in for its own missing schedule (and the reverse).
  const paying = direction !== 'in'
  const paid = direction !== 'out'
  const present = new Set()
  if (paying) {
    for (const schedule of data.schedules) {
      if (kinds && !kinds.includes(schedule.kind)) continue
      if (schedule.payer) present.add(schedule.payer)
      for (const payer of schedule.payers ?? []) if (payer.id) present.add(payer.id)
    }
  }
  const ofKind = new Set(data.schedules.filter((schedule) => !kinds || kinds.includes(schedule.kind)).map((schedule) => schedule.id))
  for (const edge of data.edges) {
    if (!ofKind.has(edge.schedule)) continue
    if (paying && edge.from) present.add(edge.from)
    if (paid) present.add(edge.to)
  }
  if (present.has(id)) return { ids: [id], same: true }
  const ids = episodeById(id) ? lineage(id, present) : []
  return { ids, same: false }
}

/**
 * Whether a year's file holds the schedule that would list a compared row, so a row missing from
 * that year can be read as a change rather than as a source not collected. A transfer row needs the
 * year's Government Transfers schedule. A supplier or grants row needs the payer's own schedule of
 * that kind: the focus organization's when looking at what it paid (`direction` out, `focus` its id
 * in that year), the counterpart's when looking at what it was paid.
 */
export const holdsScheduleFor = (data, row, { focus, direction }) => {
  if (!data) return false
  const kind = row.kind ?? null
  if (kind === 'transfer' || !kind) return data.schedules.some((schedule) => schedule.kind === 'transfer')
  const payer = direction === 'out' ? focus : row.id
  if (!payer) return false
  return data.schedules.some((schedule) => schedule.kind === kind && schedule.payer === payer)
}

/**
 * What stops two years of a perspective from being compared as like for like, before any row is:
 *
 *   not-collected   the focus organization's own schedule of a kind is held for one year only, so
 *                   its rows in the other year are unknown, not absent (direction out);
 *   added-source    a payer's schedule is held for one year only, so the rows it lists for the focus
 *                   organization are additional source coverage, not new or stopped payments
 *                   (direction in);
 *   period          the two years' schedules of a kind cover periods of different lengths.
 *
 * Each gap: { state, kind, year (the year without the source, for the first two), payer, text }.
 * `focusA` and `focusB` are the focus organization's ids in each year (a renamed ministry differs).
 */
export const comparisonGaps = ({ dataA, dataB, focusA, focusB = focusA, measure, direction, nodes = ORG_NODES }) => {
  const kinds = KINDS_OF_MEASURE[measure]
  if (!dataA || !dataB || !kinds) return []
  const gaps = []
  const yearA = dataA.year
  const yearB = dataB.year
  const ofKind = (data, kind) => data.schedules.filter((schedule) => schedule.kind === kind)
  const days = (period) => Math.round((Date.parse(period.end) - Date.parse(period.start)) / 86400000)
  for (const kind of kinds) {
    const label = KIND_LABELS[kind].toLowerCase()
    if (kind === 'transfer') {
      for (const [data, year] of [[dataA, yearA], [dataB, yearB]]) {
        if (!ofKind(data, kind).length) gaps.push({ state: 'not-collected', kind, year, payer: null, text: `No Government Transfers schedule is held for ${year}, so its rows cannot be compared.` })
      }
      continue
    }
    if (direction === 'out') {
      const ownA = ofKind(dataA, kind).filter((schedule) => schedule.payer === focusA)
      const ownB = ofKind(dataB, kind).filter((schedule) => schedule.payer === focusB)
      const name = nameOf(focusA, dataA, nodes)
      if (ownA.length && !ownB.length) gaps.push({ state: 'not-collected', kind, year: yearB, payer: focusB, text: `Comparison data not collected: ${name}’s own ${label} schedule is held for ${yearA} but not for ${yearB}. Its ${yearA} rows are not new payments; the ${yearB} schedule has not been collected.` })
      if (ownB.length && !ownA.length) gaps.push({ state: 'not-collected', kind, year: yearA, payer: focusA, text: `Comparison data not collected: ${name}’s own ${label} schedule is held for ${yearB} but not for ${yearA}. Its ${yearB} rows did not stop; the ${yearA} schedule has not been collected.` })
      if (ownA.length && ownB.length) {
        const [a, b] = [ownA[0].period, ownB[0].period]
        if (Math.abs(days(a) - days(b)) > 7) gaps.push({ state: 'period', kind, year: null, payer: focusA, text: `The two ${label} schedules cover periods of different lengths (${periodText(a)}; ${periodText(b)}), so their amounts are not like for like.` })
        // Cash paid against payments and invoices, or against amounts whose basis is not stated: not like for like.
        if (ownA[0].basis !== ownB[0].basis) gaps.push({ state: 'basis', kind, year: null, payer: focusA, text: `The two ${label} schedules report different measures (${yearA}: ${figureKind(ownA[0]).toLowerCase()}; ${yearB}: ${figureKind(ownB[0]).toLowerCase()}), so their amounts are not like for like.` })
      }
      continue
    }
    const payersA = new Set(ofKind(dataA, kind).map((schedule) => schedule.payer))
    const payersB = new Set(ofKind(dataB, kind).map((schedule) => schedule.payer))
    const listed = (data, payer) => data.edges.some((edge) => edge.from === payer && edge.to === (data === dataA ? focusA : focusB) && data.schedules.some((schedule) => schedule.id === edge.schedule && schedule.kind === kind))
    for (const payer of payersA) {
      if (payersB.has(payer) || !listed(dataA, payer)) continue
      gaps.push({ state: 'added-source', kind, year: yearB, payer, text: `Additional source coverage: ${nameOf(payer, dataA, nodes)}’s ${label} schedule is held for ${yearA} but not for ${yearB}. What it lists in ${yearA} is not new spending, only a source collected for one year.` })
    }
    for (const payer of payersB) {
      if (payersA.has(payer) || !listed(dataB, payer)) continue
      gaps.push({ state: 'added-source', kind, year: yearA, payer, text: `Additional source coverage: ${nameOf(payer, dataB, nodes)}’s ${label} schedule is held for ${yearB} but not for ${yearA}. What it lists in ${yearB} did not stop; the ${yearA} schedule has not been collected.` })
    }
  }
  return gaps
}

// ── Organization accounts ───────────────────────────────────────────────────────────────────────

/**
 * What the accounts perspective has for an organization in a year: its transcribed statement of
 * operations (`lines`), only the Adjusted Net Income table's row (`summary`), only a published
 * statement not transcribed (`statement`), only a ministry's or office's votes (`estimates`), or
 * nothing (`none`). `estimates` is that year's votes whatever the state, shown on their own.
 */
export const accountsFor = (record, year) => {
  if (!record) return { state: 'none', estimates: null }
  // A ministry's or office's votes are another record beside its statement, never part of it.
  const estimates = estimatesFor(record, year)
  const breakdown = record.breakdowns?.find((each) => each.year === year)
  if (breakdown) return { state: 'lines', breakdown, estimates }
  const summary = record.table?.filter((row) => row.year === year) ?? []
  const statement = record.statements?.find((each) => each.year === year) ?? null
  if (summary.length) return { state: 'summary', summary, statement, estimates }
  if (statement) return { state: 'statement', statement, estimates }
  return { state: estimates ? 'estimates' : 'none', estimates }
}

/**
 * A ministry's or office's votes in a year, from the Public Accounts' Schedule of Voted
 * Appropriations: the estimates voted, the appropriation after other authorizations, and the actual
 * expense, in $ thousands as printed, with the totals of the printed vote rows. Authority to spend
 * and expense recorded against it: not a payment to or from any organization. Null when not held.
 */
export const estimatesFor = (record, year) => {
  const found = record?.estimates?.find((each) => each.year === year)
  if (!found?.votes?.length) return null
  const sum = (key) => (found.votes.some((vote) => Number.isFinite(vote[key])) ? found.votes.reduce((total, vote) => total + (vote[key] ?? 0), 0) : null)
  return { ...found, totals: { estimates: sum('estimates'), other: sum('other'), appropriation: sum('appropriation'), actual: sum('actual'), variance: sum('variance') } }
}

// ── The table and its export ────────────────────────────────────────────────────────────────────

/** Sorts table rows by a column, ascending or descending; names by their site name. */
export const sortRows = (rows, column, ascending) => {
  const value = (row) => (column === 'name' ? row.name : column === 'locator' ? (row.edges?.[0]?.row ?? 0) : row.amount)
  const sorted = [...rows].sort((a, b) => {
    const x = value(a)
    const y = value(b)
    return typeof x === 'string' ? x.localeCompare(y) : x - y
  })
  return ascending ? sorted : sorted.reverse()
}

/** Every edge of the groups as CSV rows: one per printed row, with its schedule, period and locator. */
export const edgesCsvRows = (groups, { focusId, data }) => groups.flatMap((group) => group.rows.flatMap((row) => row.edges.map((edge) => {
  const schedule = group.schedules.find((each) => each.id === edge.schedule)
  return [
    schedule.title,
    schedule.period.label,
    schedule.period.start,
    schedule.period.end,
    figureKind(schedule),
    edge.rel ? RELATIONSHIP_LABELS[edge.rel] ?? edge.rel : '',
    edge.fromName,
    edge.from ?? '',
    edge.from ? nameOf(edge.from, data) : '',
    edge.fromJoin,
    decisionLine(decisionOf(data, edge.fromWhy)),
    edge.toName,
    edge.to,
    nameOf(edge.to, data),
    edge.toJoin,
    decisionLine(decisionOf(data, edge.toWhy)),
    edge.review ? `${REVIEW_LABELS[edge.review.status] ?? edge.review.status}. ${edge.review.note} Source: ${edge.review.source.title}, ${edge.review.source.url}` : '',
    // As printed: a schedule printed in cents keeps two decimals ("50000.00"), which a number would drop.
    schedule.cents ? edge.amount.toFixed(2) : edge.amount,
    schedule.locator === 'page' ? edge.page : null,
    edge.row,
    schedule.source.url,
    focusId,
    data.release ?? ''
  ]
})))
export const EDGES_CSV_HEADER = ['Schedule', 'Period', 'Period start', 'Period end', 'Figure', 'Relationship', 'Payer as printed', 'Payer id', 'Payer (site name)', 'Payer joined by', 'Payer decision', 'Payee as printed', 'Payee id', 'Payee (site name)', 'Payee matched by', 'Payee decision', 'Dates review', 'Amount (dollars)', 'PDF page', 'Row', 'Source URL', 'Selected organization', 'Data release']

/** Finds an edge by its key among loaded year files. */
export const findEdge = (key, ...files) => {
  if (!key) return null
  for (const data of files) {
    const edge = data?.edges.find((each) => edgeKey(each) === key)
    if (edge) return { edge, data, schedule: data.schedules.find((each) => each.id === edge.schedule) }
  }
  return null
}
