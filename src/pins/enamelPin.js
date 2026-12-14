// An enamel pin as a three.js model, from a construction recipe (construction.js): a metal blank
// cut to the drawing's outline with a rounded edge, the drawing on its face, and a generic post and
// butterfly clutch behind. Millimetres, face towards +z with the face at z = 0, as BadgeScene
// expects; its GLB export carries the face as a PNG texture.
//
// The face is the drawing projected straight on, as on a printed button (printedButton.js), so the
// stage's spotlight and a click on a part work the same way. What makes it read as an enamel pin is
// read from the drawing itself: the pixels painted in the recipe's metal colour are the plated
// metal lines, which stand up from the enamel (a bump map) and shine (metalness), and everything
// else is enamel, glossy and not metal. Soft enamel sits below the lines; hard enamel is polished
// flush with them, so only a trace of the lines' edges shows.

import * as THREE from 'three'
import { fieldTexture } from '../badges/stipple.js'
import { heightMm } from './construction.js'

/** Millimetres per drawing unit, and the drawing point a model point stands for, and back. */
export const pinScale = (recipe) => recipe.widthMm / recipe.face.view.w

/**
 * Where a point of the drawing sits on the pin's face, in the model's millimetres: the model is
 * centred on the drawing's centre. `view` is the drawing's viewBox ({ x, y, w, h }).
 */
export function enamelFacePoint (recipe, view, px, py) {
  const s = pinScale(recipe)
  return { x: (px - view.x - view.w / 2) * s, y: (view.h / 2 - (py - view.y)) * s }
}

// ── The outline ─────────────────────────────────────────────────────────────────────────────────

const COMMAND = /([MLHVCSQTZmlhvcsqtz])([^MLHVCSQTZmlhvcsqtz]*)/g
const NUMBER = /[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g

/**
 * An SVG path's outline as points, in its own units: lines as they are, curves sampled. Enough of
 * SVG for a die line (M L H V C S Q T Z, absolute and relative; no arcs), one closed contour.
 * @returns {{ x: number, y: number }[]}
 */
export function outlinePoints (d, { steps = 12 } = {}) {
  const points = []
  let x = 0; let y = 0; let startX = 0; let startY = 0
  let control = null
  const to = (nx, ny) => { x = nx; y = ny; points.push({ x, y }) }
  const quad = (cx, cy, ex, ey) => {
    const [x0, y0] = [x, y]
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const u = 1 - t
      to(u * u * x0 + 2 * u * t * cx + t * t * ex, u * u * y0 + 2 * u * t * cy + t * t * ey)
    }
    x = ex; y = ey
  }
  const cubic = (c1x, c1y, c2x, c2y, ex, ey) => {
    const [x0, y0] = [x, y]
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const u = 1 - t
      to(u * u * u * x0 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * ex, u * u * u * y0 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * ey)
    }
    x = ex; y = ey
  }
  for (const [, letter, args] of d.matchAll(COMMAND)) {
    const v = (args.match(NUMBER) ?? []).map(Number)
    const rel = letter === letter.toLowerCase()
    const op = letter.toUpperCase()
    if (op === 'Z') { x = startX; y = startY; control = null; continue }
    if (op === 'M') {
      if (points.length) throw new Error('The outline has more than one contour.')
      x = (rel ? x : 0) + v[0]; y = (rel ? y : 0) + v[1]; startX = x; startY = y
      points.push({ x, y })
      for (let i = 2; i + 1 < v.length; i += 2) to((rel ? x : 0) + v[i], (rel ? y : 0) + v[i + 1])
      control = null
      continue
    }
    if (op === 'H') { for (const n of v) to((rel ? x : 0) + n, y); control = null; continue }
    if (op === 'V') { for (const n of v) to(x, (rel ? y : 0) + n); control = null; continue }
    if (op === 'L') { for (let i = 0; i + 1 < v.length; i += 2) to((rel ? x : 0) + v[i], (rel ? y : 0) + v[i + 1]); control = null; continue }
    if (op === 'Q') {
      for (let i = 0; i + 3 < v.length; i += 4) {
        const o = rel ? [x, y] : [0, 0]
        control = { op: 'Q', x: o[0] + v[i], y: o[1] + v[i + 1] }
        quad(control.x, control.y, o[0] + v[i + 2], o[1] + v[i + 3])
      }
      continue
    }
    if (op === 'T') {
      for (let i = 0; i + 1 < v.length; i += 2) {
        const o = rel ? [x, y] : [0, 0]
        const c = control?.op === 'Q' ? { x: 2 * x - control.x, y: 2 * y - control.y } : { x, y }
        control = { op: 'Q', ...c }
        quad(c.x, c.y, o[0] + v[i], o[1] + v[i + 1])
      }
      continue
    }
    if (op === 'C') {
      for (let i = 0; i + 5 < v.length; i += 6) {
        const o = rel ? [x, y] : [0, 0]
        control = { op: 'C', x: o[0] + v[i + 2], y: o[1] + v[i + 3] }
        cubic(o[0] + v[i], o[1] + v[i + 1], control.x, control.y, o[0] + v[i + 4], o[1] + v[i + 5])
      }
      continue
    }
    if (op === 'S') {
      for (let i = 0; i + 3 < v.length; i += 4) {
        const o = rel ? [x, y] : [0, 0]
        const c1 = control?.op === 'C' ? { x: 2 * x - control.x, y: 2 * y - control.y } : { x, y }
        control = { op: 'C', x: o[0] + v[i], y: o[1] + v[i + 1] }
        cubic(c1.x, c1.y, control.x, control.y, o[0] + v[i + 2], o[1] + v[i + 3])
      }
    }
  }
  // The closing point repeats the first; a shape closes itself.
  const last = points[points.length - 1]
  if (points.length > 1 && Math.hypot(last.x - points[0].x, last.y - points[0].y) < 1e-6) points.pop()
  return points
}

/** The recipe's outline in the model's millimetres (y up, centred on the drawing). */
export function outlineMm (recipe) {
  const { view, outline } = recipe.face
  const s = pinScale(recipe)
  return outlinePoints(outline.d).map(({ x, y }) => ({ x: (x + outline.x - view.w / 2) * s, y: (view.h / 2 - (y + outline.y)) * s }))
}

/** The outline's centre of area, where a single post would be set. */
export function centroid (points) {
  let area = 0; let cx = 0; let cy = 0
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length]
    const cross = p.x * q.y - q.x * p.y
    area += cross
    cx += (p.x + q.x) * cross
    cy += (p.y + q.y) * cross
  })
  area /= 2
  return { x: cx / (6 * area), y: cy / (6 * area), area: Math.abs(area) }
}

// ── The relief, read from the drawing ───────────────────────────────────────────────────────────

const RELIEF_SIZE = 1024

/**
 * The relief the face's drawing implies: from a canvas of the drawing (faceCanvas), a height map
 * (the metal colour high, enamel low) and a finish map (green: roughness, blue: metalness, as
 * three.js reads them). Drawn at half the face's size, which softens the lines' shoulders.
 * @returns {{ height: HTMLCanvasElement, finish: HTMLCanvasElement }}
 */
export function reliefCanvases (faceCanvas, metal) {
  const width = Math.min(RELIEF_SIZE, faceCanvas.width)
  const height = Math.round(width * (faceCanvas.height / faceCanvas.width))
  const make = () => Object.assign(document.createElement('canvas'), { width, height })
  const source = make()
  const read = source.getContext('2d', { willReadFrequently: true })
  read.drawImage(faceCanvas, 0, 0, width, height)
  const pixels = read.getImageData(0, 0, width, height)
  const [mr, mg, mb] = [1, 3, 5].map((i) => parseInt(metal.slice(i, i + 2), 16))
  const bump = make()
  const finish = make()
  const bumpData = bump.getContext('2d').createImageData(width, height)
  const finishData = finish.getContext('2d').createImageData(width, height)
  for (let i = 0; i < pixels.data.length; i += 4) {
    const d = Math.hypot(pixels.data[i] - mr, pixels.data[i + 1] - mg, pixels.data[i + 2] - mb)
    // Within 20 of the metal colour is metal; past 60 is enamel; anti-aliased edges in between.
    const m = Math.max(0, Math.min(1, (60 - d) / 40))
    const level = Math.round(255 * m)
    bumpData.data.set([level, level, level, 255], i)
    // Roughness: the metal a little smoother than the enamel; the material's roughness scales both.
    finishData.data.set([0, Math.round(255 * (1 - 0.25 * m)), level, 255], i)
  }
  bump.getContext('2d').putImageData(bumpData, 0, 0)
  finish.getContext('2d').putImageData(finishData, 0, 0)
  return { height: bump, finish }
}

/** A canvas as a data texture for the relief: linear, not colour. */
export function reliefTexture (canvas, name) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.NoColorSpace
  texture.name = name
  return texture
}

/** How each enamel reads: the material's roughness (scaled by the finish map), relief and gloss. */
export const ENAMEL_LOOKS = {
  soft: { roughness: 0.55, bumpScale: 3.2, clearcoat: 0, clearcoatRoughness: 0.3, specularIntensity: 0.35 },
  hard: { roughness: 0.3, bumpScale: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.08, specularIntensity: 0.5 }
}

// ── The model ───────────────────────────────────────────────────────────────────────────────────

/**
 * The blank: the outline extruded to the recipe's thickness with a rounded edge, face at z = 0.
 * Every vertex's texture coordinate is projected straight on from the front, so the face and the
 * front of the edge show the drawing; group 0 is that front, group 1 the side and the back.
 */
export function blankGeometry (recipe, { bevel = 0.18 } = {}) {
  const { view } = recipe.face
  const s = pinScale(recipe)
  const shape = new THREE.Shape(outlineMm(recipe).map(({ x, y }) => new THREE.Vector2(x, y)))
  const thickness = recipe.thicknessMm
  const extruded = new THREE.ExtrudeGeometry(shape, {
    depth: thickness - 2 * bevel,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 4,
    curveSegments: 12
  })
  extruded.translate(0, 0, -(thickness - bevel))
  const position = extruded.getAttribute('position')
  const normal = extruded.getAttribute('normal')
  // Front: every triangle whose corners are all in the front half and that faces forward.
  const front = []
  const rest = []
  for (let t = 0; t < position.count; t += 3) {
    let z = 0; let nz = 0
    for (let k = 0; k < 3; k++) { z = Math.min(z, position.getZ(t + k)); nz += normal.getZ(t + k) }
    ;(z > -bevel * 1.01 && nz > 0 ? front : rest).push(t)
  }
  const order = [...front, ...rest]
  const pos = new Float32Array(position.count * 3)
  const nor = new Float32Array(position.count * 3)
  const uv = new Float32Array(position.count * 2)
  order.forEach((t, i) => {
    for (let k = 0; k < 3; k++) {
      const from = t + k
      const to = i * 3 + k
      const x = position.getX(from)
      const y = position.getY(from)
      pos.set([x, y, position.getZ(from)], to * 3)
      nor.set([normal.getX(from), normal.getY(from), normal.getZ(from)], to * 3)
      uv.set([x / (s * view.w) + 0.5, y / (s * view.h) + 0.5], to * 2)
    }
  })
  extruded.dispose()
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(nor, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geometry.addGroup(0, front.length * 3, 0)
  geometry.addGroup(front.length * 3, rest.length * 3, 1)
  return geometry
}

// The reverse of the E-Team pin shows a fine struck texture inside a smooth rim.
// Reuse the badge field at twice its normal resolution to halve the grain size.
function reverseTexture (recipe) {
  const width = recipe.widthMm * 2
  const height = heightMm(recipe) * 2
  const field = outlineMm(recipe).map(({ x, y }) => [2 * x + width / 2, 2 * y + height / 2])
  const relief = fieldTexture('pebbled', { width, height, field: [field], raised: [] })
  const map = new THREE.DataTexture(relief.data, relief.width, relief.height)
  map.name = 'stippled reverse'
  map.generateMipmaps = true
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.magFilter = THREE.LinearFilter
  map.needsUpdate = true
  return map
}

// A round butterfly clutch with a rolled edge and two folded, pierced tabs.
// Only the E-Team reverse documents this fitting. On the Society pin the
// clutch is illustrative, with the same silver finish as its unverified post.
function clutch ({ x, y }, backZ, metal, photographed) {
  const group = new THREE.Group()
  group.name = 'post and clutch'
  const add = (geometry, name, z) => {
    const mesh = new THREE.Mesh(geometry, metal)
    mesh.name = name
    mesh.position.z = z
    group.add(mesh)
    return mesh
  }
  const axis = (geometry, name, z) => add(geometry.rotateX(Math.PI / 2), name, z)
  axis(new THREE.CylinderGeometry(1.3, 1.45, 0.25, 32), 'pad', backZ - 0.12)
  axis(new THREE.CylinderGeometry(0.42, 0.42, 5.6, 24), 'post', backZ - 2.8)
  const plateZ = backZ - 2.85
  const plate = new THREE.Shape()
  plate.absarc(0, 0, 4.7, 0, 2 * Math.PI, false)
  const hole = new THREE.Path()
  hole.absarc(0, 0, 0.45, 0, 2 * Math.PI, true)
  plate.holes.push(hole)
  const stamp = { depth: 0.24, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 3, curveSegments: 32 }
  add(new THREE.ExtrudeGeometry(plate, stamp), 'clutch plate', plateZ)
  add(new THREE.TorusGeometry(4.53, 0.23, 12, 96), 'rolled edge', plateZ)
  // The tabs curve out from the plate and back around the centre post.
  for (const side of [-1, 1]) {
    // Bend a subdivided oval band, so its highlights follow the fold all
    // the way around the opening. An extruded cutout leaves long flat facets.
    const curled = new THREE.TorusGeometry(1, 0.4, 16, 64)
    const points = curled.getAttribute('position')
    const uv = curled.getAttribute('uv')
    for (let i = 0; i < points.count; i++) {
      const a = uv.getX(i) * 2 * Math.PI
      const b = uv.getY(i) * 2 * Math.PI
      const u = (1.25 + 0.49 * Math.cos(b)) * Math.cos(a) / 1.74
      const v = (2.2 + 0.54 * Math.cos(b)) * Math.sin(a)
      const z = -1.45 * (1 - u) - 0.8 * (1 - u * u) + 0.16 * Math.sin(b)
      points.setXYZ(i, 2.06 + 1.6 * u, v, z)
    }
    curled.computeVertexNormals()
    const ear = add(curled, side > 0 ? 'clutch wing right' : 'clutch wing left', plateZ)
    if (side < 0) ear.rotation.z = Math.PI
  }
  // End of the fastening, recessed between the wings.
  add(new THREE.SphereGeometry(0.42, 24, 12), 'post end', backZ - 5.6)
  if (photographed) group.rotation.z = -Math.PI / 7
  group.position.set(x, y, 0)
  return group
}

/**
 * @param {object} recipe  An enamel pin's construction (construction.js).
 * @param {{ map: THREE.Texture, relief?: { height: THREE.Texture, finish: THREE.Texture }, enamel?: 'soft'|'hard' }} options
 *   The face's drawing, the relief maps reliefCanvases made from it, and an enamel to use in place
 *   of the recipe's.
 * @returns {{ group: THREE.Group, shell: THREE.Mesh, reverseMap: THREE.DataTexture|null, setMap: (map: THREE.Texture) => void, setEnamel: (enamel: string) => void, sizeMm: { width: number, height: number } }}
 */
export function buildEnamelPin (recipe, { map, relief = null, enamel = recipe.enamel }) {
  const plating = new THREE.Color(recipe.face.metal)
  const face = new THREE.MeshPhysicalMaterial({
    name: 'enamel face',
    map,
    metalness: relief ? 1 : 0.2,
    metalnessMap: relief?.finish ?? null,
    roughnessMap: relief?.finish ?? null,
    bumpMap: relief?.height ?? null
  })
  const reverseMap = recipe.backFinish === 'stippled' ? reverseTexture(recipe) : null
  const edge = new THREE.MeshStandardMaterial({
    name: 'plated metal', color: plating, metalness: 0.91, roughness: 0.32,
    normalMap: reverseMap, normalScale: new THREE.Vector2(0.27, 0.27),
    envMapIntensity: 2.15
  })
  const fitting = new THREE.MeshStandardMaterial({
    name: 'clutch', color: recipe.fittingColor ?? '#c9c5b8', metalness: 0.9, roughness: 0.31, envMapIntensity: 1.8
  })
  const look = (which) => {
    const settings = ENAMEL_LOOKS[which] ?? ENAMEL_LOOKS.soft
    face.roughness = settings.roughness
    face.bumpScale = relief ? settings.bumpScale : 0
    face.clearcoat = settings.clearcoat
    face.clearcoatRoughness = settings.clearcoatRoughness
    face.specularIntensity = settings.specularIntensity
    face.needsUpdate = true
  }
  look(enamel)

  const group = new THREE.Group()
  group.name = 'enamel pin'
  const shell = new THREE.Mesh(blankGeometry(recipe), [face, edge])
  shell.name = 'pin blank'
  group.add(shell)
  const points = outlineMm(recipe)
  group.add(clutch(centroid(points), -recipe.thicknessMm, fitting, recipe.fittingStatus === 'seen'))

  return {
    group, reverseMap,
    /** The blank, for picking a point of the drawing on its face. */
    shell,
    sizeMm: { width: recipe.widthMm, height: heightMm(recipe) },
    /** Print a new face, as when a part is spotlit; the old texture is the caller's to dispose of. */
    setMap (next) {
      face.map = next
      face.needsUpdate = true
    },
    /** Soft or hard enamel: how far the lines stand, and how glossy the enamel is. */
    setEnamel: look
  }
}
