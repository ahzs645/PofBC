import { test } from 'node:test'
import assert from 'node:assert/strict'
import { OKANAGAN_THEMES, OKANAGAN_TIMELINE, okanaganTimelineFor } from './okanaganInstitutions.js'
import { relatedBodyById } from './relatedBodies.js'
import { identitySubjectById, relationsOf } from '../gallery/identityCoverage.js'

const RECORDS = ['okanagan-college', 'okanagan-college-original', 'okanagan-university-college', 'ubc-okanagan-campus', 'university-of-british-columbia']

test('every row of the Okanagan chronology is dated, sourced and in order', () => {
  assert.equal(new Set(OKANAGAN_TIMELINE.map((row) => row.id)).size, OKANAGAN_TIMELINE.length)
  const dates = OKANAGAN_TIMELINE.map((row) => row.date)
  assert.deepEqual(dates, [...dates].sort())
  for (const row of OKANAGAN_TIMELINE) {
    assert.match(row.date, /^\d{4}(-\d{2}){0,2}$/, row.id)
    assert.ok(row.dateLabel.endsWith(row.date.slice(0, 4)), row.id)
    assert.ok(OKANAGAN_THEMES[row.theme], row.id)
    assert.ok(row.title && row.text, row.id)
    assert.equal(new URL(row.source.url).protocol, 'https:', row.id)
    assert.ok(row.about.length && row.about.every((id) => RECORDS.includes(id)), row.id)
    for (const link of row.links) {
      // A link opens a register subject or a related body the site holds.
      if (link.to.subject) assert.ok(identitySubjectById(link.to.subject), `${row.id}: ${link.to.subject}`)
      else assert.ok(relatedBodyById(link.to.node) && identitySubjectById(link.to.node), `${row.id}: ${link.to.node}`)
    }
  }
})

test('a date only Wikipedia gives is cited to Wikipedia and says so', () => {
  const wikipediaOnly = OKANAGAN_TIMELINE.filter((row) => row.source.url.includes('wikipedia.org'))
  assert.deepEqual(wikipediaOnly.map((row) => row.id), ['first-degrees-1991', 'faculty-contract-2001'])
  for (const row of wikipediaOnly) assert.match(row.check, /^Only the Wikipedia article gives this/, row.id)
})

test('the split is dated by the orders and the audited accounts, not by the article', () => {
  const byId = new Map(OKANAGAN_TIMELINE.map((row) => [row.id, row]))
  assert.equal(byId.get('ouc-designated-1995').date, '1995-01-15')
  assert.equal(byId.get('announcement-2004').date, '2004-03-17')
  assert.equal(byId.get('new-college-designated-2004').date, '2004-11-26')
  assert.equal(byId.get('transfer-2005').date, '2005-07-01')
  assert.match(byId.get('transfer-2005').check, /30 June 2005/)
  assert.equal(byId.get('ceased-2006').date, '2006-04-01')
})

test('each record shows the rows that concern it and never links to itself', () => {
  for (const id of RECORDS) {
    const rows = okanaganTimelineFor(id)
    assert.ok(rows.length >= 5, id)
    assert.ok(rows.every((row) => row.links.every((link) => (link.to.subject ?? link.to.node) !== id)), id)
    assert.ok(rows.some((row) => row.id === 'transfer-2005'), `${id} shows the 2005 transfer`)
  }
  assert.ok(okanaganTimelineFor('okanagan-college-original').every((row) => row.date < '2004' || row.about.length === RECORDS.length))
  assert.ok(!okanaganTimelineFor('ubc-okanagan-campus').some((row) => row.id === 'designated-1978'))
  assert.deepEqual(okanaganTimelineFor('simon-fraser-university'), [])
})

test('Okanagan College and UBC carry the history and point at each other and at the register', () => {
  const college = relatedBodyById('okanagan-college')
  const ubc = relatedBodyById('university-of-british-columbia')
  assert.equal(college.history.timeline.length, OKANAGAN_TIMELINE.length - 1, 'all but the University Act row')
  assert.ok(ubc.history.timeline.length > 8)
  assert.ok(college.relationships.some((connection) => connection.id === 'university-of-british-columbia'))
  assert.deepEqual(college.lineage.map((entry) => entry.subject), ['okanagan-college-original', 'okanagan-university-college', 'ubc-okanagan-campus'])
  assert.deepEqual(ubc.relationships.filter((connection) => connection.register).map((connection) => connection.id), ['ubc-okanagan-campus', 'okanagan-university-college'])
  assert.ok(ubc.relationships.some((connection) => connection.id === 'okanagan-college' && !connection.register))
})

test('the register connects the university college to both successors, and the campus to UBC', () => {
  const targets = (id, type) => relationsOf(identitySubjectById(id)).outgoing.filter((relation) => relation.type === type).map((relation) => relation.target.id)
  assert.deepEqual(targets('okanagan-university-college', 'split-into'), ['okanagan-college', 'ubc-okanagan-campus'])
  assert.deepEqual(targets('okanagan-university-college', 'related-to'), ['university-of-british-columbia', 'university-of-victoria'])
  assert.deepEqual(targets('ubc-okanagan-campus', 'part-of'), ['university-of-british-columbia'])
  assert.deepEqual(targets('okanagan-college-original', 'renamed-to'), ['okanagan-university-college'])
})
