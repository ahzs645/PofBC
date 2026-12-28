import { test } from 'node:test'
import assert from 'node:assert/strict'
import { identitySubjectById, relationsOf } from './identityCoverage.js'
import { PUBLICATION_SIGHTINGS } from './publicationSightings.js'
import { commissionById } from './commissionHistory.js'

test('publication sightings point to dated pages and leave chronology and assets separate', () => {
  for (const [id, record] of PUBLICATION_SIGHTINGS) {
    const subject = identitySubjectById(id)
    assert.ok(subject, id)
    for (const source of record.sources) {
      const url = new URL(source.url)
      assert.equal(url.protocol, 'https:')
      assert.match(url.hash, /^#page=[1-9]\d*$/)
      assert.ok(source.title.endsWith('PDF p. ' + url.hash.slice(6)), source.title)
      assert.match(source.title + ' ' + source.note, /\b(?:19|20)\d{2}\b/)
      assert.deepEqual(Object.keys(source).sort(), ['note', 'title', 'url'])
      assert.equal(subject.sources.filter((s) => s.url === source.url).length, 1, id)
    }
  }
})

test('collected publication marks leave separate shared and uncollected subjects intact', () => {
  for (const id of ['private-post-secondary-education-commission', 'fisheries-renewal-bc',
    'bc-energy-commission', 'childrens-commission', 'human-rights-commission-1973', 'sub-bc-gaming-commission']) {
    const row = identitySubjectById(id)
    const native = ['private-post-secondary-education-commission', 'childrens-commission', 'fisheries-renewal-bc'].includes(id)
    assert.equal(row.state, native ? 'native-vector' : 'raster-held', id)
    assert.equal(row.hasArtwork, true, id)
    assert.ok(row.entries.some((entry) => entry.owner === id), id)
  }
  assert.equal(identitySubjectById('sub-liquor-and-cannabis-regulation-branch').state, 'shared-identity')
  assert.equal(identitySubjectById('electoral-boundaries-commission').hasArtwork, true)
  assert.equal(identitySubjectById('vancouver-coast-mountains-tourism-society').hasArtwork, false)
})

test('the commission and agency link both ways while retaining distinct tree inscriptions', () => {
  const commission = identitySubjectById('private-post-secondary-education-commission')
  const agency = identitySubjectById('private-career-training-institutions-agency')
  assert.ok(commissionById.get(commission.id).sources.some((s) => s.url.endsWith('#page=8')))
  assert.ok(relationsOf(commission).outgoing.some((r) => r.type === 'predecessor-of' && r.target === agency))
  assert.ok(relationsOf(agency).incoming.some((r) => r.type === 'predecessor-of' && r.target === commission))
  assert.ok(commission.sources.every((s) => !agency.sources.some((t) => s.url === t.url)))
})
