import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Raycaster, Texture, Vector3 } from 'three'
import { BadgeScene } from '../badges/badgeScene.js'
import { E_TEAM_CONSTRUCTION } from './environment-youth-team/pins.js'
import { buildEnamelPin } from './enamelPin.js'
import { pointOnFace } from './printedButton.js'
import { PINS } from './catalogue.js'

// The square enamel pin's corners extend further than a round button. Exercise
// the real camera and model, with no WebGL context or animation loop.
const back = { normal: new Texture(), tone: new Texture() }
const { shell, group } = buildEnamelPin(E_TEAM_CONSTRUCTION, { map: null, back })

test('turning a phone or opening the reading panel keeps every preset in frame', () => {
  const camera = new PerspectiveCamera(40, 1, 1, 400)
  const scene = Object.assign(Object.create(BadgeScene.prototype), {
    camera, fitWidth: true, reach: E_TEAM_CONSTRUCTION.widthMm,
    controls: { target: new Vector3(), update () { camera.lookAt(this.target) } },
    renderer: { setSize () {}, render () { camera.updateMatrixWorld() } }
  })
  const vertices = shell.geometry.getAttribute('position')
  const point = new Vector3()
  for (const preset of ['front', 'oblique', 'back', 'side']) {
    scene.setView(preset)
    for (const [width, height] of [[390, 575], [390, 254], [1280, 675]]) {
      scene.resize(width, height)
      for (let i = 0; i < vertices.count; i++) {
        point.fromBufferAttribute(vertices, i).project(camera)
        assert.ok(Math.max(Math.abs(point.x), Math.abs(point.y)) < 1, `${preset} at ${width} × ${height}`)
      }
    }
  }
})

test('a tap on the enamel face selects artwork and a tap on the reverse does not', () => {
  const hit = (z) => new Raycaster(new Vector3(0, 0, z), new Vector3(0, 0, -Math.sign(z))).intersectObject(shell)[0]
  const { view } = PINS['bc-e-team']
  assert.ok(pointOnFace(view, hit(10)))
  const reverse = hit(-10)
  assert.ok(reverse.uv)
  assert.equal(pointOnFace(view, reverse), null)
})

test('the E-Team reverse uses the photographed finish and a round gold-tone fitting', () => {
  assert.equal(shell.material[2].normalMap, back.normal)
  assert.equal(shell.material[2].map, back.tone)
  assert.equal(shell.material[1].normalMap, null, 'the side is plain metal')
  const rim = group.getObjectByName('rolled edge')
  assert.equal(rim.geometry.type, 'TorusGeometry')
  assert.equal(rim.material.color.getHexString(), 'd5ae54')
  assert.equal(group.getObjectByName('clutch wing left').material, rim.material)
  assert.equal(group.getObjectByName('clutch wing right').material, rim.material)
})
