import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import roster from '../../research/police/2026-12-08/rcmp-directory-roster.json' with { type: 'json' }
import {
  POLICE_AS_OF, POLICE_RECORDS, POLICE_COUNTS, POLICE_SOURCES, POLICE_CATEGORIES,
  POLICE_BOUNDARY_REFERENCE, policeRecordById, policeSources, searchPoliceRecords, policeCsv, policeExport
} from './catalogue.js'
import { POLICE_IDENTITY_SUBJECTS, POLICE_RELATED_BODIES } from './integration.js'

test('independent municipal roster matches the sourced 12 departments and 13 municipalities', () => {
  assert.deepEqual(searchPoliceRecords({ category: 'municipal' }).map((r) => r.id).sort(), [
    'abbotsford-police', 'central-saanich-police', 'delta-police', 'nelson-police',
    'new-westminster-police', 'oak-bay-police', 'port-moody-police', 'saanich-police',
    'surrey-police', 'vancouver-police', 'victoria-police', 'west-vancouver-police'
  ])
  assert.equal(POLICE_COUNTS.municipal, 12)
  assert.equal(POLICE_COUNTS.municipalities, 13)
  assert.equal(POLICE_COUNTS.indigenous, 1)
  assert.deepEqual(policeRecordById('victoria-police').municipalities, ['Victoria', 'Esquimalt'])
  assert.ok(policeRecordById('victoria-police').jurisdictionNotes.some((note) => note.includes('West Shore')))
  assert.deepEqual(policeRecordById('delta-police').communities, ['Tsawwassen First Nation Lands'])
})

test('all official RCMP directory rows survive without treating referrals as departments', () => {
  const records = searchPoliceRecords({ category: 'rcmp' })
  assert.equal(records.length, 132)
  assert.deepEqual(records.map((r) => r.directoryName).sort(), roster.entries.map((r) => r.name).sort())
  assert.equal(records.filter((r) => r.status === 'directory-referral').length, 4)
  assert.equal(records.filter((r) => r.directoryReferral).length, 5)
  assert.equal(records.filter((r) => r.homepageServiceListMissing).length, 11)
  for (const record of records) {
    assert.equal(record.exactBoundaryVerified, false, record.id)
    assert.ok(record.relatedServices.some((link) => link.id === 'bc-rcmp'), record.id)
    if (record.status === 'directory-referral') assert.ok(record.relatedServices.some((link) => link.relation === 'Directory referral'), record.id)
    if (record.district) assert.ok(policeSources(record).some((source) => /\/districts\//.test(source.url)), record.id)
  }
  assert.equal(policeRecordById('rcmp-elk-valley').recordKind, 'regional-detachment')
  assert.equal(policeRecordById('rcmp-ahousaht').recordKind, 'satellite-office')
  assert.equal(policeRecordById('rcmp-atlin').jurisdictionKind, 'extent-unverified')
  assert.equal(policeRecordById('rcmp-bowen-island').parentUnitName, 'Sea to Sky RCMP')
})

test('every record, relation and dated event resolves to retained evidence', () => {
  const ids = new Set(POLICE_RECORDS.map((record) => record.id))
  const sourceIds = new Set(POLICE_SOURCES.map((source) => source.id))
  const categories = new Set(POLICE_CATEGORIES.map((category) => category.id))
  assert.equal(ids.size, POLICE_RECORDS.length)
  assert.equal(sourceIds.size, POLICE_SOURCES.length)
  for (const record of POLICE_RECORDS) {
    assert.ok(categories.has(record.category), record.id)
    assert.equal(record.checkedAt, POLICE_AS_OF, record.id)
    assert.ok(record.jurisdictionSummary?.length > 15, record.id)
    assert.ok(record.sources.length, record.id)
    for (const source of record.sources) assert.ok(sourceIds.has(source), `${record.id}: ${source}`)
    for (const relation of record.relatedServices) assert.ok(ids.has(relation.id), `${record.id}: ${relation.id}`)
    for (const event of record.history) {
      assert.ok(/^\d{4}(?:-\d{2})?(?:-\d{2})?$/.test(event.date), `${record.id}: ${event.date}`)
      assert.ok(event.sourceIds.length, `${record.id}: ${event.event}`)
      for (const source of event.sourceIds) assert.ok(record.sources.includes(source), `${record.id}: ${source}`)
    }
  }
  for (const source of POLICE_SOURCES) assert.equal(new URL(source.url).protocol, 'https:', source.id)
})

test('Surrey primary responsibility and planned support end stay distinct', () => {
  const surrey = policeRecordById('surrey-police')
  assert.equal(surrey.category, 'municipal')
  assert.equal(surrey.effectiveFrom, '2024-11-29')
  assert.ok(surrey.jurisdictionNotes.some((note) => note.includes('east of 152 Street')))
  const completion = surrey.history.find((event) => event.date === '2027-03-31')
  assert.equal(completion.planned, true)
  assert.deepEqual(completion.sourceIds, ['surrey-final-phase-2026'])
  assert.ok(policeRecordById('rcmp-maple-ridge'))
  assert.ok(policeRecordById('rcmp-pitt-meadows'))
  assert.equal(policeRecordById('rcmp-ridge-meadows'), null)
})

test('Stl’atl’imx designated reserve IDs retain source repetitions and leading zeros', () => {
  const record = policeRecordById('stlatlimx-tribal-police')
  assert.equal(record.communities.length, 10)
  assert.equal(record.reserveSchedule.length, 10)
  const references = record.reserveSchedule.flatMap((row) => row.reserveNumbers)
  assert.equal(references.length, 79)
  assert.equal(new Set(references).size, 76)
  assert.ok(references.includes('00017'))
  assert.equal(references.filter((id) => id === '08117').length, 2)
  assert.ok(record.jurisdictionNotes.some((note) => note.includes('traditional territory')))
  assert.deepEqual(record.history.find((event) => event.id === 'stlat-service-area-regulation-1999').sourceIds, ['stlatlimx-regulation'])
  assert.equal(record.history.find((event) => event.id === 'stlat-independent-designation-1999').datePrecision, 'year')
})

test('identity adapters preserve existing Transit holdings and exclude individual RCMP offices', () => {
  assert.ok(POLICE_IDENTITY_SUBJECTS.length > 20)
  assert.equal(POLICE_IDENTITY_SUBJECTS.some((subject) => subject.id === 'metro-vancouver-transit-police'), false)
  assert.equal(POLICE_RELATED_BODIES.some((body) => body.id === 'metro-vancouver-transit-police'), false)
  for (const subject of POLICE_IDENTITY_SUBJECTS) assert.notEqual(policeRecordById(subject.policeService).category, 'rcmp')
  assert.equal(policeRecordById('metro-vancouver-transit-police').artwork.galleryCollection, 'collected-metro-vancouver-transit-police')
  assert.equal(policeRecordById('sub-independent-investigations-office').identitySubject, undefined)
  assert.equal(policeRecordById('sub-independent-investigations-office').artwork.galleryCollection, 'collected-sub-independent-investigations-office')
  assert.equal(POLICE_COUNTS.artworkLinked, 11)
})

test('search finds ordinary spellings, local areas, and historic names without regex interpretation', () => {
  assert.ok(searchPoliceRecords({ query: 'Stlatlimx' }).some((record) => record.id === 'stlatlimx-tribal-police'))
  assert.ok(searchPoliceRecords({ query: 'Prince George', category: 'rcmp' }).some((record) => record.id === 'rcmp-prince-george'))
  assert.ok(searchPoliceRecords({ query: 'Katzie' }).some((record) => record.id === 'rcmp-pitt-meadows'))
  assert.ok(searchPoliceRecords({ query: 'Matsqui', category: 'historical' }).some((record) => record.id === 'police-matsqui-historical'))
  assert.deepEqual(searchPoliceRecords({ query: '.* [not a query]' }), [])
  assert.equal(searchPoliceRecords().length, POLICE_RECORDS.length)
})

test('filtered JSON and CSV exports keep provenance and escape spreadsheet content', () => {
  const records = searchPoliceRecords({ category: 'municipal' })
  const exported = policeExport(records)
  assert.equal(exported.records.length, 12)
  assert.equal(exported.asOf, POLICE_AS_OF)
  assert.ok(exported.scopeNotes.length)
  assert.ok(exported.records.every((record) => record.sources.every((id) => exported.sources.some((source) => source.id === id))))
  assert.equal(exported.sources.some((source) => source.id === 'rcmp-directory'), false)
  const csv = policeCsv([{ ...records[0], name: '=HYPERLINK("test")', jurisdictionSummary: 'Comma, quote " and\nnewline' }])
  assert.ok(csv.includes('"\'=HYPERLINK(""test"")"'))
  assert.ok(csv.includes('"Comma, quote "" and\nnewline"'))
  assert.ok(csv.includes('https://'))
})

test('boundary references remain explicitly unverified and contain no redistributed geometry', () => {
  assert.equal(POLICE_BOUNDARY_REFERENCE.geometryIncluded, false)
  assert.ok(POLICE_BOUNDARY_REFERENCE.notes.some((note) => note.includes('Access Only')))
  assert.ok(POLICE_BOUNDARY_REFERENCE.notes.some((note) => note.includes('Surrey') && note.includes('Ridge Meadows')))
  assert.equal(POLICE_RECORDS.some((record) => record.geometry), false)
})

test('view is lazy-loaded, navigable and clears its URL state when changing views', () => {
  const app = readFileSync(new URL('../site/App.jsx', import.meta.url), 'utf8')
  const menu = readFileSync(new URL('../site/ViewSwitcher.jsx', import.meta.url), 'utf8')
  const loaders = readFileSync(new URL('../site/viewLoaders.js', import.meta.url), 'utf8')
  assert.match(app, /const PoliceView = lazyView\('police', 'PoliceView'\)/)
  assert.match(app, /<PoliceView key=\{visit\}/)
  const cleanup = app.split('\n').find((line) => line.includes('url.searchParams.delete(key)'))
  for (const key of ['police', 'police-query', 'police-category', 'police-mode', 'police-family', 'police-event', 'police-change', 'police-status']) assert.ok(cleanup.includes(`'${key}'`), `View cleanup omits ${key}`)
  assert.match(menu, /id: 'police', label: 'Police Services'/)
  assert.match(loaders, /police: \(\) => import\('\.\.\/police\/PoliceView\.jsx'\)/)
})
