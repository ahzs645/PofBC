import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { constructionProblems } from './construction.js'
import { buttonBackProfile, buttonProfile, profileNormals, stampedWireLayout } from './buttonProfile.js'
import { buildPrintedButton } from './printedButton.js'

const recipe = {
  kind: 'printed-button', shape: 'round', diameterMm: 57, diameterStatus: 'illustrative',
  dome: 0.06, finish: 'celluloid', edge: 'rolled', back: 'tin-back',
  backStyle: 'recessed-well', fitting: 'safety-pin', fittingStyle: 'stamped-wire',
  fittingStatus: 'seen', face: { svg: 'face.svg', background: '#F1EBD3' },
  evidence: ['The photograph shows a recessed centre and an upper wire fitting.']
}
const dispose = (model) => {
  const materials = new Set()
  model.group.traverse((object) => {
    object.geometry?.dispose()
    if (object.material) materials.add(object.material)
  })
  for (const material of materials) material.dispose()
}

test('the photographed back and fitting are an opt-in recipe with compatible shapes', () => {
  assert.deepEqual(constructionProblems(recipe), [])
  assert.deepEqual(constructionProblems({ ...recipe, backStyle: 'plain' }), ['stamped-wire fitting requires a recessed-well back'])
  assert.deepEqual(constructionProblems({ ...recipe, fittingStyle: 'unknown' }), ['unknown fittingStyle unknown'])
  const oval = {
    ...recipe, shape: 'oval', aspect: 1.4,
    face: { ...recipe.face, view: { w: 1400, h: 1000 }, rim: { cx: 700, cy: 500, rx: 700, ry: 500 } }
  }
  assert.deepEqual(constructionProblems(oval), ['recessed-well back requires a round button'])
  const { backStyle, fittingStyle, ...legacy } = recipe
  assert.deepEqual(constructionProblems(legacy), [])
})

test('the well recedes into the button, has a broad shoulder and stays behind even a flat face', () => {
  for (const diameterMm of [32, 38, 57, 75]) {
    const profile = buttonProfile({ diameterMm, dome: 0, backStyle: 'recessed-well' })
    const back = buttonBackProfile(profile, 'recessed-well')
    const { points, wellRadius, wellZ, depth } = back
    assert.ok(depth > diameterMm * 0.04)
    assert.equal(wellZ - profile.plateZ, depth)
    assert.ok(wellZ < 0, 'the floor must not intersect the printed face')
    assert.ok(wellRadius / profile.radius > 0.65 && wellRadius / profile.radius < 0.70)
    assert.ok(profile.radius - profile.lipRadius < diameterMm * 0.015, 'the exposed metal is bordered by a narrow rolled wrapper')
    assert.deepEqual(points.at(-1), { r: 0, z: wellZ })
    assert.equal(points.at(-2).z, wellZ)
    for (let i = 1; i < points.length; i++) {
      assert.ok(points[i].r < points[i - 1].r, 'profile must not fold over itself')
      assert.ok(Number.isFinite(points[i].z))
    }
    for (const { nz } of profileNormals(points)) assert.ok(nz < 0, 'sheet faces the back')
    const { anchors, holeRadius } = stampedWireLayout(profile)
    for (const { x, y } of anchors) assert.ok(Math.hypot(x, y) + holeRadius < wellRadius, 'mounting hole remains inside the floor')
  }
})

test('the recessed model has real punched openings, outward back normals and an upper wire', () => {
  const model = buildPrintedButton(recipe, { map: null })
  try {
    model.group.updateMatrixWorld(true)
    const profile = buttonProfile(recipe)
    const { wellZ, half, y } = stampedWireLayout(profile)
    const floor = model.group.getObjectByName('recessed back floor')
    const shoulder = model.group.getObjectByName('recessed back shoulder')
    const ray = new THREE.Raycaster(new THREE.Vector3(0, 0, -30), new THREE.Vector3(0, 0, 1))
    const hit = ray.intersectObject(floor)[0]
    assert.ok(hit)
    assert.ok(Math.abs(hit.point.z - wellZ) < 1e-5)
    assert.ok(hit.face.normal.z < -0.99)
    for (const x of [-half, half]) {
      ray.ray.origin.set(x, y, -30)
      assert.equal(ray.intersectObject(floor).length, 0, 'the mounting aperture is a hole, not a painted spot')
    }
    ray.ray.origin.set(0.84 * profile.plateRadius, 0, -30)
    const rimHit = ray.intersectObject(shoulder)[0]
    assert.ok(rimHit && rimHit.point.z < wellZ - 0.5, 'the annular shoulder stands proud of the floor')
    const wire = model.group.getObjectByName('upper pin wire')
    const box = new THREE.Box3().setFromObject(wire)
    assert.ok(box.min.y > 0, 'the wire is above the centre')
    assert.ok(box.max.z < wellZ && box.min.z > profile.backZ, 'the wire clears the floor and fits inside the rolled edge')
    for (const name of ['pressed mounting tab 1', 'pressed mounting tab 2', 'wire catch']) assert.ok(model.group.getObjectByName(name))
    model.group.traverse((object) => {
      if (!object.geometry) return
      for (const name of ['position', 'normal']) {
        const values = object.geometry.getAttribute(name)?.array
        assert.ok(values && values.every(Number.isFinite), `${object.name}: finite ${name}`)
      }
    })
    model.setDome(0)
    assert.equal(model.group.getObjectByName('recessed back floor'), floor, 'changing the front does not rebuild or move the back')
  } finally { dispose(model) }
})

test('existing plain backs keep their shallow stamped ring and generic coil', () => {
  const { backStyle, fittingStyle, ...plain } = recipe
  const profile = buttonProfile(plain)
  const { points, depth, wellZ } = buttonBackProfile(profile)
  assert.equal(points.length, 18)
  assert.equal(depth, 0)
  assert.equal(wellZ, profile.plateZ)
  assert.deepEqual(points.at(-1), { r: 0, z: profile.plateZ })
  assert.ok(Math.abs(Math.min(...points.map(({ z }) => z)) - (profile.plateZ - 0.12)) < 1e-12)
  assert.ok(Math.abs(profile.radius - profile.lipRadius - 0.057 * plain.diameterMm) < 1e-12)
  const model = buildPrintedButton(plain, { map: null })
  try {
    assert.ok(model.group.getObjectByName('tin back').isMesh)
    assert.ok(model.group.getObjectByName('safety pin'))
    assert.ok(!model.group.getObjectByName('recessed back floor'))
    assert.ok(!model.group.getObjectByName('stamped wire safety pin'))
  } finally { dispose(model) }
})
