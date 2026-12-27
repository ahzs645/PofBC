// The 27 December 2026 corrections: six compiled groups that carried another employer's or another
// year's pay, replaced by the employers' own filings.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { rowsBeforeCompiledCorrections } from './lib/retired-compiled-rows.mjs'

const root = resolve(import.meta.dirname, '..')
const area = 'research/salaries/compiled-corrections-2026-12-27'
const json = (path) => JSON.parse(readFileSync(resolve(root, path), 'utf8'))
const gzip = (path) => JSON.parse(gunzipSync(readFileSync(resolve(root, path))))
const manifest = json(`${area}/sources.json`)
const index = json('public/salaries/employers/index.json')
const published = (slug, year) => gzip(`public/salaries/employers/${slug}.json.gzip`).filter((row) => index.years[row[4]] === year)
const coverage = (slug, year) => index.employers.find((entry) => entry.slug === slug).coverage[index.years.indexOf(year)]

test('each filing’s rows are pinned and reconcile to its printed totals', () => {
  assert.deepEqual(manifest.sources.map((source) => [source.employerSlug, source.year, source.rowCount]), [
    ['columbia-basin-trust', '2020/21', 44], ['columbia-power', '2019/20', 8], ['innovate-bc', '2023/24', 14],
    ['royal-roads-university', '2020/21', 205], ['camosun-college', '2023/24', 594]])
  for (const source of manifest.sources) {
    const bytes = readFileSync(resolve(root, area, source.file))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), source.dataSha256)
    const rows = JSON.parse(gunzipSync(bytes))
    assert.equal(rows.length, source.rowCount)
    const sums = { remuneration: rows.reduce((sum, row) => sum + row[3], 0), expenses: rows.reduce((sum, row) => sum + (row[4] ?? 0), 0) }
    for (const control of source.validation.printedControls) {
      assert.equal(control.rowSum, sums[control.field])
      assert.equal(control.residual, control.rowSum - control.printedControl)
      assert.ok(Math.abs(control.residual) <= 3 * Math.sqrt(rows.length / 12), `${source.id}: ${control.field} is off by more than rounding`)
    }
    for (const row of rows) assert.ok(row[3] >= 75000 || (source.employerSlug === 'camosun-college' && row[3] === 0 && row[4] === 506), `${source.id}: a row below the threshold`)
  }
})

test('the corrected employer-years show only their own filing, and the nil year shows no one', () => {
  for (const source of manifest.sources) {
    const rows = published(source.employerSlug, source.year)
    assert.equal(rows.length, source.rowCount)
    assert.ok(rows.every((row) => row[5] === source.id))
  }
  assert.equal(published('columbia-power', '2020/21').length, 0)
  const nil = coverage('columbia-power', '2020/21')
  assert.equal(nil.status, 'aggregate-only')
  assert.equal(nil.aggregate.totalEmployeeRemuneration, 0)
  assert.match(nil.notes[0], /reported no employees/)
})

test('the museum’s 2023/24 shows only that year’s filing', () => {
  const rows = published('royal-bc-museum', '2023/24')
  assert.equal(rows.length, 55)
  assert.ok(rows.every((row) => row[5] === 'continuation-crowns-royal-bc-museum-2023-24'))
  assert.equal(coverage('royal-bc-museum', '2023/24').repeatedRows, undefined)
})

test('Community Living BC keeps its own 2020/21 schedule and none of it is shown under Columbia Basin Trust', () => {
  const own = published('community-living-bc', '2020/21').filter((row) => row[5] === 'additional-source-clbc-2020-21-employees')
  assert.equal(own.length, 306)
  const pairs = new Set(own.map((row) => `${row[0]}|${row[2]}`))
  assert.ok(!published('columbia-basin-trust', '2020/21').some((row) => pairs.has(`${row[0]}|${row[2]}`)))
})

test('earlier reviews see the retired rows again, and only those', () => {
  const retired = manifest.retiredPublishedCompiledGroups
  assert.equal(retired.reduce((sum, group) => sum + group.rows, 0), 1097)
  const people = json('public/salaries/people/index.json')
  const at = people.employers.findIndex((entry) => entry[3] === 'columbia-power')
  const live = published('columbia-power', '2019/20').map(([name, position, pay, expenses, year, source, page]) => [name, position, pay, expenses, at, year, source, page])
  const before = rowsBeforeCompiledCorrections(live, people, root)
  assert.equal(before.length, 1097, 'the new schedule is left out and every retired row is back')
  assert.equal(before.filter((row) => row[4] === at).length, 8)
  assert.throws(() => rowsBeforeCompiledCorrections([...live, before.find((row) => row[4] === at)], people, root), /still published/)
})
