import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { COLLECTED_BODIES } from './collectedData.js'
import { APPLICABILITY, collectionById, collectionOfNode, entriesOf, entriesOfNode, findGalleryEntry } from './collections.js'
import { parseSpecimenDate } from './collectedCollections.js'
import { logoChanges } from './galleryModes.js'
import { RAILWAY_HISTORY } from './railwayHistoryData.js'

const root = new URL('../../', import.meta.url)
const railway = collectionById('collected-bc-railway-company')
const bodies = ['pacific-great-eastern-railway', 'bc-railway-company']

test('researched railway eras preserve the existing collection and individual artwork links', () => {
  assert.equal(collectionById('collected-pacific-great-eastern-railway'), railway)
  assert.equal(railway.railwayHistory, RAILWAY_HISTORY)
  for (const body of bodies) assert.equal(collectionOfNode(body), railway)
  for (const [id, owner] of [
    ['source-pacific-great-eastern-railway-pge-brochure-logo-png', bodies[0]],
    ['source-pacific-great-eastern-railway-pge-scenic-route-brochure-logo-png', bodies[0]],
    ['source-bc-railway-company-bc-railway-company-png', bodies[1]]
  ]) {
    const entry = findGalleryEntry(id)
    assert.ok(entry, id)
    assert.equal(entry.owner, owner, id)
    assert.ok(entriesOf(railway).includes(entry), id)
  }
})

test('every railway logo appears once, with its own owner, and design dates carry sources', () => {
  const entries = entriesOf(railway)
  // A design's other colourways are versions inside its entry, not entries of their own.
  const designs = (assets) => assets.filter((asset) => !asset.variantOf)
  const expected = designs(COLLECTED_BODIES.filter((body) => bodies.includes(body.id)).flatMap((body) => body.assets))
  assert.deepEqual(entries.map((entry) => entry.id).sort(), expected.map((asset) => asset.id).sort())
  assert.equal(new Set(entries.map((entry) => entry.id)).size, entries.length)
  for (const body of bodies) {
    const actual = entriesOfNode(railway, body).map((entry) => entry.id).sort()
    assert.deepEqual(actual, designs(COLLECTED_BODIES.find((record) => record.id === body).assets).map((asset) => asset.id).sort())
  }
  for (const era of railway.eras) {
    assert.equal(era.entries.length > 0, era.status === 'held', era.id)
    assert.ok(era.applicability.kind in APPLICABILITY, era.id)
    assert.ok(era.applicability.note && era.years && era.note, era.id)
    assert.ok(era.sources.length > 0, `${era.id}: no dating evidence`)
  }
})

test('corporate events and relationships retain their own dates and source evidence', () => {
  assert.ok(RAILWAY_HISTORY.events.length > 0)
  assert.ok(RAILWAY_HISTORY.connections.length > 0)
  for (const records of [RAILWAY_HISTORY.events, RAILWAY_HISTORY.connections]) {
    assert.equal(new Set(records.map((record) => record.id)).size, records.length)
    for (const record of records) {
      assert.ok(record.date && record.description, record.id)
      assert.ok(record.sources.length > 0, `${record.id}: no source`)
      for (const source of record.sources) {
        assert.ok(source.title, record.id)
        assert.match(source.url, /^https:\/\//, record.id)
      }
    }
  }
  for (const connection of RAILWAY_HISTORY.connections) {
    assert.ok(connection.from && connection.to && connection.relationship, connection.id)
  }
})

test('a reprint of an old logo dates the reprint, not the logo', () => {
  const entries = entriesOf(railway)
  const assets = COLLECTED_BODIES.filter((body) => bodies.includes(body.id)).flatMap((body) => body.assets)
  const reprinted = assets.filter((asset) => asset.sourceDate === '1991-01')
  assert.ok(reprinted.length > 0)
  for (const asset of reprinted) {
    // Each carries the use the magazine states, or null, and keeps January 1991 in its note.
    assert.ok('useDate' in asset, asset.id)
    assert.ok(asset.useDate === null || parseSpecimenDate(asset.useDate)?.lastYear < 1991, asset.id)
    assert.match(asset.dateNote, /January 1991 dates the reprint, not the logo/, asset.id)
    assert.match(asset.sourceLocator, /page|p\./i, asset.id)
    const entry = entries.find((each) => (each.versions ?? [each.asset]).some((version) => version.id === asset.id))
    assert.doesNotMatch(entry.identity.applicability.years, /1991/, entry.id)
  }
  for (const entry of entries.filter((each) => each.asset.sourceReproduction)) {
    assert.equal(entry.years, `${entry.asset.historicalDateLabel} · reproduced January 1991`, entry.id)
  }
  // No change of logo is reported for the year of the reprint.
  assert.ok(!logoChanges([railway]).some(({ year }) => year === 1991))
})

test('BC Rail, its group and the group’s companies keep separate marks', () => {
  const era = (id) => railway.eras.find((each) => each.id === id).entries
  const [bcRail] = era('railway-bc-rail-operating')
  assert.equal(bcRail.id, 'bc-rail-2001-blue')
  assert.equal(bcRail.identity.provenance, 'extracted_from_official_vector')
  assert.ok(bcRail.versions.some(({ id }) => id === 'bc-rail-2003-red-blue'))
  assert.deepEqual(era('railway-bcr-group').map(({ id }) => id), ['bcr-group-2001-blue'])
  // The other companies' marks are shown here, but never as the railway's own logo.
  const companies = era('railway-group-companies')
  assert.ok(companies.length > 0 && companies.every(({ markRole }) => markRole === 'company'))
  assert.ok(!logoChanges([railway]).some(({ before, after }) => [before, ...after].some(({ entry }) => companies.includes(entry))))
  assert.equal(collectionOfNode('sub-bcr-properties').id, 'collected-sub-bcr-properties')
})

test('supporting images are not logo entries', () => {
  const entries = entriesOf(railway)
  assert.ok(RAILWAY_HISTORY.evidence.some((item) => item.role === 'decorative-context'))
  for (const item of RAILWAY_HISTORY.evidence) {
    assert.ok(!entries.some((entry) => entry.asset.file === item.file), `${item.id}: context counted as a logo`)
    assert.ok(existsSync(new URL(`public/${item.file}`, root)), item.id)
    assert.ok(item.caption && item.sourceLocator, item.id)
    assert.match(item.sourceUrl, /^https:\/\//, item.id)
  }
})
