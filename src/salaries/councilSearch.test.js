import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { councilSearch, councilYearFromRange, matchesCouncilPlace } from './councilSearch.js'

const data = JSON.parse(readFileSync(new URL('../../public/salaries/council-pay.json', import.meta.url)))

test('council search recognizes towns, role aliases and exact town priority', () => {
  const { places } = councilSearch(data, 'Vancouver')
  assert.equal(places[0].name, 'Vancouver')
  assert.ok(places.some(({ name }) => name === 'West Vancouver'))
  assert.ok(matchesCouncilPlace('City of Vancouver', places[0]))
  assert.ok(!matchesCouncilPlace('Vancouver mayor', places[0]))
  assert.equal(councilSearch(data, 'alert BAY').places[0].name, 'Alert Bay')
  assert.deepEqual(councilSearch(data, 'councilor burnaby'), councilSearch(data, 'Burnaby councillors'))
  assert.equal(councilSearch(data, 'council pay').places.length, councilSearch(data, '').places.length)
  assert.ok(councilSearch(data, 'ma').places.length < 50)
})

test('names only match actual payments and cannot bridge unrelated offices or years', () => {
  const result = councilSearch(data, 'k sim mayor 2025')
  assert.equal(result.observations.length, 0)
  assert.equal(result.payments.length, 1)
  assert.equal(result.payments[0].name, 'Sim, K.')
  assert.equal(councilSearch(data, 'Sim, K. councillor 2025').places.length, 0)
  assert.equal(councilSearch(data, 'Sim, K. 2025', { municipality: 'Burnaby' }).places.length, 0)
  assert.equal(councilSearch(data, 'Sim, K.', { year: '2023..2024' }).payments.length, 2)
})

test('only calendar periods intersect a council search', () => {
  const years = ['2022/23', '2023', '2023/24', '2024', '2024/25']
  assert.equal(councilYearFromRange(years, null), null)
  assert.equal(councilYearFromRange(years, [0, 3]), '2023..2024')
  assert.equal(councilYearFromRange(years, [2, 4]), '2024')
  const fiscal = councilYearFromRange(years, [2, 2])
  assert.equal(councilSearch(data, 'Vancouver', { year: fiscal }).places.length, 0)
  assert.ok(councilSearch(data, 'Vancouver', { year: '2023' }).places.every((place) => place.first === 2023 && place.last === 2023))
})
