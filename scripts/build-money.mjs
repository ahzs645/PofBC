// Builds the Money flows explorer's data: every reported payment from one organization to another
// that the finance research holds, by provincial fiscal year, with the schedule it was read from.
//
// Inputs (research/finance/, see its README, section D):
//
//   transfers/fye<YYYY>.csv        the Government Transfers rows whose payee is a site body, each with
//                                  its row in the catalogue CSV (scripts/build_transfers.py)
//   transfers/totals.csv           each year's whole-file and matched rows and totals
//   transfers/payer-totals.csv     the same per paying ministry as printed
//   transfers/payer-ids.csv        hand decisions joining a printed ministry to an atlas id, or not
//   suppliers/index.csv            one row per collected schedule of payments to suppliers, or of
//                                  grants and contributions (kind grant), (optional)
//   suppliers/<payer>/<label>.csv  its rows whose supplier is a site body (<label>-grants.csv for a
//                                  grants schedule)
//   suppliers/entities.csv         reporting bodies the atlas does not hold (a municipality, the
//                                  Consolidated Revenue Fund)
//   crf-suppliers/fye<YYYY>.csv    the Province's Other Supplier Payments whose supplier is a site
//                                  body (scripts/build_crf_suppliers.py; optional): one schedule a
//                                  year, paid by the Consolidated Revenue Fund as a whole
//   crf-suppliers/totals.csv       each year's whole-file and matched rows and totals, aggregate lines
//   crf-suppliers/summary.csv      the Public Accounts' printed totals for the schedule, in thousands
//
// Outputs:
//
//   public/money/<fiscal-year>.json   per year: the schedules, their coverage, the edges and the nodes
//   src/government/moneyIndex.js      the years, their coverage, and per organization the years it
//                                     pays or is paid in, so search and the year picker need no fetch
//
// An edge is one reported payment row: payer, payee and amount, as printed beside the ids they are
// joined to. Edges are never added together across schedules or payers, and nothing allocates one
// edge to another: a ministry's payment to a health authority and the authority's payment to a
// supplier are two reported relationships (research/finance/README.md, sections D to F).
//
//   node scripts/build-money.mjs          write the outputs
//   node scripts/build-money.mjs --check  fail if any output differs from what is on disk
//   node scripts/build-money.mjs --report also print the payer joins by year

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  EPISODES, OFFICE_IDS, bodyType, episodeStandsDuring, episodeStandsIn, isSiteBody, ministryJoiner, nameOf, parseCsv, payeeKey, searchNamesOf, standsDuring
} from './lib/finance-ids.mjs'
import { atlas, related } from './lib/finance-ids.mjs'
import { SALARY_EMPLOYERS, SALARY_INDEX } from '../src/government/salaryIndex.js'
import { MUNICIPAL_PROFILE_BY_EMPLOYER } from '../src/salaries/municipalProfiles.js'

export const MONEY_CHECKED = '2026-12-01'
const TRANSFERS_DATASET = 'https://catalogue.data.gov.bc.ca/dataset/903c41c4-09c7-4af9-a43c-af3b6ff5c705'
const TRANSFERS_TITLE = 'CRF Detailed Schedules of Payments – Government Transfers (BC Data Catalogue, Open Government Licence – British Columbia)'
const CRF_DATASET = 'https://catalogue.data.gov.bc.ca/dataset/f6bad1d5-d1dc-4fdd-a076-650f55cc3fbc'
const CRF_TITLE = 'CRF Detailed Schedules of Payments – Other Supplier Payments (BC Data Catalogue, Open Government Licence – British Columbia)'
/** The entity in suppliers/entities.csv that pays the Other Supplier Payments: the fund as a whole. */
export const CRF_PAYER = 'consolidated-revenue-fund'
const PAYER_JOINS = ['name-end', 'name-start', 'decision']
/**
 * What a body's schedule in suppliers/index.csv is (column `kind`): payments to suppliers for goods
 * and services, or grants and contributions, which a body may print as a schedule of its own beside
 * it. Each maps to the schedule id's prefix and the file key's suffix: a grants schedule for the same
 * payer and period is suppliers/<payer>/<label>-grants.csv, id grants:<payer>:<label>.
 */
export const SCHEDULE_KINDS = {
  'supplier-payment': { prefix: 'suppliers', suffix: '' },
  grant: { prefix: 'grants', suffix: '-grants' }
}
// One named locale, not the machine's default, so --check gives the same order on every machine.
const byText = new Intl.Collator('en').compare
const MATCH_RULES = ['decision', 'school-district', 'name']
/**
 * What a body's schedule's amounts are (suppliers/index.csv `basis`): cash paid; accrual; payments made
 * and/or invoices received, as a schedule may say it mixes them; or unspecified, where the document does
 * not say whether its amounts were paid. `basis_stated` says whether the document states it.
 */
export const SCHEDULE_BASES = ['cash', 'accrual', 'payments-and-invoices', 'unspecified']
/** How an entity stands to government (suppliers/entities.csv `control`; finance_identity.py CONTROLS). */
export const ENTITY_CONTROLS = ['province', 'local-government', 'local-government-members', 'municipal-board', 'association']
/**
 * What a printed row of a body's schedule is, where it is not a payment for goods or services
 * (suppliers/relationships.csv): `remittance`, taxes, fees or fines paid over to a government.
 */
export const RELATIONSHIPS = ['remittance']

/** "2024-25" for the fiscal year ending 31 March 2025. */
export const yearOfFye = (fye) => `${fye - 1}-${String(fye).slice(2)}`
/** The provincial fiscal year (1 April to 31 March) a day falls in. */
export const fiscalYearOf = (day) => {
  const [year, month] = day.split('-').map(Number)
  return month >= 4 ? yearOfFye(year + 1) : yearOfFye(year)
}
const periodOf = (year) => ({ start: `${year.slice(0, 4)}-04-01`, end: `${Number(year.slice(0, 4)) + 1}-03-31` })
const ISO = /^\d{4}-\d{2}-\d{2}$/
const fail = (message) => { throw new Error(message) }

/** A printed total such as "1,234,567", "$1,234,567.89" or "(1,234)", as a number; null when blank. */
const printedAmount = (text, where) => {
  const t = String(text ?? '').replace(/[$,\s]/g, '')
  if (!t) return null
  const m = t.match(/^(\(|-)?(\d+(?:\.\d{1,2})?)\)?$/)
  if (!m) fail(`${where}: ${JSON.stringify(text)} is not an amount`)
  return m[1] ? -Number(m[2]) : Number(m[2])
}
const cents = (value) => Math.round(value * 100)

/**
 * Everything build-money writes, as text, without writing it: { files: Map(name → text), indexSource,
 * stats }. `finance` is the research folder; `suppliers` defaults to its suppliers/ folder, which may
 * be absent.
 */
export const buildMoney = ({ finance = resolve('research/finance'), suppliers = join(finance, 'suppliers'), crf = join(finance, 'crf-suppliers'), entityFile = null } = {}) => {
  const csv = (path) => parseCsv(readFileSync(path, 'utf8'))
  const years = new Map()
  const yearOf = (year) => {
    if (!years.has(year)) years.set(year, { year, period: periodOf(year), schedules: [], edges: [] })
    return years.get(year)
  }

  // Entities: reporting bodies the atlas does not hold. Read first, since a supplier schedule's payer
  // or recipient may be one.
  // The entities are identities for every schedule, transfers included, so they are read even when
  // no supplier schedule is: from the suppliers folder, else the research folder's own table.
  const entities = new Map()
  entityFile ??= [join(suppliers, 'entities.csv'), join(finance, 'suppliers', 'entities.csv'), resolve('research/finance/suppliers/entities.csv')].find((path) => existsSync(path)) ?? null
  if (entityFile) {
    for (const row of csv(entityFile)) {
      if (!/^[a-z0-9-]+$/.test(row.entity_id)) fail(`suppliers/entities.csv: ${JSON.stringify(row.entity_id)} is not an id`)
      if (isSiteBody(row.entity_id) || EPISODES.has(row.entity_id) || OFFICE_IDS.has(row.entity_id)) fail(`suppliers/entities.csv: ${row.entity_id} is already a site id`)
      if (entities.has(row.entity_id)) fail(`suppliers/entities.csv: ${row.entity_id} twice`)
      if (!row.name) fail(`suppliers/entities.csv: ${row.entity_id} has no name`)
      // What an entity is (kind) and how it stands to government (control) are separate facts, each
      // stated: a library or a village paid public money is not thereby a provincial body.
      if (!ENTITY_CONTROLS.includes(row.control)) fail(`suppliers/entities.csv: ${row.entity_id} control ${JSON.stringify(row.control)} is not one of ${ENTITY_CONTROLS.join(', ')}`)
      if (!['name', 'decision'].includes(row.match)) fail(`suppliers/entities.csv: ${row.entity_id} match ${JSON.stringify(row.match)}`)
      if (!row.kind || !row.source_title || !/^https:\/\//.test(row.source_url ?? '')) fail(`suppliers/entities.csv: ${row.entity_id} needs a kind and a source`)
      entities.set(row.entity_id, row)
    }
  }

  // The node map: every id an edge or schedule names, with a display name and a type.
  const nodeOf = (id) => {
    if (EPISODES.has(id)) return { name: EPISODES.get(id).name, type: 'ministry' }
    if (entities.has(id)) {
      const entity = entities.get(id)
      return { name: entity.name, type: 'entity', ...(entity.kind ? { kind: entity.kind } : {}), ...(entity.control ? { control: entity.control } : {}) }
    }
    if (id === 'legislative-assembly') return { name: 'Legislative Assembly of British Columbia', type: 'office' }
    if (isSiteBody(id)) return { name: nameOf(id), type: bodyType(id) }
    return fail(`${id} is not a site body, ministry episode, office or entity`)
  }

  // The hand decision behind every row joined by one (match rule `decision`), found as the importer found
  // it (research/finance/scripts/finance_identity.py): the importer's own alias-decisions.csv first (in a
  // body's schedule, a decision made for that payer before one for every payer), then the shared, possibly
  // dated identity-decisions.csv. Each is recorded once per year file under a reference, and the edge
  // carries the reference (`toWhy`), so a reader sees why that printed name is that organization.
  const decisionRefs = new Map()
  const decisionFiles = {
    transfers: { file: 'transfers/alias-decisions.csv', path: join(finance, 'transfers', 'alias-decisions.csv'), key: (row) => row.payee_key },
    crf: { file: 'crf-suppliers/alias-decisions.csv', path: join(crf, 'alias-decisions.csv'), key: (row) => row.payee_key },
    suppliers: { file: 'suppliers/alias-decisions.csv', path: join(suppliers, 'alias-decisions.csv'), key: (row) => row.supplier_as_printed }
  }
  const ownDecisions = {}
  for (const [importer, table] of Object.entries(decisionFiles)) {
    ownDecisions[importer] = new Map()
    if (!existsSync(table.path)) continue
    for (const row of csv(table.path)) {
      const key = payeeKey(table.key(row))
      ownDecisions[importer].set(key, [...(ownDecisions[importer].get(key) ?? []), row])
    }
  }
  const identityFile = join(finance, 'identity-decisions.csv')
  const identityDecisions = new Map()
  if (existsSync(identityFile)) for (const row of csv(identityFile)) identityDecisions.set(row.payee_key, [...(identityDecisions.get(row.payee_key) ?? []), row])
  const firstDay = (day) => (day.length === 4 ? `${day}-01-01` : day.length === 7 ? `${day}-01` : day)
  const lastDay = (day) => (day.length === 4 ? `${day}-12-31` : day.length === 7 ? new Date(Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)), 0)).toISOString().slice(0, 10) : day)
  const decisionFor = (importer, printed, { payer = null, period = null, first, last, body, at }) => {
    const key = payeeKey(printed)
    const own = ownDecisions[importer].get(key) ?? []
    // A body's decisions: for this schedule (payer and period), else for this payer, else for every payer.
    const mine = importer === 'suppliers'
      ? own.find((row) => row.payer_id === payer && row.period_label === period) ?? own.find((row) => row.payer_id === payer && !row.period_label) ?? own.find((row) => !row.payer_id)
      : own[0]
    let ref
    let record
    if (mine) {
      ref = `${decisionFiles[importer].file}#${key}${mine.payer_id ? `@${mine.payer_id}` : ''}${mine.period_label ? `/${mine.period_label}` : ''}`
      record = { file: decisionFiles[importer].file, key, body: mine.body_id || null, note: mine.note, ...(mine.payer_id ? { payer: mine.payer_id } : {}), ...(mine.period_label ? { period: mine.period_label } : {}) }
    } else {
      const rows = identityDecisions.get(key) ?? []
      const holds = (row, day) => (!row.from || firstDay(row.from) <= day) && (!row.to || lastDay(row.to) >= day)
      const overlaps = (row) => (!row.from || firstDay(row.from) <= last) && (!row.to || lastDay(row.to) >= first)
      const pick = rows.filter((row) => holds(row, last))
      const found = (pick.length ? pick : rows.filter(overlaps))[0]
      if (!found) fail(`${at}: joined by decision, but no decision names ${JSON.stringify(printed)}`)
      ref = `identity-decisions.csv#${key}@${found.from || ''}..${found.to || ''}`
      record = {
        file: 'identity-decisions.csv', key, body: found.body_id || null, note: found.note,
        ...(found.from ? { from: found.from } : {}), ...(found.to ? { to: found.to } : {}),
        source: { title: found.source_title, url: found.source_url }
      }
    }
    if (record.body !== body) fail(`${at}: the decision for ${JSON.stringify(printed)} names ${record.body}, the row ${body}`)
    if (!record.note) fail(`${at}: the decision for ${JSON.stringify(printed)} gives no reason`)
    decisionRefs.set(ref, record)
    return ref
  }

  // The exact version of each official file read (source-versions.csv, record_source_versions.py):
  // its SHA-256, size, the day it was read and a captured copy, so evidence stays tied to the file.
  const versions = new Map()
  const versionFile = join(finance, 'source-versions.csv')
  if (existsSync(versionFile)) {
    for (const row of csv(versionFile)) {
      if (!row.sha256) continue
      if (!/^[0-9a-f]{64}$/.test(row.sha256)) fail(`source-versions.csv ${row.source} ${row.key}: sha256`)
      versions.set(`${row.source}|${row.key}`, { sha256: row.sha256, bytes: Number(row.bytes), retrieved: row.retrieved, ...(row.archive_url ? { archive: row.archive_url, archiveStatus: row.archive_status || 'unverified' } : {}) })
    }
  }
  const versionOf = (source, key) => versions.get(`${source}|${key}`) ?? null

  // ── Government transfers ─────────────────────────────────────────────────────────────────────────

  const transferDir = join(finance, 'transfers')
  const totals = csv(join(transferDir, 'totals.csv'))
  const payerTotals = csv(join(transferDir, 'payer-totals.csv'))
  const payerIds = existsSync(join(transferDir, 'payer-ids.csv')) ? csv(join(transferDir, 'payer-ids.csv')) : []
  for (const row of payerIds) {
    if (row.fye && !/^\d{4}$/.test(row.fye)) fail(`transfers/payer-ids.csv: ${row.as_printed} has fye ${row.fye}`)
    if (!row.body_id && !row.note) fail(`transfers/payer-ids.csv: ${row.as_printed} ${row.fye} leaves the payer unjoined with no note`)
  }
  // What every unmatched row is (transfers/unmatched.csv, optional): a program total, kept out by a
  // decision, ambiguous, a payee printed with an organization's name form, or other. Counts only.
  const UNMATCHED_CLASSES = ['program', 'kept-out', 'ambiguous', 'organization-form', 'other']
  const unmatchedRows = existsSync(join(transferDir, 'unmatched.csv')) ? csv(join(transferDir, 'unmatched.csv')) : null
  for (const row of unmatchedRows ?? []) {
    if (!UNMATCHED_CLASSES.includes(row.class)) fail(`transfers/unmatched.csv: class ${row.class}`)
    if ((row.class === 'program') !== Boolean(row.program)) fail(`transfers/unmatched.csv: ${row.class} with program ${JSON.stringify(row.program)}`)
  }
  const { match } = ministryJoiner(payerIds.map((row) => ({ ...row, fiscal_year: row.fye ? yearOfFye(Number(row.fye)) : '' })), 'transfers/payer-ids.csv')
  const decisionUsed = new Set()
  // A transfer kept although the atlas dates do not place its body in the year, with its review
  // (transfers/date-review.csv): carried on the edge, so it never reads as an ordinary match.
  const reviewFile = join(transferDir, 'date-review.csv')
  const dateReviews = new Map()
  if (existsSync(reviewFile)) {
    for (const row of csv(reviewFile)) {
      if (!row.status || !row.note || !/^https:\/\//.test(row.source_url ?? '')) fail(`transfers/date-review.csv: ${row.fye} ${row.payee_as_printed} needs a status, a note and a source`)
      dateReviews.set(`${row.fye}|${row.payee_as_printed}|${row.ministry_as_printed}|${row.body_id}`, { status: row.status, note: row.note, source: { title: row.source_title, url: row.source_url }, used: false })
    }
  }
  const joins = []

  for (const file of totals) {
    const fye = Number(file.fye)
    const year = yearOfFye(fye)
    const { start, end } = periodOf(year)
    const id = `transfers:${year}`

    // Each paying ministry as printed, joined to the atlas identity standing in the year.
    const payers = new Map()
    for (const row of payerTotals.filter((each) => Number(each.fye) === fye)) {
      const printed = row.ministry_as_printed
      if (payers.has(printed)) fail(`transfers/payer-totals.csv: ${printed} twice in FYE ${fye}`)
      const found = match(printed, year)
      if (!found) fail(`FYE ${fye}: no atlas identity for the payer ${JSON.stringify(printed)}; decide it in transfers/payer-ids.csv`)
      let why = null
      if (found.how === 'decision') {
        const decided = payerIds.find((each) => each.as_printed === printed && (!each.fye || Number(each.fye) === fye))
        decisionUsed.add(decided)
        why = `transfers/payer-ids.csv#${printed}${decided.fye ? `@${decided.fye}` : ''}`
        decisionRefs.set(why, { file: 'transfers/payer-ids.csv', key: printed, body: decided.body_id || null, note: decided.note, ...(decided.fye ? { fye: Number(decided.fye) } : {}) })
      }
      if (found.id) {
        const stands = EPISODES.has(found.id) ? episodeStandsIn(found.id, year) : standsDuring(found.id, start, end)
        if (!stands) fail(`FYE ${fye}: ${JSON.stringify(printed)} joins ${found.id} (${found.how}), which does not stand in ${year}; decide it in transfers/payer-ids.csv`)
        nodeOf(found.id)
      }
      if (!PAYER_JOINS.includes(found.how)) fail(`FYE ${fye}: ${JSON.stringify(printed)} joins ${found.id} only by a name no episode bears in ${year}; decide it in transfers/payer-ids.csv`)
      const join = found.id ? found.how : 'unjoined'
      payers.set(printed, {
        id: found.id, name: printed, join, ...(found.note ? { note: found.note } : {}), ...(why && found.id ? { why } : {}),
        rows: Number(row.rows), total: Number(row.total), matchedRows: Number(row.matched_rows), matchedTotal: Number(row.matched_total)
      })
      joins.push({ fye, printed, id: found.id, join, note: found.note, rows: Number(row.rows), total: Number(row.total) })
    }

    // The unmatched rows by class, per payer and for the year; each must add to what is not matched.
    let unmatchedYear = null
    if (unmatchedRows) {
      const mine = unmatchedRows.filter((each) => Number(each.fye) === fye)
      const add = (list, row) => {
        const found = list.find((each) => each.class === row.class && (each.program ?? '') === row.program)
        if (found) { found.rows += Number(row.rows); found.total += Number(row.total) } else list.push({ class: row.class, ...(row.program ? { program: row.program } : {}), rows: Number(row.rows), total: Number(row.total) })
      }
      const order = (list) => list.sort((a, b) => UNMATCHED_CLASSES.indexOf(a.class) - UNMATCHED_CLASSES.indexOf(b.class) || b.total - a.total)
      unmatchedYear = []
      for (const row of mine) {
        const payer = payers.get(row.ministry_as_printed) ?? fail(`transfers/unmatched.csv FYE ${fye}: ${row.ministry_as_printed} is not in payer-totals.csv`)
        payer.unmatched ??= []
        add(payer.unmatched, row)
        add(unmatchedYear, row)
      }
      for (const payer of payers.values()) {
        const list = order(payer.unmatched ?? [])
        if (list.reduce((sum, each) => sum + each.rows, 0) !== payer.rows - payer.matchedRows || list.reduce((sum, each) => sum + each.total, 0) !== payer.total - payer.matchedTotal) fail(`transfers/unmatched.csv FYE ${fye} ${payer.name}: the classes do not add to what is not matched`)
        if (!list.length) delete payer.unmatched
      }
      order(unmatchedYear)
    }

    // The per-ministry totals add to the file's.
    const sum = (key) => [...payers.values()].reduce((total, payer) => total + payer[key], 0)
    const coverage = { rows: Number(file.rows), total: Number(file.total), matchedRows: Number(file.matched_rows), matchedTotal: Number(file.matched_total) }
    for (const key of Object.keys(coverage)) if (sum(key) !== coverage[key]) fail(`FYE ${fye}: payer-totals.csv ${key} adds to ${sum(key)}, totals.csv says ${coverage[key]}`)

    const edges = []
    const seenRows = new Set()
    const matchedBy = new Map()
    for (const row of csv(join(transferDir, `fye${fye}.csv`))) {
      if (Number(row.fye) !== fye) fail(`transfers/fye${fye}.csv: a row of FYE ${row.fye}`)
      const sourceRow = Number(row.source_row)
      if (!Number.isInteger(sourceRow) || sourceRow < 2) fail(`transfers/fye${fye}.csv: ${row.payee_as_printed} has source_row ${JSON.stringify(row.source_row)}`)
      if (seenRows.has(sourceRow)) fail(`transfers/fye${fye}.csv: source_row ${sourceRow} twice`)
      seenRows.add(sourceRow)
      // A payee is a site body or a reporting entity (suppliers/entities.csv): one identity for the
      // transfers, the Province's supplier payments and the bodies' own schedules.
      if (!isSiteBody(row.body_id) && !entities.has(row.body_id)) fail(`transfers/fye${fye}.csv: ${row.body_id} is not a site body or an entity`)
      if (!MATCH_RULES.includes(row.match_rule)) fail(`transfers/fye${fye}.csv: match rule ${row.match_rule}`)
      const amount = Number(row.amount)
      if (!Number.isInteger(amount)) fail(`transfers/fye${fye}.csv row ${sourceRow}: amount ${row.amount}`)
      const payer = payers.get(row.ministry_as_printed) ?? fail(`transfers/fye${fye}.csv row ${sourceRow}: ${row.ministry_as_printed} is not in payer-totals.csv`)
      nodeOf(row.body_id)
      const by = matchedBy.get(payer.name) ?? { rows: 0, total: 0 }
      matchedBy.set(payer.name, { rows: by.rows + 1, total: by.total + amount })
      const toWhy = row.match_rule === 'decision' ? decisionFor('transfers', row.payee_as_printed, { first: start, last: end, body: row.body_id, at: `transfers/fye${fye}.csv row ${sourceRow}` }) : null
      const reviewed = dateReviews.get(`${fye}|${row.payee_as_printed}|${row.ministry_as_printed}|${row.body_id}`)
      if (isSiteBody(row.body_id) && !standsDuring(row.body_id, start, end) && !reviewed) fail(`transfers/fye${fye}.csv row ${sourceRow}: ${row.body_id} does not stand in ${year}, and transfers/date-review.csv has no review of it`)
      if (reviewed) reviewed.used = true
      const review = reviewed ? { status: reviewed.status, note: reviewed.note, source: reviewed.source } : null
      edges.push({
        schedule: id, from: payer.id, fromName: row.ministry_as_printed, fromJoin: payer.join, ...(payer.why ? { fromWhy: payer.why } : {}),
        to: row.body_id, toName: row.payee_as_printed, toJoin: row.match_rule, ...(toWhy ? { toWhy } : {}), ...(review ? { review } : {}), amount, row: sourceRow
      })
    }
    if (edges.length !== coverage.matchedRows) fail(`transfers/fye${fye}.csv has ${edges.length} rows, totals.csv says ${coverage.matchedRows}`)
    if (edges.reduce((total, edge) => total + edge.amount, 0) !== coverage.matchedTotal) fail(`transfers/fye${fye}.csv does not add to totals.csv's matched total`)
    for (const payer of payers.values()) {
      const by = matchedBy.get(payer.name) ?? { rows: 0, total: 0 }
      if (by.rows !== payer.matchedRows || by.total !== payer.matchedTotal) fail(`FYE ${fye} ${payer.name}: matched rows disagree with payer-totals.csv`)
    }

    const target = yearOf(year)
    target.schedules.push({
      id, kind: 'transfer', payer: null,
      title: `Government Transfers for the Fiscal Year Ended March 31, ${fye}`,
      source: { title: TRANSFERS_TITLE, url: file.source_url, dataset: TRANSFERS_DATASET, ...(versionOf('transfers', String(fye)) ? { version: versionOf('transfers', String(fye)) } : {}) },
      period: { label: year, start, end }, basis: 'cash', status: 'actual', threshold: 25000, unit: 'dollars',
      method: 'catalogue csv', locator: 'row',
      coverage: { ...coverage, recipients: Number(file.bodies), ...(unmatchedYear ? { unmatched: unmatchedYear } : {}) },
      payers: [...payers.values()].sort((a, b) => b.total - a.total || byText(a.name, b.name))
    })
    target.edges.push(...edges)
  }
  for (const [key, reviewed] of dateReviews) if (!reviewed.used) fail(`transfers/date-review.csv: ${key} names no transfer row`)
  for (const row of payerIds) if (!decisionUsed.has(row)) fail(`transfers/payer-ids.csv: ${row.as_printed} ${row.fye} matches no printed payer`)

  // ── Supplier schedules ───────────────────────────────────────────────────────────────────────────

  const indexFile = join(suppliers, 'index.csv')
  const supplierSchedules = []
  // Rows typed by hand as other than a payment for goods or services, each by its schedule and its
  // name exactly as printed (suppliers/relationships.csv). Every one must name a matched row.
  const relationships = new Map()
  const relationshipFile = join(suppliers, 'relationships.csv')
  if (existsSync(relationshipFile)) {
    for (const row of csv(relationshipFile)) {
      const key = `${row.payer_id}|${row.kind}|${row.period_label}|${row.supplier_as_printed}`
      if (!RELATIONSHIPS.includes(row.relationship)) fail(`suppliers/relationships.csv: ${key} relationship ${JSON.stringify(row.relationship)}`)
      if (!row.note) fail(`suppliers/relationships.csv: ${key} has no note`)
      if (relationships.has(key)) fail(`suppliers/relationships.csv: ${key} twice`)
      relationships.set(key, { relationship: row.relationship, used: false })
    }
  }
  if (existsSync(indexFile)) {
    const seen = new Map()
    for (const entry of csv(indexFile)) {
      const where = `suppliers/index.csv ${entry.payer_id} ${entry.kind} ${entry.period_label}`
      const payer = entry.payer_id
      const kind = SCHEDULE_KINDS[entry.kind] ?? fail(`${where}: kind is ${JSON.stringify(entry.kind)}, not one of ${Object.keys(SCHEDULE_KINDS).join(', ')}`)
      if (!isSiteBody(payer) && !entities.has(payer)) fail(`${where}: ${payer} is not a site body or an entity in suppliers/entities.csv`)
      if (!entry.period_label || /[\\/]/.test(entry.period_label) || /-grants$/.test(entry.period_label)) fail(`${where}: period_label is the schedule's own label; a grants schedule says so in kind`)
      if (!ISO.test(entry.period_start) || !ISO.test(entry.period_end) || entry.period_start > entry.period_end) fail(`${where}: period ${entry.period_start} to ${entry.period_end}`)
      // One schedule of a kind per payer and period: two whose dates overlap would count a payment twice.
      const same = `${payer} ${entry.kind}`
      for (const other of seen.get(same) ?? []) {
        if (other.period_label === entry.period_label) fail(`${where}: twice`)
        if (other.period_start <= entry.period_end && entry.period_start <= other.period_end) fail(`${where}: overlaps ${other.period_label} (${other.period_start} to ${other.period_end})`)
      }
      seen.set(same, [...(seen.get(same) ?? []), entry])
      if (isSiteBody(payer) && !standsDuring(payer, entry.period_start, entry.period_end)) fail(`${where}: ${payer} does not stand in the period`)
      if (!/^https?:\/\//.test(entry.document_url)) fail(`${where}: document_url`)
      if (!['yes', 'no'].includes(entry.reconciled)) fail(`${where}: reconciled is ${JSON.stringify(entry.reconciled)}`)
      if (!SCHEDULE_BASES.includes(entry.basis)) fail(`${where}: basis is ${JSON.stringify(entry.basis)}, not one of ${SCHEDULE_BASES.join(', ')}`)
      if (!['yes', 'no'].includes(entry.basis_stated) || !entry.basis_wording) fail(`${where}: basis_stated and basis_wording say whether and where the document states its basis`)
      const whole = (key) => {
        const value = Number(entry[key])
        if (entry[key] === '' || !Number.isInteger(value) || value < 0) fail(`${where}: ${key} is ${JSON.stringify(entry[key])}`)
        return value
      }
      const amountOf = (key) => {
        const value = printedAmount(entry[key], `${where} ${key}`)
        if (value === null) fail(`${where}: ${key} is blank`)
        return value
      }
      const year = fiscalYearOf(entry.period_end)
      const id = `${kind.prefix}:${payer}:${entry.period_label}`
      const key = `${entry.period_label}${kind.suffix}`
      const file = join(suppliers, payer, `${key}.csv`)
      if (!existsSync(file)) fail(`${where}: no ${payer}/${key}.csv`)
      const rows = csv(file)
      const sourceRows = new Set()
      const edges = rows.map((row) => {
        const at = `suppliers/${payer}/${key}.csv row ${row.source_row}`
        const sourceRow = Number(row.source_row)
        if (!Number.isInteger(sourceRow) || sourceRow < 1) fail(`${at}: source_row`)
        if (sourceRows.has(sourceRow)) fail(`${at}: source_row twice`)
        sourceRows.add(sourceRow)
        if (!/^-?\d+(\.\d{2})?$/.test(row.amount)) fail(`${at}: amount ${JSON.stringify(row.amount)} is not whole dollars or dollars and cents`)
        const page = Number(row.pdf_page)
        if (row.pdf_page !== '' && (!Number.isInteger(page) || page < 1)) fail(`${at}: pdf_page`)
        // A payee is a site body or an entity, or (contract addendum, item 2) a ministry episode or the
        // Legislative Assembly, joined by a hand decision and standing in the schedule's period.
        const episode = EPISODES.has(row.body_id)
        const assembly = row.body_id === 'legislative-assembly'
        if (!isSiteBody(row.body_id) && !entities.has(row.body_id) && !episode && !assembly) fail(`${at}: ${row.body_id} is not a site body, entity, ministry episode or office`)
        if (isSiteBody(row.body_id) && !standsDuring(row.body_id, entry.period_start, entry.period_end)) fail(`${at}: ${row.body_id} does not stand in the period`)
        if (episode && !episodeStandsDuring(row.body_id, entry.period_start, entry.period_end)) fail(`${at}: the episode ${row.body_id} does not stand in the period`)
        if ((episode || assembly) && row.match_rule !== 'decision') fail(`${at}: a ministry or office is joined only by a decision, not ${row.match_rule}`)
        if (!MATCH_RULES.includes(row.match_rule)) fail(`${at}: match rule ${row.match_rule}`)
        if (!row.supplier_as_printed) fail(`${at}: no supplier name`)
        nodeOf(row.body_id)
        const typed = relationships.get(`${payer}|${entry.kind}|${entry.period_label}|${row.supplier_as_printed}`)
        if (typed) typed.used = true
        const toWhy = row.match_rule === 'decision' ? decisionFor('suppliers', row.supplier_as_printed, { payer, period: entry.period_label, first: entry.period_start, last: entry.period_end, body: row.body_id, at }) : null
        return {
          schedule: id, from: payer, fromName: entry.payer_as_printed, fromJoin: 'schedule',
          to: row.body_id, toName: row.supplier_as_printed, toJoin: row.match_rule, ...(toWhy ? { toWhy } : {}), amount: Number(row.amount),
          row: sourceRow, ...(row.pdf_page !== '' ? { page } : {}), ...(typed ? { rel: typed.relationship } : {})
        }
      })
      const matchedRows = whole('matched_rows')
      const matchedTotal = amountOf('matched_total')
      if (matchedRows > whole('rows')) fail(`${where}: more matched rows than rows`)
      if (edges.length !== matchedRows) fail(`${where}: matched_rows is ${matchedRows}, the file has ${edges.length}`)
      if (cents(edges.reduce((total, edge) => total + edge.amount, 0)) !== cents(matchedTotal)) fail(`${where}: matched_total is ${matchedTotal}, the file adds to ${edges.reduce((total, edge) => total + edge.amount, 0)}`)
      const listed = printedAmount(entry.listed_total_as_printed, `${where} listed_total_as_printed`)
      const total = amountOf('parsed_total')
      if (entry.reconciled === 'yes' && (listed === null || cents(listed) !== cents(total))) fail(`${where}: reconciled is yes but the parsed total ${total} is not the printed listed total ${listed}`)
      if (entry.reconciled === 'no' && !entry.note) fail(`${where}: not reconciled, and no note says why`)
      if (entry.reconciled === 'no' && listed !== null && cents(listed) === cents(total)) fail(`${where}: reconciled is no, but the parsed total is the printed listed total`)
      const under = printedAmount(entry.under_threshold_total_as_printed, `${where} under_threshold_total_as_printed`)
      const grand = printedAmount(entry.grand_total_as_printed, `${where} grand_total_as_printed`)
      // The printed totals add up, or the note says, in these words, that the document's own do not.
      if (listed !== null && under !== null && grand !== null && cents(listed) + cents(under) !== cents(grand) && !/printed totals do not add/.test(entry.note)) fail(`${where}: the printed listed and under-threshold totals do not add to the printed grand total, and the note does not say so`)
      // A schedule printed in dollars and cents is shown in cents throughout, its whole-dollar rows too.
      const printsCents = [...rows.map((row) => row.amount), entry.listed_total_as_printed, entry.under_threshold_total_as_printed, entry.grand_total_as_printed, entry.parsed_total].some((text) => /\.\d{2}$/.test(String(text ?? '').trim()))
      nodeOf(payer)
      const pages = [entry.pdf_page_first, entry.pdf_page_last].map(Number)
      const schedule = {
        id, kind: entry.kind, payer, payerName: entry.payer_as_printed,
        title: entry.schedule_title,
        source: {
          title: entry.document_title, url: entry.document_url, ...(pages.every((page) => Number.isInteger(page) && page > 0) ? { pages } : {}),
          ...(versionOf('suppliers', `${payer}/${entry.period_label}`) ? { version: versionOf('suppliers', `${payer}/${entry.period_label}`) } : {})
        },
        period: { label: entry.period_label, start: entry.period_start, end: entry.period_end },
        // What the amounts are, as the document says or as read from its own words; never cash by default.
        basis: entry.basis, basisStated: entry.basis_stated === 'yes', basisWording: entry.basis_wording, status: 'actual', threshold: entry.threshold === '' ? null : Number(entry.threshold), unit: entry.unit || 'dollars',
        ...(printsCents ? { cents: true } : {}),
        method: entry.method, locator: 'page',
        coverage: {
          rows: whole('rows'), total, matchedRows, matchedTotal,
          listedTotal: listed,
          underThresholdTotal: under,
          grandTotal: grand,
          reconciled: entry.reconciled === 'yes'
        },
        ...(entry.checked ? { checked: entry.checked } : {}),
        ...(entry.note ? { note: entry.note } : {})
      }
      if (schedule.threshold !== null && !Number.isFinite(schedule.threshold)) fail(`${where}: threshold`)
      yearOf(year).schedules.push(schedule)
      yearOf(year).edges.push(...edges)
      supplierSchedules.push({ year, schedule })
    }
  }
  for (const [key, typed] of relationships) if (!typed.used) fail(`suppliers/relationships.csv: ${key} names no matched row`)

  // ── The Province's Other Supplier Payments ──────────────────────────────────────────────────────
  //
  // One schedule a fiscal year: every supplier the Consolidated Revenue Fund paid $25,000 or more,
  // with no paying ministry. The payer is the fund as a whole (an entity), so nothing here is
  // attributed to a ministry. Lines that are not one supplier (debt servicing, revenue refunds and the
  // like, crf-suppliers/aggregate-lines.csv) are counted in the coverage, never as edges.

  const crfSchedules = []
  if (existsSync(join(crf, 'totals.csv'))) {
    if (!entities.has(CRF_PAYER)) fail(`crf-suppliers/ needs ${CRF_PAYER} in suppliers/entities.csv`)
    const summary = new Map(csv(join(crf, 'summary.csv')).map((row) => [Number(row.fye), row]))
    for (const file of csv(join(crf, 'totals.csv'))) {
      const fye = Number(file.fye)
      const year = yearOfFye(fye)
      const { start, end } = periodOf(year)
      const id = `crf-suppliers:${year}`
      const where = `crf-suppliers/fye${fye}.csv`
      const printed = summary.get(fye) ?? fail(`crf-suppliers/summary.csv: no row for FYE ${fye}`)
      const thousands = (key) => {
        const value = Number(printed[key])
        if (printed[key] === '' || !Number.isInteger(value)) fail(`crf-suppliers/summary.csv FYE ${fye}: ${key}`)
        return value
      }
      const listed = thousands('listed_thousands')
      const underThreshold = thousands('under_threshold_thousands')
      const benefitsTransfer = thousands('benefits_transfer_thousands')
      const scheduleTotal = thousands('schedule_total_thousands')
      if (listed + underThreshold + benefitsTransfer !== scheduleTotal) fail(`crf-suppliers/summary.csv FYE ${fye}: the printed lines do not add to the printed total`)
      const reconciled = Math.round(Number(file.total) / 1000) === listed
      if ((file.reconciled === 'yes') !== reconciled) fail(`crf-suppliers/totals.csv FYE ${fye}: reconciled is ${file.reconciled}`)
      if (!reconciled && !printed.note) fail(`crf-suppliers/summary.csv FYE ${fye}: not reconciled, and no note says why`)

      const sourceRows = new Set()
      const edges = csv(join(crf, `fye${fye}.csv`)).map((row) => {
        const sourceRow = Number(row.source_row)
        const at = `${where} row ${row.source_row}`
        if (Number(row.fye) !== fye) fail(`${at}: a row of FYE ${row.fye}`)
        if (!Number.isInteger(sourceRow) || sourceRow < 2) fail(`${at}: source_row`)
        if (sourceRows.has(sourceRow)) fail(`${at}: source_row twice`)
        sourceRows.add(sourceRow)
        if (!/^-?\d+$/.test(row.amount)) fail(`${at}: amount ${JSON.stringify(row.amount)} is not whole dollars`)
        if (!isSiteBody(row.body_id) && !entities.has(row.body_id)) fail(`${at}: ${row.body_id} is not a site body or an entity`)
        if (isSiteBody(row.body_id) && !standsDuring(row.body_id, start, end)) fail(`${at}: ${row.body_id} does not stand in ${year}`)
        if (!MATCH_RULES.includes(row.match_rule)) fail(`${at}: match rule ${row.match_rule}`)
        if (!row.supplier_as_printed) fail(`${at}: no supplier name`)
        nodeOf(row.body_id)
        const toWhy = row.match_rule === 'decision' ? decisionFor('crf', row.supplier_as_printed, { first: start, last: end, body: row.body_id, at }) : null
        return {
          schedule: id, from: CRF_PAYER, fromName: 'Consolidated Revenue Fund', fromJoin: 'schedule',
          to: row.body_id, toName: row.supplier_as_printed, toJoin: row.match_rule, ...(toWhy ? { toWhy } : {}), amount: Number(row.amount), row: sourceRow
        }
      })
      const coverage = {
        rows: Number(file.rows), total: Number(file.total), matchedRows: Number(file.matched_rows), matchedTotal: Number(file.matched_total),
        recipients: Number(file.bodies), listedTotal: null, underThresholdTotal: null, grandTotal: null, reconciled,
        aggregateRows: Number(file.aggregate_rows), aggregateTotal: Number(file.aggregate_total),
        printed: { unit: 'thousands', listed, underThreshold, benefitsTransfer, total: scheduleTotal }
      }
      for (const [key, value] of Object.entries(coverage)) if (typeof value === 'number' && !Number.isInteger(value)) fail(`crf-suppliers/totals.csv FYE ${fye}: ${key}`)
      if (edges.length !== coverage.matchedRows) fail(`${where} has ${edges.length} rows, totals.csv says ${coverage.matchedRows}`)
      if (edges.reduce((sum, edge) => sum + edge.amount, 0) !== coverage.matchedTotal) fail(`${where} does not add to totals.csv's matched total`)
      if (new Set(edges.map((edge) => edge.to)).size !== coverage.recipients) fail(`${where}: totals.csv's bodies is not the file's`)
      if (!/^https:\/\//.test(file.source_url) || !/^https:\/\//.test(printed.document_url)) fail(`crf-suppliers FYE ${fye}: a source URL`)
      const schedule = {
        id, kind: 'supplier-payment', payer: CRF_PAYER, payerName: 'Consolidated Revenue Fund',
        title: `Other Suppliers for the Fiscal Year Ended March 31, ${fye} (Details of payees receiving $25,000 or more)`,
        source: {
          title: CRF_TITLE, url: file.source_url, dataset: CRF_DATASET, format: file.format,
          ...(versionOf('crf-suppliers', String(fye)) ? { version: versionOf('crf-suppliers', String(fye)) } : {}),
          publication: {
            title: `Public Accounts ${year.replace('-', '/')}, Consolidated Revenue Fund Detailed Schedules of Payments: Summary of Payments, Other Suppliers`,
            url: printed.document_url, page: Number(printed.pdf_page)
          }
        },
        period: { label: year, start, end }, basis: 'cash', status: 'actual', threshold: 25000, unit: 'dollars',
        method: file.format === 'xlsx' ? 'catalogue xlsx (labelled CSV)' : 'catalogue csv', locator: 'row',
        coverage,
        ...(printed.note ? { note: printed.note } : {})
      }
      yearOf(year).schedules.push(schedule)
      yearOf(year).edges.push(...edges)
      crfSchedules.push({ year, schedule })
    }
    nodeOf(CRF_PAYER)
  }

  // ── Writing ──────────────────────────────────────────────────────────────────────────────────────

  const files = new Map()
  const index = []
  const indexEntry = (schedule) => ({
    id: schedule.id, payer: schedule.payer, label: schedule.period.label, start: schedule.period.start, end: schedule.period.end,
    rows: schedule.coverage.rows, total: schedule.coverage.total, matchedRows: schedule.coverage.matchedRows, matchedTotal: schedule.coverage.matchedTotal,
    reconciled: schedule.coverage.reconciled
  })
  const nodes = new Map()
  const role = (id, key, year) => {
    if (!nodes.has(id)) nodes.set(id, { ...nodeOf(id), roles: {} })
    const roles = nodes.get(id).roles
    if (!roles[key]) roles[key] = new Set()
    roles[key].add(year)
  }
  const kindKey = { transfer: ['tp', 'tr'], 'supplier-payment': ['sp', 'sr'], grant: ['gp', 'gr'] }
  for (const year of [...years.keys()].sort()) {
    const { period, schedules, edges } = years.get(year)
    const kindOf = new Map(schedules.map((schedule) => [schedule.id, schedule.kind]))
    const order = new Map(schedules.map((schedule, at) => [schedule.id, at]))
    // Transfers first, then the bodies' own supplier schedules, then their grants schedules, then the
    // Province's Other Supplier Payments (added later: kept last so the order of the earlier schedules
    // does not change).
    const rank = (schedule) => (schedule.kind === 'transfer' ? 0 : schedule.payer === CRF_PAYER ? 3 : schedule.kind === 'grant' ? 2 : 1)
    schedules.sort((a, b) => rank(a) - rank(b) || byText(a.id, b.id))
    schedules.forEach((schedule, at) => order.set(schedule.id, at))
    edges.sort((a, b) => order.get(a.schedule) - order.get(b.schedule) || byText(a.fromName, b.fromName) || b.amount - a.amount || a.row - b.row)
    const ids = new Set()
    for (const edge of edges) {
      const [paying, paid] = kindKey[kindOf.get(edge.schedule)]
      if (edge.from) { ids.add(edge.from); role(edge.from, paying, year) }
      ids.add(edge.to); role(edge.to, paid, year)
    }
    for (const schedule of schedules) {
      if (schedule.payer) { ids.add(schedule.payer); role(schedule.payer, kindKey[schedule.kind][0], year) }
      for (const payer of schedule.payers ?? []) if (payer.id) { ids.add(payer.id); role(payer.id, kindKey[schedule.kind][0], year) }
    }
    const yearNodes = Object.fromEntries([...ids].sort().map((id) => [id, nodeOf(id)]))
    // Each hand decision an edge or paying ministry of the year rests on, once, under its reference.
    const refs = new Set([...edges.flatMap((edge) => [edge.fromWhy, edge.toWhy]), ...schedules.flatMap((schedule) => (schedule.payers ?? []).map((payer) => payer.why))].filter(Boolean))
    const decisions = Object.fromEntries([...refs].sort().map((ref) => [ref, decisionRefs.get(ref)]))
    files.set(`${year}.json`, `${JSON.stringify({ year, period, checked: MONEY_CHECKED, schedules, edges, nodes: yearNodes, decisions })}\n`)
    const transfer = schedules.find((schedule) => schedule.kind === 'transfer')
    index.push({
      year, start: period.start, end: period.end, schedules: schedules.length, edges: edges.length,
      // The unmatched breakdown stays in the year file; the index keeps the counts search needs.
      ...(transfer ? { transfer: { ...Object.fromEntries(Object.entries(transfer.coverage).filter(([key]) => key !== 'unmatched')), payers: transfer.payers.length, edges: edges.filter((edge) => edge.schedule === transfer.id).length } } : {}),
      supplierPayment: schedules.filter((schedule) => schedule.kind === 'supplier-payment').map(indexEntry),
      // Grants and contributions, only in a year that has a grants schedule: never mixed into supplierPayment.
      ...(schedules.some((schedule) => schedule.kind === 'grant') ? { grant: schedules.filter((schedule) => schedule.kind === 'grant').map(indexEntry) } : {})
    })
  }

  // Per organization: its name and type, and the fiscal years it pays or is paid in, by kind, as runs
  // of consecutive fiscal years, each [first, last] ("2024-25" alone is ["2024-25", "2024-25"]).
  const runs = (set) => {
    const starts = [...set].map((year) => Number(year.slice(0, 4))).sort((a, b) => a - b)
    const out = []
    for (const start of starts) {
      const last = out.at(-1)
      if (last && last[1] === start - 1) last[1] = start
      else out.push([start, start])
    }
    return out.map((run) => run.map((start) => yearOfFye(start + 1)))
  }
  const indexNodes = Object.fromEntries([...nodes.keys()].sort().map((id) => {
    const { name, type, kind, control, roles } = nodes.get(id)
    const entity = entities.get(id)
    const also = searchNamesOf(id, name, entity?.aliases ? entity.aliases.split('|') : [])
    return [id, {
      n: name, t: type, ...(kind ? { k: kind } : {}), ...(control ? { g: control } : {}),
      ...(also.length ? { a: also } : {}),
      // An entity's key in the site's salaries data, so its card can go to its employer record, and its
      // profile in the gallery's register where that employer has one (a municipality's logo and arms).
      ...(entity?.link ? { l: entity.link } : {}),
      ...(entity?.link && MUNICIPAL_PROFILE_BY_EMPLOYER[entity.link] ? { p: MUNICIPAL_PROFILE_BY_EMPLOYER[entity.link] } : {}),
      ...Object.fromEntries(Object.keys(roles).sort().map((key) => [key, runs(roles[key])]))
    }]
  }))
  const sources = {
    transfers: { title: TRANSFERS_TITLE, url: TRANSFERS_DATASET },
    // One entry for the Province's yearly files (each year file's schedule names its own file).
    crfSuppliers: { title: CRF_TITLE, url: CRF_DATASET },
    suppliers: supplierSchedules.map(({ schedule }) => ({ id: schedule.id, payer: schedule.payer, title: schedule.source.title, url: schedule.source.url }))
  }
  // The release: a fingerprint of everything generated (each year file, the index's years, sources and
  // organizations), so a citation link or an export names the exact data it was made from. It changes
  // with any change of content, two on one day included; MONEY_CHECKED stays the readable date.
  const fingerprint = createHash('sha256')
  for (const name of [...files.keys()].sort()) fingerprint.update(name).update('\0').update(files.get(name)).update('\0')
  fingerprint.update(JSON.stringify([index, sources, indexNodes]))
  const release = fingerprint.digest('hex').slice(0, 12)
  for (const [name, text] of files) files.set(name, `{"release":${JSON.stringify(release)},${text.slice(1)}`)
  const indexSource = `// Generated by scripts/build-money.mjs from research/finance/ (transfers/, suppliers/,
// crf-suppliers/). Do not edit.
//
// MONEY_YEARS: each provincial fiscal year with a reported relationship, its dates, how many
// schedules and edges its file holds, the Government Transfers schedule's coverage (rows and total of
// the whole published file, the rows and total matched to site bodies, paying ministries, recipient
// bodies, edges), and each supplier schedule's coverage, the Province's own Other Supplier Payments
// (crf-suppliers:<year>, paid by the consolidated-revenue-fund entity, no ministry) last; in a year
// with one, each schedule of grants and contributions (grant). Coverage is never summed across
// schedules.
// MONEY_NODES: per organization id, n its name, t its type (ministry, office, body, sub-agency,
// local, related, entity; k an entity's kind, g how it stands to government, l its key in the
// salaries data, p its profile in the gallery's register), a the other names it
// may be searched by (short name, aliases, recorded and legal names), and the fiscal years it pays (tp, sp, gp) or is paid
// (tr, sr, gr) in government transfers (t…), supplier payments (s…) and grants and contributions
// (g…), as runs of consecutive fiscal years, each [first, last]. A ministry is a payer (tp) in every year the schedule prints it, even
// when none of its payees is a site body. The edges themselves are in
// public/money/<fiscal-year>.json (research/finance/README.md, section E).
// MONEY_CHECKED is the day the data was last checked; MONEY_RELEASE a fingerprint of its content
// (SHA-256, first 12 hex digits), which every year file carries as "release" and links cite.

export const MONEY_CHECKED = ${JSON.stringify(MONEY_CHECKED)}
export const MONEY_RELEASE = ${JSON.stringify(release)}
export const MONEY_YEARS = ${JSON.stringify(index)}
export const MONEY_SOURCES = ${JSON.stringify(sources, null, 2)}
export const MONEY_NODES = ${JSON.stringify(indexNodes)}
`
  // Salaries held for an organization, for its holdings panel: the employer key the Salaries view
  // opens (the salary index's, a body's own salaryEmployers, an entity's link) and, where the
  // government salary index holds the employer, its first and last year and how many years. Keyed by
  // organization id, for every organization with either, so a finance-only body has one too.
  // Years come from the Salaries view's own employer index (public/salaries/employers/index.json:
  // per employer, disclosure rows per reporting period), else the government salary index.
  const employerIndexFile = resolve('public/salaries/employers/index.json')
  const employerIndex = existsSync(employerIndexFile) ? JSON.parse(readFileSync(employerIndexFile, 'utf8')) : null
  const periodLabels = (employerIndex?.years ?? []).map((year) => String(year?.label ?? year).replace('/', '-'))
  const employers = new Map((employerIndex?.employers ?? []).map((entry) => [entry.slug, entry]))
  const salaries = {}
  const salaryOf = (id, slug) => {
    if (!slug || salaries[id]) return
    const counted = employers.get(slug)?.counts
    // Reporting periods are fiscal ("2024-25") or calendar ("2024"), each listed once, in order.
    const years = counted ? periodLabels.filter((_, at) => counted[at] > 0) : Object.keys(SALARY_INDEX[slug] ?? {}).sort()
    salaries[id] = { l: slug, ...(years.length ? { y: [years[0], years.at(-1), years.length] } : {}) }
  }
  for (const [id, slug] of Object.entries(SALARY_EMPLOYERS)) salaryOf(id, slug)
  for (const entry of employers.values()) if (entry.body) salaryOf(entry.body, entry.slug)
  for (const [id, body] of [...atlas, ...related]) salaryOf(id, body.salaryEmployers?.[0]?.slug)
  for (const [id, entity] of entities) salaryOf(id, entity.link)
  const holdingsSource = `// Generated by scripts/build-money.mjs from public/salaries/employers/index.json,
// src/government/salaryIndex.js, the site's bodies and research/finance/suppliers/entities.csv. Do not edit.
//
// MONEY_SALARIES: per organization id, l the employer key the Salaries view opens, and y, [first
// reporting period, last, number of periods with disclosure rows] (public/salaries/employers/index.json;
// a period is a fiscal year "2024-25" or a calendar year "2024"). Without y no row is imported for it.

export const MONEY_SALARIES = ${JSON.stringify(Object.fromEntries(Object.entries(salaries).sort(([a], [b]) => a.localeCompare(b))))}
`
  const stats = {
    years: index.length,
    edges: index.reduce((total, year) => total + year.edges, 0),
    supplierSchedules: supplierSchedules.filter(({ schedule }) => schedule.kind === 'supplier-payment').length,
    grantSchedules: supplierSchedules.filter(({ schedule }) => schedule.kind === 'grant').length,
    crfSchedules: crfSchedules.length,
    nodes: nodes.size,
    joins,
    release
  }
  return { files, indexSource, holdingsSource, stats }
}

// ── Command line ─────────────────────────────────────────────────────────────────────────────────

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const CHECK = process.argv.includes('--check')
  const INDEX_OUT = resolve('src/government/moneyIndex.js')
  const HOLDINGS_OUT = resolve('src/government/moneyHoldings.js')
  const PUBLIC_OUT = resolve('public/money')
  const { files, indexSource, holdingsSource, stats } = buildMoney()
  if (CHECK) {
    const stale = []
    if (!existsSync(INDEX_OUT) || readFileSync(INDEX_OUT, 'utf8') !== indexSource) stale.push(INDEX_OUT)
    if (!existsSync(HOLDINGS_OUT) || readFileSync(HOLDINGS_OUT, 'utf8') !== holdingsSource) stale.push(HOLDINGS_OUT)
    const onDisk = existsSync(PUBLIC_OUT) ? readdirSync(PUBLIC_OUT) : []
    for (const [name, text] of files) if (!onDisk.includes(name) || readFileSync(join(PUBLIC_OUT, name), 'utf8') !== text) stale.push(`public/money/${name}`)
    for (const name of onDisk) if (!files.has(name)) stale.push(`public/money/${name} (no longer generated)`)
    if (stale.length) { console.error(`Money outputs need rebuilding (node scripts/build-money.mjs):\n${stale.join('\n')}`); process.exit(1) }
  } else {
    writeFileSync(INDEX_OUT, indexSource)
    writeFileSync(HOLDINGS_OUT, holdingsSource)
    if (existsSync(PUBLIC_OUT)) rmSync(PUBLIC_OUT, { recursive: true })
    mkdirSync(PUBLIC_OUT, { recursive: true })
    for (const [name, text] of files) writeFileSync(join(PUBLIC_OUT, name), text)
  }
  const joined = stats.joins.filter((each) => each.id)
  console.log(`${stats.years} years, ${stats.edges} edges, ${stats.supplierSchedules} supplier schedules, ${stats.grantSchedules} grants schedules, ${stats.crfSchedules} CRF supplier schedules, ${stats.nodes} organizations; transfer payers joined ${joined.length} of ${stats.joins.length} (by rows ${joined.reduce((sum, each) => sum + each.rows, 0)} of ${stats.joins.reduce((sum, each) => sum + each.rows, 0)}); release ${stats.release}${CHECK ? ' — up to date' : ''}`)
  if (process.argv.includes('--report')) {
    for (const fye of [...new Set(stats.joins.map((each) => each.fye))]) {
      const all = stats.joins.filter((each) => each.fye === fye)
      const done = all.filter((each) => each.id)
      const pct = (part, whole) => `${((100 * part) / whole).toFixed(1)}%`
      const dollars = (list) => list.reduce((sum, each) => sum + each.total, 0)
      console.log(`FYE ${fye}: ${done.length}/${all.length} payers joined (${pct(dollars(done), dollars(all))} of dollars); unjoined: ${all.filter((each) => !each.id).map((each) => JSON.stringify(each.printed)).join(', ') || 'none'}`)
    }
  }
}
