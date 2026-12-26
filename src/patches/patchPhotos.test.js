import { test } from 'node:test'
import assert from 'node:assert/strict'
import { photosOf, primaryLink, selectedLink } from './patchPhotos.js'

const primary = 'https://example.org/primary.jpg'
const other = 'https://example.org/other.jpg'
const pair = { id: 'MC09-O01', sourceUrl: primary, sightings: [
  { id: 'MC08-O01', sourceUrl: null }, { id: 'MC09-O01', sourceUrl: null }
] }

test('a primary source is visible even when a legacy manifest leaves every occurrence blank', () => {
  const photos = photosOf(pair)
  assert.deepEqual(photos.map((p) => p.sourceUrl), [null, primary])
  assert.equal(primaryLink(pair, photos), null)
  assert.equal(pair.sightings[1].sourceUrl, null)
  const supplied = { ...pair, id: 'supplied' }
  assert.deepEqual(photosOf(supplied).map((p) => p.sourceUrl), [null, null])
  assert.equal(primaryLink(supplied, photosOf(supplied)), primary)
})

test('a second sighting can supply the photo link without changing the first record', () => {
  const record = { sightings: [{ id: 'S27-O01', sourceUrl: null }, { id: 'S27-O03', sourceUrl: other }] }
  const photos = photosOf(record)
  assert.deepEqual(photos, [{ photo: 'S27', sourceUrl: other, ids: ['S27-O01', 'S27-O03'] }])
  assert.equal(primaryLink(record, photos), other)
  assert.equal(primaryLink({}, []), null)
})

test('the recorded image link wins over the primary fallback', () => {
  const record = { ...pair, sightings: [pair.sightings[0], { id: pair.id, sourceUrl: other }] }
  const photos = photosOf(record)
  assert.deepEqual(photos.map((p) => p.sourceUrl), [null, other])
  assert.equal(primaryLink(record, photos), primary)
})

test('a selected crop never borrows another occurrence’s link', () => {
  const patch = { ...pair, sightings: [{ id: 'MC08-O01', sourceUrl: other }, pair.sightings[1]] }
  assert.equal(selectedLink(patch, { occurrenceId: 'MC08-O01' }), other)
  assert.equal(selectedLink(patch, { occurrenceId: 'MC09-O01' }), primary)
  assert.equal(selectedLink(patch, { occurrenceId: 'MC09-O02' }), null)
  assert.equal(selectedLink(patch, { occurrenceId: pair.id, url: other }), other)
})
