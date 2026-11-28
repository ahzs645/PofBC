// Every book folder is checked as the site reads it (records.js finds the same folders with Vite).
// A new book that breaks a rule fails here, with the rule in words.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  RASTER, SURFACES, compareRecords, facetOptions, groupRecords, matchesFilters, matchesQuery, modelBindingOf,
  normaliseRecord, proportionsOf, recordProblems, seriesMembers, surfacesOf, thumbFileOf, wrapRegions, yearIn
} from './catalogue.js'

const BOOKS = fileURLToPath(new URL('./books/', import.meta.url))
const folders = readdirSync(BOOKS, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
const inBook = (id, file) => `${BOOKS}${id}/${file}`
const records = folders
  .filter((id) => existsSync(inBook(id, 'book.json')))
  .map((id) => normaliseRecord(id, JSON.parse(readFileSync(inBook(id, 'book.json'), 'utf8'))))

test('every book folder holds a book.json', () => {
  assert.ok(records.length > 0)
  for (const id of folders) assert.ok(existsSync(inBook(id, 'book.json')), `books/${id} has no book.json`)
})

test('every record can be shown', () => {
  for (const record of records) assert.deepEqual(recordProblems(record), [], `books/${record.id}/book.json`)
})

test('every file a record names is in its folder; vector artwork holds no bitmap', () => {
  for (const record of records) {
    const files = [...Object.values(record.surfaces).map((surface) => surface.file), record.wrap?.file].filter(Boolean)
    for (const file of files) {
      assert.ok(existsSync(inBook(record.id, file)), `books/${record.id}: ${file} is missing`)
      if (file.endsWith('.svg')) assert.doesNotMatch(readFileSync(inBook(record.id, file), 'utf8'), /<image\b/, `books/${record.id}/${file} embeds a bitmap`)
    }
  }
})

test('every photographed or scanned surface has its small copy (npm run build:publication-thumbs)', () => {
  for (const record of records) {
    const surfaces = surfacesOf(record)
    for (const name of SURFACES) {
      const file = surfaces[name].file
      if (file && RASTER.test(file)) assert.ok(existsSync(inBook(record.id, thumbFileOf(name))), `books/${record.id}: ${thumbFileOf(name)} has not been made`)
    }
  }
})

test('vector artwork matches its record’s proportions', () => {
  const box = (id, file) => readFileSync(inBook(id, file), 'utf8').match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/)?.slice(1).map(Number)
  const near = (a, b) => Math.abs(a / b - 1) < 0.02
  for (const record of records) {
    const { width, height, thickness } = record.size
    for (const [name, surface] of Object.entries(record.surfaces)) {
      if (!surface.file?.endsWith('.svg') || surface.crop) continue
      const [w, h] = box(record.id, surface.file)
      const [across, along] = name === 'spine' ? [thickness, height] : [width, height]
      const ratio = surface.orientation === 'horizontal' ? h / w : w / h
      assert.ok(near(ratio, across / along), `books/${record.id}/${surface.file} is ${ratio.toFixed(3)} wide for its height; the record says ${(across / along).toFixed(3)}`)
    }
    if (record.wrap?.file?.endsWith('.svg') && !record.wrap.crop) {
      const [w, h] = box(record.id, record.wrap.file)
      assert.ok(near(w / h, (width * 2 + thickness) / height), `books/${record.id}/${record.wrap.file} does not match the record's size`)
    }
  }
})

test('every series number is used once', () => {
  const seen = new Map()
  for (const record of records.filter((r) => r.series?.number)) {
    const key = `${record.series.id}#${record.series.number}`
    assert.ok(!seen.has(key), `${record.id} and ${seen.get(key)} are both ${key}`)
    seen.set(key, record.id)
  }
})

// The rules themselves, on made-up records.
const made = (id, extra = {}) => normaliseRecord(id, {
  title: id, sources: [{ label: 'x', href: 'https://example.org' }],
  size: { width: 100, height: 200, thickness: 10, unit: 'mm', measure: 'estimated' }, ...extra
})

test('proportions are relative to the height', () => {
  assert.deepEqual(proportionsOf(made('a')), { width: 0.5, height: 1, thickness: 0.05 })
})

test('a year is read from the date as written when none is given', () => {
  assert.equal(yearIn('c. 1976'), 1976)
  assert.equal(yearIn('1985–86'), 1985)
  assert.equal(yearIn('Undated'), null)
  assert.equal(made('a', { when: 'c. 1976' }).year, 1976)
})

test('a surface without its own file is cut from the wrap, or generated and says so', () => {
  const fromWrap = surfacesOf(made('a', { wrap: { file: 'wrap.jpg', evidence: 'scan', crop: { x: 1, y: 2, w: 3, h: 4 } } }))
  assert.equal(fromWrap.spine.from, 'wrap')
  assert.equal(fromWrap.spine.evidence, 'scan')
  assert.deepEqual(fromWrap.spine.crop, { x: 1, y: 2, w: 3, h: 4 })
  const bare = surfacesOf(made('b', { surfaces: { front: { file: 'front.webp', evidence: 'photograph' } } }))
  assert.equal(bare.front.from, 'file')
  assert.equal(bare.spine.evidence, 'generated')
  assert.equal(bare.back.evidence, 'missing')
  const regions = wrapRegions(made('c'))
  assert.equal(regions.back.x, 0)
  assert.ok(Math.abs(regions.front.x + regions.front.w - 1) < 1e-9)
})

test('a binding the 3D view cannot build yet is shown as a paperback block', () => {
  const binder = made('a', { binding: 'ring-binder' })
  assert.equal(modelBindingOf(binder), 'paperback')
  assert.deepEqual(recordProblems(binder), [])
  assert.ok(recordProblems(made('b', { binding: 'scroll' })).some((problem) => problem.includes('scroll')))
})

test('a misspelt field is reported rather than ignored', () => {
  assert.ok(recordProblems(made('a', { pagecount: 12 })).includes('unknown field pagecount'))
})

test('search needs every word, in any field', () => {
  const record = made('a', { title: 'Wilderness Survival', issuers: [{ name: 'Forest Service', relationship: 'published-by' }], when: 'c. 1976' })
  assert.ok(matchesQuery(record, 'forest 1976'))
  assert.ok(matchesQuery(record, '  '))
  assert.ok(!matchesQuery(record, 'forest hydro'))
})

test('filters, facets, grouping and series work over a collection', () => {
  const series = { id: 'annual', title: 'Annual Report' }
  const all = [
    made('report-1977', { kind: 'Annual report', year: 1977, series: { ...series, number: 2 } }),
    made('report-1976', { kind: 'Annual report', year: 1976, series: { ...series, number: 1 } }),
    made('handbook', { kind: 'Handbook', year: 1976 }),
    made('undated', { kind: 'Handbook' })
  ].sort(compareRecords)
  assert.deepEqual(all.map((r) => r.id), ['handbook', 'report-1976', 'report-1977', 'undated'])
  assert.deepEqual(all.filter((r) => matchesFilters(r, { kind: 'Handbook' })).map((r) => r.id), ['handbook', 'undated'])
  assert.deepEqual(facetOptions(all).map((f) => f.key), ['kind', 'decade'])
  assert.deepEqual(groupRecords(all, 'series').map((g) => [g.title, g.records.length]), [['Annual Report', 2], ['Single publications', 2]])
  assert.deepEqual(groupRecords(all, 'decade').map((g) => g.title), ['1970s', 'Undated'])
  assert.deepEqual(seriesMembers(all[1], all).map((r) => r.id), ['report-1976', 'report-1977'])
  assert.deepEqual(seriesMembers(all[0], all), [])
})
