// Builds src/government/historyData.js from the government-history research.
//
// The government diagram knows who led every ministry, and which Crown corporations, agencies and
// officers stood around it, for the present. This brings the past up to the same standard:
//
//   * every cabinet portfolio since 1871 and who held it, matched to the ministry episode it
//     headed — mostly from the Legislative Library's "British Columbia Executive Council
//     Appointments 1871–1986" and its cabinet lists since, cross-checked against Wikipedia;
//   * Crown corporations and agencies that stood at some point, including the ones since wound up
//     or renamed, with the years they stood and what each became;
//   * who held the Speakership, the officers of the Legislature and the chief justiceships, year by
//     year.
//
// Run with the research directory's path:
//
//   npm run build:government-history
//
// It reads the committed research in research/history/ (see research/README.md); GOVERNMENT_HISTORY_SOURCE points it
// elsewhere.
//
// The output is committed: like the ministry history it is a fixed record, not something that
// re-derives per machine.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { MINISTRY_EPISODES } from '../src/government/episodes.js'
import { CURRENT_BODIES } from '../src/government/currentData.js'
import { LINK_TYPES, PROVINCE } from '../src/government/bodyLinks.js'
import { dateBound, ledger } from './evidence-integrity.mjs'
import { applyDecisions, readDecisions } from './research-decisions.mjs'

const accounting = ledger()
const SOURCE = process.env.GOVERNMENT_HISTORY_SOURCE || 'research/history'

const read = (name) => JSON.parse(readFileSync(resolve(SOURCE, name), 'utf8'))
const ERAS = ['1871-1903', '1903-1941', '1941-1975', '1975-1991', '1991-2011', '2011-2026']
const OUT = resolve('src/government/historyData.js')

// ── Sources, stored once and referred to by index ────────────────────────────────────────────────

const sources = []
const sourceIndex = (url) => {
  if (!url) return null
  const clean = String(url).trim()
  let index = sources.indexOf(clean)
  if (index < 0) { sources.push(clean); index = sources.length - 1 }
  return index
}

// ── Portfolios to ministry episodes ──────────────────────────────────────────────────────────────

/** The words that name what a portfolio or ministry is for, with the furniture folded away. */
const STOP = new Set(['of', 'and', 'the', 'for', 'minister', 'ministry', 'department', 'dept', 'provincial', 'responsible', 'chief', 'commissioner'])
const words = (name) => String(name).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[‘’ʼ']/g, '').replace(/&/g, ' and ').replace(/-/g, ' ').replace(/\bsports\b/g, 'sport').replace(/\bcommunications\b/g, 'communication')
  .replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((word) => word && !STOP.has(word))
const key = (name) => words(name).join(' ')

/** Old department names that differ from the portfolio that headed them; a list where it had more than one style. */
const ALIASES = {
  'railway': 'railways',
  // The Public Accounts set the Treasury Department under the Minister of Finance every year from
  // 1899 to 1916, while the Executive Council appointed that minister "Minister of Finance and
  // Agriculture" until June 1916 (Public Accounts 1899-1916; research/WANTED.md D2).
  'treasury': ['finance', 'finance agriculture'],
  'fisheries': 'fisheries',
  'justice': 'justice attorney general'
}

const day = dateBound
const episodeSpan = (episode) => [`${episode.from}-01-01`, episode.to === null ? '9999-12-31' : `${episode.to}-12-31`]
const overlaps = (a0, a1, b0, b1) => a0 <= b1 && b0 <= a1

const terms = ERAS.flatMap((era) => read(`ministers-${era}.json`).records)
const byEpisode = new Map()
let matched = 0
const unmatched = new Map()

for (const term of terms) {
  const from = day(term.from)
  const to = day(term.to, true) ?? '9999-12-31'
  const termKey = key(term.llbc_portfolio ?? term.portfolio)
  const candidates = MINISTRY_EPISODES.filter((episode) => {
    const [start, end] = episodeSpan(episode)
    return overlaps(from, to, start, end)
  })
  // Exact, then an alias, then the closest word set that contains the other.
  let hits = candidates.filter((episode) => key(episode.name) === termKey || [ALIASES[key(episode.name)] ?? []].flat().includes(termKey))
  if (!hits.length) {
    const mine = new Set(words(term.portfolio))
    const scored = candidates.map((episode) => {
      const theirs = new Set(words(episode.name))
      if (!theirs.size || !mine.size) return null
      const contains = [...theirs].every((word) => mine.has(word)) || [...mine].every((word) => theirs.has(word))
      if (!contains) return null
      const extra = [...mine].filter((word) => !theirs.has(word)).length + [...theirs].filter((word) => !mine.has(word)).length
      return { episode, extra }
    }).filter(Boolean).sort((a, b) => a.extra - b.extra)
    // Only a near match, and only one: a one-word portfolio must not claim every ministry it is part of.
    if (scored.length && scored[0].extra <= 2 && (scored.length === 1 || scored[1].extra > scored[0].extra)) hits = [scored[0].episode]
  }
  if (!hits.length) {
    accounting.record(`appointment:${terms.indexOf(term)}`, 'unresolved_unmapped', term, { reason: 'No matching ministry; appointment retained here, not assumed invalid' })
    unmatched.set(term.portfolio, (unmatched.get(term.portfolio) ?? 0) + 1)
    continue
  }
  accounting.record(`appointment:${terms.indexOf(term)}`, 'accepted', term, { output_ids: hits.map((e) => e.id) })
  matched += 1
  for (const episode of hits) {
    if (!byEpisode.has(episode.id)) byEpisode.set(episode.id, [])
    byEpisode.get(episode.id).push([
      term.holder,
      String(term.from ?? ''),
      term.to ? String(term.to) : null,
      term.portfolio,
      term.party ? String(term.party).replace(/^New Democratic( Party)?$/, 'NDP').replace(/^British Columbia /, '') : null,
      term.acting ? 1 : 0,
      sourceIndex(term.source),
      (term.corroborating_evidence ?? []).map((e) => ({ source: sourceIndex(e.source_url), locator: e.locator, reviewed: e.reviewed_on ?? null }))
    ])
  }
}

for (const list of byEpisode.values()) list.sort((a, b) => a[1].localeCompare(b[1]))

// ── Bodies that stood, and what became of them ───────────────────────────────────────────────────

/** Research ids of bodies the present already draws, under their present ids. */
const SAME_AS = {
  'bc-hydro': 'bc-hydro',
  'insurance-corporation-of-bc': 'icbc',
  'bc-lottery-corporation': 'bclc',
  'bc-housing': 'bc-housing',
  'bc-transit': 'bc-transit',
  'bc-assessment-authority': 'bc-assessment',
  'bc-securities-commission': 'bc-securities-commission',
  'bc-financial-services-authority': 'bc-financial-services-authority',
  'innovate-bc': 'innovate-bc',
  'columbia-basin-trust': 'columbia-basin-trust',
  'columbia-power-corporation': 'columbia-power',
  'destination-bc': 'destination-bc',
  'bc-pavilion-corporation': 'bc-pavilion-corporation',
  'knowledge-network-corporation': 'knowledge-network',
  'royal-bc-museum': 'royal-bc-museum',
  'bc-games-society': 'bc-games-society',
  'transportation-investment-corporation': 'transportation-investment-corporation',
  'infrastructure-bc': 'infrastructure-bc',
  'inbc-investment-corp': 'inbc',
  'legal-services-society': 'legal-aid-bc',
  'skilledtradesbc': 'skilledtradesbc',
  'community-living-bc': 'community-living-bc',
  'first-peoples-cultural-council': 'first-peoples-cultural-council',
  'liquor-distribution-branch': 'liquor-distribution-branch',
  'bc-energy-regulator': 'bc-energy-regulator',
  'fraser-health': 'fraser-health',
  'interior-health': 'interior-health',
  'northern-health': 'northern-health',
  'vancouver-coastal-health': 'vancouver-coastal-health',
  'vancouver-island-health': 'island-health',
  'provincial-health-services-authority': 'provincial-health-services-authority'
}

/**
 * Left out: regional rather than provincial bodies (TransLink and its predecessor), and the Merit
 * Commissioner, which is an officer of the Legislature and is drawn from the office-holders instead.
 *
 * BC Ferry Services is not left out. Since 2003 it has not been an agent of the government, but the
 * Province holds its preferred shares, contracts for its routes and appoints its regulator: it is
 * drawn outside government (kind "independent"), with those relationships in links-*.json.
 */
const OMIT = new Set([
  'greater-vancouver-transportation-authority', 'south-coast-bc-transportation-authority', 'merit-commissioner'
])

/** The latest dated attestation of a body whose end is untraced: [date, source, locator, scope]. */
const lastAttestation = (record) => {
  if (record.endStatus !== 'untraced' && record.endStatus !== 'occurred_date_unknown') return null
  const dated = (record.attestations ?? []).filter((row) => row.date).sort((a, b) => String(a.date).localeCompare(String(b.date)))
  const last = dated.at(-1)
  return last ? [String(last.date), sourceIndex(last.source ?? record.source), last.locator ?? null, last.scope ?? null] : null
}

// bodies.json, then every bodies-*.json, so a new round of research is a new file.
const bodyFiles = ['bodies.json', ...readdirSync(SOURCE).filter((name) => /^bodies-.*\.json$/.test(name)).sort()]
const researched = bodyFiles.flatMap((name) => read(name).records)
for (const record of researched) accounting.record(`bodies.json#${record.id}`, OMIT.has(record.id) ? 'intentionally_excluded' : 'accepted', record, OMIT.has(record.id) ? { reason: 'Outside provincial diagram scope; original succession target retained' } : {})
const idOf = (id) => SAME_AS[id] ?? id
const bodies = researched
  .filter((record) => !OMIT.has(record.id))
  .map((record) => ({
    id: idOf(record.id),
    name: record.name,
    ...(record.shortName ? { shortName: record.shortName } : {}),
    kind: record.kind,
    // A dated ownership view can describe the same legal entity as an earlier private-history
    // record. Keep that identity explicit; it is not incorporation, succession or dissolution.
    ...(record.identityFacetOf ? { identityFacetOf: record.identityFacetOf } : {}),
    ...(record.identityFacet ? { identityFacet: record.identityFacet } : {}),
    established: record.established ? String(record.established) : null,
    ...(record.establishedMeaning ? { establishedMeaning: record.establishedMeaning } : {}),
    // A body whose start is unknown, drawn from the earliest day a source shows it.
    ...(!record.established && record.firstSeen?.date ? { firstSeen: [String(record.firstSeen.date), sourceIndex(record.firstSeen.source), record.firstSeen.locator ?? null] } : {}),
    ended: record.ended ? String(record.ended) : null,
    // What its end was, where that is not plain: a rename, a transfer of its services, a dissolution.
    ...(record.endedMeaning ? { endedMeaning: record.endedMeaning } : {}),
    // A legal end no source gives is untraced, which is not a claim that it still stands; one known to
    // have happened on a day not found is occurred_date_unknown. A known end needs neither.
    ...(record.endStatus && record.endStatus !== 'known' ? { endStatus: record.endStatus } : {}),
    // The day its operations passed elsewhere, where that is not its legal end: [date, meaning, source, locator].
    ...(record.operationalEnd?.date ? { operationalEnd: [String(record.operationalEnd.date), record.operationalEnd.meaning ?? null, sourceIndex(record.operationalEnd.source ?? record.source), record.operationalEnd.locator ?? null] } : {}),
    // The latest day a source shows it standing, for a body whose end is untraced: [date, source, locator, scope].
    ...(lastAttestation(record) ? { lastSeen: lastAttestation(record) } : {}),
    // The start's own source, where it is not the record's general one (BC Hydro's proclamation).
    ...(record.establishedSource ? { establishedSource: sourceIndex(record.establishedSource), ...(record.establishedLocator ? { establishedLocator: record.establishedLocator } : {}) } : {}),
    // Earlier public and legal names, with the date window or acronym for that period if known.
    ...(record.names?.length ? { names: record.names.map(({ name, from, to, source, locator, changedAfter, shortName }) => {
      const period = [name, from ? String(from) : null, to ? String(to) : null, sourceIndex(source ?? record.source), locator ?? null]
      if (changedAfter || shortName) period.push({ ...(changedAfter && { after: String(changedAfter) }), ...(shortName && { shortName }) })
      return period
    }) } : {}),
    predecessors: [
      ...(record.predecessorIds ?? []),
      // A body whose services passed to this one, which is not an amalgamation: a society's to an authority.
      ...researched.filter((other) => (other.serviceSuccessorIds ?? []).includes(record.id)).map((other) => other.id)
    ].map(idOf),
    ...(record.serviceSuccessorIds?.length ? { servicesPassedTo: record.serviceSuccessorIds.map(idOf) } : {}),
    successionClaims: { predecessorIds: record.predecessorIds ?? [], becameId: record.becameId ?? null },
    became: record.becameId && !OMIT.has(record.becameId) ? idOf(record.becameId) : null,
    // [ministry, from, to, source, locator, note]: the note says what bounds a period no source closes.
    responsible: (record.responsible ?? []).map(({ ministry, from, to, source, locator, note }) => [ministry, from ? String(from) : null, to ? String(to) : null, sourceIndex(source ?? record.source), locator ?? null, ...(note ? [note] : [])]),
    description: record.description ?? null,
    source: sourceIndex(record.source),
    // Whether the present already draws it, from its own record.
    current: Boolean(SAME_AS[record.id])
  }))

// Which ministry answered for each body, period by period, from the follow-up research where it
// found one: added to the research record, or — for a body only the present's record has — to a
// record of its own that carries nothing else.
// Every responsible-*.json file, so a new round of research is a new file.
const responsibleFiles = readdirSync(SOURCE).filter((name) => /^responsible-.*\.json$/.test(name)).sort()
let periods = 0
let observations = 0
for (const name of responsibleFiles) {
  for (const [researchId, list] of Object.entries(read(name).records ?? {})) {
    const id = idOf(researchId)
    let body = bodies.find((entry) => entry.id === id)
    if (!body) {
      body = { id, name: null, kind: null, established: null, ended: null, became: null, responsible: [], description: null, source: null, current: true }
      bodies.push(body)
    }
    for (const period of list ?? []) {
      if (!period?.ministry) { accounting.record(`${name}#${researchId}`, 'unresolved_unmapped', period, { reason: 'No ministry' }); continue }
      // A source that shows the ministry on one date only is a sighting, not a period: it is kept
      // apart, and the diagram uses it in that year alone (the form sub-agency parents already have).
      if (period.coverage === 'observation_only') {
        if (!period.observed_on || period.from || period.to) { accounting.record(`${name}#${researchId}`, 'unresolved_unmapped', period, { reason: 'An observation needs observed_on and no bounds' }); console.warn(`${name}: ${researchId} has an observation with no date, or with bounds`); continue }
        accounting.record(`${name}#${researchId}`, 'accepted', period)
        const sighting = [period.ministry, String(period.observed_on), sourceIndex(period.source), period.locator ?? null, ...(period.note ? [period.note] : [])]
        const held = (body.responsibleObserved ??= [])
        if (!held.some((existing) => JSON.stringify(existing) === JSON.stringify(sighting))) {
          held.push(sighting)
          observations += 1
        }
        continue
      }
      const competing = body.responsible.some((r) => r[0] === period.ministry && r[1] === period.from && r[2] !== (period.to ?? null))
      accounting.record(`${name}#${researchId}`, competing ? 'conflicting' : 'accepted', period)
      const row = [period.ministry, period.from ? String(period.from) : null, period.to ? String(period.to) : null, sourceIndex(period.source), period.locator ?? null, ...(period.note ? [period.note] : [])]
      if (!body.responsible.some((existing) => JSON.stringify(existing) === JSON.stringify(row))) {
        body.responsible.push(row)
        periods += 1
      }
    }
    body.responsible.sort((a, b) => String(a[1] ?? '').localeCompare(String(b[1] ?? '')))
    body.responsibleObserved?.sort((a, b) => a[1].localeCompare(b[1]))
  }
}

// BC Rail and the Workers' Compensation Board, from the follow-up research pass: each interval is
// one kind of relation. Only statutory or designated ministerial responsibility becomes a
// responsible-ministry period, which the diagram draws as a line; appointments, funding, a report
// tabled by a minister and the rest are kept as typed relations that the panel lists, because none
// of them says which ministry answered for the body.
const railWcb = resolve(SOURCE, '../atlas/responsibility-rail-wcb.json')
let typedRelations = 0
if (existsSync(railWcb)) {
  const officeToMinistry = (office) => String(office ?? '')
    .replace(/^Minister (of|for) /, 'Ministry of ')
    .replace(/^Minister responsible for /i, 'Ministry of ')
  for (const interval of JSON.parse(readFileSync(railWcb, 'utf8')).intervals ?? []) {
    const id = idOf(interval.subject_id)
    const body = bodies.find((entry) => entry.id === id)
    if (!body || !interval.from) { accounting.record('responsibility-rail-wcb.json', 'unresolved_unmapped', interval, { reason: 'Body or start not mapped' }); continue }
    accounting.record(`responsibility-rail-wcb.json#${id}/${interval.from}`, 'accepted', interval)
    const source = sourceIndex(interval.source_url)
    if (interval.relation === 'minister_responsible_for' && interval.office) {
      const row = [officeToMinistry(interval.office), String(interval.from), interval.to ? String(interval.to) : null, source]
      if (!body.responsible.some((existing) => JSON.stringify(existing) === JSON.stringify(row))) body.responsible.push(row)
    } else {
      ;(body.relations ??= []).push([interval.relation, interval.office ?? null, interval.holder ?? null, String(interval.from), interval.to ? String(interval.to) : null, source, interval.locator ?? null])
      typedRelations += 1
    }
  }
  for (const body of bodies) body.responsible.sort((a, b) => String(a[1] ?? '').localeCompare(String(b[1] ?? '')))
}

// ── Office-holders ───────────────────────────────────────────────────────────────────────────────

const officeRecords = read('holders.json').offices
for (const office of officeRecords) accounting.record(`holders.json#${office.id}`, 'accepted', office)
const offices = Object.fromEntries(officeRecords.map((office) => [office.id, {
  title: office.title,
  established: office.established ? String(office.established) : null,
  holders: office.holders.map((holder) => [holder.name, holder.from ? String(holder.from) : null, holder.to ? String(holder.to) : null, holder.acting ? 1 : 0, sourceIndex(holder.source)])
}]))

// ── Sub-agencies: ministries' divisions, tribunals, and the Crowns' subsidiaries ──────────────────
//
// The three collection files overlap — a tribunal is also a ministry's division — so a body found
// twice is merged field by field: the first copy's values stand, a later copy fills what the first
// left empty, and a start date keeps the source that gave it. (Keeping only the first copy used to
// drop the dates that only the tribunal file had.)

const subFiles = ['sub-divisions.json', 'sub-tribunals.json', 'sub-subsidiaries.json'].filter((name) => existsSync(resolve(SOURCE, name)))
const MERGED = ['name', 'shortName', 'parent', 'kind', 'established', 'description', 'url', 'source']
const collected = new Map()
const mergeWarnings = []
for (const name of subFiles) {
  for (const record of read(name).records ?? []) {
    if (!record?.id) { accounting.record(name, 'unresolved_unmapped', record, { reason: 'No id' }); continue }
    accounting.record(`${name}#${record.id}`, 'accepted', record, { reason: 'Collection retained; conflicts below are field-specific' })
    const held = collected.get(record.id)
    if (!held) {
      collected.set(record.id, { ...record, establishedSource: record.established ? record.source : null })
      continue
    }
    for (const field of MERGED) {
      const value = record[field]
      if (value === null || value === undefined || value === '') continue
      if (held[field] === null || held[field] === undefined || held[field] === '') {
        held[field] = value
        if (field === 'established') held.establishedSource = record.source
      } else if (String(held[field]) !== String(value) && (field === 'established' || field === 'parent')) {
        accounting.record(`${name}#${record.id}/${field}`, 'conflicting', record, { selected: held[field], field })
        mergeWarnings.push(`${record.id}: ${field} ${held[field]} kept, ${value} in ${name} set aside`)
      }
    }
  }
}

const subAgencies = []
for (const record of collected.values()) {
  if (!record.parent) continue
  subAgencies.push({
    id: `sub-${record.id}`,
    name: record.name,
    ...(record.shortName ? { shortName: record.shortName } : {}),
    parent: record.parent,
    type: record.kind ?? null,
    established: record.established ? String(record.established) : null,
    description: record.description ?? null,
    officialUrl: record.url ?? null,
    source: sourceIndex(record.source),
    ...(record.establishedSource && record.establishedSource !== record.source ? { establishedSource: sourceIndex(record.establishedSource) } : {})
  })
}

// ── Sub-agencies: the reviewed history (sub-agencies-researched.json) ────────────────────────────
//
// Claims, not a finished history. Each date keeps its precision and says what it dates ("opened",
// "statutory establishment provision in force"); an end is an exclusive boundary; names and parents
// are kept as periods where the source gives one and as single observations where it does not — an
// observation is not a period, and is never drawn as one. A record whose research is incomplete
// says so. Bodies that are gone are added, with no parent unless a source names one.

const RESEARCHED = 'sub-agencies-researched.json'
let researchedCount = 0
let goneCount = 0
if (existsSync(resolve(SOURCE, RESEARCHED))) {
  const research = read(RESEARCHED)
  if (!String(research.schema_version ?? '').startsWith('sub-agencies-research/1')) {
    console.error(`${RESEARCHED}: unknown schema ${research.schema_version}`)
    process.exit(1)
  }
  // Editorial decisions (research/decisions.json) come first: they pick between competing claims.
  for (const id of applyDecisions('sub-agencies', [...(research.records ?? []), ...(research.gone ?? [])], readDecisions(SOURCE))) {
    console.warn(`decision ${id} matches no sub-agency record`)
  }
  const dateOf = (claim) => claim?.date
    ? {
        date: String(claim.date),
        precision: claim.precision ?? null,
        meaning: claim.meaning ?? null,
        evidence: claim.evidence ?? null,
        source: sourceIndex(claim.source),
        locator: claim.locator ?? null,
        checked: claim.checked ?? null
      }
    : null
  const periodOf = (row, value) => ({
    ...value,
    from: row.from ?? null,
    to: row.to ?? null,
    fromPrecision: row.from_precision ?? null,
    toPrecision: row.to_precision ?? null,
    observedOn: row.observed_on ?? null,
    coverage: row.coverage ?? null,
    source: sourceIndex(row.source),
    locator: row.locator ?? null
  })
  const byId = new Map(subAgencies.map((entry) => [entry.id, entry]))
  const compile = (record, entry) => {
    accounting.record(`${RESEARCHED}#${record.id}`, 'accepted', record)
    const established = dateOf(record.established)
    const ended = dateOf(record.ended)
    // A researched start replaces the collected one; where the research left the start unresolved,
    // a collected year stands but is marked as needing reconciliation.
    if (established) entry.established = established.date
    Object.assign(entry, {
      researched: true,
      firstObservedClaim: dateOf(record.first_observed),
      status: record.evidence_status ?? null,
      ...(established ? { establishedClaim: established } : {}),
      ...(ended ? { ended: ended.date, endedClaim: ended } : {}),
      // A body known to have ended (or whose end is untraced) on a day no source gives, and the latest
      // day a source shows it: it is drawn up to that year, and after it only faintly, when asked.
      ...(!ended && (record.end_status === 'occurred_date_unknown' || record.end_status === 'untraced') ? { endStatus: record.end_status } : {}),
      ...(!ended && dateOf(record.last_observed) ? { lastObservedClaim: dateOf(record.last_observed) } : {}),
      names: (record.names ?? []).map((row) => periodOf(row, { name: row.name })),
      parents: (record.parents ?? []).map((row) => periodOf(row, { name: row.ministry_as_printed, relation: row.relation ?? 'part_of' })),
      relations: (record.relations ?? []).map((row) => ({
        type: row.type,
        body: `sub-${row.body}`,
        date: row.date ?? null,
        precision: row.precision ?? null,
        source: sourceIndex(row.source),
        locator: row.locator ?? null
      })),
      legalBasis: record.legal_basis
        ? { citation: record.legal_basis.citation, source: sourceIndex(record.legal_basis.source), locator: record.legal_basis.locator ?? null }
        : null,
      identityReview: Boolean(record.identity_review_required),
      decisions: (record.decisions ?? []).map(({ id, field, reason, decided }) => ({ id, field, reason, decided })),
      note: record.note || null,
      checked: record.review?.checked ?? null
    })
  }
  for (const record of research.records ?? []) {
    const entry = byId.get(`sub-${record.id}`)
    if (!entry) {
      accounting.record(`${RESEARCHED}#${record.id}`, 'unresolved_unmapped', record, { reason: 'Not in collected records' })
      console.warn(`${RESEARCHED}: no collected sub-agency ${record.id}`)
      continue
    }
    compile(record, entry)
    researchedCount += 1
  }
  for (const record of research.gone ?? []) {
    if (byId.has(`sub-${record.id}`)) continue
    const entry = {
      id: `sub-${record.id}`,
      name: record.name,
      ...(record.shortName ? { shortName: record.shortName } : {}),
      // Gone, and placed under nothing no source names.
      parent: record.parent_today ?? null,
      type: record.kind ?? null,
      established: null,
      description: record.description ?? null,
      officialUrl: record.official_url ?? null,
      source: sourceIndex(record.established?.source ?? record.ended?.source),
      gone: true
    }
    compile(record, entry)
    subAgencies.push(entry)
    byId.set(entry.id, entry)
    goneCount += 1
  }
}

// ── Local bodies (history/local-*.json) ─────────────────────────────────────────────────────────
//
// Local corporations under provincial statute (regional hospital districts, hospital improvement
// districts), from their own register: searchable and shown on a layer of their own, never placed
// under a ministry. Each keeps its research id, so same-named corporations stay apart.
const localFiles = readdirSync(SOURCE).filter((name) => /^local-.*\.json$/.test(name)).sort()
const localBodies = localFiles.flatMap((name) => read(name).records).map((record) => {
  accounting.record(`${localFiles.find((name) => read(name).records.some((r) => r.id === record.id))}#${record.id}`, 'accepted', record)
  return {
    id: record.id,
    name: record.name,
    kind: record.kind,
    established: record.established ?? null,
    ...(record.establishedMeaning ? { establishedMeaning: record.establishedMeaning } : {}),
    ended: record.ended ?? null,
    ...(record.endedMeaning ? { endedMeaning: record.endedMeaning, endedSource: sourceIndex(record.endedSource ?? record.source) } : {}),
    ...(record.endStatus && record.endStatus !== 'known' ? { endStatus: record.endStatus } : {}),
    ...(lastAttestation(record) ? { lastSeen: lastAttestation(record) } : {}),
    ...(record.names?.length ? { names: record.names.map(({ name, from, to, source, locator }) => [name, from ?? null, to ?? null, sourceIndex(source ?? record.source), locator ?? null]) } : {}),
    // [from, rule, source, locator]: the board and its electors as each instrument set them.
    governance: (record.governance ?? []).map(({ from, rule, source, locator }) => [String(from), rule, sourceIndex(source ?? record.source), locator ?? null]),
    // The register also stores a deadline in date. Preserve both and the original recipient text.
    transfers: (record.transfers ?? []).map(({ to, type, date, scope, conditions, source, locator, deadline, recipientId }) =>
      [to, type, date ?? null, scope ?? null, conditions ?? null, sourceIndex(source ?? record.source), locator ?? null, deadline ?? null, recipientId ?? null]),
    description: record.description ?? null,
    source: sourceIndex(record.source)
  }
})

// ── Relationships between bodies (history/links-*.json) ──────────────────────────────────────────
//
// Control, shareholdings, regulation, contracts and the like, which are not lines of accountability
// (src/government/bodyLinks.js says which are drawn). A link is kept only if its type is known, both
// parties resolve, its dates say what kind of claim it is, and something other than a proposal
// supports it; anything else is reported and left out.
const linkFiles = readdirSync(SOURCE).filter((name) => /^links-.*\.json$/.test(name)).sort()
const partyIds = new Set([PROVINCE, ...bodies.map((body) => body.id), ...subAgencies.map((entry) => entry.id), ...CURRENT_BODIES.map((body) => body.id)])
const linkProblems = []
const bodyLinks = []
for (const name of linkFiles) {
  const file = read(name)
  if (!String(file.schema_version ?? '').startsWith('body-links/1')) {
    console.error(`${name}: unknown schema ${file.schema_version}`)
    process.exit(1)
  }
  for (const link of file.links ?? []) {
    const party = (value) => (typeof value === 'string' ? (partyIds.has(value) ? value : null) : value?.name ? { name: value.name } : null)
    const supported = (link.evidence ?? []).filter((item) => item.url && item.kind !== 'proposal')
    const problem = !link.id ? 'no id'
      : !LINK_TYPES[link.type] ? `unknown type ${link.type}`
        : !party(link.from) ? `unknown party ${JSON.stringify(link.from)}`
          : !party(link.to) ? `unknown party ${JSON.stringify(link.to)}`
            : !link.start && !link.observed?.length ? 'neither a start nor an observation'
              : link.start && link.observed?.length ? 'both a period and observations'
                : !supported.length ? 'no evidence but a proposal'
                  : bodyLinks.some((other) => other.id === link.id) ? 'duplicate id' : null
    if (problem) {
      accounting.record(`${name}#${link.id ?? '?'}`, 'unresolved_unmapped', link, { reason: problem })
      linkProblems.push(`${name}#${link.id ?? '?'}: ${problem}`)
      continue
    }
    accounting.record(`${name}#${link.id}`, 'accepted', link)
    bodyLinks.push({
      id: link.id,
      type: link.type,
      from: party(link.from),
      to: party(link.to),
      ...(link.representedBy ? { representedBy: link.representedBy } : {}),
      ...(link.start ? { start: String(link.start) } : {}),
      ...(link.startMeaning ? { startMeaning: link.startMeaning } : {}),
      ...(link.end ? { end: String(link.end) } : {}),
      ...(link.endMeaning ? { endMeaning: link.endMeaning } : {}),
      ...(link.lastSeen ? { lastSeen: String(link.lastSeen) } : {}),
      ...(link.observed?.length ? { observed: link.observed.map(String) } : {}),
      terms: link.terms ?? null,
      note: link.note ?? null,
      // {kind, title, source (index), locator, quote, note, observedOn}
      evidence: link.evidence.filter((item) => item.url).map((item) => ({
        kind: item.kind ?? null,
        title: item.title ?? null,
        source: sourceIndex(item.url),
        locator: item.locator ?? null,
        ...(item.quote ? { quote: item.quote } : {}),
        ...(item.note ? { note: item.note } : {}),
        ...(item.observedOn ? { observedOn: String(item.observedOn) } : {})
      })),
      checked: link.checked ?? file.checked ?? null
    })
  }
}

// ── Write ─────────────────────────────────────────────────────────────────────────────────────────

const json = (value) => JSON.stringify(value)
const lines = [
  '// Generated by scripts/build-government-history.mjs — do not edit.',
  '//',
  '// Who held each ministry since 1871, the Crown corporations and agencies that stood in each year,',
  '// and who held the Speakership, the officers of the Legislature and the chief justiceships. Mostly',
  '// from the Legislative Library of British Columbia (Executive Council Appointments 1871–1986 and',
  '// its cabinet lists since), BC Archives and Wikipedia; every record keeps the index of its source.',
  '',
  '/** Source URLs, referred to by index below. */',
  `export const HISTORY_SOURCES = ${json(sources)}`,
  '',
  '/**',
  ' * Ministers by ministry episode id: [holder, from, to, portfolio as styled, party, acting, source].',
  ' * Dates are as precise as the source: a day, a month or a year.',
  ' */',
  'export const MINISTERS = {',
  ...[...byEpisode.entries()].map(([id, list]) => `  ${json(id)}: ${json(list)},`),
  '}',
  '',
  '/** Bodies that stood in some year: established and ended as precisely as known; `responsible` is',
  ' *  [ministry as styled then, from, to, source] where a source states it, and `responsibleObserved`',
  ' *  [ministry, observed on, source, locator, note] where one shows it on that date only. A record with no name',
  ' *  only adds those periods to a body the present already draws. */',
  'export const HISTORICAL_BODIES = [',
  ...bodies.map((body) => `  ${json(body)},`),
  ']',
  '',
  '/** Sub-agencies: today\'s, with a parent id from the present diagram and where known the date each',
  ' *  began; and, where reviewed, dated claims ({date, precision, meaning, source, locator}), an',
  ' *  exclusive end, names and parents as periods or single observations, and succession. */',
  'export const SUB_AGENCIES = [',
  ...subAgencies.map((entry) => `  ${json(entry)},`),
  ']',
  '',
  '/** Local bodies (regional hospital districts, hospital improvement districts): their own register,',
  ' *  shown on a layer of their own and never under a ministry. `governance` is [from, rule, source,',
  ' *  locator]; `transfers` [to, type, date, scope, conditions, source, locator, deadline, recipientId]. */',
  'export const LOCAL_BODIES = [',
  ...localBodies.map((body) => `  ${json(body)},`),
  ']',
  '',
  '/** Office-holders by office id: [name, from, to, acting, source]. */',
  'export const OFFICE_HOLDERS = {',
  ...Object.entries(offices).map(([id, office]) => `  ${json(id)}: ${json(office)},`),
  '}',
  '',
  '/** Relationships between bodies that are not lines of accountability (see bodyLinks.js): {id, type,',
  ' *  from, to, start?, end?, lastSeen?, observed?, terms, note, evidence: [{kind, title, source, locator,',
  ' *  quote?, note?, observedOn?}]}. A party is an atlas id, "province", or {name} for one not drawn. */',
  'export const BODY_LINKS = [',
  ...bodyLinks.map((link) => `  ${json(link)},`),
  ']',
  ''
]
writeFileSync(OUT, lines.join('\n'))
accounting.write(resolve(SOURCE, '../audit/history-import.json'))

console.log(`${matched}/${terms.length} minister terms matched to ${byEpisode.size} of ${MINISTRY_EPISODES.length} episodes`)
console.log(`${bodies.length} bodies, ${Object.keys(offices).length} offices, ${sources.length} sources`)
console.log(`${subAgencies.length} sub-agencies from ${subFiles.length} files (${researchedCount} with reviewed history, ${goneCount} gone); ${typedRelations} typed relations for BC Rail and the WCB`)
for (const warning of mergeWarnings) console.warn(`sub-agency merge: ${warning}`)
console.log(`${periods} responsible-ministry periods and ${observations} dated observations from ${responsibleFiles.length} follow-up files; ${bodies.filter((body) => body.responsible.length).length} bodies have at least one`)
console.log(`${bodyLinks.length} relationships between bodies from ${linkFiles.length} files`)
for (const problem of linkProblems) console.warn(`relationship left out: ${problem}`)
if (unmatched.size) {
  console.log('Unmatched portfolios (usually ones that headed no ministry of their own):')
  for (const [portfolio, count] of [...unmatched.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${count}× ${portfolio}`)
}
