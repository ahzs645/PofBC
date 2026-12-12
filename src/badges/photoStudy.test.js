import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fieldTexture } from './stipple.js'
import { studyEmblem, studyFinish, studyTexture } from './photoStudy.js'

test('the photo study preserves the existing texture choice on other families', () => {
  assert.equal(studyTexture('ranger-metal-early', 'pebbled'), 'struck')
  assert.equal(studyTexture('ranger-metal-green-inset', 'frosted'), 'frosted')
  assert.equal(studyTexture('lands-metal-oval', null), 'bronze')
  assert.equal(studyTexture('junior-warden', 'worn-copper'), 'worn-copper')
  assert.equal(studyTexture('unrelated', null), null)
})

test('the pebble and patina studies are repeatable and keep relief and edges smooth', () => {
  const frame = {
    width: 12, height: 12, field: [[[0, 0], [12, 0], [12, 12], [0, 12]]],
    raised: [[[5, 5], [7, 5], [7, 7], [5, 7]]]
  }
  for (const name of ['struck', 'bronze']) {
    const map = fieldTexture(name, frame)
    assert.deepEqual(map, fieldTexture(name, frame))
    const centre = 4 * ((map.height / 2) * map.width + map.width / 2)
    for (const k of [0, centre]) assert.deepEqual([...map.data.slice(k, k + 3)], [128, 128, 255])
    assert.ok(map.data.some((value, i) => i % 4 === 0 && Math.abs(value - 128) > 12))
    if (name === 'bronze') {
      assert.equal(map.patina.length, map.data.length)
      assert.ok(new Set(map.patina).size > 60)
    } else assert.equal(map.patina, undefined)
  }
})

test('the serial sits below the plate and the secondary oval clears its ground', () => {
  const family = 'ranger-metal-early'
  const stamp = studyFinish({ caption: '266', kind: 'stroke' }, {}, family)
  const plaque = studyFinish({ component: 'serial-plaque', kind: 'fill' }, {}, family)
  assert.equal(stamp.part, 'recess')
  assert.ok(stamp.thickness + stamp.bevel < plaque.thickness)
  const ground = Object.freeze({ part: 'ground', thickness: 0.06, bevel: 0.02 })
  const oval = (share) => studyFinish({ share }, ground, 'tree-metal-oval')
  assert.ok(oval(0.5).thickness > oval(0.99).thickness + ground.bevel)
})

test('the composited modern arms give the polished metal clearance above the dark ground', () => {
  const member = (paint) => {
    const piece = { paint, emblem: { getAttribute: () => 'uploaded-bc-modern-arms' } }
    studyEmblem(piece)
    return piece
  }
  const dark = member('rgb(101, 114, 108)')
  const bright = member('rgb(241, 243, 232)')
  assert.equal(dark.color, member('#65726c').color)
  assert.notEqual(dark.color, bright.color)
  assert.ok(dark.thickness < bright.thickness)
  assert.equal(dark.bevel + bright.bevel, 0)
})
