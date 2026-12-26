import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Mesh, MeshStandardMaterial } from 'three'
import { backingOf, backingProblems, backingWords, FITTINGS, isPlain, PATTERNS } from './backOptions.js'
import { backRelief, fitCap } from './backRelief.js'
import { backFitting } from './fittings.js'
import { canStamp, strokeText } from './strokeLetters.js'

const piece = { width: 24, height: 16, rings: [[[0, 0], [24, 0], [24, 16], [0, 16]]] }
const made = (backing, size = 240) => backRelief({ backing }, piece, { size })
/** Whether the surface tilts anywhere in an area given as shares of the back, as read from behind. */
const relief = ({ width, height, normal }, { x = 0, y = 0, w, h }) => {
  for (let r = Math.ceil((0.5 - y - h / 2) * height); r < (0.5 - y + h / 2) * height; r++) {
    for (let c = Math.ceil((0.5 - x - w / 2) * width); c < (0.5 - x + w / 2) * width; c++) {
      const k = 4 * (r * width + c)
      if (Math.abs(normal[k] - 128) > 2 || Math.abs(normal[k + 1] - 128) > 2) return true
    }
  }
  return false
}
const BOX = { x: 0.2, y: -0.2, w: 0.3, h: 0.3 }
const INSIDE = { ...BOX, w: 0.24, h: 0.22 }

test('a back is plain metal with a clutch until its recipe says more', () => {
  assert.deepEqual(backingProblems(undefined), [])
  assert.ok(isPlain(backingOf({})))
  assert.equal(backingWords({}), 'smooth metal with a butterfly clutch')
  assert.equal(relief(made({}), { w: 1, h: 1 }), false)
})

test('every pattern covers the back, and a box clears it whether or not it holds words', () => {
  for (const pattern of Object.keys(PATTERNS)) {
    const backing = { pattern, repeat: 'TAIWAN' }
    assert.deepEqual(backingProblems(backing), [], pattern)
    assert.equal(relief(made(backing), INSIDE), pattern !== 'smooth', pattern)
    const cleared = made({ ...backing, boxes: [BOX] })
    assert.equal(relief(cleared, INSIDE), false, `${pattern} is cleared`)
    assert.equal(relief(cleared, { ...BOX, x: -0.2 }), pattern !== 'smooth', `${pattern} goes on outside the box`)
    assert.ok(relief(made({ ...backing, boxes: [BOX], text: [{ lines: ['MADE IN', 'TAIWAN'] }] }), INSIDE), `${pattern} with words`)
  }
})

test('words fit their box, and can stand on the pattern without one', () => {
  for (const lines of [['TAIWAN'], ['© INNOVATIVE', 'TAIWAN'], ['A', null, 'B']]) {
    const cap = fitCap(lines, 8, 4)
    assert.ok(cap > 0 && cap * lines.length < 4, lines.join())
    for (const line of lines.filter(Boolean)) assert.ok(strokeText(line, cap).width < 8)
  }
  assert.ok(relief(made({ text: [{ lines: ['1986'], x: -0.2, y: 0.2 }] }), { x: -0.2, y: 0.2, w: 0.3, h: 0.2 }))
  const printed = made({ text: [{ lines: ['1986'], x: 0, y: 0, style: 'printed' }] })
  assert.equal(relief(printed, { w: 1, h: 1 }), false, 'ink has no relief')
  assert.ok(printed.tone.some((v) => v < 60))
  assert.ok(canStamp('© Artiss-Aminco, Regina 1/2 (604) 299-7465'))
})

test('lettering reads the right way round from behind', () => {
  // An L has its upright on the reader's left: on the right of a map laid out as the front is seen.
  const { width, height, tone } = made({ text: [{ lines: ['L'], x: 0, y: 0, cap: 8, style: 'printed' }] })
  const dark = [0, 0]
  for (let r = 0; r < height; r++) for (let c = 0; c < width; c++) if (tone[4 * (r * width + c)] < 90) dark[c < width / 2 ? 0 : 1]++
  assert.ok(dark[1] > dark[0] * 1.5, dark.join())
})

test('a smooth rim holds the pattern off the edge', () => {
  const rimmed = made({ pattern: 'pebbled', rim: 1.5 })
  assert.equal(relief(rimmed, { x: 0.48, w: 0.02, h: 0.9 }), false)
  assert.ok(relief(rimmed, { w: 0.5, h: 0.5 }))
})

test('every fitting stands on the back, within it', () => {
  const metal = new MeshStandardMaterial()
  for (const fitting of Object.keys(FITTINGS)) {
    const group = backFitting({ backing: { fitting } }, { width: 24, height: 16, z: -1, post: { x: 0, y: 1 }, metal })
    if (fitting === 'none') { assert.equal(group, null); continue }
    const box = new Box3().setFromObject(group, true)
    assert.ok(box.max.z <= -0.6 && box.max.z > -1.4, `${fitting} touches the back: ${box.max.z}`)
    assert.ok(box.min.z < -3 && box.min.z > -12, `${fitting} depth ${box.min.z}`)
    assert.ok(Math.max(-box.min.x, box.max.x) < 12.1 && Math.max(-box.min.y, box.max.y) < 8.1, `${fitting} ${JSON.stringify(box)}`)
    group.traverse((part) => {
      if (!(part instanceof Mesh)) return
      assert.ok(part.name, fitting)
      assert.ok(part.geometry.getAttribute('position').array.every(Number.isFinite), part.name)
    })
  }
})

test('an unsound backing is named', () => {
  const wrong = { pattern: 'fur', rim: 9, boxes: [{ w: 2, edge: 'gilt' }], text: [{ lines: [] }, { lines: ['A'], box: 4 }], fitting: 'glue', bar: { span: 2 } }
  assert.equal(backingProblems(wrong).length, 8)
  assert.deepEqual(backingProblems({ pattern: 'lettered' }), ['lettered back without a word'])
})
