import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { FIRE_DEPARTMENTS } from '../fire/departments.js'
import { FOREST_LOGOS } from '../internal/forestLogos.js'
import { NATIONS } from '../nations/nations.js'
import { PARTIES } from '../parties/parties.js'
import { POLICE_LOGOS } from '../police/artwork.js'
import { POLICE_RECORDS } from '../police/catalogue.js'
import { GALLERY_COLLECTIONS, entriesOf } from './collections.js'
import { DIRECTORY_CATEGORIES } from './logoCategories.js'
import { LOGO_FAMILIES, UNSETTLED_LOGOS, isLogo, logoKeyOf } from './logoFamilies.js'
import { LOGO_CATEGORIES, allLogoCards, directoryHoldings, findLogoCards, heldLine, joinHoldings, placeOfEntry } from './logoIndex.js'

const cards = allLogoCards()
const cardsByHolding = Map.groupBy(cards.flatMap((card) => card.holdings.map(({ key }) => ({ key, card }))), ({ key }) => key)
const cardOfEntry = (id) => cards.filter(({ holdings }) => holdings.some(({ entry }) => entry?.id === id))
const publicFile = (file) => new URL(`../../public/${file.replace(/^\//, '')}`, import.meta.url)

test('the Fisheries Renewal print and its preferred vector have distinct directory links', () => {
  const collection = GALLERY_COLLECTIONS.find(c => c.id === 'collected-fisheries-renewal-bc')
  const print = entriesOf(collection).find(e => e.id === 'fisheries-renewal-black')
  const design = placeOfEntry(collection, print)
  assert.equal(design['mark-file'], undefined)
  assert.deepEqual(placeOfEntry(collection, print, print.id), { ...design, 'mark-file': '1' })
})

test('departmental files retain the design in the address while opening a specific printing', () => {
  const collection = GALLERY_COLLECTIONS.find(c => c.id === 'collected-shared-services-bc')
  const design = entriesOf(collection).find(e => e.id === 'shared-services-bc-2015-rebuilt')
  const place = placeOfEntry(collection, design)
  assert.equal(place['internal-logo'], design.id)
  assert.deepEqual(placeOfEntry(collection, design, design.id), { ...place, 'mark-file': '1' })
  assert.deepEqual(placeOfEntry(collection, design, 'shared-services-bc-2015'), { ...place, 'mark-file': 'shared-services-bc-2015' })
})

test('holdings join on a shared link, through one another, and on nothing else', () => {
  const holding = (key, ...links) => ({ key, links, label: 'The same name' })
  const groups = (holdings) => joinHoldings(holdings).map((group) => group.map(({ key }) => key).join('+'))
  assert.deepEqual(groups([holding('a', 'file:1'), holding('b', 'file:2')]), ['a', 'b'])
  assert.deepEqual(groups([holding('a', 'file:1'), holding('b', 'file:1')]), ['a+b'])
  assert.deepEqual(groups([holding('a', 'file:1'), holding('b', 'sha:2'), holding('c', 'sha:2', 'file:1')]), ['a+b+c'])
  // A First Nation's logo is never joined, even to a holding of the same file.
  assert.deepEqual(groups([holding('a', 'file:1'), { ...holding('n', 'file:1'), nation: 'n' }, { ...holding('m', 'file:1'), nation: 'm' }]), ['a', 'n', 'm'])
})

test('every logo the site holds is on one card', () => {
  for (const [key, on] of cardsByHolding) assert.equal(on.length, 1, key)
  const once = (key) => assert.equal(cardsByHolding.get(key)?.length, 1, key)
  for (const collection of GALLERY_COLLECTIONS) for (const entry of entriesOf(collection)) {
    if (isLogo(entry)) once(`gallery:${collection.id}/${entry.id}`)
    else assert.equal(cardOfEntry(entry.id).length, 0, `${entry.id} is an application`)
  }
})

test('every directory’s logos are there, each once', () => {
  const keys = directoryHoldings().map(({ key }) => key)
  assert.equal(new Set(keys).size, keys.length)
  const once = (key) => assert.equal(cardsByHolding.get(key)?.length, 1, key)
  for (const { logos } of NATIONS) for (const { id } of logos) once(`nation:${id}`)
  for (const { designs } of PARTIES) for (const { id } of designs) once(`party:${id}`)
  for (const { logos } of FIRE_DEPARTMENTS) for (const { id } of logos) once(`fire:${id}`)
  for (const { id } of FOREST_LOGOS) once(`forest:${id}`)
  const files = new Set(cards.flatMap(({ holdings }) => holdings).filter(({ key }) => key.startsWith('police:')).flatMap(({ links }) => links))
  for (const { id } of POLICE_RECORDS) if (POLICE_LOGOS.has(id)) assert.ok(files.has(`file:${POLICE_LOGOS.get(id).file}`), id)
})

test('a First Nation’s logo is a card of its own, on the ground it was published for, and opens the Nation’s record', () => {
  const shown = cards.filter(({ categories }) => categories.includes('first-nations'))
  assert.equal(shown.length, NATIONS.reduce((sum, { logos }) => sum + logos.length, 0))
  const logos = new Map(NATIONS.flatMap((nation) => nation.logos.map((logo) => [`nation:${logo.id}`, { nation, logo }])))
  for (const card of shown) {
    const { nation, logo } = logos.get(card.key)
    assert.equal(card.holdings.length, 1)
    assert.deepEqual(card.place, card.versions[0].place)
    assert.deepEqual([card.place.view, card.nation, card.art.plate], ['first-nations', nation.id, logo.ground])
    // The same published file on either page: no display copy, recolouring or redraw.
    for (const theme of ['light', 'dark']) assert.equal(card.art.file(theme), logo.previewFile)
  }
})

test('a family is one card, and look-alikes left unsettled are not', () => {
  for (const { id, members } of LOGO_FAMILIES) {
    const on = new Set(members.flatMap(({ entry }) => cardOfEntry(entry)))
    assert.equal(on.size, 1, id)
  }
  for (const { entries } of UNSETTLED_LOGOS) {
    const logos = entries.filter((id) => isLogo({ id }))
    if (logos.length > 1) assert.ok(new Set(logos.flatMap(cardOfEntry)).size > 1, entries.join())
  }
})

test('two logos share a card only for a recorded reason, and never for a name', () => {
  for (const { key, holdings } of cards) {
    if (holdings.length === 1) continue
    // Each holding shares a link with another: an entry, a family, a file, a checksum or a record's word.
    for (const holding of holdings) {
      assert.ok(holdings.some((other) => other !== holding && other.links.some((link) => holding.links.includes(link))), `${key}: ${holding.key}`)
    }
  }
  // Two marks a department publishes under one name are two logos.
  assert.equal(findLogoCards('Coldstream Fire Department', 'fire-departments').length, 2)
  // One its record calls the "Same crest at high resolution" is one.
  const [crest, ...rest] = findLogoCards('100 Mile House Fire-Rescue', 'fire-departments')
  assert.equal(rest.length, 0)
  assert.equal(crest.places.length, 1)
})

test('artwork that is byte for byte the same is never on two cards', () => {
  const bySize = new Map()
  for (const card of cards) for (const { entry, links, nation } of card.holdings) {
    if (nation) continue
    const files = entry ? (entry.versions ?? (entry.asset ? [entry.asset] : [])).map(({ file }) => file)
      : links.filter((link) => link.startsWith('file:')).map((link) => link.slice(5))
    for (const file of files.filter(Boolean)) {
      const { size } = statSync(publicFile(file))
      if (!bySize.has(size)) bySize.set(size, new Map())
      bySize.get(size).set(file, card.key)
    }
  }
  // Only files of one size can be the same, so only those are read.
  for (const files of bySize.values()) {
    if (new Set(files.values()).size < 2) continue
    const seen = new Map()
    for (const [file, key] of files) {
      const sum = createHash('sha256').update(readFileSync(publicFile(file))).digest('hex')
      if (seen.has(sum)) assert.equal(seen.get(sum), key, file)
      seen.set(sum, key)
    }
  }
})

test('a police service’s logo in the gallery and its directory is one card that reaches both', () => {
  const shared = cards.filter(({ holdings }) => holdings.some(({ entry }) => entry) && holdings.some(({ key }) => key.startsWith('police:')))
  assert.ok(shared.length > 10)
  for (const { places, categories } of shared) {
    assert.ok(places.some(({ place }) => place.view === 'police'))
    assert.ok(places.some(({ place }) => place.view !== 'police'))
    assert.ok(categories.includes('police'))
  }
})

test('each version and place on a card is listed once, under a name of its own', () => {
  for (const { key, versions, places } of cards) {
    assert.ok(versions.length && places.length, key)
    assert.equal(new Set(versions.map((version) => version.key)).size, versions.length, key)
    assert.equal(new Set(places.map(({ place }) => JSON.stringify(place))).size, places.length, key)
    for (const { label, place } of [...versions, ...places]) assert.ok(label && place.view, key)
  }
  const ylw = cardOfEntry('airport-cylw-signature')[0]
  assert.equal(new Set(ylw.versions.map(({ label }) => label)).size, ylw.versions.length)
  assert.ok(ylw.versions.some(({ label }) => label === 'Horizontal · black'))
  assert.equal(heldLine(ylw), `${ylw.versions.length} versions`)
})

test('the categories hold every card, the directories’ among them', () => {
  const values = new Set(LOGO_CATEGORIES.map(({ value }) => value))
  assert.equal(values.size, LOGO_CATEGORIES.length)
  for (const { value } of DIRECTORY_CATEGORIES) {
    assert.ok(values.has(value))
    assert.ok(findLogoCards('', value).length, value)
  }
  for (const { key, category, categories } of cards) {
    assert.ok(values.has(category), key)
    assert.ok(categories.every((value) => values.has(value)), key)
  }
  assert.equal(LOGO_CATEGORIES.reduce((sum, { value }) => sum + cards.filter(({ category }) => category === value).length, 0), cards.length)
})

test('a search reaches the gallery and the directories, within a category or across them', () => {
  assert.equal(findLogoCards('').length, cards.length)
  const kinds = (query) => new Set(findLogoCards(query).map(({ category }) => category))
  assert.ok(kinds('haida').has('first-nations'))
  assert.ok(kinds('burnaby fire').has('fire-departments'))
  assert.ok(kinds('ndp').has('parties'))
  assert.ok(kinds('forest service').has('departments'))
  assert.ok(findLogoCards('kelowna').some(({ holdings }) => holdings.some(({ entry }) => entry?.id === 'airport-cylw-signature')))
  assert.ok(findLogoCards('haida', 'first-nations').every(({ nation }) => nation))
  assert.equal(findLogoCards('no logo has this name').length, 0)
})

test('a card’s date is the year it is placed by', () => {
  for (const { key, from, years } of cards) {
    assert.ok(years, key)
    if (from !== null) assert.doesNotMatch(years, /unestablished|unknown/i, key)
  }
  // A family is placed by its first dated version.
  const dated = cards.filter(({ from }) => from !== null)
  assert.ok(dated.length > cards.length / 3)
  assert.ok(new Set(cards.filter(({ entry }) => entry).map(({ entry }) => logoKeyOf(entry))).size > 900)
})
