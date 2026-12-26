// The Forest Oval's options: the shapes they add, and the editions that use them.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { edgePaths, FRAME, lakeshoreShapes, LAKESHORE, rocker } from './forestOvalShapes.js'
import { FOREST_LOGOS, variantsFor } from './forestLogos.js'

const numbers = (d) => d.match(/-?\d+(?:\.\d+)?/g).map(Number)

test('the banner is concentric with the oval and even about its axis', () => {
  const depth = 90
  const d = rocker(depth, 60)
  const [, rx, ry] = d.match(/A([\d.]+) ([\d.]+) /).map(Number)
  assert.ok(Math.abs(rx - FRAME.rx - depth) < 0.01 && Math.abs(ry - FRAME.ry - depth) < 0.01)
  const values = numbers(d.replace(/A[\d.]+ [\d.]+ 0 0 [01] /g, ' '))
  const starts = values.flatMap((x, i) => (i % 2 ? [] : [[x, values[i + 1]]]))
  for (const [x, y] of starts) {
    assert.ok(starts.some(([mx, my]) => Math.abs(mx + x - 2 * FRAME.cx) < 0.05 && Math.abs(my - y) < 0.05), `${x} ${y} has no mirror`)
  }
  const reach = rocker.reach(depth, 60)
  assert.ok(reach < FRAME.cx - FRAME.rx * Math.sin(Math.PI / 3) && reach > FRAME.cx - FRAME.rx - depth)
})

test('a wider or deeper banner reaches further out', () => {
  assert.ok(rocker.reach(110, 60) < rocker.reach(80, 60))
  assert.ok(rocker.reach(90, 62) < rocker.reach(90, 50))
})

test('a sewn edge follows the oval, and its banner if it has one', () => {
  assert.equal(edgePaths(null).length, 1)
  assert.deepEqual(edgePaths(rocker(90, 60)).length, 2)
})

test('every band of the lakeshore has a colour, and sits inside the oval', () => {
  const shapes = lakeshoreShapes()
  for (const name of ['hills', 'brush', 'treeline', 'water', 'bank', 'trunk']) {
    assert.match(LAKESHORE[name], /^#[0-9a-f]{6}$/)
    assert.ok(numbers(shapes[name]).every((value) => value >= 0 && value <= FRAME.cy + FRAME.ry), name)
  }
})

test('the cloth editions share one set of options and differ in wording and ground', () => {
  const related = variantsFor(FOREST_LOGOS.find(({ id }) => id === 'forest-service')).related
  const [fire, wildfire] = ['fire-control-patch', 'wildfire-management-patch'].map((id) => related.find((version) => version.id === id))
  assert.equal(fire.options, wildfire.options)
  assert.equal(fire.recipe, wildfire.recipe)
  assert.equal(fire.content.service, 'FIRE CONTROL')
  assert.equal(fire.colours.ink, wildfire.colours.ink)
  assert.notEqual(fire.colours.paper, wildfire.colours.paper)
})
