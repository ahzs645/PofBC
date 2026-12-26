// The fittings on the back of a pin, shared by every construction: a wire safety pin, a one-piece
// spring wire, and a post with a butterfly clutch. Their forms follow the reverse photographs held
// with the collection (public/pins/photos/*-back.jpg, the E-Team reverse). Sizes are typical ones.
//
// Millimetres. A back faces −z. The wire fittings are laid out as seen from behind, so `u` runs to
// the reader's right on the reverse, which is −x on the model.

import * as THREE from 'three'

const tube = (points, radius, { closed = false, segments = Math.max(24, points.length * 6), sides = 12 } = {}) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed, 'centripetal'), segments, radius, sides, closed)

const group = (name) => {
  const out = new THREE.Group()
  out.name = name
  return {
    out,
    add (geometry, material, part) {
      const mesh = new THREE.Mesh(geometry, material)
      mesh.name = part
      out.add(mesh)
      return mesh
    }
  }
}

const MIRROR = new THREE.Matrix4().makeScale(-1, 1, 1)

/** Place a fitting drawn about its own centre: its angle is the rise from left to right seen from behind. */
const settle = (out, { x = 0, y = 0, angle = 0, eyeRight = false }) => {
  out.position.set(x, y, 0)
  if (eyeRight) for (const part of out.children) part.applyMatrix4(MIRROR)
  out.rotation.z = -THREE.MathUtils.degToRad(angle)
  return out
}

/**
 * A safety pin: a fixed leg lying on the back, a spring eye at one end, the moving arm above it and
 * a folded catch over the arm's point at the other.
 * @param {{ half: number, gap: number, gauge: number, x?: number, y?: number, angle?: number, tabs?: boolean, eyeRight?: boolean }} layout
 *   `half` is half the arm's length, `gap` how far the legs stand apart, `gauge` the wire's
 *   radius; the spring eye is at the left seen from behind, or at the right with `eyeRight`.
 * @param {number} surface  z of the sheet it is fixed to.
 */
export function wirePin (layout, surface, { wire, sheet = wire }) {
  const { half, gap, gauge, tabs = true } = layout
  const { out, add } = group('wire safety pin')
  const at = (u, v, height) => new THREE.Vector3(-u, v, surface - height)
  const low = gauge
  const high = 3.4 * gauge
  const arm = new THREE.CylinderGeometry(gauge * 0.9, gauge * 0.9, 2 * half, 20).rotateZ(Math.PI / 2)
  add(arm, wire, 'pin arm').position.copy(at(0, 0, high))

  // One wire: along the back, one and a half turns round the eye, and out along the arm.
  const eye = gap / 2
  const spring = [at(half - gauge, -gap, low), at(0, -gap, low), at(-half + eye, -gap, low)]
  const turns = 48
  for (let i = 1; i <= turns; i++) {
    const t = i / turns
    const a = -Math.PI / 2 - t * 3 * Math.PI
    spring.push(at(-half + eye + eye * Math.cos(a), -eye + eye * Math.sin(a), low + (high - low) * t))
  }
  add(tube(spring, gauge, { segments: 220 }), wire, 'fixed leg and spring eye')

  // The catch rises from the fixed leg, folds over the arm and turns back down beyond it.
  const u = half - 1.6 * gauge
  const fold = [
    at(u, -gap, low), at(u, -gap * 0.8, high + 0.6 * gauge), at(u, -gauge, high + 2.3 * gauge),
    at(u, 1.3 * gauge, high + 2.1 * gauge), at(u, 2.3 * gauge, high + 0.4 * gauge), at(u, 1.9 * gauge, low)
  ]
  const hook = tube(fold, gauge * 0.62, { segments: 60 })
  // Sheet metal, not wire: wider along the pin than it is thick.
  const p = hook.getAttribute('position')
  for (let i = 0; i < p.count; i++) p.setX(i, -u + (p.getX(i) + u) * 2.9)
  hook.computeVertexNormals()
  add(hook, sheet, 'catch')

  if (tabs) {
    for (const side of [-1, 1]) {
      const tab = new THREE.CylinderGeometry(gauge * 2.1, gauge * 2.1, gauge * 3.4, 24, 1, false, 0, Math.PI)
      tab.rotateZ(Math.PI / 2).rotateX(Math.PI)
      const clamp = add(tab, sheet, `mounting tab ${side < 0 ? 1 : 2}`)
      clamp.scale.z = 0.95
      clamp.rotation.x = Math.PI
      clamp.position.copy(at(side * half * 0.62, -gap, 0))
    }
  }
  return settle(out, layout)
}

/** One springy wire held under the lip at both ends, forked where it is pinched to open it. */
export function springWire ({ half, gauge, x, y, angle }, surface, { wire }) {
  const { out, add } = group('spring wire')
  const at = (u, v, height) => new THREE.Vector3(-u, v, surface - height)
  const height = 2.6 * gauge
  const arm = new THREE.CylinderGeometry(gauge, gauge, 2 * half, 20).rotateZ(Math.PI / 2)
  add(arm, wire, 'pin arm').position.copy(at(0, 0, height))
  for (const side of [-1, 1]) {
    const prong = [
      at(-half * 0.9, 0, height), at(-half * 0.94, side * 2.6 * gauge, height + 1.4 * gauge),
      at(-half * 0.99, side * 5 * gauge, height + 1.5 * gauge), at(-half * 1.05, side * 5.8 * gauge, height)
    ]
    add(tube(prong, gauge * 0.95), wire, `fork ${side < 0 ? 1 : 2}`)
  }
  add(new THREE.SphereGeometry(gauge * 1.7, 20, 14), wire, 'seat').position.copy(at(half * 0.985, 0, height))
  return settle(out, { x, y, angle })
}

export const CLUTCH_RADIUS = 4.76

/**
 * A butterfly clutch from behind: a round dish with a rolled rim, and two wings folded in from its
 * sides. Each wing is a loop, so the pair read as two D-shaped openings with a ridge between them.
 * `turn` is how the clutch happens to sit on the post. It turns freely, so it is never evidence.
 */
export function butterflyClutch (metal, { turn = -0.6, scale = 1 } = {}) {
  const { out, add } = group('butterfly clutch')
  const dish = new THREE.LatheGeometry([
    [0.45, -0.32], [2.9, -0.32], [3.9, -0.42], [4.5, -0.78], [4.53, -0.62], [4.3, 0.02], [0.45, 0.02], [0.45, -0.32]
  ].map(([r, z]) => new THREE.Vector2(r, z)), 96).rotateX(Math.PI / 2)
  // LatheGeometry turns about y; laid over, its y is the model's z and its faces stay outward.
  dish.computeVertexNormals()
  add(dish, metal, 'clutch plate')
  const rim = new THREE.TorusGeometry(4.53, 0.23, 12, 96)
  add(rim, metal, 'rolled edge').position.z = -0.72
  for (const side of [-1, 1]) {
    // A flat band carried round a D: the straight side is the ridge and stands highest.
    const steps = 96
    const loop = Array.from({ length: steps }, (_, i) => {
      const a = (i / steps) * Math.PI * 2
      const inward = (1 - Math.cos(a)) / 2
      const reach = 1.75 * Math.cos(a)
      const straight = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.72
      return new THREE.Vector3(2.32 + reach, 3.15 * straight * (0.86 + 0.14 * inward), -0.85 - 1.5 * inward ** 0.8)
    })
    const curve = new THREE.CatmullRomCurve3(loop, true)
    const band = 10
    const position = []
    const index = []
    const centre = new THREE.Vector3(2.32, 0, 0)
    for (let i = 0; i <= steps; i++) {
      const point = curve.getPoint((i % steps) / steps)
      const outward = point.clone().sub(centre).setZ(0).normalize()
      for (let j = 0; j < band; j++) {
        const b = (j / band) * Math.PI * 2
        position.push(
          side * (point.x + outward.x * 0.62 * Math.cos(b)), point.y + outward.y * 0.62 * Math.cos(b), point.z + 0.24 * Math.sin(b)
        )
      }
    }
    for (let i = 0; i < steps; i++) for (let j = 0; j < band; j++) {
      const a = i * band + j
      const b = i * band + (j + 1) % band
      const c = a + band
      const d = b + band
      if (side > 0) index.push(a, c, b, b, c, d)
      else index.push(a, b, c, b, d, c)
    }
    const wing = new THREE.BufferGeometry()
    wing.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
    wing.setIndex(index)
    wing.computeVertexNormals()
    // The seam's two rings are the same points: share their normals, so no line shows across the band.
    const normal = wing.getAttribute('normal')
    for (let j = 0; j < band; j++) {
      const end = steps * band + j
      const n = new THREE.Vector3().fromBufferAttribute(normal, j).add(new THREE.Vector3().fromBufferAttribute(normal, end)).normalize()
      normal.setXYZ(j, n.x, n.y, n.z)
      normal.setXYZ(end, n.x, n.y, n.z)
    }
    add(wing, metal, side > 0 ? 'clutch wing right' : 'clutch wing left')
  }
  out.rotation.z = turn
  out.scale.setScalar(scale)
  return out
}

/** A post soldered to a metal back, or a steel spike moulded into a plastic one, with its clutch. */
export function postAndClutch ({ x, y }, backZ, { metal, post = metal, boss = null, clutch = true, turn, scale = 1 }) {
  const { out, add } = group(clutch ? 'post and clutch' : 'post')
  const along = (geometry, material, part, z) => { add(geometry.rotateX(Math.PI / 2), material, part).position.z = z }
  // rotateX(90°) sends +y to +z, so a cylinder's bottom radius is the end away from the pin.
  if (boss) along(new THREE.CylinderGeometry(1.75, 1.05, 1.5, 40), boss, 'moulded boss', backZ - 0.74)
  else along(new THREE.CylinderGeometry(1.45, 1.25, 0.28, 32), post, 'pad', backZ - 0.13)
  along(new THREE.CylinderGeometry(0.47, 0.47, 5.4, 24), post, 'post', backZ - 2.7)
  along(new THREE.CylinderGeometry(0.47, 0.06, 1.5, 24), post, 'post point', backZ - 6.15)
  if (clutch) {
    const held = butterflyClutch(metal, { turn, scale })
    held.position.z = backZ - (boss ? 2.2 : 1.7)
    out.add(held)
  }
  out.position.set(x, y, 0)
  return out
}
