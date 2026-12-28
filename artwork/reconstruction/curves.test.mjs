import test from 'node:test'
import assert from 'node:assert/strict'
import { adjustInks, outline, sampleGrid } from './curves.mjs'

test('a transparent border contributes opacity without tinting the ink', () => {
  const image = { data: Uint8Array.of(250, 0, 0, 255, 0, 40, 220, 0), info: { width: 2, height: 1 } }
  const { data, info } = sampleGrid(image, 4)
  assert.equal(info.width, 4)
  assert.equal(info.height, 2)
  assert.deepEqual([...data.slice(4, 12)], [250, 0, 0, 191, 250, 0, 0, 64])
})

test('a letter counter is a separate closed subpath and survives dust removal', () => {
  const mask = new Uint8Array(144)
  for (let row = 1; row < 11; row++) mask.fill(1, 12 * row + 1, 12 * row + 11)
  for (let row = 4; row < 8; row++) mask.fill(0, 12 * row + 4, 12 * row + 8)
  const path = outline(mask, 12, 12, 1)
  assert.equal(path.match(/M/g).length, 2)
  assert.equal(path.match(/Z/g).length, 2)
  assert.doesNotMatch(path, /NaN|Infinity/)
  assert.equal(outline(mask, 12, 12, 2), '')
})

test('two diagonal corners are separate islands', () => {
  const data = Uint8Array.of(1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1)
  assert.equal(outline(data, 4, 4, 1, { dust: 0 }).match(/M/g).length, 2)
  assert.equal(outline(data, 4, 4, 1, { dust: 4 }), '')
})

test('a pale ivory field and dark green must not be forced to the same grey', () => {
  const image = { data: new Uint8Array(200) }
  const settings = { keepGreys: true }
  adjustInks([[248, 243, 232], [6, 33, 26]], image, settings)
  assert.equal(settings.neutral, undefined)
})
