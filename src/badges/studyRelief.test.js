import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BufferGeometry, Float32BufferAttribute, Mesh } from 'three'
import { PreparedBadgeCurvature } from './curvature.js'
import { armsHeight, dogwoodHeight, raiseSurface, scrollHeight, strokeCrown } from './studyRelief.js'

function triangle () {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute([0, 0, 0, 3, 0, 0, 0, 3, 0], 3))
  geometry.computeVertexNormals()
  return geometry
}

test('raised letters round off at the outside and inside of a stroke', () => {
  const height = strokeCrown([
    [[0, 0], [6, 0], [6, 6], [0, 6]],
    [[1, 1], [1, 5], [5, 5], [5, 1]]
  ], 0.5, 0.15)
  assert.equal(height(3, 3), 0)
  assert.equal(height(-1, 3), 0)
  assert.ok(height(0.5, 3) > 0.13)
  assert.ok(height(0.1, 3) < height(0.5, 3))
  assert.ok(height(0.9, 3) < height(0.5, 3))
})

test('the arms, petal cups and scroll returns vary across their faces', () => {
  assert.equal(armsHeight(0.75, 0), armsHeight(-0.75, 0))
  assert.ok(armsHeight(0.75, 0) > armsHeight(0.45, 0))
  assert.ok(dogwoodHeight(0, 0.95) > dogwoodHeight(0, 0.5))
  for (const side of [-1, 1]) assert.ok(scrollHeight(0.8 * side, 0) > scrollHeight(0.96 * side, 0))
})

test('raising a face tilts its normals and preserves the same wear across builds', () => {
  const slope = (x, y) => 0.2 * x - 0.1 * y + 0.35
  const a = triangle()
  const b = triangle()
  raiseSurface(a, slope, true)
  raiseSurface(b, slope, true)
  const { position, normal, color } = a.attributes
  assert.equal(color.count, position.count)
  assert.deepEqual(color.array, b.attributes.color.array)
  assert.ok(Math.abs(position.getZ(1) - 0.95) < 1e-6)
  const len = Math.hypot(0.2, 0.1, 1)
  assert.ok(Math.abs(normal.getX(1) + 0.2 / len) < 1e-6)
  assert.ok(Math.abs(normal.getY(1) - 0.1 / len) < 1e-6)
  assert.ok(Math.abs(normal.getZ(1) - 1 / len) < 1e-6)
})

test('subdivided relief survives bending and flattening without accumulating depth', () => {
  const original = triangle()
  const mesh = new Mesh(original)
  const surfaces = new Map([[mesh, { maxEdgeLength: 0.75, apply: g => raiseSurface(g, x => 0.1 * x * x) }]])
  const model = new PreparedBadgeCurvature(mesh, { surfaces })
  const pos = mesh.geometry.attributes.position
  assert.ok(pos.count > 3)
  for (let i = 0; i < pos.count; i++) assert.ok(Math.abs(pos.getZ(i) - 0.1 * pos.getX(i) ** 2) < 1e-6)
  const flat = pos.array.slice()
  for (const mode of ['cylinder', 'dome']) {
    model.apply({ mode, rise: 0.2 })
    assert.notDeepEqual(pos.array, flat)
    model.apply({ mode: 'flat', rise: 0 })
    assert.deepEqual(pos.array, flat)
  }
  model.dispose()
  assert.equal(mesh.geometry, original)
})
