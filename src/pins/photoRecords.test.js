import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { PINS, pinIds } from './catalogue.js'
import { addPhotoInsignia, movedPinPlace, movedPinUrl, objectPlace, photoPinShelf, searchWords, widthBand } from './photoRecords.js'
import { objectLinks, objectsFor, linksFor } from './objectLinks.js'
import { catalogueCards, filterCatalogue, patchPlaceUrl, readPatchPlace } from '../patches/patchCatalogue.js'
import { collectionById, entriesOf } from '../gallery/collections.js'
import { FLAGS } from '../flags/catalogue.js'
import { SIGNS } from '../signs/catalogue.js'
import { POSTERS } from '../posters/catalogue.js'
import { tourismProgramsSection } from '../initiatives/tourismBrief.js'

const read = path => JSON.parse(readFileSync(new URL('../../' + path, import.meta.url)))
const data = read('public/pins/catalogue.json')
const manifest = read('vendor/patcher/library/manifest.json')
const library = manifest.orgs.flatMap(org => org.patches)
const photos = photoPinShelf(data, '/PofBC/')
const ids = data.items.map(item => item.id)

test('Each photographed object has one shelf and its old address still opens the same record', () => {
  const patches = addPhotoInsignia([], 'patches', data, '/')
  const badges = addPhotoInsignia([], 'badges', data, '/')
  const members = sections => sections.flatMap(s => s.orgs.flatMap(o => o.patches.map(p => p.id)))
  const pins = photos.series.flatMap(s => s.pins)
  assert.deepEqual([pins.length, members(patches).length, members(badges).length], [46, 13, 1])
  assert.deepEqual([...pins, ...members(patches), ...members(badges)].sort(), [...ids].sort())
  assert.deepEqual(pins.filter(id => PINS[id]), [])
  assert.deepEqual(library.filter(patch => ids.includes(patch.id)), [])
  for (const { id, kind } of data.items) {
    const view = kind === 'Patch' ? 'patches' : kind === 'Badge' ? 'badges' : 'pins'
    const old = new URL('https://example.org/PofBC/?view=pins&pin=' + id)
    const current = movedPinUrl(old) ?? old
    const target = { view, [view === 'pins' ? 'pin' : 'patch']: id }
    assert.deepEqual(Object.fromEntries(current.searchParams), target)
    assert.deepEqual(objectPlace(id), target)
    assert.equal(movedPinUrl(current), null)
  }
  assert.deepEqual(movedPinPlace({ view: 'pins', pin: 'collection' }), { view: 'pins' })
  assert.deepEqual(movedPinPlace({ view: 'pins', pin: 'collection', kind: 'Patch' }), { view: 'patches' })
  for (const pin of pinIds()) assert.equal(movedPinPlace({ view: 'pins', pin }), null)
})

test('The sheriff patch joins its organization and photo records participate in normal search', () => {
  const source = [{ sector: { id: 'justice' }, orgs: [{ id: 'bc-sheriff-service', name: 'BC Sheriff Service', patches: [] }] }]
  const sectors = addPhotoInsignia(source, 'patches', data, '/PofBC/')
  assert.equal(source[0].orgs[0].patches.length, 0)
  const orgs = sectors.flatMap(s => s.orgs)
  assert.equal(orgs.filter(o => o.id === 'bc-sheriff-service').length, 1)
  const cards = catalogueCards(sectors, {
    isCard: () => true, variantsOf: () => null, cardLabel: p => p.label, templateFamilyOf: () => null
  })
  assert.deepEqual(filterCatalogue(cards, { org: 'bc-sheriff-service' }).map(c => c.patch.id), ['deputy'])
  assert.equal(filterCatalogue(cards, { org: 'vancouver-police', q: 'vancouver police' }).length, 3)
  const place = readPatchPlace('?view=patches&patch=vpd-city&org=matsqui-police', {
    collection: 'patches', orgIds: orgs.map(o => o.id), familyIds: [],
    findPatch: id => cards.find(c => c.patch.id === id)?.patch
  })
  assert.equal(place.org, 'vancouver-police')
  assert.equal(filterCatalogue(cards, { study: 'wide' }).length, 11)
  assert.equal(filterCatalogue(cards, { study: 'measured' }).length +
    filterCatalogue(cards, { study: 'illustrative' }).length, cards.length)
  const wide = patchPlaceUrl('https://example.org/', 'patches', { ...place, study: 'wide' })
  assert.equal(wide.searchParams.get('study'), 'wide')
  assert.equal(patchPlaceUrl(wide.href, 'patches', place).searchParams.has('study'), false)
  assert.equal(photos.thumbnails.quesnel, '/PofBC/pins/svg/quesnel.svg')
  assert.match(searchWords(photos.items.quesnel.photo), /goldpan/)
  assert.ok(widthBand(55, '55 mm and up'))
  assert.ok(!widthBand(55, '40 to under 55 mm'))
})

test('Cross-links lead to existing records and the target links back to each photographed object', () => {
  for (const id of ids) assert.ok(linksFor(id).length, id)
  for (const { to, ids: members, otherMarks } of objectLinks) {
    const targets = [to]
    if (to.view === 'gallery') {
      const collection = collectionById(to.logos)
      assert.ok(collection, to.logos)
      for (const mark of [to.mark, ...otherMarks].filter(Boolean)) {
        assert.ok(entriesOf(collection).some(o => o.id === mark), mark)
        targets.push({ ...to, mark })
      }
    } else if (to.view === 'flags') assert.ok(FLAGS.some(o => o.id === to.flag), to.flag)
    else if (to.view === 'patches') {
      if (to.org) assert.ok(manifest.orgs.find(o => o.id === to.org)?.patches.some(p => p.collection === 'patches'), to.org)
      else assert.ok(library.some(p => p.id === to.patch && p.collection === 'patches'), to.patch)
    } else if (to.view === 'initiatives') {
      const program = tourismProgramsSection.records.find(r => r.id === to.record)
      assert.ok(program.links.some(l => l.url === '?view=pins&pin=spirit'))
    } else {
      const piece = to.poster ?? to.pin ?? to.sign
      assert.ok(({ posters: POSTERS, pins: PINS, signs: SIGNS })[to.view][piece], piece)
      targets[0] = { piece }
    }
    for (const id of members) {
      assert.ok(ids.includes(id), id)
      if (to.view !== 'initiatives') {
        for (const target of targets) assert.ok(objectsFor(target).includes(id), JSON.stringify({ id, target }))
      }
    }
  }
})

test('photographed cloth patches use their own SVGs for embroidery and their registered photos for comparison', () => {
  const sectors = addPhotoInsignia([], 'patches', data, '/PofBC/')
  const patches = sectors.flatMap(s => s.orgs.flatMap(o => o.patches))
  assert.equal(patches.length, 13)
  for (const patch of patches) {
    assert.equal(patch.medium, 'Cloth patch')
    assert.equal(patch.fileUrl, patch.previewUrl)
    assert.equal(patch.fileUrl, '/PofBC/pins/svg/' + patch.id + '.svg')
    const svg = readFileSync(new URL('../../public/pins/svg/' + patch.id + '.svg', import.meta.url))
    assert.equal(createHash('sha256').update(svg).digest('hex'), patch.sha256, patch.id)
    assert.ok(patch.sources.length && patch.sources.length === patch.photo.views.length)
    for (const source of patch.sources) {
      assert.ok(source.size.every(n => n > 0))
      assert.equal(source.crop, 'pins/photos/' + source.id + '.jpg')
      assert.ok(readFileSync(new URL('../../public/' + source.crop, import.meta.url)).length)
    }
  }
  assert.deepEqual(linksFor('prince-rupert').map(link => link.to.view).sort(), ['flags', 'gallery'])
})
