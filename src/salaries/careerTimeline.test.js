import { test } from 'node:test'
import assert from 'node:assert/strict'
import { careerTimeline } from './careerTimeline.js'

const years = ['2020', '2021', '2022', '2023']
const employers = [['A', '', null, 'a'], ['B', '', null, 'b']]
const sources = Object.fromEntries(years.map((year) => [year, {
  sourceKind: 'official', scope: 'employee-remuneration', periodType: 'calendar',
  periodStart: year + '-01-01', periodEnd: year + '-12-31'
}]))
const row = (i, employer = 0, role = 'Nurse') => ['Example', role, 80000 + i, null, employer, i, years[i]]
const timeline = (rows, overrides = {}) => careerTimeline(rows, { years, employers, sources: { ...sources, ...overrides } })

test('annual rows in any order group by employer and role and show changes in chronological order', () => {
  const { steps, previous } = timeline([row(1), row(3, 1, 'Manager'), row(0), row(2, 0, 'Manager')])
  assert.deepEqual(steps.map((step) => step.count), [2, 1, 1])
  assert.deepEqual(steps.map((step) => step.note), ['', 'Reported title changed', 'Employer changed'])
  assert.deepEqual([...previous], [[1, 0], [2, 1], [3, 2]])
})

test('groups and year-over-year changes break around gaps, ambiguous records or incomparable payments', () => {
  const gap = timeline([row(0), row(2)])
  assert.equal(gap.steps[1].note, 'Gap in disclosures')
  assert.equal(gap.previous.size, 0)
  const shared = timeline([row(0), row(1), row(1, 1), row(2)])
  assert.equal(shared.steps.length, 4)
  assert.equal(shared.previous.size, 0)
  for (const change of [{ currency: 'USD' }, { sourceKind: 'compiled' }, { scope: 'board' }, { periodType: 'unverified' }, { periodStart: '2020-12-31' }]) {
    const result = timeline([row(0), row(1)], { 2021: { ...sources[2021], ...change } })
    assert.equal(result.steps.length, 2)
    assert.equal(result.previous.size, 0)
  }
})
