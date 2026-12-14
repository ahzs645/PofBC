import { test } from 'node:test'
import assert from 'node:assert/strict'
import { combinePeriods } from './combinedPay.js'

const period = {
  year: 0, start: '2022-01-01', end: '2022-12-31',
  cells: [
    { year: 0, count: 1, total: 100000, sourceIds: ['a', 'us'], bins: [1, 0, 0], realBins: [0, 1, 0] },
    { year: 0, count: 3, total: 550000, sourceIds: ['b'], bins: [0, 2, 1], realBins: [0, 2, 1] }
  ]
}
const row = (pay, source, year = 0) => ['Name', 'Role', pay, null, year, source]
const files = [
  [row(100000, 'a'), row(5000, 'us'), row(10000, 'a', 1), row(null, 'a'), row(70000, 'unrelated')],
  [row(250000, 'b'), row(150000, 'b'), row(150000, 'b')]
]
const pool = (data) => combinePeriods([period], ['one', 'two'], data, ['2022', '2023'], { us: { currency: 'USD' } })

test('pooled percentiles use every eligible payment, including ties and unequal employer sizes', () => {
  const [combined] = pool(files)
  assert.equal(combined.cells.length, 1)
  const [cell] = combined.cells
  assert.equal(cell.count, 4)
  assert.equal(cell.median, 150000)
  assert.equal(cell.mean, 162500)
  assert.equal(cell.p25, 137500)
  assert.equal(cell.p75, 175000)
  assert.deepEqual(cell.bins, [1, 2, 1])
  assert.deepEqual(cell.realBins, [0, 3, 1])
})
test('a stale employer file with different counts or different cents cannot produce a combined figure', () => {
  for (const rows of [[row(100000, 'a'), row(0, 'a')], [row(100000.01, 'a')]]) {
    assert.throws(() => pool([rows, files[1]]), /differ/)
  }
})
