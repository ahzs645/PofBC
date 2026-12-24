import test from 'node:test'
import assert from 'node:assert/strict'
import { POSTERS, SERIES } from './catalogue.js'
import { SIGNS, SIGN_SERIES } from '../signs/catalogue.js'
import { matchesText, shelfText } from './shelfSearch.js'

const searcher = (series, items, itemsOf) => (query) => series.filter((entry) => !entry.unlisted)
  .flatMap((entry) => itemsOf(entry).filter((id) => !items[id].unlisted && !items[id].variantOf && matchesText(shelfText(id, items, entry), query)))
const posters = searcher(SERIES, POSTERS, (entry) => entry.posters)
const signs = searcher(SIGN_SERIES, SIGNS, (entry) => entry.signs)

test('a poster is found by its name, issuer, series and year, whatever the case or punctuation', () => {
  assert.ok(posters('rule road 1920').includes('rule-of-road-1920'))
  assert.deepEqual(posters('DONT drop it'), ['dont-drop-it'])
  assert.deepEqual(posters('Don’t Drop It'), ['dont-drop-it'])
  assert.ok(posters('public works').includes('rule-of-road-1921'))
  assert.deepEqual(posters('no such poster'), [])
})

test('a sign is found by its words, its series and the variants shown under it', () => {
  assert.ok(signs('to-day').includes('fire-day'))
  assert.ok(signs('today fire').includes('fire-day'))
  assert.ok(signs('entering').includes('i-180'))
  assert.ok(signs('bilingual').includes('i-180'))
})

test('an empty search leaves everything on the shelf', () => {
  assert.equal(posters('  ').length, posters('').length)
  assert.ok(posters('').length > 30)
})
