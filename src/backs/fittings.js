// The fastenings of backOptions.js as three.js parts, for any flat metal back: a pin's or a badge's.
// The butterfly clutch, the post and the safety pin are the pins' own (src/pins/pinHardware.js);
// the rest are made here. Millimetres; the back faces −z, and sizes are typical, not measured.

import * as THREE from 'three'
import { CLUTCH_RADIUS, postAndClutch, wirePin } from '../pins/pinHardware.js'
import { backingOf } from './backOptions.js'

const part = (group, name, geometry, material, place) => {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.name = name
  if (place) mesh.position.set(...place)
  group.add(mesh)
  return mesh
}
/** A turned part standing on the back: [radius, height off the surface] points, from the axis out. */
const turned = (points, sides = 64) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), sides).rotateX(-Math.PI / 2)

const rubber = () => new THREE.MeshStandardMaterial({ name: 'rubber', color: '#e2bd35', metalness: 0, roughness: 0.62 })

// What holds the post, standing on the back from z = 0 towards −z.
const HOLDS = {
  'rubber-clutch': (metal, group) => {
    part(group, 'rubber clutch', turned([[0, 0.3], [4.6, 0.3], [5, 0.6], [5, 1.5], [4.7, 1.8], [3.1, 1.9], [2.8, 2.3], [2.6, 5], [2.3, 5.4], [0, 5.4]]), rubber())
  },
  'locking-clutch': (metal, group) => {
    part(group, 'locking clutch', turned([[0, 0.3], [4.4, 0.3], [4.75, 0.6], [4.75, 1.9], [4.45, 2.25], [3.2, 2.4], [3.05, 2.8], [3.05, 5.6], [2.75, 6.1], [1.1, 6.5], [0, 6.5]]), metal)
  },
  'screw-nut': (metal, group) => {
    part(group, 'nut', turned([[0, 0.3], [6.2, 0.3], [6.5, 0.6], [6.5, 1.7], [6.2, 2], [3.4, 2.15], [3.2, 2.5], [3.2, 3.6], [2.9, 3.9], [0, 3.9]]), metal)
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2
      part(group, 'nut grip', new THREE.CylinderGeometry(0.24, 0.24, 1.3, 6).rotateX(Math.PI / 2), metal, [6.48 * Math.cos(a), 6.48 * Math.sin(a), -1.15])
    }
  }
}

function post (fitting, at, backZ, { metal, scale }) {
  if (fitting === 'butterfly-clutch' || fitting === 'two-clutches') return postAndClutch(at, backZ, { metal, scale })
  if (fitting === 'bare-post') return postAndClutch(at, backZ, { metal, clutch: false })
  const group = postAndClutch(at, backZ, { metal, clutch: false })
  const hold = new THREE.Group()
  HOLDS[fitting](metal, hold)
  hold.position.z = backZ
  hold.scale.set(scale, scale, 1)
  group.add(hold)
  group.name = fitting
  return group
}

/**
 * The bar pin of a brooch: a strip soldered to the back, a hinge at one end, a wheel catch at the
 * other and the pin between them. Drawn along x about its own centre, hinge at the reader's right.
 */
function barPin ({ half, x, y, angle }, backZ, metal) {
  const group = new THREE.Group()
  group.name = 'bar pin'
  const size = THREE.MathUtils.clamp(half / 13, 0.62, 1.25)
  const width = 2.6 * size
  const strip = new THREE.Shape()
  const [a, r] = [half, width / 2]
  strip.moveTo(-a + r, -r).lineTo(a - r, -r).absarc(a - r, 0, r, -Math.PI / 2, Math.PI / 2, false).lineTo(-a + r, r).absarc(-a + r, 0, r, Math.PI / 2, Math.PI * 1.5, false)
  part(group, 'bar', new THREE.ExtrudeGeometry(strip, { depth: 0.5, bevelEnabled: false, curveSegments: 16 }), metal, [0, 0, backZ - 0.48])
  const high = 2.7 * size
  const hinge = -half + 1.7 * size
  const catchAt = half - 1.7 * size
  for (const side of [-1, 1]) part(group, 'hinge ear', new THREE.BoxGeometry(1.7 * size, 0.4 * size, high + 0.8 * size), metal, [hinge, side * 1.05 * size, backZ - high / 2 - 0.5 * size])
  part(group, 'hinge pin', new THREE.CylinderGeometry(0.42 * size, 0.42 * size, 2.7 * size, 16), metal, [hinge, 0, backZ - high])
  const arm = catchAt - hinge + 1.1 * size
  part(group, 'pin arm', new THREE.CylinderGeometry(0.36 * size, 0.36 * size, arm, 16).rotateZ(Math.PI / 2), metal, [hinge + arm / 2, 0, backZ - high])
  part(group, 'pin arm point', new THREE.ConeGeometry(0.36 * size, 1.3 * size, 16).rotateZ(-Math.PI / 2), metal, [hinge + arm + 0.65 * size, 0, backZ - high])
  // The catch is an open ring round the pin's end, with the little wheel that locks it.
  part(group, 'catch stem', new THREE.BoxGeometry(1.5 * size, 0.9 * size, high - 0.9 * size), metal, [catchAt, 0, backZ - (high - 0.9 * size) / 2 - 0.3])
  part(group, 'catch', new THREE.TorusGeometry(1.15 * size, 0.5 * size, 12, 40, Math.PI * 1.65).rotateZ(-Math.PI * 0.2).rotateY(Math.PI / 2), metal, [catchAt, 0, backZ - high])
  part(group, 'catch wheel', new THREE.TorusGeometry(1.15 * size, 0.36 * size, 10, 40).rotateY(Math.PI / 2), metal, [catchAt + 0.75 * size, 0, backZ - high])
  part(group, 'catch tab', new THREE.CylinderGeometry(0.5 * size, 0.5 * size, 0.6 * size, 16), metal, [catchAt + 0.75 * size, 1.75 * size, backZ - high])
  group.position.set(x, y, 0)
  group.rotation.z = -THREE.MathUtils.degToRad(angle)
  return group
}

/**
 * The fitting of a recipe's backing, ready to add to a model.
 * @param {object} recipe
 * @param {{ width: number, height: number, z: number, post: { x: number, y: number }, metal: THREE.Material }} back
 *   The back's size, its plane, where a single post stands, and the fitting's metal.
 * @returns {THREE.Group | null}
 */
export function backFitting (recipe, { width, height, z, post: at, metal }) {
  const { fitting, bar, spread } = backingOf(recipe)
  if (fitting === 'none') return null
  if (fitting === 'bar-pin' || fitting === 'soldered-pin') {
    const steep = Math.abs(Math.sin(THREE.MathUtils.degToRad(bar.angle)))
    const half = (width * (1 - steep) + height * steep) * bar.span / 2
    const layout = { half, x: -(bar.x ?? 0) * width, y: bar.offset * height, angle: bar.angle }
    if (fitting === 'bar-pin') return barPin(layout, z, metal)
    const gauge = THREE.MathUtils.clamp(half / 26, 0.4, 0.75)
    return wirePin({ ...layout, gauge, gap: gauge * 6, tabs: false }, z, { wire: metal })
  }
  // The same clutch goes on a pin of any size, short of one that would be hidden behind it.
  const scale = (across) => Math.min(1, 0.86 * across / (2 * CLUTCH_RADIUS))
  if (fitting !== 'two-clutches') return post(fitting, at, z, { metal, scale: scale(Math.min(width, height)) })
  const pair = new THREE.Group()
  pair.name = 'two posts'
  const gap = width * spread
  for (const side of [-1, 1]) pair.add(post(fitting, { x: side * gap / 2, y: at.y }, z, { metal, scale: scale(Math.min(gap, width - gap, height)) }))
  return pair
}

