import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectionById, entriesOf, GALLERY_COLLECTIONS } from './collections.js'
import { gallerySections } from './gallerySearch.js'
import {
  DEPARTMENTAL_COLLECTIONS, DEPARTMENTAL_MARKS, departmentalPlace, movedGalleryPlace, movedGalleryUrl,
  RECREATION_COLLECTION, RECREATION_MARKS, RECREATION_PLACE, TRAVEL_COLLECTION, TRAVEL_LOGO, TRAVEL_PLACE
} from './movedGalleryPlaces.js'

test('each department’s redirect names exactly its collection’s marks', () => {
  for (const [id, marks] of Object.entries(DEPARTMENTAL_MARKS)) {
    const collection = collectionById(id)
    assert.ok(collection, id)
    assert.equal(collection.id, id)
    assert.deepEqual(new Set(entriesOf(collection).map(({ id: mark }) => mark)), new Set(marks), id)
    // A bare mark link goes to its department only if no other collection holds the same mark.
    for (const mark of marks) {
      assert.deepEqual(GALLERY_COLLECTIONS.filter((other) => entriesOf(other).some((entry) => entry.id === mark)).map((other) => other.id), [id], mark)
    }
  }
  assert.deepEqual(new Set(entriesOf(collectionById(RECREATION_COLLECTION)).map(({ id }) => id)), RECREATION_MARKS)
})

test('the departments are no longer listed in the gallery, but their records still resolve', () => {
  const listed = new Set(gallerySections('').flatMap(({ collections }) => collections.map(({ id }) => id)))
  for (const id of DEPARTMENTAL_COLLECTIONS) {
    assert.ok(!listed.has(id), id)
    assert.equal(collectionById(id).shelf, 'departmental', id)
  }
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: 'bc-lands' }), departmentalPlace('bc-lands'))
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', mark: 'solutions-bc-2003-vector' }),
    departmentalPlace('collected-shared-services-bc', 'solutions-bc-2003-vector'))
})

test('the department’s shared marks stay with the museum and BC Parks', () => {
  // The museum and BC Parks keep their own copies of the shared marks, under their own ids.
  assert.ok(entriesOf(collectionById('royal-bc-museum')).some(({ id }) => id === 'rbcm-1971-bcpm'))
  assert.ok(entriesOf(collectionById('bc-parks')).some(({ id }) => id === 'bcp-1973-shield'))
})

test('gallery links to the department open in Departmental Logos', () => {
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: RECREATION_COLLECTION }), RECREATION_PLACE)
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: RECREATION_COLLECTION, mark: 'drc-parks' }),
    { ...RECREATION_PLACE, 'internal-logo': 'drc-parks' })
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', mark: 'drc-fw-oval-1973' }),
    { ...RECREATION_PLACE, 'internal-logo': 'drc-fw-oval-1973' })
  // The same design kept under BC Parks stays in BC Parks.
  assert.equal(movedGalleryPlace({ view: 'gallery', logos: 'bc-parks', mark: 'bcp-1973-shield' }), null)
  const url = movedGalleryUrl('https://example.test/PofBC/?view=gallery&logos=recreation-conservation&mark=drc-museum')
  assert.equal(url.search, '?view=internal&internal=recreation-conservation&internal-logo=drc-museum')
})

test('the Department of Travel Industry opens at its own address, as a department and as a mark', () => {
  assert.deepEqual(departmentalPlace(TRAVEL_COLLECTION), { view: 'internal', internal: 'travel-industry' })
  assert.deepEqual(TRAVEL_PLACE, { view: 'internal', internal: 'travel-industry', 'internal-logo': TRAVEL_LOGO })
  // The gallery's collection opens the department's page; its mark, wherever linked, the mark's.
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: TRAVEL_COLLECTION }), departmentalPlace(TRAVEL_COLLECTION))
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: TRAVEL_COLLECTION, mark: TRAVEL_LOGO }), TRAVEL_PLACE)
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: 'bc-mark', mark: TRAVEL_LOGO }), TRAVEL_PLACE)
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', mark: TRAVEL_LOGO }), TRAVEL_PLACE)
  assert.equal(movedGalleryUrl('https://example.test/PofBC/?view=gallery&logos=specimens-travel-industry').search, '?view=internal&internal=travel-industry')
})

test('every department’s gallery links open its page in Departmental Logos', () => {
  for (const [id, marks] of Object.entries(DEPARTMENTAL_MARKS)) {
    assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: id }), departmentalPlace(id), id)
    for (const mark of marks) {
      assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: id, mark }), departmentalPlace(id, mark), mark)
      assert.deepEqual(movedGalleryPlace({ view: 'gallery', mark }), departmentalPlace(id, mark), mark)
    }
  }
})

test('campaigns and programs open in Initiatives, at their logo’s record, and leave the gallery’s index', async () => {
  const { INITIATIVE_MARKS, initiativeCollectionPlace } = await import('./movedGalleryPlaces.js')
  const { loadInitiative } = await import('../initiatives/initiatives.js')
  const listed = new Set(gallerySections('').flatMap(({ collections }) => collections.map(({ id }) => id)))
  for (const [id, { initiative, marks }] of Object.entries(INITIATIVE_MARKS)) {
    const collection = collectionById(id)
    assert.ok(!listed.has(id), id)
    assert.equal(collection.initiativeId, initiative, id)
    assert.deepEqual(new Set(entriesOf(collection).map(({ id: mark }) => mark)), new Set(marks), id)
    const records = new Set((await loadInitiative(initiative)).sections.find((section) => section.id === 'marks').records.map((record) => record.id))
    assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: id }), { view: 'initiatives', initiative })
    for (const mark of marks) {
      assert.ok(records.has(mark), `${initiative} has no record ${mark}`)
      const place = { view: 'initiatives', initiative, section: 'marks', record: mark }
      assert.deepEqual(initiativeCollectionPlace(id, mark), place)
      assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: id, mark }), place)
      assert.deepEqual(movedGalleryPlace({ view: 'gallery', mark }), place)
    }
  }
  assert.equal(movedGalleryUrl('https://example.test/PofBC/?view=gallery&logos=specimens-buy-bc&mark=buy-bc-icon-colour').search,
    '?view=initiatives&initiative=buy-bc&section=marks&record=buy-bc-icon-colour')
})

test('Emergency Management BC’s signature opens among the one-offs on the BC mark', () => {
  assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: 'collected-sub-emergency-management-bc', mark: 'emergency-management-bc' }),
    departmentalPlace('bc-mark', 'emergency-management-bc'))
  assert.ok(entriesOf(collectionById('bc-mark')).some(({ id }) => id === 'emergency-management-bc'))
  assert.equal(collectionById('collected-sub-emergency-management-bc').id, 'bc-mark')
})

test('the Province’s programs and services open in Departmental Logos and leave the gallery’s index', async () => {
  const { PROGRAM_COLLECTIONS } = await import('./movedGalleryPlaces.js')
  const listed = new Set(gallerySections('').flatMap(({ collections }) => collections.map(({ id }) => id)))
  for (const id of PROGRAM_COLLECTIONS) {
    assert.equal(collectionById(id)?.id, id)
    assert.ok(!listed.has(id), id)
    assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: id }), { view: 'internal', internal: id })
    const mark = entriesOf(collectionById(id))[0].id
    assert.deepEqual(movedGalleryPlace({ view: 'gallery', logos: id, mark }), { view: 'internal', internal: id, 'internal-logo': mark })
  }
  // The BC mark's former collections, by their own ids, still open there.
  for (const alias of collectionById('bc-mark').aliases) {
    assert.equal(movedGalleryPlace({ view: 'gallery', logos: alias })?.internal, 'bc-mark', alias)
  }
  assert.equal(movedGalleryUrl('https://example.test/PofBC/?view=gallery&logos=collected-sub-cleanbc&mark=cleanbc-base-endorsed#placement').href,
    'https://example.test/PofBC/?view=internal&internal=collected-sub-cleanbc&internal-logo=cleanbc-base-endorsed#placement')
})
