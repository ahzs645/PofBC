import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolveReference } from './reference.js'

const box = Object.freeze({ x: 0, y: 0, w: 1000, h: 1000 })
const guide = Object.freeze({ id: 'clean-guide', label: 'Clean guide', src: '/guide.webp', box, caption: 'A supplied clean guide.' })
const photo = Object.freeze({ id: 'photograph', label: 'Pin photograph', src: '/photo.webp', box, caption: 'The photographed object.' })
const sources = Object.freeze([guide, photo])

test('a legacy single reference keeps its original object and presentation', () => {
  const legacy = Object.freeze({ src: '/original.webp', box, caption: 'The original print.' })
  const selected = resolveReference(legacy)
  assert.equal(selected.reference, legacy)
  assert.equal(selected.reference.box, box)
  assert.equal(selected.label, 'Original')
  assert.equal(selected.named, false)
  assert.deepEqual(selected.sources, [])
})

test('named comparison sources select the declared default and preserve the registered frame', () => {
  const config = Object.freeze({ sources, defaultId: 'photograph' })
  const selected = resolveReference(config)
  assert.equal(selected.reference, photo)
  assert.equal(selected.sourceId, 'photograph')
  assert.equal(selected.sources, sources)
  assert.equal(selected.named, true)
  const changed = resolveReference(config, null, 'clean-guide')
  assert.equal(changed.reference, guide)
  assert.equal(changed.reference.box, selected.reference.box)
  assert.equal(changed.label, 'Clean guide')
  assert.equal(changed.reference.caption, guide.caption)
})

test('a removed source selection falls back to the default, then the first source', () => {
  assert.equal(resolveReference({ sources, defaultId: 'photograph' }, null, 'removed').reference, photo)
  assert.equal(resolveReference({ sources, defaultId: 'removed' }, null, 'removed').reference, guide)
})

test('artwork editions retain precedence over the fallback reference', () => {
  const legacy = { src: '/legacy.webp', box, caption: 'Earlier edition.' }
  const config = { ...photo, editions: { old: legacy, new: { sources, defaultId: 'clean-guide' } } }
  assert.equal(resolveReference(config, 'old', 'clean-guide').reference, legacy)
  assert.equal(resolveReference(config, 'old').named, false)
  assert.equal(resolveReference(config, 'new').reference, guide)
  assert.equal(resolveReference(config, 'new', 'photograph').reference, photo)
  assert.equal(resolveReference(config, 'missing').reference, config)
})

test('an absent reference or empty edition cannot produce a broken overlay', () => {
  assert.equal(resolveReference(null).reference, null)
  assert.equal(resolveReference({ sources: [] }).reference, null)
  assert.equal(resolveReference({ editions: { old: { src: '/old.webp', box } } }, 'missing').reference, null)
  assert.equal(resolveReference({ label: 'Clean guide', src: '/guide.webp', box }).named, true)
})
