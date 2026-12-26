import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reliefPixels, swell } from './pinRelief.js'

const SIZE = 60
/** A square part inside a struck line, with a short stroke of fur in it. */
const lines = () => {
  const out = new Uint8Array(SIZE * SIZE)
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const ring = Math.max(Math.abs(x - 30), Math.abs(y - 30))
    if (ring === 20 || (x === 24 && y > 25 && y < 35)) out[y * SIZE + x] = 1
  }
  return out
}

test('a sculpted part swells from its struck outline, and the fur inside it does not part it', () => {
  const up = swell(lines(), SIZE, SIZE, 10)
  const at = (x, y) => up[y * SIZE + x]
  assert.equal(at(10, 30), 0)
  assert.ok(at(12, 30) > 0.3 && at(12, 30) < at(16, 30))
  assert.equal(at(30, 30), 1)
  assert.equal(at(24, 30), 1)
})

test('only a sculpted pin is rounded', () => {
  const pixels = new Uint8Array(SIZE * SIZE * 4)
  lines().forEach((line, i) => pixels.set(line ? [0x7d, 0x57, 0x21, 255] : [0xd6, 0xaa, 0x51, 255], i * 4))
  const palette = { metals: ['#d6aa51'], struck: ['#7d5721'] }
  const surface = { pixelsPerMm: 10, depth: 0.17, roughness: 0.26 }
  const slope = (maps) => Math.abs(maps.normal[(30 * SIZE + 15) * 4] - 128) // well inside the part's left shoulder
  assert.equal(slope(reliefPixels(pixels, SIZE, SIZE, palette, surface)), slope({ normal: new Uint8Array(SIZE * SIZE * 4).fill(128) }))
  const maps = reliefPixels(pixels, SIZE, SIZE, palette, { ...surface, sculpt: { reach: 1, rise: 0.75 } })
  assert.ok(maps.normal[(30 * SIZE + 14) * 4] < 90, `${maps.normal[(30 * SIZE + 14) * 4]}`)
})
