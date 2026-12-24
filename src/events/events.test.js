import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { EVENTS, EVENT_TYPES, matchingEvents } from './events.js'
import { EVENT_LINKS, eventsFor, platesOf } from './eventLinks.js'
import * as places from './eventPlaces.js'
import { EXPO_86_PLACE } from './eventPlaces.js'
import { expo86, expoMarks, expoPatches, expoPins, expoPosters } from './expo86.js'
import { collectionById, entriesOf } from '../gallery/collections.js'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import { objects } from '../gallery/designObjects.js'
import { movedGalleryUrl } from '../gallery/movedGalleryPlaces.js'
import { POSTERS } from '../posters/catalogue.js'
import { connectionsOf } from '../posters/connections.js'
import { PIN_RECORDS } from '../pins/catalogue.js'
import { flagById } from '../flags/catalogue.js'
import { initiativeById } from '../initiatives/initiatives.js'
import { spiritOf2010Detail } from '../initiatives/spiritOf2010.js'
import { departmentalPlace } from '../gallery/movedGalleryPlaces.js'
import { CURRENT_BODIES } from '../government/currentData.js'
import { HISTORICAL_BODIES, SUB_AGENCIES } from '../government/historyData.js'
import { relatedBodyPlace } from '../government/relatedBodies.js'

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

/** The address an event's own page links to for each kind of thing in EVENT_LINKS. */
const ADDRESS = {
  nodes: (id) => ({ view: 'government', node: id }),
  related: (id) => ({ view: 'government', mode: 'related', node: id }),
  flags: (id) => ({ view: 'flags', flag: id }),
  collections: (id) => ({ view: 'gallery', logos: id }),
  marks: (id) => departmentalPlace('bc-mark', id),
  initiatives: (id) => ({ view: 'initiatives', initiative: id })
}
const bodies = new Set([...CURRENT_BODIES, ...HISTORICAL_BODIES, ...SUB_AGENCIES].map(({ id }) => id))
const EXISTS = {
  nodes: (id) => bodies.has(id), related: (id) => Boolean(relatedBodyPlace(id)), flags: (id) => Boolean(flagById(id)),
  collections: (id) => Boolean(collectionById(id)), marks: (id) => entriesOf(collectionById('bc-mark')).some((entry) => entry.id === id),
  initiatives: (id) => Boolean(initiativeById(id))
}
const contains = (place, wanted) => Object.entries(wanted).every(([key, value]) => place?.[key] === value)

test('a page that links to an event is linked from it, and both ends exist', () => {
  assert.deepEqual(EVENT_LINKS.map(({ title, place }) => [title, place]), EVENTS.map(({ title, place }) => [title, place]))
  for (const link of EVENT_LINKS) {
    const event = EVENTS.find(({ id }) => id === link.place.event)
    const shown = [event.artwork.gallery, ...event.related.map(({ to }) => to)]
    for (const [kind, address] of Object.entries(ADDRESS)) {
      for (const id of link[kind] ?? []) {
        assert.ok(EXISTS[kind](id), `${kind}: ${id}`)
        assert.ok(shown.some((place) => contains(place, address(id))), `${event.id} does not link to ${id}`)
        assert.equal(eventsFor(kind, id)[0].to.event, event.id)
      }
    }
  }
})

test('a flag an event links to links back, as do the 2010 campaign and the Expo collections', () => {
  for (const { id, related } of EVENTS) {
    for (const { to } of related) {
      if (to.view === 'flags') assert.ok(eventsFor('flags', to.flag).some((event) => event.to.event === id), to.flag)
    }
  }
  for (const id of ['bc-confederation-centennial-1971', 'bc150-anniversary-flag']) {
    assert.ok(flagById(id).related.some(({ url }) => url.startsWith('?view=events&event=')), id)
  }
  assert.ok(spiritOf2010Detail(initiativeById('spirit-of-2010')).relatedLinks.some(({ to }) => to.event === 'winter-games-2010'))
  assert.deepEqual(eventsFor('collections', 'collected-expo-86-corporation')[0].to, { ...EXPO_86_PLACE, section: 'logos' })
})

test('every kind of event has a filter, and every address constant is an event', () => {
  const types = new Set(EVENTS.map(({ type }) => type))
  assert.deepEqual([...types].sort(), EVENT_TYPES.map(({ id }) => id).sort())
  const ids = Object.values(places).map(({ event }) => event).filter(Boolean)
  assert.deepEqual(ids.sort(), EVENTS.map(({ id }) => id).sort())
})

test('events are found by name, year, place and what they left behind', () => {
  const found = (...search) => matchingEvents(...search).map(({ id }) => id)
  assert.equal(found().length, EVENTS.length)
  assert.deepEqual(found('olympic'), ['winter-games-2010'])
  assert.deepEqual(found('Whistler 2010'), ['winter-games-2010'])
  assert.deepEqual(found('elizabeth'), ['royal-tours'])
  assert.deepEqual(found('fort langley'), ['bc150'])
  assert.deepEqual(found('', 'fair'), ['expo-86'])
  assert.deepEqual(found('vancouver', 'games'), ['winter-games-2010'])
  assert.deepEqual(found('no such event'), [])
})

test('plates belong to one event each', () => {
  const plates = EVENT_LINKS.flatMap((link) => link.plates ?? [])
  assert.equal(new Set(plates).size, plates.length)
  assert.deepEqual(eventsFor('plates', platesOf('expo-86')[0])[0].to, { ...EXPO_86_PLACE, section: 'plates' })
})
