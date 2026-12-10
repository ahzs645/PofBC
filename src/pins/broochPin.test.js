import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { constructionProblems } from './construction.js'
import { broochPinLayout, buttonProfile } from './buttonProfile.js'
import { buildPrintedButton } from './printedButton.js'

const recipe = {
  kind: 'printed-button', shape: 'round', diameterMm: 57, diameterStatus: 'illustrative',
  dome: 0.06, finish: 'celluloid', edge: 'rolled', back: 'tin-back',
  backStyle: 'recessed-well', fitting: 'safety-pin', fittingStyle: 'brooch-pin',
  fittingColor: '#aa8b42', fittingStatus: 'seen',
  face: { svg: 'anniversary-face.svg', background: '#f5f3e8' },
  evidence: ['The supplied reverse photograph shows two wire legs, a left spring and a right keeper below centre.']
}

const dispose = ({ group }) => {
  const materials = new Set()
  group.traverse((object) => {
    object.geometry?.dispose()
    if (object.material) materials.add(object.material)
  })
  for (const material of materials) material.dispose()
}

test('the brooch fitting requires its recessed back and validates its metal colour', () => {
  assert.deepEqual(constructionProblems(recipe), [])
  assert.deepEqual(constructionProblems({ ...recipe, backStyle: 'plain' }), ['brooch-pin fitting requires a recessed-well back'])
  assert.deepEqual(constructionProblems({ ...recipe, fittingColor: 'brass' }), ['fittingColor'])
  const { fittingColor, ...defaultMetal } = recipe
  assert.deepEqual(constructionProblems(defaultMetal), [])
})

test('the two legs are visible from the back, mounted below centre and contained by the rolled rim', () => {
  for (const diameterMm of [32, 57, 75]) {
    const model = buildPrintedButton({ ...recipe, diameterMm }, { map: null })
    try {
      const profile = buttonProfile({ ...recipe, diameterMm })
      const { wellZ, wellRadius, half, y, upperY, wireRadius } = broochPinLayout(profile)
      model.group.updateMatrixWorld(true)
      const fitting = model.group.getObjectByName('brooch safety pin')
      const wire = model.group.getObjectByName('brooch pin wire')
      const keeper = model.group.getObjectByName('brooch keeper')
      const floor = model.group.getObjectByName('recessed back floor')
      assert.ok(fitting && wire && keeper && floor)
      assert.equal(wire.material.color.getHexString(), 'aa8b42')
      const bounds = new THREE.Box3().setFromObject(fitting)
      assert.ok(bounds.max.y < 0, 'all of this fitting sits below the centre')
      assert.ok(bounds.min.z > profile.backZ, 'the rim protects the fitting behind it')
      assert.ok(bounds.max.z < wellZ + wireRadius, 'mountings arise from the back sheet')
      const vertex = new THREE.Vector3()
      fitting.traverse((object) => {
        const positions = object.geometry?.getAttribute('position')
        if (!positions) return
        for (let i = 0; i < positions.count; i++) {
          vertex.fromBufferAttribute(positions, i).applyMatrix4(object.matrixWorld)
          assert.ok(Math.hypot(vertex.x, vertex.y) < wellRadius, 'the fitting stays within the central well')
        }
      })
      const ray = new THREE.Raycaster(new THREE.Vector3(0, y, -100), new THREE.Vector3(0, 0, 1))
      const lower = ray.intersectObject(wire)[0]
      assert.ok(lower && lower.point.z < wellZ, 'the lower fixed leg is visible above the back sheet')
      ray.ray.origin.y = upperY
      const upper = ray.intersectObject(wire)[0]
      assert.ok(upper && upper.point.z < wellZ, 'the upper moving leg is separately visible')
      ray.ray.origin.y = (y + upperY) / 2
      assert.equal(ray.intersectObject(wire).length, 0, 'the legs have an open gap between them')
      const keeperBounds = new THREE.Box3().setFromObject(keeper)
      assert.ok(keeperBounds.max.x < 0, 'model -x puts the keeper on the back viewer’s right')
      for (const x of [-half, half]) {
        ray.ray.origin.set(x, y, -100)
        assert.equal(ray.intersectObject(floor).length, 0, 'the mounting is a real aperture in the back sheet')
      }
      model.group.traverse((object) => {
        if (!object.geometry) return
        for (const name of ['position', 'normal']) {
          const values = object.geometry.getAttribute(name)?.array
          assert.ok(values?.every(Number.isFinite), `${object.name}: finite ${name}`)
        }
      })
      model.setDome(0)
      assert.equal(model.group.getObjectByName('brooch safety pin'), fitting, 'the face shape control leaves the photographed fitting in place')
    } finally { dispose(model) }
  }
})
