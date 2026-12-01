import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { FOREST_ARCHIVE, archiveSourcesForLogo, relatedArchiveBadges } from './forestArchive.js'
import { FOREST_LOGOS } from './forestLogos.js'

const get = (id) => FOREST_ARCHIVE.find((record) => record.id === id)

test('all 23 archive photographs retain their audited source bytes and distinct gallery identities', () => {
  const expected = [211, 236, 242, 260, 261, 263, 264, 265, 266, 281, 282, 318, 320, 375, 410, 412, 417, 429, 430, 431, 529, 555, 589]
  assert.deepEqual(FOREST_ARCHIVE.map((record) => record.id), expected)
  assert.equal(new Set(FOREST_ARCHIVE.map((record) => record.source.url)).size, expected.length)
  for (const record of FOREST_ARCHIVE) {
    const bytes = readFileSync(new URL('../../' + record.source.repositoryPath, import.meta.url))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), record.source.sha256, String(record.id))
    assert.ok(record.source.url.endsWith('item_id=' + record.id))
    assert.equal(record.source.imageUrl, `https://bcfs100.for.gov.bc.ca/docs/jpg/${record.id % 10}/${record.id}.jpg`)
    assert.ok(record.credit && record.dateEvidence.kind && record.dateEvidence.certainty)
    assert.ok(!('adoption' in record), 'archive dates do not establish adoption')
  }
})

test('gallery date fields do not become planting, publication, manufacture or issue dates', () => {
  assert.equal(get(211).rawDisplayedDate, '1951-01-01')
  assert.equal(get(211).dateEvidence.value, null)
  assert.equal(get(236).dateEvidence.kind, 'inscribed-planting-year')
  assert.equal(get(236).dateEvidence.value, '1944')
  assert.equal(get(261).rawDisplayedDate, '2010-05-01')
  assert.equal(get(261).dateEvidence.value, '1922-05')
  assert.equal(get(265).dateEvidence.kind, 'retrieval-event')
  assert.equal(get(265).dateEvidence.value, '2003-03')
  assert.equal(get(318).rawDisplayedDate, '1930-01-01')
  assert.equal(get(318).dateEvidence.value, null)
  assert.equal(get(429).dateEvidence.value, null)
  assert.equal(get(320).dateEvidence.certainty, 'contributor-speculation')
  assert.equal(get(320).physicalObjectCount, null)
  assert.equal(get(529).dateEvidence.value, 'late 1980s and early 1990s')
  assert.equal(get(589).dateEvidence.value, null)
})

test('shared publication and station views do not create duplicate design or exact badge identities', () => {
  assert.equal(get(260).publication, get(261).publication)
  assert.equal(get(412).application, get(417).application)
  assert.deepEqual(FOREST_ARCHIVE.filter((record) => record.jurisdiction === 'federal').map((record) => record.id), [242, 318])
  assert.deepEqual(relatedArchiveBadges('S51-O01').map(({ record, relation }) => [record.id, relation]), [[265, 'related-family'], [431, 'related-family']])
  assert.deepEqual(relatedArchiveBadges('unrelated'), [])
  assert.deepEqual(archiveSourcesForLogo('forest-service-emblem').map(({ record }) => record.id), [410, 412, 417])
  const logoIds = new Set(FOREST_LOGOS.map((logo) => logo.id))
  const galleryIds = new Set(FOREST_ARCHIVE.map((record) => record.id))
  for (const record of FOREST_ARCHIVE) {
    for (const link of record.relatedLogos) assert.ok(logoIds.has(link.id), link.id)
    for (const id of record.relatedGalleryItems) assert.ok(galleryIds.has(id), String(id))
    assert.ok(!('sightings' in record) && !('variantOf' in record) && !('absorbs' in record))
  }
})
