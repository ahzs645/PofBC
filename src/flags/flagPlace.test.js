import test from 'node:test'
import assert from 'node:assert/strict'
import { readFlagPlace, flagPlaceParams, flagPlaceUrl, FLAG_PLACE_KEYS } from './flagPlace.js'
import { readFileSync } from 'node:fs'

test('a filtered flag link roundtrips Unicode, type, artwork and selection', () => {
  const expected = { id: 'sfu-flag', component: null, tab: 'flags', query: 'Société & BC', category: 'institutional', format: 'vector' }
  const url = flagPlaceUrl('https://example.org/PofBC/?view=flags', expected)
  assert.deepEqual(readFlagPlace(url.search), expected)
  assert.equal(url.pathname, '/PofBC/')
})

test('returning to the index clears the selection but keeps the collection filters', () => {
  const url = flagPlaceUrl('https://example.org/PofBC/?view=flags&flag=old&flag-component=old&flag-tab=pieces', { query: 'Prince George', category: 'municipal' })
  assert.equal(url.searchParams.has('flag'), false)
  assert.equal(url.searchParams.has('flag-component'), false)
  assert.equal(url.searchParams.has('flag-tab'), false)
  assert.equal(url.searchParams.get('flag-query'), 'Prince George')
})

test('piece links and empty links use only their own place parameters', () => {
  assert.deepEqual(flagPlaceParams(), { view: 'flags' })
  const params = flagPlaceParams({ tab: 'pieces', component: 'piece-sfu-book' })
  assert.deepEqual(params, { view: 'flags', 'flag-component': 'piece-sfu-book', 'flag-tab': 'pieces' })
  assert.ok(FLAG_PLACE_KEYS.includes('flag-query'))
})

test('the Flags view is reachable in navigation, lazy loaded, and cleans up its place on departure', () => {
  const source = (file) => readFileSync(new URL(`../site/${file}`, import.meta.url), 'utf8')
  assert.match(source('ViewSwitcher.jsx'), /id: 'flags', label: 'Flags'/)
  assert.match(source('viewLoaders.js'), /flags: \(\) => import\('\.\.\/flags\/FlagsView.jsx'\)/)
  assert.match(source('App.jsx'), /<FlagsView key=\{visit\}/)
  assert.match(source('App.jsx'), /for \(const key of FLAG_PLACE_KEYS\) url.searchParams.delete\(key\)/)
})
