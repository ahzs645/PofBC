import test from 'node:test'
import assert from 'node:assert/strict'
import { previewCount, previewSections } from './groupPreview.js'

const section = (id, count) => ({ id, cards: Array.from({ length: count }, (_, at) => `${id}${at}`) })
const sizes = (sections) => sections.map(({ cards }) => cards.length)

test('a group shows its first six, and never hides just one', () => {
  assert.deepEqual([0, 1, 6, 7, 8, 87].map((total) => previewCount(total)), [0, 1, 6, 7, 6, 6])
})

test('a group in sections shows the first, then only the sections that fit whole', () => {
  assert.deepEqual(sizes(previewSections([section('a', 5), section('b', 8), section('c', 1)])), [5])
  assert.deepEqual(sizes(previewSections([section('a', 14), section('b', 4)])), [6])
  assert.deepEqual(sizes(previewSections([section('a', 1), section('b', 1), section('c', 3), section('d', 3)])), [1, 1, 3])
})

test('a short group is shown whole, and a section with nothing in it does not use up the room', () => {
  const short = [section('a', 1), section('b', 4), section('c', 2)]
  assert.equal(previewSections(short), short)
  assert.deepEqual(sizes(previewSections([section('gap', 0), section('a', 9)])), [0, 6])
})
