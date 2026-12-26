import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readerPlace } from './directory.js'
import { markers, placeById, placeHere, places, placesPage, placeTopics } from './places.js'

test('place examples connect in both directions and keep the map separate from the collection', () => {
  const destinations = new Set()
  assert.equal(places.length, 5)
  for (const place of places) {
    assert.equal(placeById(placesPage(place.id).lawPlace), place)
    assert.equal(new URL(place.url).hostname, 'pgmaps.ahmadjalil.com')
    assert.ok(['plates', 'gallery', 'government'].includes(place.object.to.view))
    assert.equal(place.sections.length, place.captions.length)
    for (const { to } of place.sections) {
      const { law, section, via, unknown } = readerPlace(new URLSearchParams(to))
      assert.ok(!unknown && law.trails.some(item => item.id === place.id))
      assert.equal(placeHere(law.key, section), place)
      assert.equal(via, 'place-' + place.id)
      destinations.add(law.key + '/' + section)
    }
    for (const [label, longitude, latitude] of markers[place.id]) {
      assert.ok(label && longitude < -114 && longitude > -139)
      assert.ok(latitude > 48 && latitude <= 60)
    }
  }
  assert.equal(destinations.size, 8)
  assert.equal(markers.dry[0][0], 'Greenwood')
  assert.match(placeById('wells').warning, /two cases/)
})

test('search for a town, a route number or either creek label', () => {
  const ids = query => placeTopics(query).map(place => place.id)
  assert.deepEqual(ids('Prince George'), ['road', 'stops'])
  assert.deepEqual(ids('Route 15'), ['stops'])
  assert.deepEqual(ids('F-7-009'), ids('F-7-010'))
  assert.deepEqual(ids('Bivouac Creek'), ['watershed'])
  assert.deepEqual(ids('Act'), [])
})
