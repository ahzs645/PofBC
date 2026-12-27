import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import {
  BCER_ID, BCE_IDENTITY_ID, BCER_BODY, BCER_SUBJECT, BCER_HANDBILL, BCER_GUIDE,
  BCER_SCRIPT_WORDMARK, BCE_IDENTITY_BODY, BCE_SERVICES_EMBLEM, BCE_SCRIPT_LOGO,
  BCE_SCRIPT_CLEAN_LOGO, BCE_SCRIPT_RECONSTRUCTION, BCE_INITIALS_LOGO, BCE_RIGHT_INITIALS_LOGO
} from './bcElectricRailway.js'
import { IDENTITY_COVERAGE, identitySubjectById, searchIdentitySubjects } from './identityCoverage.js'
import { adoptionOf, collectedEntriesOf } from './collectedCollections.js'
import { collectingFrom } from './collectingSource.js'
import { GALLERY_COLLECTIONS, collectionById, entriesOf, findGalleryEntry } from './collections.js'
import { CURRENT_BODIES } from '../government/currentData.js'
import { HISTORICAL_BODIES } from '../government/historyData.js'
import { governmentIn } from '../government/snapshot.js'

const parentId = 'bc-electric-company-crown'
const manifest = JSON.parse(readFileSync(new URL('../../research/identity/bc-electric-railway-2026-11-29/assets-manifest.json', import.meta.url), 'utf8'))
const artworkBodies = [BCER_BODY, BCE_IDENTITY_BODY]
// The scanned specimens; the supplied vector reconstruction is held beside them, not counted among them.
const heldAssets = artworkBodies.flatMap(({ assets }) => assets)
const artworkAssets = heldAssets.filter(({ reconstruction }) => !reconstruction)
const expectedDates = new Map([
  [BCER_SCRIPT_WORDMARK.id, ['1915-11-19', 'publication-date']],
  [BCE_SERVICES_EMBLEM.id, ['1946-03-21', 'report-date']],
  [BCE_SCRIPT_LOGO.id, ['1952-03-27', 'report-date']],
  [BCE_SCRIPT_CLEAN_LOGO.id, ['1955-03-24', 'report-date']],
  [BCE_INITIALS_LOGO.id, ['1957-10-18', 'edition-date']],
  [BCE_RIGHT_INITIALS_LOGO.id, ['1959-02-23', 'report-date']]
])

test('Railway aliases find its legal record without conflating BC Rail or the Crown parent', () => {
  for (const query of ['BCER', 'B.C.E.R.', 'BC Electric Railway', 'B. C. Electric Railway Co.', 'British Columbia Electric Railway Company']) {
    const ids = searchIdentitySubjects(query).map(({ id }) => id)
    assert.ok(ids.includes(BCER_ID), query)
    for (const unrelated of [parentId, 'bc-railway-company', 'pacific-great-eastern-railway']) {
      assert.ok(!ids.includes(unrelated), `${query}: incorrectly matched ${unrelated}`)
    }
  }
  // BCER also legitimately names the Energy Regulator; dotted letters must not broaden it.
  assert.deepEqual(searchIdentitySubjects('B.C.E.R.').map(({ id }) => id), searchIdentitySubjects('BCER').map(({ id }) => id))
  assert.ok(searchIdentitySubjects('BC Electric Railway logo').some(({ id }) => id === BCE_IDENTITY_ID))
})

test('the 1915 advertisement establishes Railway artwork while the Crown parent’s gap stays open', () => {
  const railway = identitySubjectById(BCER_ID)
  const parent = identitySubjectById(parentId)
  const shared = identitySubjectById(BCE_IDENTITY_ID)
  assert.equal(railway.state, 'raster-held')
  assert.equal(railway.hasArtwork, true)
  assert.deepEqual(railway.entries.map(({ id }) => id), [BCER_SCRIPT_WORDMARK.id])
  assert.deepEqual(railway.collections.map(({ id }) => id), [`collected-${BCER_ID}`])
  assert.ok(railway.entries.every(({ owner }) => owner === BCER_ID))
  assert.deepEqual(BCER_BODY.assets, [BCER_SCRIPT_WORDMARK])
  assert.match(BCER_SCRIPT_WORDMARK.notes, /advertisement explicitly naming British Columbia Electric Railway Company, Limited/)
  assert.match(BCER_SCRIPT_WORDMARK.notes, /private period/)
  assert.match(BCER_SCRIPT_WORDMARK.notes, /without claiming exclusive trademark ownership/)
  assert.equal(parent.state, 'source-located')
  assert.equal(parent.hasArtwork, false)
  assert.deepEqual(parent.entries, [])
  assert.deepEqual(parent.collections, [])
  assert.deepEqual(railway.artifacts.map(({ id }) => id), [BCER_HANDBILL.id, BCER_GUIDE.id])
  assert.equal(shared.state, 'raster-held')
  assert.equal(shared.entries.length, 4)
  assert.ok(shared.entries.every(({ owner }) => owner === BCE_IDENTITY_ID))
  assert.ok(!GALLERY_COLLECTIONS.flatMap(entriesOf).some((entry) =>
    entry.id === BCER_HANDBILL.id || entry.asset?.file === BCER_HANDBILL.file), 'the handbill is an artifact, not a logo entry')
  assert.equal(BCER_HANDBILL.date, '1898-09-12')
  assert.equal(BCER_HANDBILL.period, 'Private-company period')
  assert.match(BCER_HANDBILL.note, /does not establish a standardized corporate logo or Crown-period use/)
})

test('six original raster specimens form five designs in two separately attributed collections', () => {
  const railway = collectedEntriesOf(BCER_ID)
  const shared = collectedEntriesOf(BCE_IDENTITY_ID)
  assert.deepEqual(railway.map(({ id }) => id), [BCER_SCRIPT_WORDMARK.id])
  assert.deepEqual(shared.map(({ id }) => id), [
    BCE_SERVICES_EMBLEM.id, BCE_SCRIPT_LOGO.id, BCE_INITIALS_LOGO.id, BCE_RIGHT_INITIALS_LOGO.id
  ])
  const entries = [...railway, ...shared]
  assert.equal(entries.length, 5)
  assert.equal(artworkAssets.length, 6)
  assert.equal(new Set(artworkAssets.map(({ file }) => file)).size, 6)
  const versions = entries.flatMap((entry) => entry.versions ?? [entry.asset])
  assert.equal(versions.filter((asset) => !asset.reconstruction).length, 6)
  assert.equal(versions.filter((asset) => asset.reconstruction).length, 4)
  // The 1957 bus emblem is 57 × 75 pixels, too small to redraw its lettering, so the published crop leads.
  const [transit] = entries.filter(({ id }) => id === BCE_INITIALS_LOGO.id)
  assert.equal(transit.asset.file, BCE_INITIALS_LOGO.file)
  assert.equal(transit.versions, undefined)
  for (const entry of entries.filter((each) => each !== transit)) {
    assert.equal(entry.identity.provenance, 'reconstructed')
    const drawings = entry.versions.filter((asset) => asset.reconstruction)
    assert.equal(drawings.length, 1)
    assert.equal(entry.asset, drawings[0])
    assert.equal(drawings[0].derivedFrom, entry.versions.find((asset) => !asset.reconstruction).id)
    assert.equal(drawings[0].isVector, true)
    for (const asset of entry.versions.filter((asset) => !asset.reconstruction)) {
      assert.equal(asset.isVector, false, asset.id)
      assert.equal(asset.reconstruction, false, asset.id)
    }
  }
  for (const body of artworkBodies) {
    const collection = collectionById(`collected-${body.id}`)
    assert.ok(collection)
    assert.ok(collection.entries.every(({ owner }) => owner === body.id))
  }
})

test('the script-oval reconstruction is the default, with the 1955 and 1952 specimens kept as its sources', () => {
  const entry = findGalleryEntry(BCE_SCRIPT_LOGO.id)
  assert.equal(entry.id, BCE_SCRIPT_LOGO.id, 'the established design URL is stable')
  assert.equal(entry.asset.id, BCE_SCRIPT_RECONSTRUCTION.id)
  assert.equal(entry.asset.reconstruction, true)
  assert.equal(entry.asset.isVector, true)
  assert.equal(entry.asset.supplied, true)
  assert.equal(entry.asset.derivedFrom, BCE_SCRIPT_CLEAN_LOGO.id)
  assert.equal(findGalleryEntry(BCE_SCRIPT_CLEAN_LOGO.id), entry)
  assert.equal(findGalleryEntry(BCE_SCRIPT_RECONSTRUCTION.id), entry)
  assert.deepEqual(entry.versions.map(({ id }) => id), [BCE_SCRIPT_RECONSTRUCTION.id, BCE_SCRIPT_CLEAN_LOGO.id, BCE_SCRIPT_LOGO.id])
  assert.deepEqual(entry.versions.map(({ versionLabel }) => versionLabel), [
    'Vector reconstruction · from the 1955 specimen', '1955 report · cleaner specimen', '1952 report · earlier specimen'
  ])
  const earlier = entry.versions.find(({ id }) => id === BCE_SCRIPT_LOGO.id)
  assert.equal(earlier.file, BCE_SCRIPT_LOGO.file)
  assert.equal(earlier.sourceUrl, BCE_SCRIPT_LOGO.sourceUrl)
  assert.equal(earlier.variantOf, BCE_SCRIPT_CLEAN_LOGO.id)
  assert.equal(BCE_SCRIPT_RECONSTRUCTION.variantOf, BCE_SCRIPT_CLEAN_LOGO.id)
  assert.equal(BCE_SCRIPT_RECONSTRUCTION.sourceFile, BCE_SCRIPT_CLEAN_LOGO.file)
  assert.equal(collectionById(`collected-${BCE_IDENTITY_ID}`).cover, entry.id)
  const svg = readFileSync(new URL(`../../public/${BCE_SCRIPT_RECONSTRUCTION.file}`, import.meta.url), 'utf8')
  assert.doesNotMatch(svg, /<image\b|data:image\//, 'the reconstruction holds no bitmap')
})

test('left- and right-facing initials stay distinct, with the whole guide kept as a download', () => {
  const entries = collectedEntriesOf(BCE_IDENTITY_ID)
  const transit = entries.find(({ id }) => id === BCE_INITIALS_LOGO.id)
  const right = entries.find(({ id }) => id === BCE_RIGHT_INITIALS_LOGO.id)
  assert.notEqual(transit, right)
  assert.equal(right.asset.variantOf, right.id)
  assert.deepEqual(right.versions.map((v) => v.id), [`redrawn-${right.id}`, right.id],
    'the layout keeps its own original and reconstruction')
  assert.equal(transit.asset.file, BCE_INITIALS_LOGO.file)
  assert.match(BCE_RIGHT_INITIALS_LOGO.notes, /right-facing/)
  assert.match(BCE_RIGHT_INITIALS_LOGO.notes, /differs from the left-facing transit insignia/)
  const guide = BCE_INITIALS_LOGO.downloads[0]
  assert.equal(guide.file, BCER_GUIDE.file, 'the dated full guide stays with the emblem cropped from it')
  assert.ok(!artworkAssets.some(({ file }) => file === guide.file), 'the guide cover is not a separate specimen')
  assert.equal(manifest.assets.find(({ file }) => file === `public/${guide.file}`).role, 'supporting-context')
  const earlierSighting = BCE_INITIALS_LOGO.alsoSeen.find(({ date }) => date === '1954-03-01')
  assert.equal(earlierSighting?.source, 'https://localhistory.vpl.ca/link/photos14428')
  assert.match(earlierSighting.label, /Artray 82465/)
  const photograph = manifest.assets.find(({ sourceId }) => sourceId === 'vpl-artray-82465-insignia-1954')
  assert.equal(photograph.role, 'corroborating-sighting')
  assert.deepEqual([photograph.sourceDate.date, photograph.sourceDate.kind], ['1954-03-01', 'photograph-date'])
  assert.ok(!manifest.acceptedSpecimenFiles.includes(photograph.file))
})

test('publication, report, edition and photograph dates remain sightings rather than adoption dates', () => {
  for (const asset of artworkAssets) {
    const [date, kind] = expectedDates.get(asset.id)
    assert.equal(asset.specimenDate, date, asset.id)
    assert.equal(asset.sourceDate, date, asset.id)
    assert.equal(adoptionOf(asset), undefined, asset.id)
    const row = manifest.assets.find(({ file }) => file === `public/${asset.file}`)
    assert.deepEqual([row.sourceDate.date, row.sourceDate.kind], [date, kind], asset.id)
  }
  const expectedLabels = new Map([
    [BCER_SCRIPT_WORDMARK.id, 'Seen 19 November 1915'],
    [BCE_SERVICES_EMBLEM.id, 'Seen 21 March 1946'],
    [BCE_SCRIPT_LOGO.id, 'Seen 27 March 1952 and 24 March 1955'],
    [BCE_INITIALS_LOGO.id, 'Seen 1 March 1954 and 18 October 1957'],
    [BCE_RIGHT_INITIALS_LOGO.id, 'Seen 23 February 1959']
  ])
  for (const entry of artworkBodies.flatMap(({ id }) => collectedEntriesOf(id))) {
    assert.equal(entry.years, expectedLabels.get(entry.id), entry.id)
    assert.equal(entry.identity.applicability.kind, 'dated_specimen')
    assert.match(entry.identity.applicability.note, /not a verified first use or adoption date/)
    assert.doesNotMatch(entry.years, /1897/, 'the establishment inscription does not date the emblem')
  }
  for (const asset of [BCE_SERVICES_EMBLEM, BCE_SCRIPT_LOGO, BCE_SCRIPT_CLEAN_LOGO, BCE_RIGHT_INITIALS_LOGO]) {
    assert.match(asset.dateNote, /not an established publication day or logo adoption date/, asset.id)
    assert.match(asset.dateNote, /reporting year/, asset.id)
  }
  assert.match(BCER_SCRIPT_WORDMARK.dateNote, /newspaper publication date/)
  assert.match(BCE_SERVICES_EMBLEM.notes, /1897.*does not date the emblem/)
  assert.match(BCE_SCRIPT_LOGO.dateNote, /1951 is the reporting year/)
})

test('schema 2 provenance covers every held specimen, download and proof with matching hashes', () => {
  assert.equal(manifest.schemaVersion, 2)
  assert.deepEqual([...manifest.identitySubjectIds].sort(), [BCER_ID, BCE_IDENTITY_ID].sort())
  assert.equal(manifest.assets.length, 21)
  assert.equal(new Set(manifest.assets.map(({ file }) => file)).size, 21)
  assert.deepEqual(manifest.assets.filter(({ role }) => role.startsWith('reconstruction')).map(({ file }) => file).sort(),
    [BCE_SCRIPT_RECONSTRUCTION.file, ...BCE_SCRIPT_RECONSTRUCTION.downloads.map(({ file }) => file)].map((file) => `public/${file}`).sort())
  const publicRows = manifest.assets.filter(({ file }) => file.startsWith('public/'))
  const expectedFiles = heldAssets.flatMap((asset) => [asset.file, ...asset.downloads.map(({ file }) => file)])
  assert.deepEqual(publicRows.map(({ file }) => file).sort(), expectedFiles.map((file) => `public/${file}`).sort())
  assert.deepEqual([...manifest.acceptedSpecimenFiles].sort(), artworkAssets.map(({ file }) => `public/${file}`).sort())
  assert.deepEqual(manifest.assets.filter(({ role }) => role === 'accepted-specimen').map(({ file }) => file).sort(), [...manifest.acceptedSpecimenFiles].sort())
  const files = [...manifest.assets, { ...BCER_HANDBILL, file: `public/${BCER_HANDBILL.file}` }]
  for (const record of files) {
    const data = readFileSync(new URL(`../../${record.file}`, import.meta.url))
    assert.equal(data.length, record.bytes, `${record.file}: byte length`)
    assert.equal(createHash('sha256').update(data).digest('hex'), record.sha256, `${record.file}: SHA-256`)
  }
  for (const body of artworkBodies) for (const asset of body.assets) {
    const row = publicRows.find(({ file }) => file === `public/${asset.file}`)
    assert.equal(row.sha256, asset.sha256)
    assert.equal(row.bytes, asset.bytes)
    assert.equal(row.identitySubjectId, body.id)
    if (!asset.reconstruction) assert.deepEqual([row.width, row.height], [asset.previewWidth, asset.previewHeight])
  }
  assert.equal(manifest.assets.find(({ file }) => file === `public/${BCE_INITIALS_LOGO.file}`).extraction.sourceFile, `public/${BCER_GUIDE.file}`)
})

test('the legal subject navigates to documented 1965 ownership while the visual identity stays nonlegal', () => {
  const railway = identitySubjectById(BCER_ID)
  assert.equal(railway.graphNode, 'bc-electric-railway-company-crown')
  assert.equal(railway.graphYear, 1965)
  const target = governmentIn(railway.graphYear, { includeUndated: false }).nodes.find(({ id }) => id === railway.graphNode)
  assert.equal(target?.identityFacetOf, BCER_ID)
  assert.equal(target?.presence, 'seen')
  assert.ok(!governmentIn(1898, { includeUndated: false }).nodes.some(({ id }) => id === railway.graphNode))
  assert.equal(identitySubjectById(BCE_IDENTITY_ID).graphNode, null)
  assert.equal(BCE_IDENTITY_BODY.kind, 'service-brand')
  assert.equal(BCE_IDENTITY_BODY.graphNode, null)
  assert.equal(BCE_IDENTITY_BODY.current, false)
  const shared = BCER_SUBJECT.relations.find(({ subject }) => subject === BCE_IDENTITY_ID)
  const ownership = BCER_SUBJECT.relations.find(({ subject }) => subject === parentId)
  assert.equal(shared.type, 'shares-identity-with')
  assert.equal(ownership.type, 'owned-by')
  assert.match(ownership.label, /documented 31 March 1965/)
})

test('the automatic collecting queue does not turn an ownership view into a second Railway company', () => {
  const crownView = BCER_SUBJECT.graphNode
  assert.ok(HISTORICAL_BODIES.some(({ id, identityFacetOf }) => id === crownView && identityFacetOf === BCER_ID))
  assert.ok(!collectingFrom(CURRENT_BODIES, HISTORICAL_BODIES).some(({ id }) => id === crownView))
  assert.equal(IDENTITY_COVERAGE.filter(({ id }) => id === BCER_ID).length, 1)
  assert.equal(identitySubjectById(crownView), null)
  assert.equal(identitySubjectById(BCER_ID).graphNode, crownView, 'the single legal subject still reaches its Crown ownership evidence')
})
