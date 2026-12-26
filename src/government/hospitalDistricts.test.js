import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HISTORICAL_BODIES, HISTORY_SOURCES, LOCAL_BODIES } from './historyData.js'
import { indexHospitalTransfers, transferClaim } from './hospitalTransfers.js'
import { dayOf, governmentIn, hospitalTransfersFor, lifespanOf, startOf } from './snapshot.js'
import { search } from './governmentSearch.js'

const districtId = 'rhd-peace-river-1967'
const original = 'Peace River Regional Hospital District'
const renamed = 'Peace River-Liard Regional Hospital District'

test('Peace River’s hospital district uses the effective dates in its letters patent', () => {
  const district = LOCAL_BODIES.find(({ id }) => id === districtId)
  const periods = district.names.map(([name, from, to, source]) =>
    [name, from, to, HISTORY_SOURCES[source].split('/').at(-1)])
  assert.deepEqual(periods, [
    [original, '1967-10-31', '1970-10-08', '3363_1967'],
    [renamed, '1970-10-08', '1987-10-31', '3377_1970'],
    [original, '1987-10-31', null, '2284_1987']
  ])
})

test('the same hospital district changes name and changes back in the annual diagram', () => {
  for (const [year, name] of [[1969, original], [1970, renamed], [1972, renamed], [1986, renamed], [1987, original]]) {
    const { nodes } = governmentIn(year, { includeLocal: true })
    assert.deepEqual(nodes.filter(({ id }) => id === districtId).map((node) => node.name), [name], String(year))
  }
})

const body = (id) => LOCAL_BODIES.find((entry) => entry.id === id)
const selected = (year, id) => governmentIn(year, { includeLocal: true }).nodes.find((node) => node.id === id)
const outgoing = LOCAL_BODIES.flatMap(({ id }) =>
  hospitalTransfersFor(id).filter((row) => row.direction === 'To').map((row) => ({ ...row, id })))

test('Fort Nelson-Liard became Northern Rockies in 1999 without a new corporation', () => {
  const id = 'rhd-fort-nelson-liard-1987'
  const district = body(id)
  const before = 'Fort Nelson-Liard Regional Hospital District'
  const after = 'Northern Rockies Regional Hospital District'
  assert.equal(district.name, after)
  assert.deepEqual(district.names.map(([name, from, to, source]) => [name, from, to, HISTORY_SOURCES[source].split('/').at(-1)]), [
    [before, '1987-10-31', '1999-11-04', '2283_1987'],
    [after, '1999-11-04', null, '1514_1999']
  ])
  assert.equal(selected(1998, id).name, before)
  assert.equal(selected(1999, id).name, after)
  assert.equal(selected(2009, id).lastSeen, '2009-02-06')
  assert.ok(HISTORY_SOURCES[district.lastSeen[1]].endsWith('/0034_2009'))
  assert.equal(selected(2010, id), undefined)
  assert.equal(hospitalTransfersFor('rhd-peace-liard-1996').find((row) => row.other.place.node === id).other.name, before)
  for (const name of [before, after]) assert.ok(search(name).some((row) => row.id === id && row.local))
})

test('the 2024 amendment of Kootenay East and the dissolution of East Kootenay affect separate districts', () => {
  const older = body('rhd-east-kootenay-1967')
  const newer = body('rhd-east-kootenay-1996')
  assert.equal(older.ended, '2024-04-08')
  assert.ok(HISTORY_SOURCES[older.endedSource].endsWith('/0176_2024'))
  assert.equal(selected(1996, newer.id).name, 'East Kootenay Regional Hospital District')
  assert.equal(selected(1997, newer.id).name, 'Kootenay East Regional Hospital District')
  assert.equal(selected(2023, older.id).name, 'East Kootenay Regional Hospital District')
  assert.equal(selected(2024, older.id), undefined)
  assert.equal(selected(2024, newer.id).lastSeen, '2024-04-08')
  assert.ok(HISTORY_SOURCES[newer.lastSeen[1]].endsWith('/0177_2024'))
  assert.equal(lifespanOf(newer).toKind, 'untraced')
  assert.equal(selected(2025, newer.id), undefined)
})

test('the dissolution in 2015 belongs only to the corporation formed in July 1968', () => {
  const id = 'rhd-cariboo-1968'
  const older = body(id)
  const newer = body('rhd-cariboo-1996')
  assert.equal(older.established, '1968-07-16')
  assert.equal(older.ended, '2015-05-01')
  assert.equal(older.endedMeaning, 'dissolved')
  assert.equal(lifespanOf(older).toKind, 'ended')
  assert.ok(HISTORY_SOURCES[older.endedSource].endsWith('/0186_2015'))
  assert.equal(newer.ended, null)
  assert.equal(lifespanOf(newer).toKind, 'untraced')
  assert.equal(newer.established, '1996-01-01')
  assert.deepEqual(newer.names.map(([name]) => name), ['Cariboo', 'Cariboo-Coast', 'Cariboo-Chilcotin'].map((s) => s + ' Regional Hospital District'))
  const inYear = (year) => governmentIn(year, { includeLocal: true, includeUndated: true }).nodes
    .filter((node) => node.id === id || node.id === newer.id)
  assert.equal(inYear(1996).length, 2)
  assert.equal(inYear(2014).find((node) => node.id === id).uncertain, false)
  assert.deepEqual(inYear(2015).map((node) => [node.id, node.uncertain]), [[newer.id, true]])
  assert.deepEqual(hospitalTransfersFor(id).map((row) => row.date).sort(), ['1969-09-25', '1969-09-25', '1972-05-12'])
})

test('18 directions have a deadline, separate from the effective dates of the other 33 transfers', () => {
  assert.equal(outgoing.length, 51)
  const due = outgoing.filter((row) => row.deadline)
  assert.equal(due.length, 18)
  assert.equal(new Set(due.map((row) => row.id)).size, 7)
  for (const row of due) {
    assert.equal(row.deadline, '1998-12-31')
    assert.match(HISTORY_SOURCES[row.source], /1429_1998$/)
    assert.match(transferClaim(row), /due by 31 December 1998/)
  }
  const [skeena] = hospitalTransfersFor('rhd-skeena-a-1967')
  assert.equal(skeena.date, '2021-04-21')
  assert.equal(skeena.deadline, null)
  assert.equal(body('rhd-skeena-a-1967').ended, '2021-05-21')
  assert.equal(skeena.other.place.node, 'rhd-north-west-1996')
  assert.equal(body('rhd-north-west-1996').endStatus, 'untraced')
  assert.equal(body('rhd-capital-1967').endStatus, 'untraced')
})

test('49 transfers open the identified recipient in its own year and link back to a confirmed sender', () => {
  const diagrams = new Map()
  const check = ({ name, place }) => {
    assert.equal(place.view, 'government')
    const key = [place.year, place.local].join(':')
    if (!diagrams.has(key)) {
      const { nodes } = governmentIn(place.year, { includeLocal: place.local === 1 })
      diagrams.set(key, new Map(nodes.map((node) => [node.id, node])))
    }
    const selected = diagrams.get(key).get(place.node)
    assert.ok(selected && !selected.uncertain, name + ' in ' + place.year)
    assert.equal(selected.name, name)
    assert.equal(Boolean(selected.local), place.local === 1)
    return selected
  }
  const linked = outgoing.filter((row) => row.other.place)
  assert.equal(linked.length, 49)
  assert.equal(linked.filter((row) => row.other.place.local).length, 47)
  for (const row of linked) {
    const { place } = row.other
    assert.equal(place.year, Number(row.date.slice(0, 4)))
    check(row.other)
    const reverse = hospitalTransfersFor(place.node).find((item) =>
      item.direction === 'From' && item.date === row.date && item.other.place.node === row.id)
    assert.ok(reverse, row.id)
    const sender = check(reverse.other)
    assert.ok(sender.evidence.some((entry) => entry.claim === transferClaim(row) && entry.source.url === HISTORY_SOURCES[row.source]))
    assert.doesNotMatch(transferClaim(row), /\b(?:rhd|hid)-/)
  }
  assert.equal(hospitalTransfersFor('hid-fort-nelson-1958')[0].recipient.name, renamed)
  const open = outgoing.filter((row) => !row.other.place)
  assert.deepEqual(open.map((row) => row.other.name), ['Vancouver General Hospital', 'Province of British Columbia'])
  assert.match(open[0].conditions, /Parkade/)
  assert.match(open[1].conditions, /Residual assets/)
})

test('a stale observation or a different health board name cannot create a destination', () => {
  const id = 'rhd-north-west-1996'
  const stale = { ...body(id), lastSeen: ['1996-01-01'] }
  const sender = body('rhd-greater-vancouver-1967')
  const namesake = { ...sender, transfers: sender.transfers.map(([to, ...rest]) => [to + ' area', ...rest]) }
  const rows = indexHospitalTransfers([stale, body('rhd-skeena-a-1967'), namesake], HISTORICAL_BODIES, { dayOf, startOf, lifespanOf })
  assert.equal(rows('rhd-skeena-a-1967')[0].other.place, undefined)
  assert.deepEqual(rows(id), [])
  assert.ok(rows(sender.id).every((row) => !row.other.place))
})
