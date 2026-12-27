import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { compiledRepeats, countedRows } from './repeats.js'
import { titleKey, titleRecords } from './positions.js'
import { SALARY_INDEX } from '../government/salaryIndex.js'

const sources = { report: { sourceKind: 'official-pdf', scope: 'employee-remuneration' }, copy: { sourceKind: 'compiled' } }
const official = (name, pay, position = null, year = 0) => [name, position, pay, 0, year, 'report', 1]
const compiled = (name, pay, position = null, year = 0) => [name, position, pay, 0, year, 'copy', null]

test('a compiled copy counts once with the report, however the name is written', () => {
  for (const [printed, copied, copiedPay] of [
    ['Lee, Jane', 'Lee, Jane', 100000], ['Lee, Jane', 'Jane Lee', 100000], ['Lee, J.', 'Lee, Jane', 100000],
    ['Chan, Wee-Shian', 'Chan, W ee0Shian', 100000], ['Ionescu, Diana', 'lonescu, Diana', 100000], ['Lee, Jane', 'Lee, Jane', 100000.4]
  ]) {
    const rows = [official(printed, 100000), compiled(copied, copiedPay)]
    assert.deepEqual(countedRows(rows, sources), [rows[0]], `${printed} / ${copied}`)
    assert.deepEqual(countedRows([rows[1], rows[0]], sources), [rows[0]], 'in either order')
  }
})

test('one person with two different amounts is counted from the report', () => {
  const rows = [official('Lee, Jane', 100000), compiled('Lee, Jane', 90000)]
  assert.deepEqual(countedRows(rows, sources), [rows[0]])
})

test('records without a counterpart in the same year stay counted', () => {
  const board = compiled('Wong, Alex', 21250, 'Director · Board of Directors')
  const rows = [official('Lee, Jane', 100000), compiled('Lee, Jane', 100000), board]
  assert.deepEqual(countedRows(rows, sources), [rows[0], board])
  const otherYear = [official('Lee, Jane', 100000), compiled('Lee, Jane', 100000, null, 1)]
  assert.equal(countedRows(otherYear, sources), otherYear)
  const compiledOnly = [compiled('Lee, Jane', 100000), compiled('Lee, Jane', 100000)]
  assert.equal(countedRows(compiledOnly, sources), compiledOnly)
})

test('each official row accounts for one copy, and official rows are never left out', () => {
  const rows = [official('Lee, Jane', 100000), official('Lee, Jane', 100000), compiled('Lee, Jane', 100000), compiled('Lee, Jane', 100000), compiled('Lee, Jane', 100000)]
  assert.equal(compiledRepeats(rows, sources).size, 2)
  assert.equal(countedRows(rows, sources).length, 3)
  const strangers = [official('Lee, Jane', 100000), compiled('Fraser, Quinn', 100000)]
  assert.equal(countedRows(strangers, sources).length, 2, 'equal pay alone does not make one person')
})

test('a compiled title is kept where the report does not print it', () => {
  const analyst = titleKey('Analyst')
  const untitled = [official('Lee, Jane', 100000), compiled('Lee, Jane', 100000, 'Analyst')]
  assert.deepEqual(titleRecords(untitled, analyst, sources), [untitled[1]])
  const titled = [official('Lee, J', 100000, 'Analyst'), compiled('Lee, Jane', 100000, 'Analyst')]
  assert.deepEqual(titleRecords(titled, analyst, sources), [titled[0]])
})

const read = (path) => readFileSync(new URL(`../../public/salaries/${path}`, import.meta.url))
const unpack = (path) => JSON.parse(gunzipSync(read(path)))
const index = JSON.parse(read('employers/index.json'))

test('published counts and totals hold each payment once, and both copies stay in the exports', () => {
  const at = index.years.indexOf('2020/21')
  const entry = index.employers.find(({ slug }) => slug === 'community-living-bc')
  const rows = unpack('employers/community-living-bc.json.gzip').filter((row) => row[4] === at)
  assert.equal(rows.length, 612)
  assert.equal(entry.counts[at], 306)
  assert.equal(entry.coverage[at].repeatedRows, 306)
  const total = SALARY_INDEX[entry.body]['2020-21']
  assert.equal(total.count, 306)
  assert.equal(total.total, countedRows(rows, index.sources).reduce((sum, row) => sum + row[2], 0))
})

test('a title page and the position index count the same records', () => {
  const slug = 'vancouver-school-district'
  const employer = index.employers.findIndex((entry) => entry.slug === slug)
  const rows = unpack(`employers/${slug}.json.gzip`)
  const scopes = unpack('position-scopes.json.gzip')
  for (const [key, all] of Object.entries(scopes).filter(([, cells]) => cells.some((cell) => cell[0] === employer && cell[2] >= 40)).slice(0, 12)) {
    const cells = all.filter((cell) => cell[0] === employer)
    const found = titleRecords(rows, key, index.sources)
    for (const [, year, count] of cells) assert.equal(found.filter((row) => row[4] === year).length, count, `${key}, ${index.years[year]}`)
  }
})
