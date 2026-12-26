import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { buildDieCutPin, clipConvex } from './dieCutPin.js'

const square = [[0, 0], [4, 0], [4, 4], [0, 4]]

test('one polygon is cut to another', () => {
  assert.deepEqual(clipConvex([[1, 1], [2, 1], [2, 2], [1, 2]], square), [[1, 1], [2, 1], [2, 2], [1, 2]])
  const corner = clipConvex([[3, 3], [6, 3], [6, 6], [3, 6]], square)
  assert.ok(corner.length >= 4 && corner.every(([x, y]) => x >= 3 && x <= 4 && y >= 3 && y <= 4))
})

test('the turned edges of a film button stay behind its face, whatever its corners', () => {
  const cuts = {
    rounded: { d: 'M26 0H274Q300 0 300 26V274Q300 300 274 300H26Q0 300 0 274V26Q0 0 26 0Z', reach: 212.1 - 26 * 0.35 },
    hung: { d: 'M150 0L300 150L150 300L0 150Z', reach: 106.1 }
  }
  for (const [name, { d, reach }] of Object.entries(cuts)) {
    const { group } = buildDieCutPin({
      kind: 'folded-button', widthMm: 60, sizeStatus: 'illustrative', thicknessMm: 2.5,
      wire: { span: 0.5, offset: 0.1, angle: 0 }, fittingStatus: 'generic', evidence: ['A test.'],
      face: { svg: 'x.svg', background: '#ffffff', view: { w: 300, h: 300 }, outline: { d, x: 0, y: 0 } }
    }, { map: new THREE.Texture() })
    let edges = 0
    group.traverse((mesh) => {
      if (!mesh.name.startsWith('folded edge') && mesh.name !== 'stiff insert') return
      edges++
      const place = mesh.geometry.getAttribute('position')
      for (let i = 0; i < place.count; i++) {
        const out = (Math.abs(place.getX(i)) + Math.abs(place.getY(i))) / Math.SQRT2 // toward a corner
        assert.ok(out <= reach / 5 + 0.1, `${name}: ${mesh.name} reaches ${out} mm`)
      }
    })
    assert.equal(edges, 5, name)
  }
})
