// A printed pin-back button as a three.js model, from a construction recipe (construction.js):
// the face shell turned from buttonProfile.js with the pin's drawing printed on it, a tin back
// recessed behind the rolled edge, and a generic safety pin across the back. Millimetres, face
// towards +z, as BadgeScene expects; its GLB export carries the printed face as a PNG texture.
//
// An oval is the same round body carried round an ellipse (buttonProfile.js's ovalPlacer): the rim
// keeps its width all round, the face is stretched across, and the drawing is still projected
// straight on from the front, so the lettering keeps its proportions. A round button is built
// exactly as before.

import * as THREE from 'three'
import { edgeText } from './edgeText.js'
import { broochPinLayout, buttonBackProfile, buttonProfile, ovalPlacer, profileNormals, stampedWireLayout, wellFor, wirePinLayout } from './buttonProfile.js'
import { springWire, wirePin } from './pinHardware.js'

export const FACE_TEXTURE_SIZE = 2048
const SEGMENTS = 192

/**
 * The drawing rasterised for the face, `size` across and as tall as its viewBox's proportions (a
 * square drawing, square): its ground colour first, so the corners and the edge outside the drawn
 * rim are the face's colour too.
 * @returns {Promise<HTMLCanvasElement>}
 */
export async function faceCanvas (svgText, background, size = FACE_TEXTURE_SIZE) {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml')
  const root = doc.documentElement
  if (root.nodeName !== 'svg') throw new Error('The face is not an SVG drawing')
  const [, , viewW, viewH] = (root.getAttribute('viewBox') ?? '0 0 1 1').split(/[\s,]+/).map(Number)
  const height = viewW > 0 && viewH > 0 ? Math.round(size * (viewH / viewW)) : size
  // Drawn at the canvas's own size, so the browser rasterises the vector there, not a 1000 px copy.
  root.setAttribute('width', String(size))
  root.setAttribute('height', String(height))
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = height
    const context = canvas.getContext('2d')
    context.fillStyle = background
    context.fillRect(0, 0, size, height)
    context.drawImage(image, 0, 0, size, height)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** The printed face's texture, from faceCanvas. */
export function faceTexture (canvas, { anisotropy = 8 } = {}) {
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = anisotropy
  map.name = 'printed face'
  return map
}

/**
 * A profile turned about the z axis. `uvAt(point, cos, sin)` gives each vertex's texture
 * coordinate; the normals come from the profile, so the seam and the centre stay smooth.
 */
function revolve (points, uvAt) {
  const normals = profileNormals(points)
  const ring = SEGMENTS + 1
  const position = new Float32Array(points.length * ring * 3)
  const normal = new Float32Array(points.length * ring * 3)
  const uv = new Float32Array(points.length * ring * 2)
  points.forEach((point, i) => {
    for (let j = 0; j < ring; j++) {
      const angle = (j / SEGMENTS) * Math.PI * 2
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const k = i * ring + j
      position.set([point.r * cos, point.r * sin, point.z], k * 3)
      normal.set([normals[i].nr * cos, normals[i].nr * sin, normals[i].nz], k * 3)
      uv.set(uvAt ? uvAt(point, cos, sin) : [j / SEGMENTS, i / (points.length - 1)], k * 2)
    }
  })
  const index = []
  for (let i = 0; i < points.length - 1; i++) {
    for (let j = 0; j < SEGMENTS; j++) {
      const a = i * ring + j
      const b = (i + 1) * ring + j
      // Two triangles a quad, wound to face along the profile's normal.
      index.push(a, b, b + 1, a, b + 1, a + 1)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geometry.setIndex(index)
  return geometry
}

/**
 * The face shell. Its texture is projected straight on from the front: a point's (x, y) is where it
 * is in the drawing, so the lettering is undistorted on a flat face and follows a dome without
 * stretching. The side, the curl and the lip sit just inside the drawn circle's rim, the ground.
 */
function shellGeometry (profile) {
  const { radius } = profile
  const edge = 0.995 * radius
  return revolve(profile.points, (point, cos, sin) => {
    const r = point.printed ? Math.min(point.r, radius) : edge
    return [0.5 + (r * cos) / (2 * radius), 0.5 + (r * sin) / (2 * radius)]
  })
}

/**
 * A profile carried round an oval: `place(r, t)` sets each ring's (x, y) (ovalPlacer), and the
 * normals are taken from the placed surface itself, across the profile and along the ring, so the
 * stretched face shades as the shape it is. `uvAt(point, x, y, t)` gives the texture coordinate.
 */
function revolveOval (points, place, uvAt) {
  const normals = profileNormals(points)
  const ring = SEGMENTS + 1
  const position = new Float32Array(points.length * ring * 3)
  const normal = new Float32Array(points.length * ring * 3)
  const uv = new Float32Array(points.length * ring * 2)
  const h = 1e-3
  points.forEach((point, i) => {
    const { nr, nz } = normals[i]
    const tr = nz
    const tz = -nr
    for (let j = 0; j < ring; j++) {
      const t = (j / SEGMENTS) * Math.PI * 2
      const [x, y] = place(point.r, t)
      // Across the profile: the placement's change with r, along the profile's own tangent.
      const r0 = Math.max(0, point.r - h)
      const [xa, ya] = place(r0, t)
      const [xb, yb] = place(point.r + h, t)
      const dr = point.r + h - r0
      const across = [((xb - xa) / dr) * tr, ((yb - ya) / dr) * tr, tz]
      // Along the ring.
      const [xc, yc] = place(point.r, t - h)
      const [xd, yd] = place(point.r, t + h)
      const along = [(xd - xc) / (2 * h), (yd - yc) / (2 * h), 0]
      let n = [
        across[1] * along[2] - across[2] * along[1],
        across[2] * along[0] - across[0] * along[2],
        across[0] * along[1] - across[1] * along[0]
      ]
      const length = Math.hypot(...n)
      // At the centre the ring has no length; there the profile's own normal is the answer.
      n = length > 1e-9 ? n.map((value) => value / length) : [nr * Math.cos(t), nr * Math.sin(t), nz]
      const k = i * ring + j
      position.set([x, y, point.z], k * 3)
      normal.set(n, k * 3)
      uv.set(uvAt ? uvAt(point, x, y, t) : [j / SEGMENTS, i / (points.length - 1)], k * 2)
    }
  })
  const index = []
  for (let i = 0; i < points.length - 1; i++) {
    for (let j = 0; j < SEGMENTS; j++) {
      const a = i * ring + j
      const b = (i + 1) * ring + j
      index.push(a, b, b + 1, a, b + 1, a + 1)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geometry.setIndex(index)
  return geometry
}

/**
 * An oval's face shell. The texture is projected straight on, as for a round face: a point's
 * (x, y) is scaled to the drawn rim (`rim`, in the drawing's units, inside a `view` w × h drawing),
 * so the lettering keeps its proportions; the side, curl and lip take the ground just inside it.
 */
function ovalShellGeometry (profile, place, { aspect, rim, view }) {
  const a = profile.radius * aspect
  const b = profile.radius
  const toUv = (x, y) => [(rim.cx + (x / a) * rim.rx) / view.w, 1 - (rim.cy - (y / b) * rim.ry) / view.h]
  return revolveOval(profile.points, place, (point, x, y, t) => (point.printed
    ? toUv(x, y)
    : toUv(0.995 * a * Math.cos(t), 0.995 * b * Math.sin(t))))
}

/** The recessed sheet, with genuine openings under the two pressed mounting tabs. */
function recessedBack (profile, material, fittingLayout) {
  const { points, wellRadius, wellZ } = buttonBackProfile(profile, 'recessed-well')
  const group = new THREE.Group()
  group.name = 'tin back'
  const shoulder = new THREE.Mesh(revolve(points.slice(0, -2), null), material)
  shoulder.name = 'recessed back shoulder'
  group.add(shoulder)
  const floor = new THREE.Shape()
  floor.absarc(0, 0, wellRadius, 0, Math.PI * 2, false)
  if (fittingLayout) {
    const { anchors, holeRadius } = fittingLayout
    for (const { x, y } of anchors) {
      const hole = new THREE.Path()
      hole.absarc(x, y, holeRadius, 0, Math.PI * 2, true)
      floor.holes.push(hole)
    }
  }
  // ShapeGeometry faces +z; turning it round faces the back. The pair of holes is symmetric.
  const geometry = new THREE.ShapeGeometry(floor, SEGMENTS / 2)
  geometry.rotateY(Math.PI)
  geometry.translate(0, 0, wellZ)
  const sheet = new THREE.Mesh(geometry, material)
  sheet.name = 'recessed back floor'
  group.add(sheet)
  return group
}

const helix = ({ x, zAxis, radius, pitch, turns, steps = 28 }) => Array.from({ length: Math.round(turns * steps) + 1 }, (_, i) => {
  const angle = (i / steps) * Math.PI * 2
  return new THREE.Vector3(x - (pitch * angle) / (Math.PI * 2), radius * Math.sin(angle), zAxis + radius * Math.cos(angle))
})

const line = (from, to, step = 0.6) => {
  const count = Math.max(1, Math.ceil(from.distanceTo(to) / step))
  return Array.from({ length: count }, (_, i) => from.clone().lerp(to, (i + 1) / count))
}

/**
 * A generic safety pin across the back: a wire bar lying on the tin, a coil at one end, the arm
 * back across to a hooked catch at the other, with its point just past it.
 */
function safetyPin ({ plateZ, lipRadius }, steel, reach = lipRadius) {
  const wire = 0.45
  const coil = 1.25
  const pitch = 1.05
  // `reach`: how far the lip's edge is from the centre along the pin; on an oval, the long way.
  const half = 0.72 * reach
  const zBar = plateZ - wire
  const zAxis = zBar - coil
  const zTop = zAxis - coil
  const xCatch = half - 0.3
  const xCoil = -half + 3.7

  const start = new THREE.Vector3(xCatch + 0.6, 0, zBar)
  const coilPoints = helix({ x: xCoil, zAxis, radius: coil, pitch, turns: 3.5 })
  const coilEnd = coilPoints[coilPoints.length - 1]
  // The arm clears the coil's turns, then runs down to rest in the catch.
  const lift = new THREE.Vector3(coilEnd.x + 0.9, 0, zTop - 2 * wire - 0.05)
  const clear = new THREE.Vector3(xCoil + 1.2, 0, zTop - 2 * wire - 0.05)
  const rest = new THREE.Vector3(half + 0.6, 0, zTop + 0.15)
  const path = [start, ...line(start, new THREE.Vector3(xCoil, 0, zBar)).slice(0, -1), ...coilPoints, lift, ...line(lift, clear), ...line(clear, rest)]
  const curve = new THREE.CatmullRomCurve3(path, false, 'centripetal')
  const group = new THREE.Group()
  group.name = 'safety pin'
  const add = (geometry, name) => {
    const mesh = new THREE.Mesh(geometry, steel)
    mesh.name = name
    group.add(mesh)
    return mesh
  }
  add(new THREE.TubeGeometry(curve, path.length * 3, wire, 12, false), 'pin wire')
  add(new THREE.SphereGeometry(wire, 16, 12), 'pin wire end').position.copy(start)
  const point = add(new THREE.ConeGeometry(wire, 1.8, 16), 'pin point')
  const along = rest.clone().sub(clear).normalize()
  point.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), along)
  point.position.copy(rest).addScaledVector(along, 0.9)

  // The catch: a hook rising from the tin round the far side of the arm, open towards the coil.
  const zArm = rest.z - (rest.z - clear.z) * (0.9 / rest.distanceTo(clear))
  const hookRadius = wire + 0.55
  const hook = [new THREE.Vector3(xCatch, -hookRadius, plateZ + 0.2), new THREE.Vector3(xCatch, -hookRadius, zArm - 0.3)]
  for (let i = 0; i <= 14; i++) {
    const angle = Math.PI + (i / 14) * (Math.PI + 0.7)
    hook.push(new THREE.Vector3(xCatch, hookRadius * Math.cos(angle), zArm + hookRadius * Math.sin(angle)))
  }
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hook, false, 'centripetal'), 48, 0.5, 12, false), 'catch')
  add(new THREE.SphereGeometry(0.5, 12, 10), 'catch end').position.copy(hook[hook.length - 1])
  return group
}

/**
 * The photographed fitting is one upper wire held by pressed tabs, without the generic pin's
 * exposed multi-turn coil. The mounting holes are in the back sheet itself. Small dark surfaces
 * set inside them stand for the unlit cavity between the face shell and the back.
 */
function stampedWirePin (profile, steel, tin) {
  const { anchors, holeRadius: r, wireRadius: wire, wireZ, wellZ, half, y } = stampedWireLayout(profile)
  const group = new THREE.Group()
  group.name = 'stamped wire safety pin'
  const add = (geometry, material, name) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.name = name
    group.add(mesh)
    return mesh
  }
  const shadow = new THREE.MeshStandardMaterial({ name: 'mounting cavity', color: '#343738', metalness: 0.65, roughness: 0.9 })
  for (const [i, { x, y: ay }] of anchors.entries()) {
    const interior = new THREE.CircleGeometry(r * 1.03, 32)
    interior.rotateY(Math.PI)
    const recess = add(interior, shadow, `mounting cavity ${i + 1}`)
    recess.position.set(x, ay, wellZ + 0.45 * wire)

    // A tongue starts on the sheet below each opening and bends out toward the wire.
    const tab = new THREE.Shape()
    tab.moveTo(-0.85 * r, -1.02 * r)
    tab.lineTo(0.85 * r, -1.02 * r)
    tab.lineTo(0.85 * r, 0.12 * r)
    tab.quadraticCurveTo(0.85 * r, 0.44 * r, 0.48 * r, 0.44 * r)
    tab.lineTo(-0.48 * r, 0.44 * r)
    tab.quadraticCurveTo(-0.85 * r, 0.44 * r, -0.85 * r, 0.12 * r)
    tab.closePath()
    const pressed = new THREE.ExtrudeGeometry(tab, { depth: 0.45 * wire, bevelEnabled: false, curveSegments: 12 })
    const p = pressed.getAttribute('position')
    for (let j = 0; j < p.count; j++) {
      const t = Math.max(0, Math.min(1, (p.getY(j) + r) / (1.44 * r)))
      p.setZ(j, p.getZ(j) - 2.2 * wire * t * t)
    }
    pressed.computeVertexNormals()
    add(pressed, tin, `pressed mounting tab ${i + 1}`).position.set(x, ay, wellZ - 0.45 * wire)
  }

  // Specify left and right as seen from the back; model +x appears left from that camera.
  const backPoint = (x, py, z) => new THREE.Vector3(-x, py, z)
  const bar = [
    backPoint(-half - 0.10 * r, y, wireZ),
    backPoint(half - 0.2 * r, y, wireZ),
    backPoint(half + 0.42 * r, y + 0.04 * r, wireZ + 0.18 * r),
    backPoint(half + 0.36 * r, y + 0.48 * r, wireZ + 0.20 * r),
    backPoint(half - 0.58 * r, y + 0.46 * r, wellZ - wire)
  ]
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bar, false, 'centripetal'), 160, wire, 12, false), steel, 'upper pin wire')
  const point = add(new THREE.ConeGeometry(wire, 3.1 * wire, 16), steel, 'pin point')
  point.rotation.z = -Math.PI / 2
  point.position.copy(bar[0]).add(new THREE.Vector3(1.55 * wire, 0, 0))

  const catchPoints = [
    backPoint(-half - 0.32 * r, y + 0.25 * r, wellZ - wire),
    backPoint(-half - 0.38 * r, y - 0.65 * r, wireZ),
    backPoint(-half, y - 0.83 * r, wireZ - 0.35 * wire),
    backPoint(-half + 0.40 * r, y - 0.60 * r, wireZ - 0.5 * wire),
    backPoint(-half + 0.40 * r, y + 0.30 * r, wireZ - 0.5 * wire)
  ]
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(catchPoints, false, 'centripetal'), 64, wire, 12, false), steel, 'wire catch')
  return group
}

/**
 * A horizontal safety pin with a spring eye, two separated legs and a keeper, as on the supplied
 * anniversary button. It is mounted below centre on the well, rather than on the outer rim. The
 * coordinates are described from the back so that the spring stays on the viewer's left.
 */
function broochPin (profile, metal, tin) {
  const { half, y, upperY, eyeRadius: eye, wireRadius: wire, wireZ, wellZ, anchors, holeRadius } = broochPinLayout(profile)
  const group = new THREE.Group()
  group.name = 'brooch safety pin'
  const point = (x, py, z) => new THREE.Vector3(-x, py, z)
  const add = (geometry, material, name) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.name = name
    group.add(mesh)
    return mesh
  }
  const tube = (points, name, radius = wire) => add(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, false, 'centripetal'), Math.max(64, points.length * 3), radius, 12, false),
    metal,
    name
  )

  // The fixed lower leg runs into a planar spring eye. The moving leg leaves the eye above it
  // and crosses to the keeper, with a small rearward offset so the wires cannot intersect.
  const start = point(half, y, wireZ)
  const eyeStart = point(-half, y, wireZ)
  const eyePoints = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60
    const angle = -Math.PI / 2 - t * Math.PI * 2.5
    return point(-half + eye * Math.cos(angle), y + eye + eye * Math.sin(angle), wireZ - t * 1.2 * wire)
  })
  const armZ = wireZ - 1.2 * wire
  const armStart = point(-half + eye, upperY, armZ)
  const armEnd = point(half + 0.4 * wire, upperY, armZ)
  const wirePoints = [start, ...line(start, eyeStart).slice(0, -1), ...eyePoints,
    ...line(eyePoints.at(-1), armStart), ...line(armStart, armEnd)]
  tube(wirePoints, 'brooch pin wire')
  add(new THREE.SphereGeometry(wire, 12, 10), metal, 'brooch wire end').position.copy(start)
  const tip = add(new THREE.ConeGeometry(wire, 2.6 * wire, 16), metal, 'brooch pin point')
  tip.rotation.z = Math.PI / 2
  tip.position.copy(armEnd).add(new THREE.Vector3(-1.3 * wire, 0, 0))

  // A raised keeper arches over the moving leg and returns to the fixed leg. Its open end is
  // visible beside the wire; the point sits inside its protected span.
  const keeper = [point(half - eye * 0.75, y, wireZ + 0.5 * wire), point(half - eye * 0.75, upperY, armZ - 1.1 * wire)]
  for (let i = 1; i <= 16; i++) {
    const angle = Math.PI - i * Math.PI / 16
    keeper.push(point(half + eye * 0.75 * Math.cos(angle), upperY + eye * 0.75 * Math.sin(angle), armZ - 1.1 * wire))
  }
  keeper.push(point(half + eye * 0.75, y + 0.7 * wire, wireZ - 0.2 * wire))
  tube(keeper, 'brooch keeper', wire * 1.12)
  add(new THREE.SphereGeometry(wire * 1.12, 12, 10), metal, 'brooch keeper end').position.copy(keeper.at(-1))

  const shadow = new THREE.MeshStandardMaterial({ name: 'brooch mounting cavity', color: '#343738', metalness: 0.65, roughness: 0.9 })
  for (const [i, { x, y: ay }] of anchors.entries()) {
    const cavity = new THREE.CircleGeometry(holeRadius * 1.03, 32)
    cavity.rotateY(Math.PI)
    add(cavity, shadow, `brooch mounting cavity ${i + 1}`).position.set(x, ay, wellZ + 0.45 * wire)
    // These small folded tabs are separate from the wire and arise from the metal back sheet.
    const tab = new THREE.BoxGeometry(holeRadius * 1.5, holeRadius * 1.8, wire * 0.5, 1, 8, 1)
    const positions = tab.getAttribute('position')
    for (let j = 0; j < positions.count; j++) {
      const t = (positions.getY(j) / (holeRadius * 1.8)) + 0.5
      positions.setZ(j, positions.getZ(j) - Math.sin(Math.PI * t) * wire * 1.3)
    }
    tab.computeVertexNormals()
    add(tab, tin, `brooch mounting tab ${i + 1}`).position.set(x, ay, wellZ - wire * 0.25)
  }
  return group
}

/** A photographed wire, laid on the back's floor, with the inside of the button behind any ports. */
function wiredPin (recipe, profile, layout, steel, tin) {
  const { wellZ } = buttonBackProfile(profile, recipe.backStyle)
  if (recipe.fittingStyle === 'spring-wire') return springWire(layout, wellZ, { wire: steel })
  const pin = wirePin({ ...layout, tabs: !layout.anchors.length }, wellZ, { wire: steel, sheet: layout.anchors.length ? steel : tin })
  if (!layout.anchors.length) return pin
  const group = new THREE.Group()
  group.name = 'pin through ports'
  const inside = new THREE.MeshStandardMaterial({ name: 'paper behind the ports', color: '#c9bd9c', roughness: 0.95 })
  for (const [i, { x, y }] of layout.anchors.entries()) {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(layout.holeRadius * 1.04, 40).rotateY(Math.PI), inside)
    disc.name = `port ${i + 1}`
    disc.position.set(x, y, wellZ + 0.5)
    group.add(disc)
  }
  group.add(pin)
  return group
}

/**
 * Where a point of the drawing sits on the face, in the model's millimetres: the inverse of the
 * straight-on projection the face shells print with. `view` is the drawing's viewBox ({ x, y, w,
 * h }); `dome` the face's current dome, which sets the printed radius.
 */
export function facePoint (recipe, view, dome, px, py) {
  const { radius } = buttonProfile({ diameterMm: recipe.diameterMm, dome })
  if (recipe.shape === 'oval') {
    const { rim } = recipe.face
    return { x: ((px - view.x - rim.cx) / rim.rx) * radius * recipe.aspect, y: ((rim.cy - (py - view.y)) / rim.ry) * radius }
  }
  return { x: (((px - view.x) / view.w) - 0.5) * 2 * radius, y: (0.5 - ((py - view.y) / view.h)) * 2 * radius }
}

/** The drawing's point under a texture coordinate of the face (a raycast's `uv`), in its own units. */
export const drawingPoint = (view, uv) => ({ x: view.x + uv.x * view.w, y: view.y + (1 - uv.y) * view.h })

/** The enamel blank's back and edge also have UVs, but only its first material carries artwork. */
export const pointOnFace = (view, hit) => hit?.uv && hit.face.materialIndex === 0 && hit.face.normal.z > 0
  ? drawingPoint(view, hit.uv)
  : null

/**
 * @param {object} recipe  A pin's construction (construction.js).
 * @param {{ map: THREE.Texture, dome?: number }} options  The printed face, and a dome to use in
 *   place of the recipe's.
 * @returns {{ group: THREE.Group, shell: THREE.Mesh, setMap: (map: THREE.Texture) => void, setDome: (dome: number) => void }}
 */
export function buildPrintedButton (recipe, { map, dome = recipe.dome }) {
  const profileAt = (rise) => buttonProfile({ diameterMm: recipe.diameterMm, dome: rise, backStyle: recipe.backStyle, well: wellFor(recipe) })
  let profile = profileAt(dome)
  const oval = recipe.shape === 'oval'
  // A celluloid face is a clear, glossy film over the print; a printed one is matte ink.
  const face = recipe.finish === 'celluloid'
    ? new THREE.MeshPhysicalMaterial({ name: 'celluloid face', map, roughness: 0.5, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.1 })
    : new THREE.MeshStandardMaterial({ name: 'printed face', map, roughness: 0.7, metalness: 0 })
  const tin = new THREE.MeshStandardMaterial({ name: 'tin back', color: recipe.backColor ?? '#d3d0c9', metalness: 0.95, roughness: 0.3, envMapIntensity: 1.3 })
  const steel = new THREE.MeshStandardMaterial({ name: recipe.fittingColor ? 'pin fitting' : 'steel', color: recipe.fittingColor ?? '#c4c8cc', metalness: 0.95, roughness: 0.24, envMapIntensity: 1.5 })

  const place = oval ? ovalPlacer({ radius: profile.radius, aspect: recipe.aspect }) : null
  const shellOf = (shape) => (oval ? ovalShellGeometry(shape, place, { aspect: recipe.aspect, rim: recipe.face.rim, view: recipe.face.view }) : shellGeometry(shape))

  const group = new THREE.Group()
  group.name = oval ? 'printed oval button' : 'printed button'
  const shell = new THREE.Mesh(shellOf(profile), face)
  shell.name = 'face shell'
  const stamped = recipe.fittingStyle === 'stamped-wire'
  const brooch = recipe.fittingStyle === 'brooch-pin'
  const wired = recipe.fittingStyle === 'wire-pin' || recipe.fittingStyle === 'spring-wire'
  const fittingLayout = stamped ? stampedWireLayout(profile) : brooch ? broochPinLayout(profile) : wired ? wirePinLayout(recipe) : null
  const backPoints = buttonBackProfile(profile).points
  const back = recipe.backStyle === 'recessed-well'
    ? recessedBack(profile, tin, fittingLayout)
    : new THREE.Mesh(oval ? revolveOval(backPoints, place, null) : revolve(backPoints, null), tin)
  back.name = 'tin back'
  const reach = oval ? place(profile.lipRadius, 0)[0] : profile.lipRadius
  group.add(shell, back, wired ? wiredPin(recipe, profile, fittingLayout, steel, tin) : stamped ? stampedWirePin(profile, steel, tin) : brooch ? broochPin(profile, steel, tin) : safetyPin(profile, steel, reach))
  if (recipe.edgeText) group.add(edgeText(profile, recipe.edgeText))

  return {
    group,
    /** The face shell, for picking a point of the drawing and printing it afresh. */
    shell,
    /** Print a new face, as when a part is spotlit; the old texture is the caller's to dispose of. */
    setMap (next) {
      face.map = next
      face.needsUpdate = true
    },
    /** Reshape the face (the back and the pin stay where they are). */
    setDome (next) {
      profile = profileAt(next)
      const before = shell.geometry
      shell.geometry = shellOf(profile)
      before.dispose()
    }
  }
}

