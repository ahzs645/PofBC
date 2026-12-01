import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MONEY_CHECKED, MONEY_NODES, MONEY_RELEASE } from './moneyIndex.js'
import {
  ACCOUNT_YEARS, FISCAL_YEARS, LATEST_FISCAL_YEAR, ORG_NODES, PROVINCIAL_YEARS, TOP, CONTROL_LABELS, ENTITY_KIND_LABELS, decisionOf, decisionLine, REVIEW_LABELS, holdingTargets, holdingsOf, moneyAvailability, typeLabel, overviewComparison, unmatchedParts, alignYears, clampYear, comparisonGaps, coverageSummary, holdsScheduleFor, accountsFor, atlasPlace, coverageStates, defaultDirection, edgeKey,
  edgesCsvRows, EDGES_CSV_HEADER, findEdge, fiscalLabel, flowGroups, formatCompact, formatDollars, identityInYear,
  lineageMatches, moneyParams, overviewPayers, perHundred, readMoneyPlace, searchMoneyNodes, sortRows, visibleRows,
  yearsOfRuns, yearsWithData, KIND_LABELS, figureKind, groupTitle, coverageReading, figureLine, periodRange, readTrail,
  scopeShort, startingPoints, stepYear, trailAfter, measureFor, estimatesFor
} from './moneyFlows.js'
import { readGovernmentPlace } from './governmentPlace.js'
import { FINANCE_INDEX } from './financeIndex.js'
import { GOVERNMENT_MODE_PLACE_KEYS } from '../site/browserHistory.js'

const year = (label) => JSON.parse(readFileSync(new URL(`../../public/money/${label}.json`, import.meta.url)))
const y2425 = year('2024-25')
const y2021 = year('2020-21')
const sum = (values) => values.reduce((total, value) => total + value, 0)

test('the address restores every part of the view, and unknown values fall back safely', () => {
  const place = readMoneyPlace('?view=government&mode=money&fy=2024-25&node=northern-health&measure=suppliers&dir=out&vs=2020-21&per100=1&all=1&edge=suppliers:northern-health:2024-25~112&data=2001-01-01')
  assert.deepEqual(
    { ...place },
    { fy: '2024-25', node: 'northern-health', measure: 'suppliers', dir: 'out', vs: '2020-21', per100: true, all: true, edge: 'suppliers:northern-health:2024-25~112', show: 'flow', data: '2001-01-01', stale: true, unknownNode: null, want: null }
  )
  // A perspective named without an organization is kept for the organization chosen next.
  assert.equal(readMoneyPlace('?measure=accounts').want, 'accounts')
  assert.equal(readMoneyPlace('?measure=accounts').measure, 'overview')
  const fallback = readMoneyPlace('?mode=money&fy=1850-51&node=not-a-body&measure=sideways&dir=up&vs=2024-25&fy=2024-25')
  assert.equal(fallback.fy, LATEST_FISCAL_YEAR)
  assert.equal(fallback.node, null)
  assert.equal(fallback.unknownNode, 'not-a-body')
  assert.equal(fallback.measure, 'overview')
  assert.equal(readMoneyPlace(`?data=${MONEY_RELEASE}`).stale, false)
  // A link from before releases named a date: it reads as made from other data.
  assert.equal(readMoneyPlace(`?data=${MONEY_CHECKED}`).stale, true)
  // A comparison with the year itself is no comparison.
  assert.equal(readMoneyPlace('?fy=2024-25&vs=2024-25').vs, null)
  // Without a measure, an organization opens on its transfers, from the side it has that year.
  assert.equal(readMoneyPlace('?fy=2024-25&node=ministry-of-health-2011').measure, 'transfers')
  assert.equal(readMoneyPlace('?fy=2024-25&node=ministry-of-health-2011').dir, 'out')
  assert.equal(readMoneyPlace('?fy=2024-25&node=northern-health').dir, 'in')
  assert.equal(readMoneyPlace('?fy=2024-25&node=northern-health&measure=suppliers').dir, 'out')
  // A body only listed by others opens on what it was paid.
  const nodes = { listed: { n: 'Listed', t: 'body', sr: [['2024-25', '2024-25']] } }
  assert.equal(readMoneyPlace('?fy=2024-25&node=listed&measure=suppliers', { nodes }).dir, 'in')
})

test('the parameters written are the ones read back', () => {
  const state = { fy: '2020-21', node: 'bc-hydro', measure: 'transfers', dir: 'in', vs: '2024-25', per100: true, all: false, edge: 'transfers:2020-21~5', show: 'table' }
  const params = moneyParams(state, { withData: true })
  assert.equal(params.data, MONEY_RELEASE)
  const back = readMoneyPlace(new URLSearchParams(Object.entries(params).filter(([, value]) => value !== null).map(([key, value]) => [key, String(value)])).toString())
  for (const key of Object.keys(state)) assert.deepEqual(back[key], state[key], key)
})

test('the government view keeps the money mode, even for a related body', () => {
  assert.equal(readGovernmentPlace('?view=government&mode=money&node=northern-health').mode, 'money')
  const related = Object.entries(MONEY_NODES).find(([, node]) => node.t === 'related')[0]
  const place = readGovernmentPlace(`?view=government&mode=money&node=${related}`)
  assert.equal(place.mode, 'money')
  assert.equal(place.node, related)
  assert.equal(readGovernmentPlace(`?view=government&node=${related}`).mode, 'related')
})

test('years are read from runs, and the picker sees gaps as gaps', () => {
  assert.deepEqual([...yearsOfRuns([['2006-07', '2008-09'], ['2010-11', '2010-11']])], ['2006-07', '2007-08', '2008-09', '2010-11'])
  assert.equal(fiscalLabel(1999), '1999-00')
  const nodes = { x: { n: 'X', t: 'body', sp: [['2024-25', '2024-25']], tr: [['2019-20', '2020-21']] } }
  const suppliers = yearsWithData('x', 'suppliers', { nodes })
  assert.deepEqual(suppliers.get('2024-25'), ['paid'])
  assert.equal(suppliers.has('2020-21'), false)
  assert.deepEqual([...yearsWithData('x', 'transfers', { nodes }).keys()], ['2019-20', '2020-21'])
  assert.ok(yearsWithData('northern-health', 'suppliers').get('2024-25').includes('paid'))
  // Every year with the Province's transfers: a later year holding only bodies' own schedules has none.
  assert.equal(yearsWithData('northern-health', 'transfers').size, PROVINCIAL_YEARS.length)
  const accounts = yearsWithData('northern-health', 'accounts', { finance: { b: ['2021-22', '2024-25'], ty: null } })
  assert.deepEqual([...accounts.keys()], ['2021-22', '2024-25'])
})

test('a recipient’s transfers are one group, every paying ministry a row, the total their sum', () => {
  const groups = flowGroups(y2425, 'northern-health', 'transfers', 'in')
  assert.equal(groups.length, 1)
  const [group] = groups
  assert.equal(group.period.label, '2024-25')
  const edges = y2425.edges.filter((edge) => edge.schedule === 'transfers:2024-25' && edge.to === 'northern-health')
  assert.equal(group.total, sum(edges.map((edge) => edge.amount)))
  assert.equal(group.rows[0].id, 'ministry-of-health-2011')
  assert.equal(group.rows[0].amount, 1634729019)
  assert.ok(group.rows.every((row, at) => !at || group.rows[at - 1].amount >= row.amount))
  assert.ok(group.rows.every((row) => row.printed.length >= 1 && row.edges.length >= 1))
})

test('a ministry’s payments: the shown rows and the "other" band add to exactly the matched rows', () => {
  const [group] = flowGroups(y2425, 'ministry-of-education-and-child-care-2022', 'transfers', 'out')
  assert.ok(group.rows.length > TOP + 1)
  const { shown, other, notDrawn } = visibleRows(group.rows)
  assert.equal(shown.length, TOP)
  assert.equal(other.count, group.rows.filter((row) => row.amount > 0).length - TOP)
  assert.equal(Math.round(sum(shown.map((row) => row.amount)) + other.amount + sum(notDrawn.map((row) => row.amount))), Math.round(group.total))
  const all = visibleRows(group.rows, { all: true })
  assert.equal(all.other, null)
  // One row past the top is drawn, not folded into an "other" of one.
  assert.equal(visibleRows(group.rows.slice(0, TOP + 1)).other, null)
})

test('a ministry’s coverage separates matched, published-not-matched and the threshold', () => {
  const groups = flowGroups(y2425, 'ministry-of-health-2011', 'transfers', 'out')
  const states = coverageStates({ data: y2425, id: 'ministry-of-health-2011', measure: 'transfers', direction: 'out', groups })
  const by = Object.fromEntries(states.map((state) => [state.state, state]))
  const payer = y2425.schedules[0].payers.find((each) => each.id === 'ministry-of-health-2011')
  assert.equal(by.matched.amount, payer.matchedTotal)
  assert.equal(by.matched.amount, groups[0].total)
  assert.equal(by.published.amount, payer.total)
  assert.equal(by.unmatched.amount, payer.total - payer.matchedTotal)
  assert.equal(by.threshold.amount, null)
})

test('supplier payments: a collected schedule, its printed totals, and the not-collected state', () => {
  const out = flowGroups(y2425, 'northern-health', 'suppliers', 'out')
  assert.equal(out.length, 1)
  const schedule = y2425.schedules.find((each) => each.payer === 'northern-health')
  assert.equal(out[0].total, schedule.coverage.matchedTotal)
  const states = coverageStates({ data: y2425, id: 'northern-health', measure: 'suppliers', direction: 'out', groups: out })
  const by = Object.fromEntries(states.map((state) => [state.state, state]))
  assert.equal(by.threshold.amount, schedule.coverage.underThresholdTotal)
  assert.equal(by.unmatched.amount, schedule.coverage.total - schedule.coverage.matchedTotal)
  // An organization with no schedule of its own is "not collected", never an empty flow.
  const without = Object.entries(MONEY_NODES).find(([id, node]) => node.t === 'body' && !node.sp && !y2425.schedules.some((each) => each.payer === id))[0]
  const none = coverageStates({ data: y2425, id: without, measure: 'suppliers', direction: 'out', groups: flowGroups(y2425, without, 'suppliers', 'out') })
  assert.equal(none[0].state, 'not-collected')
  assert.match(none[0].text, /not collected/)
  // BC Hydro is listed by Northern Health: the reverse direction finds it.
  const hydro = flowGroups(y2425, 'bc-hydro', 'suppliers', 'in')
  const fromNorthern = hydro.flatMap((group) => group.rows).find((row) => row.id === 'northern-health')
  assert.equal(fromNorthern.amount, 6290382)
  const hydroStates = coverageStates({ data: y2425, id: 'bc-hydro', measure: 'suppliers', direction: 'in', groups: hydro })
  assert.ok(hydroStates.some((state) => state.state === 'not-collected'))
})

test('schedules with different periods stay separate groups, never one sum', () => {
  const data = structuredClone(y2425)
  const base = data.schedules.find((each) => each.kind === 'supplier-payment')
  data.schedules.push({ ...base, id: 'suppliers:city-x:2024', payer: 'city-x', payerName: 'CITY X', period: { label: 'test-2024', start: '2024-01-02', end: '2024-12-30' } })
  data.edges.push({ schedule: 'suppliers:city-x:2024', from: 'city-x', fromName: 'CITY X', fromJoin: 'schedule', to: 'bc-hydro', toName: 'BC HYDRO', toJoin: 'name', amount: 1000, row: 3, page: 2 })
  const groups = flowGroups(data, 'bc-hydro', 'suppliers', 'in')
  const calendar = groups.filter((group) => group.period.label === 'test-2024')
  assert.equal(calendar.length, 1)
  assert.equal(calendar[0].total, 1000)
  assert.ok(groups.some((group) => group.period.label === '2024-25' && group.rows.some((row) => row.id === 'northern-health')))
  assert.ok(groups.every((group) => group.schedules.every((schedule) => schedule.period.start === group.period.start && schedule.period.end === group.period.end)))
  // What a payer paid is one group per schedule, even two schedules over the same dates.
  const twice = structuredClone(y2425)
  twice.schedules.push({ ...base, id: 'suppliers:northern-health:test-grants', period: { ...base.period, label: 'grants' } })
  twice.edges.push({ schedule: 'suppliers:northern-health:test-grants', from: 'northern-health', fromName: 'N', fromJoin: 'schedule', to: 'bc-hydro', toName: 'BC HYDRO', toJoin: 'name', amount: 5, row: 1, page: 1 })
  assert.equal(flowGroups(twice, 'northern-health', 'suppliers', 'out').length, flowGroups(y2425, 'northern-health', 'suppliers', 'out').length + 1)
})

test('the lineage finds a renamed ministry, and a split is never paired', () => {
  const payers2021 = new Set(y2021.schedules[0].payers.map((payer) => payer.id).filter(Boolean))
  assert.deepEqual(lineageMatches('ministry-of-education-and-child-care-2022', payers2021), ['ministry-of-education-1998'])
  assert.deepEqual(lineageMatches('ministry-of-infrastructure-2024', payers2021), ['ministry-of-transportation-and-infrastructure-2008'])
  const focus = identityInYear('ministry-of-education-and-child-care-2022', y2021, 'transfers', 'out')
  assert.deepEqual(focus, { ids: ['ministry-of-education-1998'], same: false })
  assert.deepEqual(identityInYear('northern-health', y2021, 'transfers', 'in'), { ids: ['northern-health'], same: true })

  const a = flowGroups(y2425, 'northern-health', 'transfers', 'in')[0].rows
  const b = flowGroups(y2021, 'northern-health', 'transfers', 'in')[0].rows
  const rows = alignYears(a, b, { aYear: '2024-25', bYear: '2020-21' })
  const health = rows.find((row) => row.a?.id === 'ministry-of-health-2011')
  assert.ok(health.b && !health.identity)
  // Transportation and Infrastructure split in 2024: its 2020-21 row is not paired with either successor.
  const split = rows.find((row) => row.b?.id === 'ministry-of-transportation-and-infrastructure-2008')
  if (split) {
    assert.equal(split.a, null)
    assert.ok(split.reorganized?.length >= 1)
  }
  // Every row of both years is present exactly once.
  assert.equal(rows.filter((row) => row.a).length, a.length)
  assert.equal(rows.filter((row) => row.b).length, b.length)
})

test('a rename pairs, and is labelled with the other identity', () => {
  const a = [{ id: 'ministry-of-education-and-child-care-2022', name: 'Ministry of Education and Child Care', amount: 10 }, { id: 'x', name: 'X', amount: 5 }]
  const b = [{ id: 'ministry-of-education-1998', name: 'Ministry of Education', printed: ['Education'], amount: 8 }, { id: 'y', name: 'Y', amount: 3 }]
  const rows = alignYears(a, b, { aYear: '2024-25', bYear: '2020-21' })
  const education = rows.find((row) => row.a?.id === 'ministry-of-education-and-child-care-2022')
  assert.equal(education.b.id, 'ministry-of-education-1998')
  assert.deepEqual(education.identity, { id: 'ministry-of-education-1998', name: 'Ministry of Education', printed: ['Education'] })
  assert.equal(education.status, 'grew')
  assert.equal(education.change, 2)
  assert.equal(rows.find((row) => row.a?.id === 'x').status, 'appeared')
  assert.equal(rows.find((row) => row.b?.id === 'y').status, 'disappeared')
  // Comparing with a later year reads time the right way round.
  assert.equal(alignYears(a, b, { aYear: '2020-21', bYear: '2024-25' }).find((row) => row.a?.id === 'x').status, 'disappeared')
})

test('per $100 restates a share of the named total, and figures read as printed', () => {
  assert.equal(perHundred(25, 200), 12.5)
  assert.equal(perHundred(1, 0), null)
  assert.equal(formatDollars(1634729019), '$1,634,729,019')
  assert.equal(formatDollars(-540), '−$540')
  assert.equal(formatDollars(12.5), '$12.50')
  assert.equal(formatCompact(1634729019), '$1.63 billion')
  assert.equal(formatCompact(11637654), '$11.6 million')
  assert.equal(formatCompact(80000), '$80,000')
})

test('the overview lists the year’s paying ministries, and unjoined payers stay unjoined', () => {
  const payers = overviewPayers(y2425)
  assert.equal(payers[0].id, 'ministry-of-health-2011')
  assert.ok(payers.some((payer) => payer.id === null && payer.name === 'Officers of the Legislature'))
  assert.equal(sum(payers.map((payer) => payer.total)), y2425.schedules[0].coverage.total)
})

test('search finds organizations by any of their words', () => {
  assert.equal(searchMoneyNodes('northern health')[0].id, 'northern-health')
  assert.ok(searchMoneyNodes('hydro').some((result) => result.id === 'bc-hydro'))
  assert.equal(searchMoneyNodes('health').find((result) => result.id.startsWith('ministry-of-health'))?.id, 'ministry-of-health-2011')
  assert.deepEqual(searchMoneyNodes('   '), [])
})

test('places, accounts, sorting, the CSV and the selected edge', () => {
  assert.deepEqual(atlasPlace('bc-hydro', 'body', '2024-25', { presentYear: 2026 }), { view: 'government', node: 'bc-hydro', year: 2025 })
  assert.equal(atlasPlace('x', 'entity', '2024-25'), null)
  assert.deepEqual(atlasPlace('x', 'related', '2024-25', { relatedPlace: (id) => ({ view: 'government', mode: 'related', node: id }) }), { view: 'government', mode: 'related', node: 'x' })
  assert.equal(accountsFor(null, '2024-25').state, 'none')
  assert.equal(accountsFor({ breakdowns: [{ year: '2024-25' }] }, '2024-25').state, 'lines')
  assert.equal(accountsFor({ table: [{ year: '2024-25' }], statements: [] }, '2024-25').state, 'summary')
  assert.equal(accountsFor({ statements: [{ year: '2024-25' }] }, '2024-25').state, 'statement')
  const [group] = flowGroups(y2425, 'northern-health', 'transfers', 'in')
  assert.equal(sortRows(group.rows, 'amount', true)[0].amount, Math.min(...group.rows.map((row) => row.amount)))
  assert.equal(sortRows(group.rows, 'name', true)[0].name, [...group.rows].map((row) => row.name).sort((x, y) => x.localeCompare(y))[0])
  const csv = edgesCsvRows([group], { focusId: 'northern-health', data: y2425 })
  assert.equal(csv.length, sum(group.rows.map((row) => row.edges.length)))
  assert.equal(csv[0].length, EDGES_CSV_HEADER.length)
  const key = edgeKey(group.rows[0].edges[0])
  assert.equal(findEdge(key, y2021, y2425).edge, group.rows[0].edges[0])
  assert.equal(findEdge('transfers:2024-25~0', y2425), null)
})

test('defaults: a ministry pays, a body receives', () => {
  assert.equal(defaultDirection('ministry-of-health-2011', 'transfers', '2024-25'), 'out')
  assert.equal(defaultDirection('bc-hydro', 'transfers', '2024-25'), 'in')
  assert.equal(defaultDirection('x', 'suppliers', '2024-25', { x: { n: 'X', t: 'body', sr: [['2023-24', '2023-24']] } }), 'in')
  assert.equal(defaultDirection('x', 'suppliers', '2024-25', { x: { n: 'X', t: 'body', sp: [['2023-24', '2023-24']] } }), 'out')
  assert.equal(defaultDirection('bc-hydro', 'accounts', '2024-25'), 'in')
})

// ── Review fixes (29 November): grants, coverage per schedule, cents, compare, address ─────────────

test('a grants schedule is its own group, labelled as grants, with its own total and coverage', () => {
  const out = flowGroups(y2425, 'university-of-northern-bc', 'suppliers', 'out')
  assert.deepEqual(out.map((group) => [group.kind, group.period.label]), [['supplier-payment', '2024-25'], ['grant', '2024-25']])
  const [suppliers, grants] = out
  const schedule = (id) => y2425.schedules.find((each) => each.id === id)
  assert.equal(grants.total, schedule('grants:university-of-northern-bc:2024-25').coverage.matchedTotal)
  assert.equal(suppliers.total, schedule('suppliers:university-of-northern-bc:2024-25').coverage.matchedTotal)
  assert.match(groupTitle(grants), /^Grants and contributions · 2024-25 \(1 April 2024 to 31 March 2025\)$/)
  // UNBC's grants list does not say whether its amounts were paid: never read as cash by default.
  assert.equal(figureKind(grants.schedules[0]), 'Grant or contribution listed for the period: the schedule does not say whether paid')
  assert.equal(figureLine(grants), 'Grant or contribution listed for the period: the schedule does not say whether paid · 1 Apr 2024 – 31 Mar 2025')
  assert.equal(KIND_LABELS[suppliers.kind], 'Supplier payments')
  // The coverage is two blocks, one per schedule, each adding to its own schedule's figures.
  const states = coverageStates({ data: y2425, id: 'university-of-northern-bc', measure: 'suppliers', direction: 'out', groups: out })
  const scopes = [...new Set(states.map((state) => state.scope?.key))]
  assert.deepEqual(scopes, ['suppliers:university-of-northern-bc:2024-25', 'grants:university-of-northern-bc:2024-25'])
  const grantStates = states.filter((state) => state.scope.kind === 'grant')
  assert.match(grantStates.find((state) => state.state === 'matched').text, /^Grants and contributions/)
  assert.match(grantStates.find((state) => state.state === 'threshold').text, /prints no total/)
  // Received: the City's grant to UNBC is its own calendar-2024 grants group, never a supplier payment.
  const received = flowGroups(y2425, 'university-of-northern-bc', 'suppliers', 'in')
  const grant = received.find((group) => group.kind === 'grant')
  assert.deepEqual([grant.period.label, grant.total, grant.rows[0].id], ['2024', 310000, 'city-of-prince-george'])
  assert.ok(received.filter((group) => group.kind === 'supplier-payment').every((group) => group.rows.every((row) => !row.edges.some((edge) => edge.schedule.startsWith('grants:')))))
  // The year picker and the default side see grants too.
  assert.ok(yearsWithData('tourism-prince-george', 'suppliers').get('2024-25').includes('received'))
  assert.equal(defaultDirection('x', 'suppliers', '2024-25', { x: { n: 'X', t: 'body', gp: [['2024-25', '2024-25']] } }), 'out')
})

test('comparing years never drops a row: a supplier and a grant recipient with one id are two rows', () => {
  const rows = flowGroups(y2425, 'city-of-prince-george', 'suppliers', 'out').flatMap((group) => group.rows)
  assert.ok(rows.filter((row) => row.id === 'tourism-prince-george').length === 2)
  const aligned = alignYears(rows, [], { aYear: '2024-25', bYear: '2023-24' })
  assert.equal(aligned.filter((row) => row.a).length, rows.length)
  assert.equal(new Set(aligned.map((row) => row.key)).size, aligned.length)
  // Two rows of one kind for one counterpart (two periods) are both kept.
  const twice = [{ id: 'x', name: 'X', kind: 'supplier-payment', amount: 5 }, { id: 'x', name: 'X', kind: 'supplier-payment', amount: 3 }]
  assert.equal(alignYears(twice, [twice[0]], { aYear: '2024-25', bYear: '2023-24' }).length, 2)
})

test('the identity in the other year is looked for in the perspective’s own schedules only', () => {
  // BC Hydro is paid in 2020-21's transfers, but no supplier or grants schedule of 2020-21 names it.
  assert.equal(identityInYear('bc-hydro', y2021, 'transfers', 'in').same, true)
  const suppliers2021 = y2021.schedules.filter((each) => each.kind !== 'transfer')
  const named = suppliers2021.some((each) => each.payer === 'bc-hydro') || y2021.edges.some((edge) => edge.to === 'bc-hydro' && !edge.schedule.startsWith('transfers:'))
  assert.equal(identityInYear('bc-hydro', y2021, 'suppliers', 'in').same, named)
})

test('the Province’s Other Supplier Payments: aggregate lines apart, the summary in thousands, never a dash', () => {
  const schedule = y2425.schedules.find((each) => each.id === 'crf-suppliers:2024-25')
  const groups = flowGroups(y2425, 'consolidated-revenue-fund', 'suppliers', 'out')
  const states = coverageStates({ data: y2425, id: 'consolidated-revenue-fund', measure: 'suppliers', direction: 'out', groups })
  const by = Object.fromEntries(states.map((state) => [state.state, state]))
  const { coverage } = schedule
  assert.equal(by.aggregate.amount, coverage.aggregateTotal)
  assert.equal(by.unmatched.amount, coverage.total - coverage.matchedTotal - coverage.aggregateTotal)
  assert.equal(by.matched.amount + by.unmatched.amount + by.aggregate.amount, coverage.total)
  assert.equal(by.threshold.thousands, coverage.printed.underThreshold)
  assert.equal(by.published.thousands, coverage.printed.total)
  assert.doesNotMatch(by.threshold.text, /prints no total/)
  assert.doesNotMatch(by.note.text, /—/)
  assert.match(by.note.text, /thousand/)
})

test('a schedule printed in cents is shown in cents throughout, and sums are rounded to the cent', () => {
  assert.equal(formatDollars(101950, true), '$101,950.00')
  assert.equal(formatDollars(101950), '$101,950')
  assert.equal(formatDollars(0.1 + 0.2), '$0.30')
  assert.equal(formatDollars(-0.001), '$0')
  const [suppliers] = flowGroups(y2425, 'city-of-prince-george', 'suppliers', 'out')
  assert.equal(suppliers.cents, true)
  assert.ok(suppliers.rows.every((row) => Math.abs(row.amount * 100 - Math.round(row.amount * 100)) < 1e-6))
  // With the Municipal Finance Authority's $2,762,826.69, joined on 30 November 2026.
  assert.equal(suppliers.total, 53789268.58)
  assert.equal(flowGroups(y2425, 'northern-health', 'suppliers', 'out')[0].cents, false)
  const grants = flowGroups(y2425, 'city-of-prince-george', 'suppliers', 'out').find((group) => group.kind === 'grant')
  const csv = edgesCsvRows([grants], { focusId: 'city-of-prince-george', data: y2425 })
  assert.deepEqual(csv.map((row) => row[EDGES_CSV_HEADER.indexOf('Amount (dollars)')]).sort(), ['310000.00', '327000.00', '4350082.98', '50000.00'])
  assert.ok(csv.every((row) => row[EDGES_CSV_HEADER.indexOf('Figure')] === 'Grant or contribution paid: cash during the period'))
})

test('every parameter the mode writes is one the site clears when leaving the view', () => {
  const params = moneyParams({ fy: '2024-25', node: 'bc-hydro', measure: 'suppliers', dir: 'in', vs: '2023-24', per100: true, all: true, edge: 'x~1', show: 'table' }, { withData: true })
  assert.equal(params.show, 'table')
  for (const key of Object.keys(params)) if (!['view', 'mode', 'node'].includes(key)) assert.ok(GOVERNMENT_MODE_PLACE_KEYS.includes(key), key)
  // App.jsx clears them in writeView.
  assert.match(readFileSync(new URL('../site/App.jsx', import.meta.url), 'utf8'), /\.\.\.GOVERNMENT_MODE_PLACE_KEYS/)
})

test('the flow or the table is part of the address; the flow is the default and is left out', () => {
  assert.equal(readMoneyPlace('?fy=2024-25&node=northern-health&show=table').show, 'table')
  assert.equal(readMoneyPlace('?fy=2024-25&node=northern-health&show=sideways').show, 'flow')
  assert.equal(moneyParams({ fy: '2024-25', node: 'northern-health', measure: 'suppliers', dir: 'out', show: 'flow' }).show, undefined)
})

test('the year stepper moves one fiscal year and stops at either end', () => {
  assert.equal(stepYear('2024-25', -1), '2023-24')
  assert.equal(stepYear('2024-25', 1), '2025-26')
  assert.equal(stepYear(FISCAL_YEARS[0], -1), null)
  assert.equal(stepYear(FISCAL_YEARS.at(-1), 1), null)
  // From the year the mode opens on, a later year with only bodies' own schedules is one step on.
  assert.equal(stepYear(LATEST_FISCAL_YEAR, 1), FISCAL_YEARS.at(-1) === LATEST_FISCAL_YEAR ? null : FISCAL_YEARS.at(-1))
  assert.equal(stepYear('1850-51', 1), null)
})

test('a total says what kind of figure it is, its real dates and its scope, in a few words', () => {
  const [suppliers, grants] = flowGroups(y2425, 'city-of-prince-george', 'suppliers', 'out')
  assert.equal(periodRange(suppliers.period), '1 Jan 2024 – 31 Dec 2024')
  assert.equal(figureLine(suppliers), 'Cash paid · 1 Jan 2024 – 31 Dec 2024')
  assert.equal(figureLine(grants), 'Grants paid, cash · 1 Jan 2024 – 31 Dec 2024')
  assert.match(scopeShort(grants), /^to \d+ recipients? the site holds · its own grants schedule$/)
  assert.match(scopeShort(suppliers), /^to \d+ suppliers? the site holds · its own supplier schedule$/)
  const [into] = flowGroups(y2425, 'bc-hydro', 'suppliers', 'in')
  assert.match(scopeShort(into), /^reported in \d+ (supplier|grants) schedules?$/)
  const [health] = flowGroups(y2425, 'ministry-of-health-2011', 'transfers', 'out')
  assert.match(scopeShort(health), /organizations the site holds · Government Transfers schedule$/)
})

test('coverage reads in one line: the share published to site bodies, or why nothing is drawn', () => {
  const groups = flowGroups(y2425, 'northern-health', 'suppliers', 'out')
  const states = coverageStates({ data: y2425, id: 'northern-health', measure: 'suppliers', direction: 'out', groups })
  const own = states.filter((state) => state.scope?.kind === 'supplier-payment')
  assert.match(coverageReading(own), /^\$\d[\d.]* million of \$\d[\d.]* (billion|million) published is to organizations the site holds \(\d+%\)\. The rest is not drawn\.$/)
  const unschedule = Object.entries(MONEY_NODES).find(([, node]) => node.t === 'body' && !node.sp && !node.gp && node.sr)[0]
  const missing = coverageStates({ data: y2425, id: unschedule, measure: 'suppliers', direction: 'out', groups: [] })
  assert.match(coverageReading(missing), /does not mean it paid nobody/)
  const into = coverageStates({ data: y2425, id: 'northern-health', measure: 'transfers', direction: 'in', groups: flowGroups(y2425, 'northern-health', 'transfers', 'in') })
  assert.match(coverageReading(into), /^Only rows printed under a name matched/)
  assert.equal(coverageReading([]), '')
})

test('the landing page’s starting points are real: the largest joined paying ministries and every collected schedule’s payer', () => {
  const { ministries, schedules } = startingPoints(y2425, { top: 4 })
  assert.equal(ministries.length, 4)
  assert.ok(ministries.every((payer) => payer.id))
  for (let at = 1; at < ministries.length; at++) assert.ok(ministries[at - 1].total >= ministries[at].total)
  const payers = new Set(y2425.schedules.filter((schedule) => (schedule.kind === 'supplier-payment' || schedule.kind === 'grant') && schedule.payer).map((schedule) => schedule.payer))
  assert.deepEqual(new Set(schedules.map((entry) => entry.id)), payers)
  // A payer with a supplier and a grants schedule is one starting point, its schedules kept apart.
  const pg = schedules.find((entry) => entry.id === 'city-of-prince-george')
  assert.equal(pg.schedules.length, 2)
  assert.deepEqual(startingPoints(null), { ministries: [], schedules: [] })
})

test('the trail lives in the history entry and grows one hop at a time', () => {
  assert.deepEqual(readTrail(null), [])
  assert.deepEqual(readTrail({ moneyTrail: 'nope' }), [])
  const one = trailAfter([], { node: 'northern-health', measure: 'suppliers', fy: '2024-25' }, 'Northern Health Authority')
  const two = trailAfter(one, { node: null, measure: 'overview', fy: '2024-25' }, 'Province overview')
  assert.equal(two.length, 2)
  assert.deepEqual(readTrail({ moneyTrail: [...two, null, { node: 'x' }] }), two)
})

test('going to an organization keeps the perspective, and leaves the overview for one it has data in', () => {
  assert.equal(measureFor('northern-health', 'accounts', '2024-25'), 'accounts')
  assert.equal(measureFor('northern-health', 'overview', '2024-25'), 'transfers')
  const nodes = { only: { n: 'Only suppliers', t: 'entity', sp: [['2024-25', '2024-25']] } }
  assert.equal(measureFor('only', 'overview', '2024-25', nodes), 'suppliers')
  assert.equal(measureFor('only', 'overview', '2020-21', nodes), 'transfers')
})

test('a schedule collected for one year only reads as not collected, never as a new or stopped payment', () => {
  const y2324 = year('2023-24')
  // BC Hydro's own supplier schedule is held for 2024-25 only. It is paid in 2023-24, which must not
  // stand in for its own missing schedule.
  assert.deepEqual(identityInYear('bc-hydro', y2324, 'suppliers', 'out'), { ids: [], same: false })
  const rowsA = flowGroups(y2425, 'bc-hydro', 'suppliers', 'out').flatMap((group) => group.rows)
  assert.ok(rowsA.length > 10)
  const held = { a: (row) => holdsScheduleFor(y2425, row, { focus: 'bc-hydro', direction: 'out' }), b: (row) => holdsScheduleFor(y2324, row, { focus: 'bc-hydro', direction: 'out' }) }
  const rows = alignYears(rowsA, [], { aYear: '2024-25', bYear: '2023-24', held })
  assert.ok(rows.every((row) => row.status === 'not-collected'))
  const gaps = comparisonGaps({ dataA: y2425, dataB: y2324, focusA: 'bc-hydro', measure: 'suppliers', direction: 'out' })
  assert.deepEqual(gaps.map((gap) => [gap.state, gap.kind, gap.year]), [['not-collected', 'supplier-payment', '2023-24']])

  // Paid to Hydro: a payer whose schedule is held in one year only is additional source coverage;
  // Northern Health, held in both years, still compares as a change.
  const inA = flowGroups(y2425, 'bc-hydro', 'suppliers', 'in').flatMap((group) => group.rows)
  const inB = flowGroups(y2324, 'bc-hydro', 'suppliers', 'in').flatMap((group) => group.rows)
  const heldIn = { a: (row) => holdsScheduleFor(y2425, row, { direction: 'in' }), b: (row) => holdsScheduleFor(y2324, row, { direction: 'in' }) }
  const aligned = alignYears(inA, inB, { aYear: '2024-25', bYear: '2023-24', held: heldIn })
  assert.equal(aligned.find((row) => row.a?.id === 'icbc').status, 'not-collected')
  assert.notEqual(aligned.find((row) => row.a?.id === 'northern-health').status, 'not-collected')
  const added = comparisonGaps({ dataA: y2425, dataB: y2324, focusA: 'bc-hydro', measure: 'suppliers', direction: 'in' })
  assert.ok(added.length && added.every((gap) => gap.state === 'added-source' && gap.year === '2023-24'))
  assert.ok(!added.some((gap) => gap.payer === 'northern-health'))

  // Without `held`, rows on one side only keep their old reading.
  assert.equal(alignYears(rowsA, [], { aYear: '2024-25', bYear: '2023-24' })[0].status, 'appeared')
})

test('search reads the names an organization is recorded under, not only its display name', () => {
  for (const [query, id] of [['UNBC', 'university-of-northern-bc'], ['CNC', 'college-of-new-caledonia'], ['WorkSafeBC', 'workers-compensation-board'], ['SD57', 'school-district-57'], ['sd 57', 'school-district-57'], ['Association of Doctors of BC', 'doctors-of-bc']]) {
    const results = searchMoneyNodes(query)
    assert.equal(results[0]?.id, id, `${query} finds ${id} first`)
  }
  assert.equal(searchMoneyNodes('UNBC')[0].via, 'UNBC')
  // A name match needs no "via".
  assert.equal(searchMoneyNodes('northern health')[0].via, undefined)
})

test('an organization with financial records and no payment relationship opens on its accounts', () => {
  assert.ok(!MONEY_NODES['bc-securities-commission'])
  assert.equal(ORG_NODES['bc-securities-commission'].f, 1)
  const place = readMoneyPlace('?node=bc-securities-commission&measure=accounts')
  assert.equal(place.node, 'bc-securities-commission')
  assert.equal(place.measure, 'accounts')
  assert.equal(readMoneyPlace('?node=bc-securities-commission').measure, 'accounts')
  assert.ok(searchMoneyNodes('securities commission').some((result) => result.id === 'bc-securities-commission'))
  assert.match(coverageSummary(ORG_NODES['bc-securities-commission']), /Financial records only/)
})

test('accounts keep a year before the payment files begin, and say what each year holds', () => {
  assert.ok(ACCOUNT_YEARS[0] < FISCAL_YEARS[0])
  const place = readMoneyPlace('?node=bc-hydro&measure=accounts&fy=2002-03')
  assert.equal(place.fy, '2002-03')
  // Another perspective does not reach that year: it is the latest instead, as before.
  assert.equal(readMoneyPlace('?node=bc-hydro&measure=transfers&fy=2002-03').fy, LATEST_FISCAL_YEAR)
  assert.equal(clampYear('2002-03', 'transfers'), FISCAL_YEARS[0])
  // UNBC's published statements before its lines were transcribed are years with something, not gaps.
  const unbc = yearsWithData('university-of-northern-bc', 'accounts', { finance: FINANCE_INDEX['university-of-northern-bc'] })
  assert.deepEqual(unbc.get('2010-11'), ['statement'])
  assert.deepEqual(unbc.get('2024-25'), ['lines'])
})

test('the coverage line names an organization’s own schedules apart from its appearances in others’', () => {
  const hydro = coverageSummary(MONEY_NODES['bc-hydro'])
  assert.match(hydro, /own supplier schedule 2024-25/)
  assert.match(hydro, new RegExp(`paid as a supplier 2006-07 to ${FISCAL_YEARS.at(-1)}`))
})

test('the holdings panel says, kind by kind, what is held and what is not collected', () => {
  const salaries = { 'bc-hydro': { l: 'bc-hydro', y: ['2012-13', '2023-24', 12] } }
  const hydro = Object.fromEntries(holdingsOf('bc-hydro', { salaries }).map((item) => [item.key, item]))
  assert.equal(hydro['suppliers-out'].value, '2024-25, 2025-26 (2 schedules)')
  // A school district's own schedules by their labels, July to June, not the Money years they are filed in.
  const sd57 = Object.fromEntries(holdingsOf('school-district-57').map((item) => [item.key, item]))
  assert.equal(sd57['suppliers-out'].value, '2024-25, 2025-26 (2 schedules, each July to June)')
  assert.match(hydro['suppliers-in'].value, new RegExp(`2006-07 to ${FISCAL_YEARS.at(-1)} \\(${FISCAL_YEARS.length} years\\)`))
  assert.equal(hydro['suppliers-out'].dir, 'out')
  assert.match(hydro.salaries.value, /2012-13 to 2023-24 \(12 years\)/)
  // A finance-only organization: statements held, every payment kind not collected.
  const bcsc = Object.fromEntries(holdingsOf('bc-securities-commission').map((item) => [item.key, item]))
  assert.match(bcsc.statements.value, /published/)
  assert.equal(bcsc['transfers-in'].value, null)
  assert.equal(bcsc['suppliers-out'].value, null)
  // A ministry: what it paid, not statements it does not publish.
  const health = holdingsOf('ministry-of-health-2011').map((item) => item.key)
  assert.ok(health.includes('transfers-out') && !health.includes('transfers-in') && !health.includes('statements'))
})

test('the transfer rows not drawn are broken down by class, adding to exactly what is not matched', () => {
  const y2526 = year('2025-26')
  const schedule = y2526.schedules.find((each) => each.kind === 'transfer')
  const parts = unmatchedParts(schedule.coverage.unmatched)
  assert.equal(parts.reduce((sum, part) => sum + part.amount, 0), schedule.coverage.total - schedule.coverage.matchedTotal)
  assert.equal(parts.reduce((sum, part) => sum + part.rows, 0), schedule.coverage.rows - schedule.coverage.matchedRows)
  const programs = parts.find((part) => part.key === 'program').programs.map((program) => program.name)
  for (const name of ['Medical Services Plan claims', 'Income assistance', 'PharmaCare']) assert.ok(programs.includes(name), name)
  // A ministry's own coverage carries its part.
  const health = schedule.payers.find((payer) => payer.name === 'Health')
  const states = coverageStates({ data: y2526, id: health.id, measure: 'transfers', direction: 'out', groups: flowGroups(y2526, health.id, 'transfers', 'out') })
  const unmatched = states.find((state) => state.state === 'unmatched')
  assert.equal(unmatched.parts.reduce((sum, part) => sum + part.amount, 0), unmatched.amount)
})

test('a year with only bodies’ own schedules is held, but the mode opens on the latest provincial year', () => {
  const last = FISCAL_YEARS.at(-1)
  assert.ok(!PROVINCIAL_YEARS.includes(last), 'the latest year file holds no Government Transfers schedule')
  assert.equal(LATEST_FISCAL_YEAR, PROVINCIAL_YEARS.at(-1))
  assert.equal(readMoneyPlace('').fy, LATEST_FISCAL_YEAR)
  // Chosen, it is shown: School District No. 57's July 2025 to June 2026 schedule is in it.
  assert.equal(readMoneyPlace(`?fy=${last}`).fy, last)
  const file = year(last)
  assert.ok(file.schedules.some((each) => each.id === 'suppliers:school-district-57:2025-26'))
  assert.ok(!file.schedules.some((each) => each.kind === 'transfer'))
  const states = coverageStates({ data: file, id: 'school-district-57', measure: 'transfers', direction: 'in', groups: [] })
  assert.equal(states[0].state, 'not-collected')
})

test('the overview compares paying ministries only when both years hold the Province’s schedule', () => {
  const last = FISCAL_YEARS.at(-1)
  const own = year(last)
  const provincial = year(LATEST_FISCAL_YEAR)
  // A year without the Government Transfers schedule: no ministry reads as appeared or disappeared.
  for (const [a, b] of [[own, provincial], [provincial, own]]) {
    const compared = overviewComparison(a, b)
    assert.equal(compared.state, 'not-collected')
    assert.deepEqual(compared.missing, [last])
    assert.deepEqual(compared.rows, [])
  }
  // Two provincial years still compare, every paying ministry a row.
  const ordinary = overviewComparison(provincial, y2425)
  assert.equal(ordinary.state, 'compared')
  assert.ok(ordinary.rows.length > 0)
  assert.ok(ordinary.rows.every((row) => row.status !== 'not-collected'))
  assert.equal(overviewComparison(provincial, null), null)
  // The overview's year picker tells a provincial year from one with organizations' schedules only.
  const has = yearsWithData(null, 'overview')
  assert.deepEqual(has.get(LATEST_FISCAL_YEAR), ['schedule'])
  assert.deepEqual(has.get(last), ['own'])
})

test('a holding names a period held: it opens that period when the year on screen does not hold it', () => {
  const item = (id, key) => holdingsOf(id).find((each) => each.key === key)
  // ICBC's only own schedule is 2024-25: from 2025-26 the holding opens 2024-25 and says so.
  assert.deepEqual(holdingTargets(item('icbc', 'suppliers-out'), '2025-26'), [{ fy: '2024-25', text: 'Open 2024-25 supplier schedule', note: null }])
  assert.deepEqual(holdingTargets(item('icbc', 'suppliers-out'), '2024-25'), [])
  // BC Hydro holds 2024-25 and 2025-26: either year on screen opens itself.
  assert.deepEqual(holdingTargets(item('bc-hydro', 'suppliers-out'), '2025-26'), [])
  // Calendar-year schedules by their own labels, newest first, with the Money year each is filed under.
  assert.deepEqual(holdingTargets(item('city-of-prince-george', 'grants-out'), '2023-24'), [
    { fy: '2025-26', text: 'Open 2025 grants schedule', note: 'filed under 2025-26' },
    { fy: '2024-25', text: 'Open 2024 grants schedule', note: 'filed under 2024-25' }
  ])
  // Several schedules: each one, newest first.
  assert.deepEqual(holdingTargets(item('school-district-57', 'suppliers-out'), '2024-25').map((target) => target.fy), [FISCAL_YEARS.at(-1), '2025-26'])
  // Nothing held: nothing to open.
  assert.deepEqual(holdingTargets(item('bc-securities-commission', 'suppliers-out'), '2025-26'), [])
})

test('every organization the explorer can open has a Money entry point, opening a perspective and year it holds', () => {
  for (const id of Object.keys(ORG_NODES)) {
    const found = moneyAvailability(id)
    assert.ok(found, id)
    const years = found.measures[found.measure]
    assert.ok(!years.length || years.includes(found.fy), `${id} opens ${found.measure} ${found.fy}`)
    assert.equal(readMoneyPlace(`?${new URLSearchParams(Object.entries(found.to).filter(([, value]) => value !== null))}`).node, id)
  }
  // Records only: its accounts.
  const accountsOnly = Object.keys(ORG_NODES).find((id) => ORG_NODES[id].f)
  assert.equal(moneyAvailability(accountsOnly).measure, 'accounts')
  // Payments without a Public Accounts record: a body listed only in others' supplier schedules opens
  // them, in the latest year held before the one asked for.
  const listedOnly = Object.keys(MONEY_NODES).find((id) => !FINANCE_INDEX[id] && !MONEY_NODES[id].tr && !MONEY_NODES[id].tp && MONEY_NODES[id].sr && !yearsOfRuns(MONEY_NODES[id].sr).has(LATEST_FISCAL_YEAR))
  if (listedOnly) {
    const found = moneyAvailability(listedOnly, { year: LATEST_FISCAL_YEAR })
    assert.equal(found.measure, 'suppliers')
    assert.ok(found.fy < LATEST_FISCAL_YEAR)
  }
  assert.equal(moneyAvailability('no-such-body'), null)
})

test('counterparties outside the atlas: the Municipal Finance Authority, public libraries and villages, each typed', () => {
  const to = (payer, kind, id) => flowGroups(y2425, payer, 'suppliers', 'out').filter((group) => group.kind === kind).flatMap((group) => group.rows).filter((row) => row.id === id)
  // The regional district's largest payee, and the City's, now joined.
  assert.deepEqual(to('regional-district-fraser-fort-george', 'supplier-payment', 'municipal-finance-authority-of-bc').map((row) => row.amount), [9273747])
  assert.deepEqual(to('city-of-prince-george', 'supplier-payment', 'municipal-finance-authority-of-bc').map((row) => row.amount), [2762826.69])
  // Grants to local public bodies: printed "PG Public Library", "MCBRIDE & DISTRICT PUBLIC LIBRARY ASSOCIATION".
  assert.deepEqual(to('city-of-prince-george', 'grant', 'prince-george-public-library').map((row) => [row.amount, row.printed]), [[4350082.98, ['PG Public Library']]])
  assert.deepEqual(to('regional-district-fraser-fort-george', 'grant', 'mcbride-public-library-association').map((row) => row.amount), [201074])
  // What each is, and how it stands to government, is stated; nothing is called a provincial body.
  for (const [id, node] of Object.entries(MONEY_NODES)) {
    if (node.t !== 'entity') continue
    assert.ok(ENTITY_KIND_LABELS[node.k], `${id}: kind ${node.k}`)
    assert.ok(CONTROL_LABELS[node.g], `${id}: control ${node.g}`)
  }
  assert.equal(typeLabel('entity', 'public-library-association'), 'Public library association')
  assert.equal(typeLabel('entity', 'municipal-finance-authority'), 'Municipal finance authority')
  assert.equal(typeLabel('body'), 'Public body')
})

test('the Province as a recipient: joined only by decision, its remittances a row of their own', () => {
  const edges = FISCAL_YEARS.flatMap((label) => year(label).edges).filter((edge) => edge.to === 'province-of-british-columbia')
  // Never by name: a payment printed to the Province is read account by account.
  assert.ok(edges.length > 0 && edges.every((edge) => edge.toJoin === 'decision' && edge.from === 'icbc'))
  const [group] = flowGroups(y2425, 'icbc', 'suppliers', 'out')
  const province = group.rows.filter((row) => row.id === 'province-of-british-columbia')
  // Fees, taxes and fines apart from BC OnLine, a service ICBC pays for: never one sum.
  assert.deepEqual(province.map((row) => [row.rel ?? null, row.amount]), [['remittance', 1292788824], [null, 50628]])
  assert.equal(province[0].edges.length, 4)
  const csv = edgesCsvRows([group], { focusId: 'icbc', data: y2425 })
  const column = EDGES_CSV_HEADER.indexOf('Relationship')
  assert.deepEqual(csv.filter((row) => row[EDGES_CSV_HEADER.indexOf('Payee id')] === 'province-of-british-columbia').map((row) => row[column]).sort(), ['', 'Remittance', 'Remittance', 'Remittance', 'Remittance'])
  // Kept apart from the Consolidated Revenue Fund: no schedule says which account a payment reached.
  assert.notEqual(MONEY_NODES['province-of-british-columbia'].k, MONEY_NODES['consolidated-revenue-fund'].k)
})

test('a schedule says its own measure: CNC lists payments and invoices, which are never added to cash paid', () => {
  const cnc = y2425.schedules.find((each) => each.id === 'suppliers:college-of-new-caledonia:2024-25')
  assert.equal(cnc.basis, 'payments-and-invoices')
  assert.equal(cnc.basisStated, true)
  assert.match(cnc.basisWording, /payments made and\/or invoices received/)
  assert.equal(figureKind(cnc), 'Payments made and/or invoices received in the period, as the schedule says')
  // A basis read from the schedule's words, not stated, says so.
  const phsa = y2425.schedules.find((each) => each.id === 'suppliers:provincial-health-services-authority:2024-25')
  assert.deepEqual([phsa.basis, phsa.basisStated], ['cash', false])
  // What BC Hydro was paid in 2024-25: CNC's row is a group of its own, apart from the cash schedules of the same dates.
  const received = flowGroups(y2425, 'bc-hydro', 'suppliers', 'in').filter((group) => group.kind === 'supplier-payment' && group.period.start === '2024-04-01')
  const cncGroup = received.find((group) => group.schedules.some((each) => each.id === cnc.id))
  assert.deepEqual(cncGroup.schedules.map((each) => each.id), [cnc.id])
  assert.ok(received.filter((group) => group !== cncGroup).every((group) => group.schedules.every((each) => each.basis === 'cash')))
})

test('every join made by hand carries its own decision: the reason, its file, and its dates and source where it has them', () => {
  let checked = 0
  for (const label of FISCAL_YEARS) {
    const file = year(label)
    for (const edge of file.edges) {
      for (const [join, ref] of [[edge.toJoin, edge.toWhy], [edge.fromJoin, edge.fromWhy]]) {
        if (join !== 'decision') { assert.equal(ref, undefined); continue }
        const decision = decisionOf(file, ref)
        assert.ok(decision && decision.note && decision.file, `${label} ${edge.toName}: ${ref}`)
        checked++
      }
    }
  }
  assert.ok(checked > 800, `only ${checked} joins by decision`)
  // A dated shared decision: British Columbia Safety Authority is Technical Safety BC from 20 September 2017.
  const y0809 = year('2007-08')
  const edge = y0809.edges.find((each) => each.toName === 'B C SAFETY AUTHORITY')
  const decision = decisionOf(y0809, edge.toWhy)
  assert.deepEqual([decision.file, decision.body, decision.to], ['identity-decisions.csv', 'bc-safety-authority', '2017-09-19'])
  assert.match(decisionLine(decision), /^identity-decisions\.csv: .* \(holds until 2017-09-19\) Source: Safety Authority Act/)
  // The CSV carries it beside the rule.
  const [group] = flowGroups(y2425, 'icbc', 'suppliers', 'out')
  const csv = edgesCsvRows([group], { focusId: 'icbc', data: y2425 })
  const row = csv.find((each) => each[EDGES_CSV_HEADER.indexOf('Payee as printed')] === 'PROVINCE OF BC (MVB FEES)')
  assert.match(row[EDGES_CSV_HEADER.indexOf('Payee decision')], /^suppliers\/alias-decisions\.csv: Motor vehicle fees ICBC collects/)
})

test('the six transfers once outside their bodies\' dates: each joined to the identity then standing, or reviewed', () => {
  const find = (label, printed, ministry) => year(label).edges.find((edge) => edge.toName === printed && edge.fromName === ministry)
  // The Knowledge Network was the Open Learning Agency's broadcaster until the Agency was continued as the
  // Knowledge Network Corporation on 31 May 2007; the Agency's name printed later is that corporation.
  assert.equal(find('2006-07', 'KNOWLEDGE NETWORK', 'Environment').to, 'open-learning-agency')
  assert.equal(find('2008-09', 'OPEN LEARNING AGENCY', 'Advanced Education & LMD').to, 'knowledge-network')
  // Vancouver Convention Centre Expansion Project Ltd. amalgamated into PavCo on 1 April 2008.
  assert.deepEqual(['VANCOUVER CONVENTION CENTRE EXPANSION PROJECT', 'VANCOUVER CONVENTION CENTRE EXPANSION PROJECT LTD.'].map((name) => find('2008-09', name, 'Tourism, Culture & the Arts').to), ['bc-pavilion-corporation', 'bc-pavilion-corporation'])
  for (const edge of [find('2006-07', 'KNOWLEDGE NETWORK', 'Environment'), find('2008-09', 'VANCOUVER CONVENTION CENTRE EXPANSION PROJECT', 'Tourism, Culture & the Arts')]) {
    const decision = decisionOf(year(edge.schedule.slice(10)), edge.toWhy)
    assert.equal(decision.file, 'identity-decisions.csv')
    assert.match(decision.source.url, /^https:\/\//)
  }
  // The interim First Nations Health Authority is the same society; the atlas dates the authority from 2013.
  const fnha = find('2011-12', 'INTERIM FIRST NATIONS HEALTH AUTHORITY', 'Health')
  assert.equal(fnha.to, 'first-nations-health-authority')
  assert.equal(fnha.review.status, 'same-organization')
  assert.ok(REVIEW_LABELS[fnha.review.status])
  // Nothing else is kept outside its dates without a review.
  const reviewed = FISCAL_YEARS.flatMap((label) => year(label).edges.filter((edge) => edge.review))
  assert.equal(reviewed.length, 1)
})

test('the data names its release: a fingerprint every year file, citation link and export carries', () => {
  assert.match(MONEY_RELEASE, /^[0-9a-f]{12}$/)
  for (const label of FISCAL_YEARS) assert.equal(year(label).release, MONEY_RELEASE, label)
  const [group] = flowGroups(y2425, 'icbc', 'suppliers', 'out')
  const csv = edgesCsvRows([group], { focusId: 'icbc', data: y2425 })
  assert.ok(csv.every((row) => row[EDGES_CSV_HEADER.indexOf('Data release')] === MONEY_RELEASE))
  assert.equal(moneyParams({ fy: '2024-25', node: 'icbc', measure: 'suppliers', dir: 'out' }, { withData: true }).data, MONEY_RELEASE)
})

test('the adjacent years: each collected schedule has its next period, and the two compare like for like', () => {
  const y2526 = year('2025-26')
  const paid = (payer, kind, to) => y2526.edges.filter((edge) => edge.from === payer && edge.to === to && y2526.schedules.find((each) => each.id === edge.schedule).kind === kind).reduce((sum, edge) => sum + edge.amount, 0)
  // The figures the audit of 30 November 2026 names from these documents.
  assert.equal(paid('provincial-health-services-authority', 'supplier-payment', 'northern-health'), 51725382)
  assert.equal(paid('regional-district-fraser-fort-george', 'supplier-payment', 'city-of-prince-george'), 2404784)
  assert.equal(paid('regional-district-fraser-fort-george', 'grant', 'city-of-prince-george'), 1026421)
  assert.equal(paid('regional-district-fraser-fort-george', 'supplier-payment', 'municipal-finance-authority-of-bc'), 9766859)
  assert.equal(paid('city-of-prince-george', 'grant', 'prince-george-public-library'), 4401235.95)
  // A ministry printed under its old name after the rename: the episode standing in the schedule's period.
  const moti = y2526.edges.find((edge) => edge.from === 'city-of-prince-george' && edge.toName === 'Ministry of Transportation Infrastucture')
  assert.equal(moti.to, 'ministry-of-transportation-and-transit-2024')
  assert.equal(decisionOf(y2526, moti.toWhy).period, '2025')
  // Each payer's two schedules compare: neither year reads as not collected, and the measures agree.
  for (const payer of ['bc-hydro', 'provincial-health-services-authority', 'college-of-new-caledonia', 'city-of-prince-george', 'regional-district-fraser-fort-george']) {
    const gaps = comparisonGaps({ dataA: y2526, dataB: y2425, focusA: payer, measure: 'suppliers', direction: 'out' })
    assert.deepEqual(gaps.filter((gap) => gap.state === 'not-collected' || gap.state === 'basis'), [], payer)
  }
  // Every schedule of a payer with two years keeps its own measure and says where it comes from.
  const hydro = y2526.schedules.find((each) => each.id === 'suppliers:bc-hydro:2025-26')
  assert.deepEqual([hydro.basis, hydro.basisStated], ['cash', false])
  const cnc = y2526.schedules.find((each) => each.id === 'suppliers:college-of-new-caledonia:2025-26')
  assert.deepEqual([cnc.basis, cnc.basisStated], ['payments-and-invoices', true])
})

const query = (params) => new URLSearchParams(Object.entries(params).filter(([, value]) => value !== null && value !== undefined).map(([key, value]) => [key, String(value)])).toString()

test('the overview keeps its place in the address when an organization is still chosen', () => {
  // Northern Health chosen, then the overview: the link reopens the overview, not its transfers.
  const params = moneyParams({ fy: '2025-26', node: 'northern-health', measure: 'overview', dir: 'in' })
  assert.equal(params.measure, 'overview')
  const back = readMoneyPlace(query(params))
  assert.equal(back.measure, 'overview')
  assert.equal(back.node, 'northern-health')
  // With no organization the overview is the default and is still left out.
  assert.equal(moneyParams({ fy: '2025-26', node: null, measure: 'overview' }).measure, null)
})

test('a statement or summary holding opens a year that holds it, named in the link', () => {
  const item = (id, key) => holdingsOf(id).find((each) => each.key === key)
  // BC Clinical and Support Services Society: statements for 2010-11 and 2016-17 only.
  const statements = item('bc-clinical-and-support-services-society', 'statements')
  assert.deepEqual(statements.years, ['2010-11', '2016-17'])
  assert.deepEqual(holdingTargets(statements, '2025-26'), [{ fy: '2016-17', text: 'Open 2016-17 statement', note: null }])
  assert.deepEqual(holdingTargets(statements, '2016-17'), [])
  const summary = item('bc-clinical-and-support-services-society', 'summary')
  assert.deepEqual(holdingTargets(summary, '2025-26'), [{ fy: '2010-11', text: 'Open 2010-11 summary row', note: null }])
  // The year opened is one whose accounts hold something.
  const has = yearsWithData('bc-clinical-and-support-services-society', 'accounts', { finance: FINANCE_INDEX['bc-clinical-and-support-services-society'] })
  assert.ok(has.has('2016-17'))
  // Every statement holding's years are accounts years with something in them.
  for (const id of Object.keys(FINANCE_INDEX)) {
    const held = holdingsOf(id).find((each) => each.key === 'statements')
    const withData = yearsWithData(id, 'accounts', { finance: FINANCE_INDEX[id] })
    for (const fy of held?.years ?? []) assert.ok(ACCOUNT_YEARS.includes(fy) && withData.has(fy), `${id} ${fy}`)
  }
})

test('estimates against actual expense: an office opens on a year of its votes, shown as their own record', () => {
  const auditor = FINANCE_INDEX['auditor-general']
  assert.ok(auditor?.e)
  const found = moneyAvailability('auditor-general')
  assert.equal(found.measure, 'accounts')
  assert.ok(found.measures.accounts.includes(found.fy), found.fy)
  assert.equal(found.fy, LATEST_FISCAL_YEAR)
  assert.deepEqual(yearsWithData('auditor-general', 'accounts', { finance: auditor }).get(LATEST_FISCAL_YEAR), ['estimates'])
  // The holding opens the accounts perspective; from a year without votes, the nearest year with them.
  const holding = holdingsOf('auditor-general').find((each) => each.key === 'estimates')
  assert.equal(holding.measure, 'accounts')
  assert.deepEqual(holdingTargets(holding, '2006-07'), [{ fy: auditor.e[0], text: `Open ${auditor.e[0]} estimates`, note: null }])
  // Every body with estimates opens on a year that holds them or something else in its accounts.
  for (const [id, record] of Object.entries(FINANCE_INDEX)) {
    if (!record.e || !ORG_NODES[id]?.f) continue
    const each = moneyAvailability(id)
    assert.equal(each.measure, 'accounts', id)
    assert.ok(each.measures.accounts.includes(each.fy), `${id} ${each.fy}`)
  }
  // Every year marked as holding votes has them in the body's record (a gap is not filled in).
  for (const [id, record] of Object.entries(FINANCE_INDEX)) {
    if (!record.e) continue
    const file = JSON.parse(readFileSync(new URL(`../../public/finance/${id}.json`, import.meta.url)))
    for (const [fy, what] of yearsWithData(id, 'accounts', { finance: record })) if (what.includes('estimates')) assert.ok(estimatesFor(file, fy), `${id} ${fy}`)
  }
  assert.match(holdingsOf('representative-for-children-and-youth').find((each) => each.key === 'estimates').value, /2010-11 to 2018-19, 2021-22 to 2025-26 \(14 years\)/)
  // The record: the votes are their own state, never part of a statement, and their totals are of the printed rows.
  const record = JSON.parse(readFileSync(new URL('../../public/finance/auditor-general.json', import.meta.url)))
  const account = accountsFor(record, LATEST_FISCAL_YEAR)
  assert.equal(account.state, 'estimates')
  const votes = record.estimates.find((each) => each.year === LATEST_FISCAL_YEAR).votes
  assert.equal(account.estimates.totals.actual, sum(votes.map((vote) => vote.actual)))
  assert.equal(account.estimates.totals.estimates, sum(votes.map((vote) => vote.estimates)))
  assert.equal(accountsFor(record, '1999-00').state, 'none')
  assert.equal(estimatesFor(record, '1999-00'), null)
  // A statement year keeps its own state; the votes come beside it.
  assert.equal(accountsFor({ breakdowns: [{ year: '2024-25' }], estimates: [{ year: '2024-25', votes: [{ actual: 1 }] }] }, '2024-25').estimates.totals.actual, 1)
})

test('a holding has a short form for its row: years alone, many runs read first to last with gaps', () => {
  const item = (id, key) => holdingsOf(id).find((each) => each.key === key)
  assert.equal(item('bc-clinical-and-support-services-society', 'statements').short, '2010-11, 2016-17')
  assert.equal(item('bc-clinical-and-support-services-society', 'transfers-in').short, '2016-17 to 2017-18, 2025-26')
  assert.equal(item('bc-securities-commission', 'statements').short, '1999-00 to 2025-26, with gaps')
  assert.equal(item('bc-securities-commission', 'transfers-in').short, null)
  // The full value is kept for the tooltip.
  assert.match(item('bc-clinical-and-support-services-society', 'statements').value, /2 published/)
})
