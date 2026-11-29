import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BODY_LINKS, HISTORICAL_BODIES } from './historyData.js'
import { EVENTS, eventsFor, typeOf } from './events.js'
import { linkStands } from './bodyLinks.js'
import { search } from './governmentSearch.js'
import { governmentIn, lifeOf, pathToPeople, PRESENT_YEAR } from './snapshot.js'

const railway = 'bc-electric-railway-company'
const crownRailway = 'bc-electric-railway-company-crown'
const parent = 'bc-electric-company-crown'
const record = (id) => HISTORICAL_BODIES.find((body) => body.id === id)
const node = (year, id, options = {}) => governmentIn(year, { includeUndated: false, ...options }).nodes.find((body) => body.id === id)

test('the 1898 Railway is private history, separate from the Crown Electric parent', () => {
  const early = node(1898, railway)
  assert.ok(early)
  assert.equal(early.kind, 'independent')
  assert.equal(early.lane, 'outside')
  assert.equal(node(1898, crownRailway), undefined)
  assert.equal(node(1898, parent), undefined)
  assert.equal(record(railway).established, '1897', 'preserve the source’s year precision')
  assert.equal(record(parent).established, '1961-08-01')
  assert.equal(record(parent).ended, '1965-08-20')
})

test('the Crown view is an observation of the same Railway legal entity, not a new incorporation or dissolution', () => {
  const observed = record(crownRailway)
  assert.equal(observed.identityFacetOf, railway)
  assert.equal(observed.identityFacet, 'crown-ownership-observation')
  assert.equal(observed.established, null)
  assert.equal(observed.firstSeen[0], '1965-03-31')
  assert.equal(observed.lastSeen[0], '1965-03-31')
  assert.equal(observed.ended, null)
  assert.equal(observed.endStatus, 'untraced')
  assert.equal(observed.became, null)
  assert.deepEqual(observed.predecessors, [])
  const seen = node(1965, crownRailway)
  assert.equal(seen?.presence, 'seen')
  assert.equal(seen?.observedDuringYear, true)
  assert.equal(seen?.identityFacetOf, railway)
  assert.equal(lifeOf(crownRailway).to, null)
})

test('neither phase is projected into undocumented years as a confirmed current Crown body', () => {
  assert.ok(node(1960, railway))
  assert.equal(node(1961, railway), undefined, 'private-period evidence is not extended past its last attestation')
  assert.equal(node(1964, crownRailway), undefined, 'a 1965 sighting is not an earlier Crown-period start')
  assert.equal(node(1966, crownRailway), undefined)
  for (const id of [railway, crownRailway]) assert.equal(node(PRESENT_YEAR, id), undefined)
  assert.ok(node(PRESENT_YEAR, crownRailway, { includeUndated: true })?.uncertain)
})

test('the unconfirmed layer shows one dated view of the Railway company at a time', () => {
  for (const year of [1898, 1960, 1961, 1965, 1983, PRESENT_YEAR]) {
    const views = governmentIn(year, { includeUndated: true }).nodes.filter((body) => [railway, crownRailway].includes(body.id))
    assert.equal(views.length, 1, `${year}: one company must not be drawn twice`)
    assert.equal(views[0].id, year < 1965 ? railway : crownRailway)
  }
})

test('ownership is dated to the 1965 statement and never becomes a ministry-accountability path', () => {
  const ownership = BODY_LINKS.find((link) => link.id === 'bce-owns-bcer-observed-1965')
  assert.ok(ownership)
  assert.equal(ownership.from, parent)
  assert.equal(ownership.to, crownRailway)
  assert.deepEqual(ownership.observed, ['1965-03-31'])
  assert.equal(ownership.start, undefined)
  assert.equal(linkStands(ownership, 1964, '1964-12-31'), false)
  assert.equal(linkStands(ownership, 1965, '1965-12-31'), true)
  assert.equal(linkStands(ownership, 1966, '1966-12-31'), false)
  assert.ok(node(1965, crownRailway).links.some((link) => link.id === ownership.id && link.standing))
  assert.deepEqual(pathToPeople(governmentIn(1965), crownRailway), [])
})

test('the previously unmapped private origins are discoverable from both dated Railway views', () => {
  for (const id of ['atlas:transit-bcer-1897', 'atlas:bce-origin-1897']) {
    const origin = EVENTS.find((event) => event.id === id)
    assert.equal(origin?.subject, railway)
    assert.equal(origin.date.start, '1897')
    assert.equal(origin.date.precision, 'year')
    assert.ok(eventsFor([crownRailway]).some((event) => event.id === id))
  }
  for (const query of ['BCER', 'B.C.E.R.', 'BC Electric Railway', 'British Columbia Electric Railway']) {
    assert.ok(search(query).some((result) => result.id === railway), query)
    assert.ok(search(query).some((result) => result.id === crownRailway), query)
  }
})

test('the 1960 authorization and 1965 ownership sighting do not become a completed transfer or legal end', () => {
  const approval = EVENTS.find((event) => event.id === 'atlas:bcer-undertaking-sale-approved-1960')
  assert.equal(approval?.type, 'transfer_authorized')
  assert.equal(approval.date.start, '1960-12-06')
  assert.match(approval.notes, /not a proved closing date or company dissolution/)
  const identity = EVENTS.find((event) => event.id === 'atlas:bcer-bce-distinct-companies-1960')
  assert.equal(typeOf(identity).kind, 'law')
  const ownership = EVENTS.find((event) => event.id === 'atlas:bcer-crown-subsidiary-observed-1965')
  assert.equal(typeOf(ownership).kind, 'relationship')
  assert.ok(!EVENTS.some((event) => [railway, crownRailway].includes(event.subject) && /dissolv|dissolution/.test(event.type)))
})
