import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { EVENTS } from './events.js'
import { EXPO_86_PLACE } from './eventPlaces.js'
import { expo86, expoMarks, expoPatches, expoPins, expoPosters } from './expo86.js'
import { collectionById, entriesOf } from '../gallery/collections.js'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import { objects } from '../gallery/designObjects.js'
import { movedGalleryUrl } from '../gallery/movedGalleryPlaces.js'
import { POSTERS } from '../posters/catalogue.js'
import { connectionsOf } from '../posters/connections.js'
import { PIN_RECORDS } from '../pins/catalogue.js'

test('every event has its own address, artwork, sources and working event references', () => {
  const ids = new Set(EVENTS.map(({ id }) => id))
  assert.equal(ids.size, EVENTS.length)
  for (const { id, artwork, related, sources, place } of EVENTS) {
    assert.deepEqual(place, { view: 'events', event: id })
    const svg = artwork.svg.startsWith('/') ? new URL('../../public' + artwork.svg, import.meta.url) : new URL(artwork.svg)
    assert.match(readFileSync(svg, 'utf8'), /<svg\b/)
    assert.ok(sources.length)
    for (const { to } of related) if (to.view === 'events') assert.ok(ids.has(to.event))
  }
  const displayed = [...expoPins, ...EVENTS.flatMap(({ artwork }) => artwork.object ? [artwork.object] : [])]
  assert.deepEqual(displayed.map(({ file }) => file).sort(), objects.map(({ file }) => file).sort())
  for (const { id, artwork } of EVENTS) if (artwork.object) assert.equal(artwork.object.event, id)
})

test('Expo 86 presents every fair logo, poster, service patch and pin in its original viewer', () => {
  assert.deepEqual(expo86.place, EXPO_86_PLACE)
  const collection = collectionById(expo86.artwork.gallery.logos)
  assert.deepEqual(expoMarks.map(({ id }) => id).sort(), entriesOf(collection).map(({ id }) => id).sort())
  for (const { id } of expoMarks) {
    for (const theme of ['light', 'dark']) assert.ok(COLLECTED_DISPLAY[id][theme].file.endsWith('.svg'))
  }
  assert.deepEqual(expoPosters, ['expo-86-davidson', 'expo-86-fiorucci', 'our-british-columbia'])
  for (const id of expoPosters) {
    assert.equal(POSTERS[id].series, expo86.id)
    assert.ok(connectionsOf(id).some(({ to }) => to?.event === expo86.id))
  }
  assert.deepEqual(expoPatches.map(({ id }) => id), ['S56-O23', 'S56-O24'])
  assert.deepEqual(expoPins.map(({ pin }) => pin), ['expo-86-button', 'expo-86-lapel-pin'])
  for (const { pin, art } of expoPins) assert.equal(PIN_RECORDS[pin].file, art)
})

test('bookmarks for the former design feature resolve to the collections without a stale story query', () => {
  const base = 'https://example.org/PofBC/?view=gallery&story=design-history'
  for (const [hash, destination] of [
    ['', '?view=gallery&logos=bc-hydro'], ['#hydro-title', '?view=gallery&logos=bc-hydro'],
    ['#province-title', '?view=internal&internal=bc-mark'], ['#variant-title', '?view=internal&internal=bc-mark'],
    ['#objects-title', '?view=events']
  ]) {
    const migrated = movedGalleryUrl(base + hash)
    assert.equal(migrated.search, destination)
    assert.equal(migrated.hash, '')
    assert.equal(movedGalleryUrl(migrated.href), null)
  }
  assert.equal(movedGalleryUrl('https://example.org/?view=gallery&logos=bc-hydro'), null)
})
