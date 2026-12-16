import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { ALL_COLLECTED_BODIES } from '../gallery/collectedBodies.js'
import { ARTWORK_LABELS, POLICE_LOGOS, artworkKind, logoForRecord, reconstructionFor } from './artwork.js'
import { POLICE_RECORDS, policeRecordById, searchPoliceRecords, policeCsv } from './catalogue.js'
import { areaById, areasForRecord, SERVICE_AREAS } from './serviceAreas.js'
import links from './data/municipalLinks.json' with { type: 'json' }
import sources from './data/municipalSources.json' with { type: 'json' }

const file = (path) => readFileSync(new URL('../../public/' + path, import.meta.url))

test('directory previews match sourced gallery files and native vectors contain paths', () => {
  for (const [id, preview] of POLICE_LOGOS) {
    const { assets } = ALL_COLLECTED_BODIES.find((body) => body.id === id)
    const original = assets.find((asset) => asset.file === preview.file)
    assert.equal(original.sourcePage, preview.sourcePage, id)
    assert.equal(original.isVector, preview.isVector, id)
    assert.equal(policeRecordById(id).artwork.galleryCollection, 'collected-' + id)
    for (const asset of assets) {
      const bytes = file(asset.file)
      assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.id)
      if (!asset.isVector) continue
      assert.match(bytes.toString(), /<path\b/, asset.id)
      assert.doesNotMatch(bytes.toString(), /<(?:image|script|text|foreignObject)\b|data:image|\sonload=/i, asset.id)
    }
  }
})

test('artwork filters partition the directory and do not credit parent or heraldic artwork as local logos', () => {
  const expected = { vector: 7, raster: 10, heraldry: 1, shared: 132, lead: 2, missing: 31 }
  for (const [art, count] of Object.entries(expected)) {
    const records = searchPoliceRecords({ art })
    assert.equal(records.length, count, art)
    assert.ok(policeCsv(records).includes(ARTWORK_LABELS[art]))
  }
  assert.equal(searchPoliceRecords({ category: 'municipal', art: 'vector' }).length, 4)
  assert.equal(artworkKind(policeRecordById('delta-police')), 'heraldry')
  for (const entry of POLICE_RECORDS) {
    if (entry.category === 'rcmp') assert.equal(logoForRecord(entry), POLICE_LOGOS.get('bc-rcmp'))
    if (entry.status === 'historical') assert.equal(logoForRecord(entry), undefined)
  }
  assert.equal(searchPoliceRecords({ query: 'AbbyPD' })[0].id, 'abbotsford-police')
  assert.equal(searchPoliceRecords({ query: 'UBC' })[0].id, 'rcmp-university')
})

test('the accessible selectors and two open map layers cover the same administrative areas', () => {
  for (const [layer, count] of [['municipalities', 161], ['reserves', 76]]) {
    const { metadata, features } = JSON.parse(file('police-geography/' + layer + '.geojson'))
    assert.match(metadata.licence, /Open Government Licence/)
    assert.equal(features.length, count)
    const options = SERVICE_AREAS.filter((area) => area.layer === layer)
    assert.deepEqual(features.map((f) => f.properties.id), options.map((area) => area.id))
    for (const { geometry, properties } of features) {
      assert.equal(areaById.get(properties.id).name, properties.name)
      assert.match(geometry.type, /^(Multi)?Polygon$/)
      assert.equal(properties.labelPoint.length, 2)
      assert.ok(properties.labelPoint.every(Number.isFinite))
    }
  }
})

test('a municipality needs an exact published place or a separate municipal source', () => {
  const towns = SERVICE_AREAS.filter((area) => area.layer === 'municipalities')
  const linked = towns.filter((area) => area.record)
  assert.equal(linked.length, 156)
  assert.equal(linked.filter((area) => area.record.category === 'municipal').length, 13)
  assert.equal(linked.length, Object.keys(links).length + Object.keys(sources).length)
  for (const { id, record, evidence, source } of linked) {
    assert.equal(record.status, 'current', id)
    if (source) {
      assert.equal(evidence, undefined)
      assert.equal(new URL(source.url).protocol, 'https:')
      assert.ok(source.note, id)
    } else assert.ok([...record.communities, ...record.municipalities].includes(evidence), id)
  }
  assert.equal(areaById.get('m-119').record.id, 'surrey-police')
  assert.equal(areaById.get('m-260').record.id, 'victoria-police')
  assert.equal(areaById.get('m-112').record.id, 'rcmp-maple-ridge')
  assert.equal(areaById.get('m-115').record.id, 'rcmp-pitt-meadows')
  assert.equal(areaById.get('m-107').record, null)
})

test('shared scheduled reserves retain all references and five-digit identifiers', () => {
  const areas = areasForRecord('stlatlimx-tribal-police')
  const schedule = policeRecordById('stlatlimx-tribal-police').reserveSchedule
  assert.deepEqual(new Set(areas.map((a) => a.number)), new Set(schedule.flatMap((c) => c.reserveNumbers)))
  assert.equal(areas.flatMap((a) => a.communities).length, 79)
  assert.equal(areaById.get('r-08117').communities.length, 2)
  assert.equal(areaById.get('r-00017').number, '00017')
})

test('police reconstructions correspond to gallery downloads while Delta stays heraldic', () => {
  const drawings = POLICE_RECORDS.filter(reconstructionFor)
  assert.equal(drawings.length, 11)
  assert.deepEqual(searchPoliceRecords({ art: 'reconstruction' }), drawings)
  for (const record of drawings) {
    const path = reconstructionFor(record)
    const svg = file(path).toString()
    assert.match(svg, /<path\b/)
    assert.doesNotMatch(svg, /<(?:image|script|text|foreignObject)\b|data:image/i)
    if (record.id === 'delta-police') {
      assert.equal(artworkKind(record), 'heraldry')
      continue
    }
    const original = logoForRecord(record)
    const body = ALL_COLLECTED_BODIES.find((item) => item.id === record.id)
    const drawing = body.assets.find((item) => item.file === path)
    assert.equal(drawing.derivedFrom, original.id)
    assert.ok(drawing.reconstruction)
  }
  const cover = file('identity-collected/police/port-moody-plan.svg').toString()
  assert.match(cover, /<radialGradient/)
  assert.doesNotMatch(cover, /<image|data:image/i)
})
