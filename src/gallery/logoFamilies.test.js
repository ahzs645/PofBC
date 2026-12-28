import { test } from 'node:test'
import assert from 'node:assert/strict'
import { GALLERY_COLLECTIONS, collectionById, entriesOf, findGalleryEntry } from './collections.js'
import {
  LOGO_APPLICATIONS, LOGO_FAMILIES, UNSETTLED_LOGOS, applicationOf, colourNamed, familyOf, isLogo, logoKeyOf,
  nextSetup, preferredEntry, setupAddress, setupAt, setupsOf, versionAt
} from './logoFamilies.js'

const held = new Map(GALLERY_COLLECTIONS.map((collection) => [collection.id, new Set(entriesOf(collection).map(({ id }) => id))]))
const familyMembers = LOGO_FAMILIES.flatMap(({ members }) => members.map(({ entry }) => entry))
const setupsFor = (id) => {
  const family = LOGO_FAMILIES.find((each) => each.id === id)
  return setupsOf(family, entriesOf(collectionById(family.collection)))
}

test('every entry the register names is held in the collection it names', () => {
  for (const { id, collection, members } of LOGO_FAMILIES) {
    assert.ok(held.has(collection), `${id}: ${collection}`)
    for (const { entry } of members) assert.ok(held.get(collection).has(entry), `${id}: ${entry}`)
  }
  const all = new Set([...held.values()].flatMap((ids) => [...ids]))
  for (const { entry } of LOGO_APPLICATIONS) assert.ok(all.has(entry), entry)
  for (const { entries } of UNSETTLED_LOGOS) for (const entry of entries) assert.ok(all.has(entry), entry)
})

test('an entry is in one family at most, and an application is in none', () => {
  assert.equal(new Set(familyMembers).size, familyMembers.length)
  assert.equal(new Set(LOGO_FAMILIES.map(({ id }) => id)).size, LOGO_FAMILIES.length)
  assert.equal(new Set(LOGO_APPLICATIONS.map(({ entry }) => entry)).size, LOGO_APPLICATIONS.length)
  for (const { entry } of LOGO_APPLICATIONS) assert.ok(!familyMembers.includes(entry), entry)
})

test('each family joins two entries or more, and says what shows them to be one logo', () => {
  for (const { id, label, members, evidence } of LOGO_FAMILIES) {
    assert.ok(members.length > 1, id)
    assert.ok(label && evidence, id)
    for (const { entry, layout, colour } of members) assert.ok(layout && colour, `${id}: ${entry}`)
  }
  for (const { entry, kind, evidence } of LOGO_APPLICATIONS) assert.ok(kind && evidence, entry)
})

test('look-alikes the review could not settle stay separate logos', () => {
  assert.ok(UNSETTLED_LOGOS.length)
  for (const { entries, why } of UNSETTLED_LOGOS) {
    assert.ok(why, entries.join())
    const logos = entries.filter((id) => isLogo({ id }))
    // Some groups set one member of a family beside another logo: they are never all one.
    if (logos.length > 1) assert.ok(new Set(logos.map((id) => logoKeyOf({ id }))).size > 1, entries.join())
  }
  // The thunderbird of 1952 and the two B.C. Electric initials marks are different designs.
  assert.equal(familyOf({ id: 'bc-electric-script-1952' }), undefined)
})

test('an application is kept on its collection’s page, in a section of its own or its record’s', () => {
  for (const collection of GALLERY_COLLECTIONS) {
    const applications = entriesOf(collection).filter((entry) => applicationOf(entry))
    if (!applications.length) continue
    const listed = [...(collection.applications ?? []), ...(collection.artworkSections ?? []).filter(({ secondary }) => !secondary).flatMap((section) => section.entries)]
    for (const entry of applications) assert.ok(listed.includes(entry), `${collection.id}: ${entry.id}`)
  }
})

test('standalone marks keep their preferred artwork and give every source a working address', () => {
  for (const entry of GALLERY_COLLECTIONS.flatMap(entriesOf)) {
    if (entry.kind !== 'collected' || familyOf(entry) || entry.paletteGroup || !entry.versions) continue
    assert.equal(versionAt(entry, entry.id), null, entry.id)
    if (entry.asset.reconstructionOf) assert.equal(versionAt(entry, entry.asset.reconstructionOf), null)
    for (const { id } of entry.versions) {
      const { mark, asFile } = setupAddress({ entry, version: id })
      assert.equal(findGalleryEntry(mark).id, entry.id)
      assert.equal(versionAt(entry, mark, asFile), id, entry.id)
    }
  }
  const seal = findGalleryEntry('energy-commission-seal')
  assert.equal(seal.asset.id, 'redrawn-energy-commission-seal')
  assert.equal(versionAt(seal, seal.id, true), seal.id)
  assert.equal(versionAt(seal, 'energy-commission-seal-1973'), 'energy-commission-seal-1973')
  assert.equal(versionAt(seal, 'fisheries-renewal-black', true), null)
})

test('a family’s page offers each file of each entry once, by layout and colour', () => {
  for (const family of LOGO_FAMILIES) {
    const entries = entriesOf(collectionById(family.collection))
    const setups = setupsOf(family, entries)
    assert.equal(new Set(setups.map(({ key }) => key)).size, setups.length, family.id)
    for (const setup of setups) {
      const { mark, asFile } = setupAddress(setup)
      assert.equal(setupAt(setups, setup.entry, mark, asFile), setup, family.id + ' / ' + setup.key)
    }
    for (const { entry } of family.members) {
      const own = entries.find(({ id }) => id === entry)
      // The address of an entry opens that entry, in its default artwork.
      const opened = setupAt(setups, own, entry)
      assert.equal(opened.entry.id, entry, `${family.id}: ${entry}`)
      assert.equal(opened.version, null)
    }
    // Setups that share a layout and colour can be told apart.
    const same = Map.groupBy(setups, ({ layout, colour }) => `${layout}/${colour}`)
    for (const [key, list] of same) assert.equal(new Set(list.map(({ label }) => label)).size, list.length, `${family.id}: ${key}`)
  }
})

test('an address that names a version opens that file, and a choice keeps the rest of the setup', () => {
  const setups = setupsFor(familyOf({ id: 'airport-cylw-signature' }).id)
  const old = 'airport-cylw-guide-horizontal-black'
  const open = setupAt(setups, findGalleryEntry(old), old)
  assert.deepEqual([open.key, open.layout, open.colour], [old, 'Horizontal', 'Black'])
  const stacked = nextSetup(setups, open, { layout: 'Stacked' })
  assert.deepEqual([stacked.layout, stacked.colour], ['Stacked', 'Black'])
  const reversed = nextSetup(setups, stacked, { colour: 'Reversed' })
  assert.deepEqual([reversed.layout, reversed.colour], ['Stacked', 'Reversed'])
  // Versions that differ in their words alone are layouts of their own.
  const programmes = setupsFor('cleanbc').filter(({ layout }) => layout.startsWith('With programme name'))
  assert.equal(new Set(programmes.map(({ layout }) => layout)).size, 4)
  // A choice opens the vector before the image it was compared with.
  assert.equal(reversed.key, 'recreated-airport-cylw-guide-vertical-reverse')
})

test('the entry that stands for a logo is its collection’s cover, then a source vector', () => {
  const entry = (id, asset) => ({ id, kind: 'collected', asset: { isVector: false, ...asset } })
  const image = entry('image')
  const vector = entry('vector', { isVector: true })
  const redraw = entry('redraw', { isVector: true, reconstruction: true })
  assert.equal(preferredEntry([image, redraw, vector], {}), vector)
  assert.equal(preferredEntry([image, redraw], {}), redraw)
  assert.equal(preferredEntry([image, redraw, vector], { cover: 'image' }), image)
})

test('a version’s label gives its colour only where it names one', () => {
  assert.equal(colourNamed('Solid black · 2018 guide'), 'Black')
  assert.equal(colourNamed('Full colour'), 'Full colour')
  assert.equal(colourNamed('Reversed'), 'Reversed')
  assert.equal(colourNamed('Published image'), undefined)
})
