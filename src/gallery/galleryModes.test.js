import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectionById } from './collections.js'
import { gallerySections } from './gallerySearch.js'
import { LOGO_APPLICATIONS, familyOf, logoKeyOf } from './logoFamilies.js'
import {
  GALLERY_MODES, PRESENT_YEAR, SOURCE_GROUPINGS, allLogosOf, currentMarkOf, datedLogosOf, datedMarksOf, documentedCounts, firstMarkYear,
  isGalleryMode, lastMarkOf, logoChanges, logosInYear, organizationStatus, yearsOf
} from './galleryModes.js'
import { isCoatOfArms } from './markRoles.js'

const everyCollection = () => gallerySections('').flatMap(({ collections }) => collections)
const changesOf = (id) => logoChanges([collectionById(id)])

test('date texts read as the years they name, and no more', () => {
  assert.deepEqual(yearsOf('1961–1990'), { from: 1961, to: 1990, open: false })
  assert.deepEqual(yearsOf('1972–73 synopsis and 1973 report'), { from: 1972, to: 1973, open: false })
  assert.deepEqual(yearsOf('Seen 2023/24'), { from: 2023, to: 2024, open: false })
  // A month is not a range.
  assert.deepEqual(yearsOf('Seen 2024-04'), { from: 2024, to: 2024, open: false })
  assert.deepEqual(yearsOf('Seen 2025-09-18'), { from: 2025, to: 2025, open: false })
  assert.deepEqual(yearsOf('2016–present'), { from: 2016, to: PRESENT_YEAR, open: true })
  assert.deepEqual(yearsOf('?–1996'), { from: null, to: 1996, open: false })
  assert.deepEqual(yearsOf('2003–?'), { from: 2003, to: null, open: false })
  assert.equal(yearsOf('Logo dates unestablished'), null)
  assert.equal(yearsOf('Historical design · reproduced 2011'), null)
  assert.equal(yearsOf('Expo 86 years'), null)
})

test('an organization’s status rests on a stated source', () => {
  assert.equal(organizationStatus(collectionById('bc-hydro')).status, 'current')
  assert.equal(organizationStatus(collectionById('recreation-conservation')).status, 'former')
  for (const section of gallerySections('')) {
    for (const collection of section.collections) {
      const { status, reason } = organizationStatus(collection)
      assert.ok(['current', 'former', 'unconfirmed'].includes(status))
      assert.ok(reason)
    }
  }
})

test('BC Hydro’s timeline shows the Rimmer signature in 1975 and a later mark today', () => {
  const hydro = collectionById('bc-hydro')
  const [in1975] = logosInYear([hydro], 1975)
  assert.ok(in1975.documented)
  assert.ok(in1975.marks.every(({ from, to }) => from <= 1975 && 1975 <= to))
  const [today] = logosInYear([hydro], PRESENT_YEAR)
  assert.ok(today)
  assert.ok(today.marks[0].from > 1990)
})

test('a former body is not carried past its end, and undated marks are not placed', () => {
  const department = collectionById('recreation-conservation')
  assert.equal(logosInYear([department], 1990).length, 0)
  assert.equal(logosInYear([department], 1972)[0].marks.length, 6) // the five squares and the 1972–73 oval
  const all = gallerySections('').flatMap(({ collections }) => collections)
  for (const collection of all) {
    for (const mark of datedMarksOf(collection)) assert.ok(mark.from <= mark.to, `${mark.entry.id} ends before it starts`)
  }
  // Documented-only never shows a carried mark.
  assert.ok(logosInYear(all, 2010, { documentedOnly: true }).every(({ documented }) => documented))
  const start = firstMarkYear(all)
  assert.ok(start > 1800 && start < 1950)
  const counts = documentedCounts(all, start, PRESENT_YEAR)
  assert.equal(counts.length, PRESENT_YEAR - start + 1)
  assert.equal(counts[2010 - start], logosInYear(all, 2010, { documentedOnly: true }).length)
})

test('all logos lists each mark once', () => {
  const all = gallerySections('').flatMap(({ collections }) => collections)
  const logos = allLogosOf(all)
  assert.equal(new Set(logos.map(({ entry }) => entry.id)).size, logos.length)
  assert.ok(logos.length > 1000)
})

test('today’s card shows a mark dated to the present, or leaves the collection’s cover', () => {
  const all = gallerySections('').flatMap(({ collections }) => collections)
  for (const collection of all) {
    const mark = currentMarkOf(collection)
    if (mark) assert.ok(datedMarksOf(collection).some(({ entry, open }) => entry === mark && open))
  }
})

test('a logo change follows the mark in use before it, and leaves out marks that stand beside a logo', () => {
  const hydro = collectionById('bc-hydro')
  const changes = logoChanges([hydro])
  const first = changes.find(({ year }) => year === 1990)
  assert.ok(first, 'BC Hydro’s 1990 change')
  assert.ok(first.before.from < 1990)
  assert.ok(first.after.every(({ from }) => from === 1990))
  const all = gallerySections('').flatMap(({ collections }) => collections)
  for (const change of logoChanges(all)) {
    assert.ok(change.before.from < change.year, `${change.collection.id} ${change.year} follows an earlier mark`)
    assert.ok(change.after.every(({ entry }) => !entry.markRole), `${change.collection.id} ${change.year} is the organization’s own logo`)
    assert.equal(change.alongside, change.before.to > change.year + 1)
  }
})

test('a logo’s layouts and colours are one logo in the timeline and in the changes', () => {
  for (const collection of everyCollection()) {
    const logos = datedLogosOf(collection)
    assert.equal(new Set(logos.map(({ entry }) => logoKeyOf(entry))).size, logos.length, collection.id)
    for (const { from, to, members } of logos) {
      assert.equal(from, Math.min(...members.map((member) => member.from)))
      assert.equal(to, Math.max(...members.map((member) => member.to)))
    }
  }
  for (const { collection, year, before, after } of logoChanges(everyCollection())) {
    for (const { entry } of after) {
      assert.ok(!familyOf(entry) || familyOf(entry) !== familyOf(before.entry), `${collection.id} ${year}: a new layout is not a new logo`)
    }
  }
})

test('a change pairs logos only: not an application, a coat of arms, or another body’s mark', () => {
  const applications = new Set(LOGO_APPLICATIONS.map(({ entry }) => entry))
  const changes = logoChanges(everyCollection())
  for (const { collection, year, before, after } of changes) {
    for (const { entry } of [before, ...after]) {
      const at = `${collection.id} ${year}: ${entry.id}`
      assert.ok(!applications.has(entry.id), at)
      assert.ok(!entry.markRole, at)
      assert.ok(!isCoatOfArms(entry), at)
    }
  }
  const paired = new Set(changes.flatMap(({ before, after }) => [before, ...after]).map(({ entry }) => entry.id))
  for (const id of ['vancouver-talk-green-to-us', 'kitimat-tourism-script-2013']) assert.ok(!paired.has(id), id)
  for (const id of ['duncan', 'midway', 'williams-lake']) {
    for (const { before, after } of changesOf(`collected-municipality-${id}`)) assert.ok(![before, ...after].some(({ entry }) => isCoatOfArms(entry)), id)
  }
})

test('a later reproduction does not date the design it reproduces', () => {
  const dated = (id) => new Set(datedMarksOf(collectionById(id)).map(({ entry }) => entry.id))
  const trades = dated('collected-thompson-rivers-university')
  for (const id of ['recovered-cariboo-black-wheel-retrospective-2011', 'recovered-cariboo-orange-wheel-retrospective-2011', 'recovered-cariboo-colour-rings-retrospective-2011']) {
    assert.ok(!trades.has(id), id)
  }
  assert.ok(!dated('collected-airport-cycd').has('airport-cycd-maple-leaf'))
  assert.ok(!dated('collected-university-of-the-fraser-valley').has('recovered-fvc-1980s-shield-ufv-retrospective'))
  assert.deepEqual(changesOf('collected-thompson-rivers-university').filter(({ year }) => year === 2011), [])
  assert.deepEqual(changesOf('collected-university-of-the-fraser-valley').filter(({ year }) => year === 2016), [])
})

test('a former organization shows the last logo dated to it', () => {
  const department = collectionById('recreation-conservation')
  const last = lastMarkOf(department)
  assert.ok(last)
  assert.ok(datedMarksOf(department).every(({ to }) => to <= last.to))
})

test('every mode has its own value, and the sources groupings label every record value they find', () => {
  assert.equal(new Set(GALLERY_MODES.map(({ value }) => value)).size, GALLERY_MODES.length)
  for (const mode of ['former', 'changes', 'sources']) assert.ok(isGalleryMode(mode))
  const logos = allLogosOf(gallerySections('').flatMap(({ collections }) => collections))
  for (const grouping of SOURCE_GROUPINGS) {
    for (const { entry } of logos) assert.ok(grouping.labels[grouping.keyOf(entry)], `${entry.id} has a ${grouping.value} label`)
  }
})
