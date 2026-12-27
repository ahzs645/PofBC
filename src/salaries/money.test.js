import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatMoney, formatTileMoney, medianMoney } from './money.js'

test('currency preserves published cents, integer formatting and expense recoveries', () => {
  assert.equal(formatMoney(123456.78), '$123,456.78')
  assert.equal(formatMoney(123456), '$123,456')
  assert.equal(formatMoney(123456.7), '$123,456.70')
  assert.equal(formatMoney(-5110.25), '-$5,110.25')
  assert.equal(formatMoney(-443), '-$443')
})

test('missing amounts remain distinct from an explicitly disclosed zero', () => {
  assert.equal(formatMoney(null), '—')
  assert.equal(formatMoney(undefined), '—')
  assert.equal(formatMoney(null, null), null)
  assert.equal(formatMoney(0), '$0')
})

test('position medians retain cents and handle half-cent midpoints explicitly', () => {
  assert.equal(medianMoney([123456.78]), 123456.78)
  assert.equal(medianMoney([100000.25, 100000.75]), 100000.5)
  assert.equal(formatMoney(medianMoney([100000.25, 100000.75])), '$100,000.50')
  assert.equal(medianMoney([1.01, 1.02]), 1.02)
  assert.equal(medianMoney([100000, 120000, 140000]), 120000)
  assert.equal(medianMoney([]), null)
})

test('an amount in a tile is short enough for one, whatever it is, and never rounds to a thousand of its unit', () => {
  for (const [value, said] of [
    [147891.5, '$147,892'], [0, '$0'], [999_999.4, '$999,999'], [999_999.5, '$1.0M'], [3_521_725.5, '$3.5M'],
    [3_988_887, '$4.0M'], [999_949_999, '$999.9M'], [999_950_000, '$1.00B'], [2_920_417_946, '$2.92B'], [147_891_500_000, '$148B'],
    [-443, '-$443'], [-5_110_250, '-$5.1M'], [null, '—'], [undefined, '—']
  ]) assert.equal(formatTileMoney(value), said, String(value))
  for (let value = 9.99; value < 1e12; value *= 3.7) assert.ok(formatTileMoney(value).length <= '$999,999'.length, String(value))
})
