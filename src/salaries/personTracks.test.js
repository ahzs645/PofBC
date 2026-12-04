import { test } from 'node:test'
import assert from 'node:assert/strict'
import { personTracks, sharedYears, titleLikeness } from './personTracks.js'

// [name, position, pay, expenses, employer, year, source]
const row = (position, pay, employer, year) => ['Sadeghi, Ali', position, pay, null, employer, year, 's']

test('two records in a year make two people, each kept with the job it continues', () => {
  const rows = [
    row('Residence Life Coordinator', 89239, 244, 46),
    row('Bridge Renewal Engineer', 119157, 168, 46),
    row('Bridge Renewal Engineer', 125282, 168, 48),
    row('Sr Asset Renewal Engineer', 112099, 168, 50),
    row('Project Manager', 80668, 168, 50)
  ]
  const tracks = personTracks(rows)
  assert.equal(tracks.length, 2)
  const titles = tracks.map((track) => track.rows.map((r) => r[1]))
  assert.deepEqual(titles, [
    ['Bridge Renewal Engineer', 'Bridge Renewal Engineer', 'Sr Asset Renewal Engineer'],
    ['Residence Life Coordinator', 'Project Manager']
  ])
  assert.deepEqual(sharedYears(rows), [46, 50])
})

test('a name with one record a year is not split', () => {
  assert.equal(personTracks([row('Clerk', 50000, 1, 40), row('Clerk', 52000, 1, 41)]), null)
})

test('a record that continues no one starts the other person rather than breaking a run', () => {
  const rows = [
    row('Engineer', 100000, 1, 40),
    row('Teacher', 70000, 2, 41),
    row('Engineer', 104000, 1, 42),
    row('Teacher', 72000, 2, 42)
  ]
  const titles = personTracks(rows).map((track) => track.rows.map((r) => r[1]))
  assert.deepEqual(titles, [['Engineer', 'Engineer'], ['Teacher', 'Teacher']])
})

test('a name too common to place is left whole', () => {
  assert.equal(personTracks(Array.from({ length: 5 }, (_, at) => row(`Clerk ${at}`, 1, at, 40))), null)
})

test('title likeness reads common abbreviations', () => {
  assert.equal(titleLikeness('Sr Engineer', 'Senior Engineer'), 1)
  assert.equal(titleLikeness('Project Manager', 'Residence Life Coordinator'), 0)
})
