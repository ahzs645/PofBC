// An enamel pin as a three.js model, from a construction recipe (construction.js): a metal blank
// cut to the drawing's outline with a rounded edge, the drawing on its face, and a generic post and
// butterfly clutch behind. Millimetres, face towards +z with the face at z = 0, as BadgeScene
// expects; its GLB export carries the face as a PNG texture.
//
// The face is the drawing projected straight on, as on a printed button (printedButton.js), so the
// stage's spotlight and a click on a part work the same way. What makes it read as an enamel pin is
// read from the drawing itself: the pixels painted in the recipe's metal colours are the plated
// metal, which stands up from the enamel (a normal map, so a GLB keeps it) and shines (metalness),
// and everything else is enamel, glossy and not metal (pinRelief.js). Soft enamel sits below the
// lines; hard enamel is polished flush with them, so only a trace of the lines' edges shows; a
// printed face has no relief, only ink under a clear dome of epoxy.

import * as THREE from 'three'
import { fieldTexture } from '../badges/stipple.js'
import { heightMm } from './construction.js'
import { CLUTCH_RADIUS, postAndClutch } from './pinHardware.js'
import { reliefPixels } from './pinRelief.js'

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

const COMMAND = /([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g
const NUMBER = /[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g

/**
 * An SVG path's outline as points, in its own units: lines as they are, curves sampled. Enough of
 * SVG for a die line (M L H V C S Q T A Z, absolute and relative), one closed contour.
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
  // SVG's end-point arc, by its centre (the SVG specification's appendix B.2.4).
  const arc = (rx, ry, turn, large, sweep, ex, ey) => {
    const phi = turn * Math.PI / 180
    const [cos, sin] = [Math.cos(phi), Math.sin(phi)]
    const dx = (x - ex) / 2; const dy = (y - ey) / 2
    const px = cos * dx + sin * dy; const py = cos * dy - sin * dx
    const grow = Math.max(1, Math.sqrt((px / rx) ** 2 + (py / ry) ** 2))
    rx *= grow; ry *= grow
    const under = (rx * ry) ** 2 / ((rx * py) ** 2 + (ry * px) ** 2) - 1
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, under))
    const qx = k * rx * py / ry; const qy = -k * ry * px / rx
    const cx = cos * qx - sin * qy + (x + ex) / 2; const cy = sin * qx + cos * qy + (y + ey) / 2
    const from = Math.atan2((py - qy) / ry, (px - qx) / rx)
    let by = Math.atan2((-py - qy) / ry, (-px - qx) / rx) - from
    if (sweep && by < 0) by += 2 * Math.PI
    if (!sweep && by > 0) by -= 2 * Math.PI
    const count = Math.max(steps, Math.ceil(Math.abs(by) / (Math.PI / 48)))
    for (let i = 1; i < count; i++) {
      const a = from + by * i / count
      const [u, v] = [rx * Math.cos(a), ry * Math.sin(a)]
      to(cx + cos * u - sin * v, cy + sin * u + cos * v)
    }
    to(ex, ey)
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
    if (op === 'A') {
      for (let i = 0; i + 6 < v.length; i += 7) arc(Math.abs(v[i]), Math.abs(v[i + 1]), v[i + 2], v[i + 3], v[i + 4], (rel ? x : 0) + v[i + 5], (rel ? y : 0) + v[i + 6])
      control = null
      continue
    }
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

/** The face's colours as the relief reads them; a recipe that names only its metal has just that one. */
export const paletteOf = ({ face }) => face.palette ?? { metals: [face.metal] }

/**
 * The relief the face's drawing implies, from a canvas of the drawing (faceCanvas): a normal map
 * and a finish map (green: roughness, blue: metalness), as three.js textures.
 * @returns {{ normal: THREE.Texture, finish: THREE.Texture }}
 */
export function reliefTextures (faceCanvas, recipe) {
  const width = Math.min(RELIEF_SIZE, faceCanvas.width)
  const height = Math.round(width * (faceCanvas.height / faceCanvas.width))
  const source = Object.assign(document.createElement('canvas'), { width, height })
  const read = source.getContext('2d', { willReadFrequently: true })
  read.drawImage(faceCanvas, 0, 0, width, height)
  const maps = reliefPixels(read.getImageData(0, 0, width, height).data, width, height, paletteOf(recipe), reliefSettings(recipe, width))
  const texture = (pixels, name) => {
    const canvas = Object.assign(document.createElement('canvas'), { width, height })
    canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer), width, height), 0, 0)
    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.NoColorSpace
    map.anisotropy = 4
    map.name = name
    return map
  }
  return { normal: texture(maps.normal, 'enamel relief'), finish: texture(maps.finish, 'enamel finish') }
}

/** How each enamel reads: how far the metal stands above it in mm, its roughness, and any clear coat. */
export const ENAMEL_LOOKS = {
  soft: { depth: 0.17, roughness: 0.26, clearcoat: 0 },
  hard: { depth: 0.025, roughness: 0.17, clearcoat: 0.35 },
  printed: { depth: 0, roughness: 0.42, clearcoat: 0.9 }
}
export const reliefSettings = (recipe, width) => {
  const { depth, roughness } = ENAMEL_LOOKS[recipe.enamel]
  return { depth, roughness, pixelsPerMm: width / recipe.widthMm }
}

// ── The model ───────────────────────────────────────────────────────────────────────────────────

/**
 * ExtrudeGeometry shades every facet flat, which shows a curved edge as a row of strips. Average the
 * normals round the bevel and the side where they turn by less than a crease, and leave the two flat
 * faces alone, so the face still meets its bevel at a crisp line.
 */
function smoothEdge (geometry, crease = Math.cos(0.75)) {
  const position = geometry.getAttribute('position')
  const normal = geometry.getAttribute('normal')
  const meeting = new Map()
  const key = (i) => [position.getX(i), position.getY(i), position.getZ(i)].map((v) => Math.round(v * 1e4)).join()
  const edge = []
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(normal.getZ(i)) > 0.9999) continue
    edge.push(i)
    const at = key(i)
    if (!meeting.has(at)) meeting.set(at, [])
    meeting.get(at).push([normal.getX(i), normal.getY(i), normal.getZ(i)])
  }
  for (const i of edge) {
    const own = [normal.getX(i), normal.getY(i), normal.getZ(i)]
    const sum = [0, 0, 0]
    for (const other of meeting.get(key(i))) {
      if (own[0] * other[0] + own[1] * other[1] + own[2] * other[2] < crease) continue
      for (let k = 0; k < 3; k++) sum[k] += other[k]
    }
    const length = Math.hypot(...sum) || 1
    normal.setXYZ(i, sum[0] / length, sum[1] / length, sum[2] / length)
  }
}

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
  smoothEdge(extruded)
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

/**
 * Where the post is set: at the recipe's `post`, a share of the width and height from the centre of
 * the drawing, seen from the front, or at the blank's centre of area where the back is not known.
 */
export const postPlace = (recipe) => recipe.post
  ? { x: recipe.post.x * recipe.widthMm, y: recipe.post.y * recipe.widthMm * (recipe.face.view.h / recipe.face.view.w) }
  : centroid(outlineMm(recipe))

/** A thin raised frame struck round a maker's stamp whose words the photograph does not resolve. */
function cartouche (recipe, metal) {
  const w = recipe.widthMm
  const h = w * (recipe.face.view.h / recipe.face.view.w)
  const group = new THREE.Group()
  group.name = 'maker’s cartouche'
  for (const [x, y, width, height] of [[0, 0.13, 0.37, 0], [0, -0.13, 0.37, 0], [-0.185, 0, 0, 0.26], [0.185, 0, 0, 0.26]]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width * w + 0.2, height * h + 0.2, 0.24), metal)
    rail.name = 'cartouche rail'
    rail.position.set(x * w, (y - 0.23) * h, -recipe.thicknessMm - 0.04)
    group.add(rail)
  }
  return group
}

/**
 * @param {object} recipe  An enamel pin's construction (construction.js).
 * @param {{ map: THREE.Texture, relief?: { normal: THREE.Texture, finish: THREE.Texture } }} options
 *   The face's drawing, and the relief maps reliefTextures made from it.
 * @returns {{ group: THREE.Group, shell: THREE.Mesh, reverseMap: THREE.DataTexture|null, setMap: (map: THREE.Texture) => void, sizeMm: { width: number, height: number } }}
 */
export function buildEnamelPin (recipe, { map, relief = null }) {
  const settings = ENAMEL_LOOKS[recipe.enamel]
  // The finish map holds the real roughness and metalness of every point, so the factors are 1.
  const face = new THREE.MeshPhysicalMaterial({
    name: recipe.enamel === 'printed' ? 'printed metal face' : 'enamel face',
    map,
    metalness: relief ? 1 : 0.2,
    roughness: relief ? 1 : settings.roughness,
    metalnessMap: relief?.finish ?? null,
    roughnessMap: relief?.finish ?? null,
    normalMap: relief?.normal ?? null,
    clearcoat: settings.clearcoat,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.9
  })
  const reverseMap = recipe.backFinish === 'stippled' ? reverseTexture(recipe) : null
  const edge = new THREE.MeshStandardMaterial({
    name: 'plated metal', color: recipe.plating ?? recipe.face.metal, metalness: 0.95, roughness: 0.36,
    normalMap: reverseMap, normalScale: new THREE.Vector2(0.27, 0.27),
    envMapIntensity: 1.9
  })
  const fitting = new THREE.MeshStandardMaterial({
    name: 'clutch', color: recipe.fittingColor ?? '#c9c5b8', metalness: 0.95, roughness: 0.24, envMapIntensity: 1.6
  })

  const group = new THREE.Group()
  group.name = 'enamel pin'
  const shell = new THREE.Mesh(blankGeometry(recipe), [face, edge])
  shell.name = 'pin blank'
  group.add(shell)
  // The same clutch goes on a pin of any size, short of one that would be hidden behind it.
  const height = recipe.widthMm * (recipe.face.view.h / recipe.face.view.w)
  const scale = Math.min(1, 0.86 * Math.min(recipe.widthMm, height) / (2 * CLUTCH_RADIUS))
  group.add(postAndClutch(postPlace(recipe), -recipe.thicknessMm, { metal: fitting, scale }))
  if (recipe.cartouche) {
    const struck = edge.clone()
    struck.name = 'struck line'
    struck.color.multiplyScalar(0.45)
    group.add(cartouche(recipe, struck))
  }

  return {
    group, reverseMap,
    /** The blank, for picking a point of the drawing on its face. */
    shell,
    sizeMm: { width: recipe.widthMm, height: heightMm(recipe) },
    /** Print a new face, as when a part is spotlit; the old texture is the caller's to dispose of. */
    setMap (next) {
      face.map = next
      face.needsUpdate = true
    }
  }
}
