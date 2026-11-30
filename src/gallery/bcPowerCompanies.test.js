import { test } from 'node:test'
import assert from 'node:assert/strict'
import { identitySubjectById, searchIdentitySubjects } from './identityCoverage.js'

const companies = [
  ['bc-power-corporation-limited', 'British Columbia Power Corporation Limited'],
  ['bc-engineering-company-limited', 'B.C. Engineering Co. Ltd.'],
  ['bc-motor-transportation-limited', 'B.C. Motor Transportation Limited']
]

for (const [id, query] of companies) {
  test(`${id} is independently discoverable without claiming a Crown node or artwork`, () => {
    const subject = identitySubjectById(id)
    assert.ok(subject)
    assert.ok(searchIdentitySubjects(query).some((result) => result.id === id))
    assert.equal(subject.kind, 'historical-company')
    assert.equal(subject.graphNode, null)
    assert.equal(subject.state, 'source-located')
    assert.equal(subject.hasArtwork, false)
    assert.deepEqual(subject.collectionIds, [])
    assert.ok(subject.relations.every(({ subject: target }) => identitySubjectById(target)))
  })
}

test('the 1954 roster resolves to five distinct legal-company subjects', () => {
  const ids = ['bc-electric-company-crown', 'bc-electric-railway-company', ...companies.map(([id]) => id)]
  const subjects = ids.map(identitySubjectById)
  assert.ok(subjects.every(Boolean))
  assert.equal(new Set(subjects.map((subject) => subject.id)).size, 5)
  assert.ok(!ids.includes('bc-electric-historical-identity'))
})

test('voting control, observed ownership, and legal endpoints remain distinct', () => {
  const [power, engineering, motor] = companies.map(([id]) => identitySubjectById(id))
  assert.equal(power.relations.find(({ subject }) => subject === 'bc-electric-company-crown').type, 'shareholder-of')
  assert.match(power.note, /incorporated 19 May 1928 and dissolved 16 December 1980/)
  assert.deepEqual(engineering.relations.map(({ subject, type }) => [subject, type]), [
    ['bc-electric-company-crown', 'owned-by'],
    ['bc-power-corporation-limited', 'owned-by']
  ])
  assert.match(engineering.note, /dissolution and any Crown period are unverified/)
  assert.match(motor.note, /any later Crown status and legal dissolution are unverified/)
  assert.equal(motor.relations[0].subject, 'bc-electric-railway-company')
})
