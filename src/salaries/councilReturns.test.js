import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { councilRatesLink, councilReturnLink, councilReturns } from './councilReturns.js'
import directory from './councilReturns.generated.json' with { type: 'json' }
import { employerCategoryFor, readSalaryPlace, salaryPlaceUrl } from './viewState.js'
import { hasCouncilEmployer } from './municipalProfiles.js'

const payFile = (file) => new URL('../../public/salaries/' + file, import.meta.url)
const read = (file) => JSON.parse(readFileSync(payFile(file), 'utf8'))
const rowsFor = (slug) => JSON.parse(gunzipSync(readFileSync(payFile('employers/' + slug + '.json.gzip'))))
const address = (link) => '?' + new URLSearchParams(link)
const city = 'city-of-prince-george'
const elected = 'elected-officials'
const employees = 'employee-remuneration'

test('each link joins a council to its own official calendar return and back again', () => {
  const { years, sources } = read('employers/index.json')
  const { observations } = read('council-pay.json')
  const labels = new Map(observations.map(({ employerSlug, municipality }) => [employerSlug, municipality]))
  let periods = 0, entries = 0, named = 0, mixed = 0
  assert.equal(Object.keys(directory).length, 87)
  for (const [slug, returns] of Object.entries(directory)) {
    assert.equal(returns.council, labels.get(slug), slug)
    assert.ok(hasCouncilEmployer({ name: returns.council, employerSlug: slug }), slug)
    const rows = rowsFor(slug)
    assert.deepEqual(returns.years, [...new Set(returns.years)].sort().reverse())
    for (const year of returns.years) {
      const place = readSalaryPlace(address(councilReturnLink(slug, year)))
      assert.equal(place.employer, slug)
      assert.equal(place.employerYear, year)
      assert.equal(place.show, 'people')
      assert.equal(place.employerCategory, elected)
      const council = readSalaryPlace(address(councilRatesLink(slug, year)))
      assert.equal(council.councilMunicipality, returns.council)
      assert.equal(council.councilTab, 'rates')
      assert.equal(council.councilYear, 'all', 'a payment year does not imply an office rate that year')
      const period = rows.filter((row) => years[row[4]] === year)
      const categories = period.map((row) => sources[row[5]].scope)
      const choice = employerCategoryFor(categories, place.employerCategory)
      assert.equal(choice, elected, slug + ' ' + year)
      const payments = period.filter((row) => sources[row[5]].scope === choice)
      assert.ok(payments.length)
      assert.ok(payments.every((row) => {
        const schedule = sources[row[5]]
        return schedule.periodType === 'calendar' && schedule.sourceKind.startsWith('official')
      }))
      assert.equal(Boolean(returns.byOffice?.includes(year)), payments.every((row) => !row[0]))
      if (categories.includes(employees)) mixed++
      if (slug === city && year === '2025') assert.equal(payments.length, 9)
      entries += payments.length
      named += payments.filter((row) => row[0]).length
      periods++
    }
  }
  assert.deepEqual({ periods, entries, named, mixed }, { periods: 280, entries: 1985, named: 1964, mixed: 270 })
})

test('missing schedules, similar names and non-calendar compilations cannot create a year link', () => {
  assert.equal(councilReturns('all'), null)
  assert.equal(councilReturns('constructor'), null)
  assert.equal(councilReturnLink('Prince George', '2025'), null)
  assert.equal(councilReturnLink(city, '2018'), null)
  assert.equal(councilReturnLink('bowen-island', '2023/24'), null)
  assert.equal(councilRatesLink('made-up', '2025'), null)
  assert.deepEqual(councilReturns('city-of-williams-lake').byOffice, ['2014', '2013', '2012'])
  assert.equal(councilReturns('northern-rockies-regional-municipality').council, 'Fort Nelson/N. Rockies')
})

test('the category stays with the employer, including an explicit choice of all categories', () => {
  const url = new URL('https://example.org/' + address(councilReturnLink(city, '2025')))
  const place = readSalaryPlace(url.search)
  assert.deepEqual(readSalaryPlace(salaryPlaceUrl(url, place).search), place)
  const all = salaryPlaceUrl(url, { ...place, employerCategory: 'all' })
  assert.equal(readSalaryPlace(all.search).employerCategory, 'all')
  for (const change of [{ employer: null }, { role: 'mayor' }, { browse: 'council' }]) {
    assert.equal(salaryPlaceUrl(url, { ...place, ...change }).searchParams.has('employer-category'), false)
  }
  assert.equal(readSalaryPlace('?view=salaries&employer-category=elected-officials').employerCategory, undefined)
  assert.equal(employerCategoryFor([employees, elected], 'other'), employees)
  assert.equal(employerCategoryFor([employees, elected], null), employees)
  assert.equal(employerCategoryFor([employees, elected], 'all'), 'all')
  assert.equal(employerCategoryFor([employees], elected), employees)
  assert.equal(employerCategoryFor([elected], elected), elected)
})
