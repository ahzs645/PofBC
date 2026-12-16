import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  FPBC_ADMINISTRATION, FPBC_BALLOTS, FPBC_FIRST_COUNCIL, FPBC_ID, FPBC_LEGISLATION, FPBC_MEMBERSHIP, FPBC_NAMES,
  FPBC_OFFICE_HOLDERS, FPBC_RELATED_BODY, FPBC_THEMES, FPBC_TIMELINE
} from './forestProfessionals.js'
import { governmentIn } from './snapshot.js'
import { instrumentById, instrumentsOfBody } from './instruments.js'
import { reciprocalConnectionsTo, relatedBodyById } from './relatedBodies.js'
import { identitySubjectById } from '../gallery/identityCoverage.js'

const nodesIn = new Map()
const stands = (id, year) => {
  if (!nodesIn.has(year)) nodesIn.set(year, new Set(governmentIn(year).nodes.map((node) => node.id)))
  return nodesIn.get(year).has(id)
}

/** Each place a history row links to opens: a node standing in that year, a related body, or an Act's page. */
const assertPlace = (to, where) => {
  if (to.instrument) return assert.ok(instrumentById(to.instrument), `${where}: no Act page ${to.instrument}`)
  if (to.mode === 'related') return assert.ok(relatedBodyById(to.node), `${where}: no related body ${to.node}`)
  assert.ok(to.year, `${where}: a government link needs its year`)
  assert.ok(stands(to.node, to.year), `${where}: ${to.node} does not stand in ${to.year}`)
}

test('every timeline item has a theme, a dated order, an https source and links that open', () => {
  let last = ''
  for (const entry of FPBC_TIMELINE) {
    assert.ok(FPBC_THEMES[entry.theme], entry.id)
    assert.ok(['day', 'month', 'year', 'decade'].includes(entry.precision), entry.id)
    // Ordered by year; within a year a decade's item ("early 1970s") may follow that year's dated ones.
    assert.ok(entry.date.slice(0, 4) >= last, `${entry.id} is out of order`)
    last = entry.date.slice(0, 4)
    assert.match(entry.source.url, /^https:\/\//, entry.id)
    for (const link of entry.links) assertPlace(link.to, entry.id)
  }
  assert.equal(new Set(FPBC_TIMELINE.map((entry) => entry.id)).size, FPBC_TIMELINE.length)
})

test('summary pages are the PDF’s own pages, 3 to 16', () => {
  const pages = [...FPBC_TIMELINE, ...FPBC_MEMBERSHIP, ...FPBC_BALLOTS, ...FPBC_OFFICE_HOLDERS, ...FPBC_FIRST_COUNCIL]
    .map((row) => row.source?.page ?? row.page).filter((page) => page != null)
  for (const page of pages) assert.ok(page >= 3 && page <= 16, `page ${page}`)
})

test('its legal names run end to end, each from an Act', () => {
  const legal = FPBC_NAMES.filter((entry) => !entry.business)
  for (let index = 1; index < legal.length; index += 1) assert.equal(legal[index].from, legal[index - 1].to)
  assert.equal(legal.at(-1).to, null)
  assert.equal(legal[0].from, '1947-04-03')
})

test('each Act with a catalogue page states what it did for the association', () => {
  const linked = FPBC_LEGISLATION.filter((entry) => entry.instrument)
  assert.deepEqual(linked.map((entry) => entry.instrument), ['act-british-columbia-foresters-act', 'act-british-columbia-professional-foresters-act', 'act-foresters-act', 'act-professional-governance-act'])
  const { groups } = instrumentsOfBody(FPBC_ID)
  const rows = groups.flatMap((group) => group.rows.map(({ instrument, relation }) => [instrument.id, relation.relation, relation.from]))
  assert.deepEqual(rows, [
    ['act-british-columbia-foresters-act', 'established_by', '1947-04-03'],
    ['act-british-columbia-professional-foresters-act', 'continued_under', '1970-04-03'],
    ['act-foresters-act', 'continued_under', '2003-06-20'],
    ['act-professional-governance-act', 'continued_under', '2021-02-05'],
    ['act-foresters-act', 'reorganized_by', '2003-11-05']
  ])
  for (const entry of FPBC_LEGISLATION) {
    assert.match(entry.source.url, /^https:\/\/www\.bclaws\.gov\.bc\.ca\//, entry.id)
    if (entry.legislature) assert.ok(stands('legislative-assembly', entry.legislature), entry.id)
  }
  for (const row of FPBC_ADMINISTRATION) assertPlace(row.place.to, row.act)
})

test('the first council is the ten the 1947 Act names', () => {
  assert.equal(FPBC_FIRST_COUNCIL.length, 10)
  assert.equal(FPBC_FIRST_COUNCIL.filter((member) => member.forestService).length, 4)
  assert.ok(FPBC_FIRST_COUNCIL.some((member) => member.name === 'John D. Gilmour'))
})

test('membership grows across the counts the summary gives', () => {
  for (let index = 1; index < FPBC_MEMBERSHIP.length; index += 1) assert.ok(FPBC_MEMBERSHIP[index].members > FPBC_MEMBERSHIP[index - 1].members)
})

test('its connections open, and the reciprocal ones are listed back on each government node', () => {
  const body = relatedBodyById(FPBC_ID)
  assert.equal(body, relatedBodyById(FPBC_RELATED_BODY.id))
  for (const connection of body.relationships) {
    if (relatedBodyById(connection.id)) continue
    assert.ok(stands(connection.id, connection.year), `${connection.id} in ${connection.year}`)
    if (connection.reciprocal) assert.ok(reciprocalConnectionsTo(connection.id).some((row) => row.body.id === FPBC_ID), connection.id)
  }
  assert.deepEqual(reciprocalConnectionsTo('sub-bc-forest-service').map((row) => row.body.id), [FPBC_ID])
})

test('the identity register opens it from its gallery record', () => {
  const subject = identitySubjectById(FPBC_ID)
  assert.equal(subject.graphNode, FPBC_ID)
  assert.deepEqual(subject.collectionIds, [`collected-${FPBC_ID}`])
})

test('the 1993 amendment cites the order that brought it into force, without inventing its day', () => {
  const act = FPBC_LEGISLATION.find((entry) => entry.id === 'act-1993')
  assert.equal(act.inForce, null)
  assert.match(act.commencementSource.url, /arc_oic\/0127_1994$/)
  assert.match(act.inForceNote, /127\/1994/)
})
