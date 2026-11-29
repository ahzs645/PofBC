import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import {
  BCER_ID, BCE_IDENTITY_ID, BCER_BODY, BCER_SUBJECT, BCER_HANDBILL, BCER_GUIDE,
  BCE_IDENTITY_BODY, BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO
} from './bcElectricRailway.js'
import { identitySubjectById, searchIdentitySubjects } from './identityCoverage.js'
import { adoptionOf, collectedEntriesOf } from './collectedCollections.js'
import { GALLERY_COLLECTIONS, entriesOf } from './collections.js'
import { governmentIn } from '../government/snapshot.js'

const parentId = 'bc-electric-company-crown'
const manifest = JSON.parse(readFileSync(new URL('../../research/identity/bc-electric-railway-2026-11-29/assets-manifest.json', import.meta.url), 'utf8'))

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

test('artifacts and a shared identity do not fill either legal company’s artwork gap', () => {
  const railway = identitySubjectById(BCER_ID)
  const parent = identitySubjectById(parentId)
  const shared = identitySubjectById(BCE_IDENTITY_ID)
  assert.equal(railway.state, 'shared-identity')
  assert.equal(parent.state, 'source-located')
  for (const subject of [railway, parent]) {
    assert.equal(subject.hasArtwork, false, subject.id)
    assert.deepEqual(subject.entries, [], subject.id)
    assert.deepEqual(subject.collections, [], subject.id)
  }
  assert.deepEqual(BCER_BODY.assets, [])
  assert.deepEqual(railway.artifacts.map(({ id }) => id), [BCER_HANDBILL.id, BCER_GUIDE.id])
  assert.equal(shared.state, 'raster-held')
  assert.equal(shared.entries.length, 2)
  assert.ok(shared.entries.every(({ owner }) => owner === BCE_IDENTITY_ID))
  assert.ok(!GALLERY_COLLECTIONS.flatMap(entriesOf).some((entry) =>
    entry.id === BCER_HANDBILL.id || entry.asset?.file === BCER_HANDBILL.file), 'the handbill is an artifact, not a logo entry')
  assert.equal(BCER_HANDBILL.date, '1898-09-12')
  assert.equal(BCER_HANDBILL.period, 'Private-company period')
  assert.match(BCER_HANDBILL.note, /does not establish a standardized corporate logo or Crown-period use/)
})

test('the script and initials designs stay distinct, with the tiny detail kept as a download', () => {
  const entries = collectedEntriesOf(BCE_IDENTITY_ID)
  assert.deepEqual(entries.map(({ id }) => id), [BCE_SCRIPT_LOGO.id, BCE_INITIALS_LOGO.id])
  assert.equal(new Set(entries.map(({ asset }) => asset.file)).size, 2)
  for (const entry of entries) {
    assert.equal(entry.owner, BCE_IDENTITY_ID)
    assert.equal(entry.asset.isVector, false)
    assert.equal(entry.asset.reconstruction, false)
    assert.equal(entry.identity.provenance, 'published_raster')
    assert.equal(entry.asset.variantOf, undefined)
    assert.equal(entry.versions, undefined, 'two different layouts must not become versions of one design')
  }
  assert.equal(entries[1].asset.file, BCER_GUIDE.file, 'the dated full guide is the principal specimen')
  const detail = BCE_INITIALS_LOGO.downloads[0]
  assert.ok(!entries.some(({ asset }) => asset.file === detail.file), 'the 57 × 75 crop is not a third design')
  assert.equal(manifest.assets.find(({ file }) => file === `public/${detail.file}`).role, 'supporting-detail')
})

test('1952 report and 1957 edition dates remain sightings rather than adoption dates', () => {
  const expected = new Map([[BCE_SCRIPT_LOGO.id, '1952-03-27'], [BCE_INITIALS_LOGO.id, '1957-10-18']])
  for (const entry of collectedEntriesOf(BCE_IDENTITY_ID)) {
    const date = expected.get(entry.id)
    assert.equal(entry.asset.specimenDate, date)
    assert.equal(entry.asset.sourceDate, date)
    assert.equal(adoptionOf(entry.asset), undefined)
    assert.equal(entry.years, `Seen ${date}`)
    assert.equal(entry.identity.applicability.kind, 'dated_specimen')
    assert.match(entry.identity.applicability.note, /not a verified first use or adoption date/)
  }
  assert.match(BCE_SCRIPT_LOGO.dateNote, /1951 is the reporting year/)
  assert.match(BCE_SCRIPT_LOGO.dateNote, /not an established publication day or logo adoption date/)
  assert.match(BCE_SCRIPT_LOGO.notes, /27 March 1952; 1951 is the reporting year/)
  const sourceDates = manifest.assets.filter(({ role }) => role === 'accepted-specimen').map(({ sourceDate }) => [sourceDate.date, sourceDate.kind])
  assert.deepEqual(sourceDates, [['1952-03-27', 'report-date'], ['1957-10-18', 'edition-date']])
})

test('held public originals and downloads agree with their provenance hashes', () => {
  const publicRows = manifest.assets.filter(({ file }) => file.startsWith('public/'))
  const expectedFiles = [BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO].flatMap((asset) => [asset.file, ...asset.downloads.map(({ file }) => file)])
  assert.deepEqual(publicRows.map(({ file }) => file).sort(), expectedFiles.map((file) => `public/${file}`).sort())
  assert.deepEqual(manifest.acceptedSpecimenFiles, [BCE_SCRIPT_LOGO.file, BCE_INITIALS_LOGO.file].map((file) => `public/${file}`))
  assert.equal(manifest.identitySubjectId, BCE_IDENTITY_ID)
  const files = [...publicRows, { ...BCER_HANDBILL, file: `public/${BCER_HANDBILL.file}` }]
  for (const record of files) {
    const data = readFileSync(new URL(`../../${record.file}`, import.meta.url))
    assert.equal(data.length, record.bytes, `${record.file}: byte length`)
    assert.equal(createHash('sha256').update(data).digest('hex'), record.sha256, `${record.file}: SHA-256`)
  }
  for (const asset of [BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO]) {
    const row = publicRows.find(({ file }) => file === `public/${asset.file}`)
    assert.equal(row.sha256, asset.sha256)
    assert.equal(row.bytes, asset.bytes)
    assert.equal(row.identitySubjectId, BCE_IDENTITY_ID)
  }
  assert.equal(BCER_GUIDE.sha256, BCE_INITIALS_LOGO.sha256)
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
