import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync, statSync } from 'node:fs'
import { gallerySections } from '../gallery/gallerySearch.js'
import { findGalleryEntry, collectionById } from '../gallery/collections.js'
import { MUNICIPAL_SUBJECTS, municipalTarget } from '../gallery/municipalSubjects.js'
import { policeRecordById } from '../police/catalogue.js'
import { holderById } from '../arms/armsData.js'
import { flagById } from '../flags/catalogue.js'
import { SIGNS } from '../signs/catalogue.js'
import { STICKERS } from '../stickers/catalogue.js'
import { POSTERS } from '../posters/catalogue.js'
import { PINS } from '../pins/catalogue.js'
import * as events from '../events/eventPlaces.js'
import { placesForPin, withPlaceLinks } from './municipalities.js'
import { localObjects, pinObjects, placesForRecord, placesForLogo, withLocalPanel } from './localObjects.js'
import { localPlates, platePlaces } from './platePlaces.js'
import groups from './platePlaces.json' with { type: 'json' }
import objects from './localObjects.json' with { type: 'json' }

const root = new URL('../../', import.meta.url)
const data = path => JSON.parse(readFileSync(new URL(path, root)))
const places = new Set(MUNICIPAL_SUBJECTS.map(place => place.id))
const pins = { ...data('public/pins/catalogue.json'), archive: data('public/pins/archive.json') }
const pg = 'municipality-prince-george'
const vancouver = 'municipality-vancouver'
const whistler = 'municipality-whistler'

test('each municipality has a collection even without logo artwork', () => {
  const [section] = gallerySections('local')
  const reachable = section.collections.map(c => c.entries[0].owner).concat(section.records.map(r => r.id))
  assert.equal(reachable.length, 162)
  assert.deepEqual(new Set(reachable), places)
  for (const id of places) {
    const to = municipalTarget(id)
    assert.equal(to.view, 'gallery')
    if (to.logos) assert.equal(collectionById(to.logos).entries[0].owner, id)
    else assert.ok(section.records.some(record => record.id === to.subject && to.subject === id))
    assert.ok(localObjects(id).length, id)
  }
})

test('each local object opens its own record and the same record leads back to every associated place', () => {
  const departments = data('public/fire-departments/catalogue.json').departments
  const { districts, historical } = data('public/education/school-districts/catalogue.json')
  const patches = [...Object.values(data('src/patches/additions/additions.json').orgs).flat(),
    ...data('vendor/patcher/library/manifest.json').orgs.flatMap(o => o.patches)]
  const routes = {
    'fire-departments': ['fire', (id, to) => {
      const department = departments.find(d => d.id === id)
      return department && (department.logos.length
        ? department.logos.some(logo => logo.id === to.specimen)
        : !to.specimen)
    }],
    'school-districts': ['district', id => [...districts, ...historical].find(d => d.id === id)],
    police: ['police', policeRecordById],
    gallery: ['logos', (id, to) => {
      const collection = collectionById(id)
      return collection && (!to.mark || collection.entries.includes(findGalleryEntry(to.mark)))
    }],
    arms: ['holder', (id, to) => holderById(id) && (!to.specimen || holderById(id).artwork.some(item => item.id === to.specimen))],
    flags: ['flag', flagById],
    patches: ['patch', id => patches.find(p => p.id === id)],
    events: ['event', id => Object.values(events).find(place => place.event === id)],
    signs: ['sign', id => SIGNS[id]],
    stickers: ['sticker', id => STICKERS[id]],
    posters: ['poster', id => POSTERS[id]],
    pins: ['pin', id => PINS[id]]
  }
  const seen = new Set()
  for (const { id, subjects, to, thumb } of objects) {
    const key = to.view + '/' + id
    assert.ok(!seen.has(key), key)
    seen.add(key)
    assert.ok(subjects.length && new Set(subjects).size === subjects.length, id)
    const [field, exists] = routes[to.view]
    assert.ok(exists(to[field], to), id)
    if (to.fire && to.specimen) assert.equal(to.specimen, id)
    for (const target of subjects) {
      assert.ok(places.has(target), target)
      const linked = to.view === 'gallery' ? placesForLogo(to.logos, to.mark) : placesForRecord(to.view, field, to[field])
      assert.ok(linked.includes(target), key)
    }
    if (thumb) assert.ok(statSync(new URL(thumb, root)).size, thumb)
  }
  const airport = collectionById('collected-airport-cyvr')
  for (const entry of airport.entries) {
    assert.deepEqual(new Set(placesForLogo(airport.id, entry.id)), new Set([vancouver, 'municipality-richmond']))
  }
  assert.deepEqual(placesForLogo('collected-college-of-new-caledonia', 'cnc-broad-monogram'), [pg])
  assert.deepEqual(placesForLogo('collected-chances-gaming', 'chances-terrace-cards-2012'), ['municipality-terrace'])
  assert.deepEqual(placesForLogo('collected-school-district-44').sort(), ['municipality-north-vancouver-city', 'municipality-north-vancouver-district'])
  const piece = { parts: { overview: { panel: { blocks: ['First'] } } } }
  const connected = withLocalPanel('stickers', 'sticker', 'go-bc-ferries', piece)
  assert.deepEqual(connected.parts.overview.panel.blocks.at(-1).links.map(link => link.label), ['Victoria', 'Vancouver', 'Nanaimo'])
  assert.deepEqual(piece.parts.overview.panel.blocks, ['First'])
})

test('pin joins respect shared places, the city and district distinction, and nearby towns', () => {
  const records = [...places].flatMap(id => pinObjects(id, pins))
  assert.equal(new Set(records.map(item => item.id)).size, 558)
  assert.equal(pinObjects(pg, pins).filter(row => row.kind === 'pin').length, 77)
  for (const row of records) {
    assert.ok(row.subjects.every(subject => places.has(subject)), row.id)
    assert.ok(statSync(new URL(row.thumb, root)).size, row.id)
  }
  const shared = records.find(r => r.id === 'quesnel-billy-barker-days-1990')
  assert.deepEqual(shared.subjects, ['municipality-quesnel', pg])
  assert.deepEqual(placesForPin.archive({ id: 'langley-township-crest', place: 'Langley' }), ['municipality-langley-township'])
  assert.deepEqual(placesForPin.archive({ id: 'unknown', place: 'North Vancouver' }), [])
  const old = data('public/pins/archive/williams-lake-northern-winter-games-1980.json')
  const links = withPlaceLinks(old.links, placesForPin.archive(old))
  assert.deepEqual(links.map(link => link.to), [municipalTarget('municipality-williams-lake')])
  assert.ok(pinObjects(vancouver, pins).some(row => row.to.view === 'patches' && row.id === 'vpd'))
})

test('shared plate formats keep the right issuing context and Gold River opens only GR photographs', () => {
  const ids = groups.flatMap(group => group.plates)
  assert.equal(new Set(ids).size, 168)
  assert.equal(ids.length, 168)
  assert.ok(groups.every(group => group.places.every(place => places.has(place))))
  const games = groups.find(group => group.relation === 'Winter Games')
  assert.equal(games.plates.length, 6)
  for (const id of games.plates) assert.deepEqual(platePlaces(id), [vancouver, whistler])
  const example = { id: 'industrial-sa-1973', specimens: [
    { id: 'company', parts: { serial: 'CL786' } }, { id: 'town', parts: { serial: 'GR050' } }
  ] }
  assert.deepEqual(platePlaces(example.id, example.specimens[0].parts), [])
  const [gold] = localPlates('municipality-gold-river', [example])
  assert.equal(gold.to.specimen, 'town')
  assert.deepEqual(platePlaces(example.id, gold.specimen.parts), gold.subjects)
  assert.deepEqual(platePlaces('industrial-sa-1979', { serial: 'CL786' }), [])
})
