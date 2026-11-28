import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bodyFamily } from './bodyFamily.js'
import { HISTORICAL_BODIES, HISTORY_SOURCES, SUB_AGENCIES } from './historyData.js'
import { INSTRUMENTS } from './instrumentsData.js'
import { governmentIn } from './snapshot.js'

const PUC = 'public-utilities-commission'
const MCC = 'motor-carrier-commission'
const PTB = 'sub-passenger-transportation-board'
const body = (id) => HISTORICAL_BODIES.find((entry) => entry.id === id)
const node = (year, id) => governmentIn(year).nodes.find((entry) => entry.id === id)

test('the Public Utilities Commission divides into energy and motor-carrier functions', () => {
  const puc = node(1972, PUC)
  assert.equal(puc.became, null)
  assert.deepEqual(puc.passedTo.map((entry) => entry.id).sort(), ['bc-energy-commission', MCC].sort())
  const immediate = bodyFamily(PUC).wentTo.filter((row) => row.depth === 1)
  assert.deepEqual(immediate.map((row) => [row.id, row.how]).sort(), [
    ['bc-energy-commission', 'services'], [MCC, 'services']
  ].sort())
  for (const id of ['bc-energy-commission', MCC]) {
    assert.deepEqual(body(id).predecessors.filter((from) => from === PUC), [PUC])
  }
})

test('the motor-carrier institution begins in 1973, independently of later plate designs', () => {
  const mcc = body(MCC)
  assert.equal(mcc.established, '1973')
  assert.ok(!node(1972, MCC))
  assert.ok(node(1973, MCC))
  assert.match(HISTORY_SOURCES[mcc.establishedSource], /1995-96_ar\.pdf$/)
  assert.match(mcc.establishedLocator, /Appendix 10/)
  assert.equal(mcc.became, null)
  assert.deepEqual(mcc.servicesPassedTo, [PTB])
})

test('the existing Passenger Transportation Board begins when the former commission ends', () => {
  const mcc = body(MCC)
  const ptb = SUB_AGENCIES.find((entry) => entry.id === PTB)
  assert.equal(mcc.ended, '2004-06-28')
  assert.equal(ptb.established, mcc.ended)
  assert.equal(ptb.establishedClaim.precision, 'day')
  assert.match(HISTORY_SOURCES[ptb.establishedClaim.source], /2005_sept_update/)
  assert.match(HISTORY_SOURCES[ptb.legalBasis.source], /04039_01$/)
  assert.equal(ptb.firstObservedClaim.date, '2005', 'the earlier budget research remains a sighting')
  assert.ok(node(2003, MCC))
  assert.ok(!node(2003, PTB))
  assert.ok(!node(2004, MCC))
  assert.ok(node(2004, PTB))
  assert.ok(!HISTORICAL_BODIES.some((entry) => entry.id === PTB), 'the board remains in its existing register')
})

test('succession across body and sub-agency registers resolves names, dates and both directions', () => {
  const passed = node(2003, MCC).passedTo.find((entry) => entry.id === PTB)
  assert.equal(passed.name, 'Passenger Transportation Board')
  assert.equal(passed.established, '2004-06-28')
  assert.ok(node(2004, PTB).cameFrom.some((entry) => entry.id === MCC && entry.name === 'Motor Carrier Commission'))
  const forward = bodyFamily(MCC).wentTo.find((entry) => entry.id === PTB)
  assert.equal(forward.name, 'Passenger Transportation Board')
  assert.equal(forward.how, 'services')
  assert.equal(forward.date, '2004-06-28')
  const backward = bodyFamily(PTB).formedFrom
  assert.ok(backward.some((entry) => entry.id === MCC && entry.how === 'services'))
  assert.ok(backward.some((entry) => entry.id === PUC && entry.depth === 2))
})

test('the legislation catalogue separates establishment, dissolution and later licence transition', () => {
  const energy = INSTRUMENTS.find((entry) => entry.id === 'act-energy-act')
  const founded = energy.relations.find((relation) => relation.body === MCC)
  assert.equal(founded.relation, 'established_by')
  assert.equal(founded.from, '1973')
  assert.equal(founded.precision, 'year')
  const passenger = INSTRUMENTS.find((entry) => entry.id === 'act-passenger-transportation-act')
  assert.ok(passenger.relations.some((relation) => relation.body === MCC && relation.relation === 'ended_by' && relation.from === '2004-06-28'))
  assert.ok(passenger.relations.some((relation) => relation.body === PTB && relation.relation === 'established_by' && relation.from === '2004-06-28'))
  assert.ok(!passenger.relations.some((relation) => relation.body === PTB && relation.relation === 'continued_under'))
})
