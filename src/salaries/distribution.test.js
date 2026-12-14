import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { binCounts, consecutive, distribution, edges, percentile, sharedPeriods, valueOf } from './distribution.js'
import { MIN_EMPLOYER_RECORDS } from './employerStats.js'
import { BC_CPI, CPI_LATEST, inPeriodDollars } from './inflation.js'

test('percentiles interpolate between observations and bins include lower edges and both tails', () => {
  assert.equal(percentile([], 50), null)
  assert.equal(percentile([2, 4, 10, 16], 25), 3.5)
  assert.equal(percentile([2, 4, 10, 16], 75), 11.5)
  assert.equal(percentile([3], 90), 3)
  assert.deepEqual(binCounts([-10, 74999.99, ...edges, 999999]), [2, 1, 1, 1, 1, 1, 1, 1, 2])
})

test('inflation changes band membership and weights school fiscal years by month', () => {
  const start = '2021-07-01'
  const end = '2022-06-30'
  const adjusted = 90000 * BC_CPI[CPI_LATEST] / ((BC_CPI[2021] + BC_CPI[2022]) / 2)
  assert.ok(Math.abs(inPeriodDollars(90000, '2021/22', start, end) - adjusted) < 1e-8)
  assert.notEqual(inPeriodDollars(90000, '2021/22', '2021-04-01', '2022-03-31'), adjusted)
  const cell = { ...distribution([90000], '2021/22', start, end), start, end, year: 0 }
  assert.equal(cell.bins[1], 1)
  assert.equal(cell.realBins[1], 0)
  assert.ok(Math.abs(valueOf(cell, 'p10', ['2021/22'], true) - adjusted) < 1e-8)
})

test('matching labels with different dates cannot enter a comparison', () => {
  const april = { year: 0, start: '2023-04-01', end: '2024-03-31' }
  const july = { year: 0, start: '2023-07-01', end: '2024-06-30' }
  const later = { year: 2, start: '2024-04-01', end: '2025-03-31' }
  assert.deepEqual(sharedPeriods([[april], [july]]), [])
  assert.deepEqual(sharedPeriods([[april, later], [july, later], [later]]), [{ ...later, cells: [later, later, later] }])
  assert.deepEqual(sharedPeriods([]), [])
  assert.equal(consecutive(april, later), true)
  assert.equal(consecutive(july, later), false)
})

test('published distributions conserve every eligible record and omit small samples', () => {
  const raw = readFileSync(new URL('../../public/salaries/employer-stats.json.gzip', import.meta.url))
  const { employers } = JSON.parse(gunzipSync(raw))
  for (const cell of Object.values(employers).flat()) {
    assert.equal(Boolean(cell.bins), cell.count >= MIN_EMPLOYER_RECORDS)
    if (cell.bins) {
      for (const bins of [cell.bins, cell.realBins]) {
        assert.equal(bins.length, edges.length + 1)
        assert.equal(bins.reduce((n, v) => n + v, 0), cell.count)
      }
      const pay = [cell.p10, cell.p25, cell.median, cell.p75, cell.p90, cell.max]
      assert.deepEqual(pay, [...pay].sort((a, b) => a - b))
    }
  }
})
