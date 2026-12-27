// What a body's life says, and only that: an untraced end is not survival to today, operations that
// passed elsewhere are not a legal end, ownership is not accountability, and every view reads a life
// the same way (the integration review of 21 October 2026, research/reviews/integration-review-2026-10-21).

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compareYears } from './compare.js'
import { canonicalId, episodeById } from './episodes.js'
import { eventsFor } from './events.js'
import { HISTORICAL_BODIES } from './historyData.js'
import { governmentIn, lifeOf, lifespanOf, lifeYears, pathToPeople, PRESENT_YEAR } from './snapshot.js'

const find = (year, id, options) => governmentIn(year, options).nodes.find((node) => node.id === id)
const BOARD = 'cariboo-regional-health-board'
// Last shown in 1982; no source found says when it ended.
const UNTRACED = 'law-reform-commission'

test('a body with an untraced end stands as far as a source shows it, and no further', () => {
  assert.ok(!find(1968, UNTRACED))
  assert.ok(find(1969, UNTRACED) && find(1982, UNTRACED))
  assert.ok(!find(1983, UNTRACED, { includeUndated: false }), 'not confirmed after its last sighting')
  assert.ok(find(1983, UNTRACED, { includeUndated: true })?.uncertain, 'shown on the layer for bodies not confirmed that year')
  assert.ok(!find(PRESENT_YEAR, UNTRACED, { includeUndated: false }), 'a missing end is not survival to today')
})

test('a rural health board stands until its designation ended, which is said to be a deduction', () => {
  // Designated 3 November 1994 (M339/1994). M45/1999 repealed the designation regulation on
  // 28 February 1999, and no earlier order takes the board out of it.
  assert.ok(!find(1993, BOARD))
  assert.ok(find(1994, BOARD) && find(1998, BOARD))
  assert.ok(!find(1999, BOARD, { includeUndated: true }))
  assert.match(HISTORICAL_BODIES.find((body) => body.id === BOARD).endedMeaning, /by deduction: M45\/1999/)
  // The one board a source says was disbanded earlier keeps that apart from its legal end.
  const kootenay = HISTORICAL_BODIES.find((body) => body.id === 'west-kootenay-boundary-regional-health-board')
  assert.equal(lifespanOf(kootenay).operationalEnd, '1996')
  assert.equal(kootenay.ended, '1999-02-28')
  assert.ok(find(1997, kootenay.id).evidence.some((entry) => entry.claim.startsWith('Its operations passed elsewhere in 1996')))
})

test('an untraced end is said as such, and is not a proved end on an unknown day', () => {
  const life = lifespanOf(HISTORICAL_BODIES.find((body) => body.id === UNTRACED))
  assert.equal(life.toKind, 'untraced')
  assert.equal(life.lastSeen, '1982')
  assert.equal(lifeYears(life), '1969–?')
  const timeline = lifeOf(UNTRACED)
  assert.equal(timeline.toKind, 'untraced')
  assert.equal(timeline.to, null)
})

test('MTOC stands after its operations passed to BC Transit, and does not close in 1985', () => {
  assert.ok(find(1985, 'metro-transit-operating-company', { includeUndated: false }))
  assert.ok(!compareYears(1984, 1985).bodies.closed.some((node) => node.id === 'metro-transit-operating-company'))
  const mtoc = HISTORICAL_BODIES.find((body) => body.id === 'metro-transit-operating-company')
  assert.equal(lifespanOf(mtoc).operationalEnd, '1985-06-01')
  assert.equal(lifespanOf(mtoc).toKind, 'untraced')
})

test('ownership is drawn as ownership, and is not a path to the people', () => {
  const government = governmentIn(PRESENT_YEAR)
  assert.deepEqual(government.edges.filter((edge) => edge.to === 'sub-powertech-labs').map((edge) => edge.kind), ['owned'])
  assert.deepEqual(pathToPeople(government, 'sub-powertech-labs'), [])
})

test('a body known only from a sighting is found, and says so', () => {
  const racing = HISTORICAL_BODIES.find((body) => body.id === 'bc-racing-commission')
  assert.equal(lifeYears(lifespanOf(racing)), 'known 2002–2003')
})

test('an event is found from every body it names, not only its subject', () => {
  assert.ok(eventsFor(['south-fraser-health-region']).some((event) => event.id === 'atlas:round4-gvrhd-dissolved-1999'))
})

test('a start with a source of its own cites it: BC Hydro from the 1962 proclamation', () => {
  const hydro = find(1970, 'bc-hydro')
  assert.match(hydro.evidence[0].source.url, /0839_1962/)
})

test('a period no source closes says what bounds it', () => {
  const ldb = find(1980, 'liquor-distribution-branch')
  assert.ok(ldb.evidence.some((claim) => /Answered to the Ministry of Consumer/.test(claim.claim) && /Capped at 1986/.test(claim.note)))
})

test('a link to the 1978 ministry under its old id still finds it', () => {
  const old = 'ministry-of-transportation-communication-and-highways-1978'
  assert.equal(canonicalId(old), 'ministry-of-transportation-communications-and-highways-1978')
  assert.equal(episodeById(old)?.name, 'Ministry of Transportation, Communications and Highways')
})

test('every ministry of every year has a minister, the Treasury under both its styles', () => {
  for (let year = 1871; year <= PRESENT_YEAR; year += 1) {
    for (const node of governmentIn(year).nodes) {
      if (node.kind === 'ministry') assert.ok(node.head?.person, `${node.id} in ${year} has no minister`)
    }
  }
  // "Minister of Finance and Agriculture" to June 1916, then "Minister of Finance".
  assert.ok(find(1905, 'treasury-department-1899').head.person)
  assert.ok(find(1920, 'treasury-department-1899').head.person)
})

test('Columbia Power and Columbia Basin Trust share four holdings without an accountability edge', () => {
  const current = governmentIn(PRESENT_YEAR)
  for (const [id, directHolder] of [
    ['arrow-lakes-power-corporation', 'CBT Arrow Lakes Power Development Corp.'],
    ['brilliant-power-corporation', 'CBT Power Corp.'],
    ['brilliant-expansion-power-corporation', 'CBT Brilliant Expansion Power Corp.'],
    ['waneta-expansion-power-corporation', 'CBT Waneta Expansion Power Corp.']
  ]) {
    const node = current.nodes.find((item) => item.id === `sub-${id}`)
    assert.equal(node.parent, 'columbia-power', 'chart placement remains stable')
    assert.deepEqual(current.edges.filter((edge) => edge.to === node.id).map(({ from, kind, percent }) => [from, kind, percent]), [
      ['columbia-power', 'owned', 50], ['columbia-basin-trust', 'owned', 50]
    ])
    assert.ok(node.evidence.some((item) => item.claim.includes(directHolder)))
    assert.deepEqual(pathToPeople(current, node.id), [])
  }
  assert.ok(!find(2018, 'sub-waneta-expansion-power-corporation', { includeUndated: true }))
  const waneta = find(2019, 'sub-waneta-expansion-power-corporation')
  assert.ok(waneta.evidence.some(({ claim }) => claim.includes('Fortis Inc. 51%; Columbia Power Corporation 32.5%; Columbia Basin Trust 16.5%')))
  const arrow = find(2020, 'sub-arrow-lakes-power-corporation', { includeUndated: true })
  assert.ok(!arrow?.jointOwnership, 'dated observation is not extrapolated to earlier years')
})
