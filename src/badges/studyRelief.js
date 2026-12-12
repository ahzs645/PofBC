// Shapes for the optional photo study. Coordinates and depth are in mm in
// the flat model. Sculpt before the global bend so light, shadow and GLB all
// see the same geometry. The heights are estimates, not die measurements.
import { BufferAttribute } from 'three'
import { distanceTo, rasterize } from './stipple.js'

const clamp = (t) => Math.max(0, Math.min(1, t))
const mix = (a, b, t) => a + (b - a) * t
const bell = (x, y) => Math.exp(-x * x - y * y)

// Distance towards the centre of a stroke, including the contours of its
// counters. A small blur rounds the ridges at intersections and terminals.
export function strokeCrown (rings, radius, lift) {
  const px = 20
  let l = Infinity; let r = -Infinity; let b = Infinity; let t = -Infinity
  for (const ring of rings) for (const [x, y] of ring) {
    l = Math.min(x, l); r = Math.max(x, r); b = Math.min(y, b); t = Math.max(y, t)
  }
  if (l >= r || t <= b) return () => 0
  const pad = 0.6
  l -= pad; b -= pad
  const w = Math.ceil((r - l + pad) * px)
  const h = Math.ceil((t - b + pad) * px)
  const mask = rasterize(rings.map(ring => ring.map(([x, y]) => [x - l, y - b])), w, h, px)
  const heights = distanceTo(mask, w, h, 0, px)
  for (let k = 0; k < heights.length; k++) {
    const d = Math.min(1, heights[k] / radius)
    heights[k] = lift * d * (2 - d)
  }
  const tmp = new Float32Array(heights.length)
  for (const stride of [1, w]) {
    for (let k = 2 * stride; k < heights.length - 2 * stride; k++) {
      tmp[k] = (heights[k - 2 * stride] + 4 * heights[k - stride] + 6 * heights[k] + 4 * heights[k + stride] + heights[k + 2 * stride]) / 16
    }
    heights.set(tmp)
  }
  return (x, y) => {
    const u = (x - l) * px - 0.5
    const v = (y - b) * px - 0.5
    if (u < 0 || u >= w - 1 || v < 0 || v >= h - 1) return 0
    const k = Math.floor(v) * w + Math.floor(u)
    return mix(mix(heights[k], heights[k + 1], u % 1), mix(heights[k + w], heights[k + w + 1], u % 1), v % 1)
  }
}

// The two supporters have arched backs, narrow legs and raised heads. Work
// in fractions of the boss, so the full shield and the smaller cap arms use
// the same contours. All the overlapping engravings ride on this surface.
export function armsHeight (x, y) {
  const flank = Math.abs(x)
  const body = bell((flank - 0.745 - 0.09 * Math.sin(7 * y)) / 0.18, (y + 0.08) / 0.42)
  const head = bell((flank - 0.77) / 0.16, (y - 0.34) / 0.16)
  const feet = bell((flank - 0.66) / 0.26, (y + 0.55) / 0.14)
  const shield = bell(x / 0.4, (y + 0.17) / 0.45)
  const crown = bell(x / 0.28, (y - 0.48) / 0.2)
  return 0.66 * body + 0.44 * head + 0.31 * feet + 0.55 * shield + 0.4 * crown
}

export function dogwoodHeight (x, y) {
  const r = Math.hypot(x, y)
  const angle = Math.atan2(x, y)
  const valley = (1 - Math.cos(5 * angle)) * 0.5
  const cup = Math.min(1, r * r) * (0.65 + 1.08 * valley)
  return 0.6 * bell(r / 0.29, 0) + cup + 0.18 * Math.sin(10 * angle) * Math.min(1, r * r * 2)
}

// A return fold at either end of the cap scroll. Warp the entire strip,
// including its rim and text, to keep the separate pieces in contact.
export function scrollHeight (x, y) {
  const side = Math.abs(x)
  return 1.15 * bell((side - 0.8) / 0.12, (y + 0.13) / 0.55) -
    0.48 * bell((side - 0.96) / 0.08, y / 0.48) +
    0.62 * bell(x / 0.47, (y + 0.78) / 0.22) +
    0.36 * Math.sin(9 * x) * bell((side - 0.67) / 0.27, (y + 0.22) / 0.28)
}

// Move each vertex in depth and transform its normal by the inverse
// transpose of the displacement. Vertices shared by neighbouring triangles
// receive the same displacement. Keep a hard seam where a wall meets a face.
export function raiseSurface (geometry, height, wear = false) {
  const p = geometry.getAttribute('position')
  const n = geometry.getAttribute('normal')
  const color = wear ? new Float32Array(p.count * 3) : null
  const step = 0.06
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i); const y = p.getY(i); const z = p.getZ(i)
    const dz = height(x, y, z)
    p.setZ(i, z + dz)
    const nz = n.getZ(i)
    if (nz !== 0) {
      const dx = (height(x + step, y, z) - height(x - step, y, z)) / (2 * step)
      const dy = (height(x, y + step, z) - height(x, y - step, z)) / (2 * step)
      const zz = 1 + (height(x, y, z + step) - height(x, y, z - step)) / (2 * step)
      n.setXYZ(i, n.getX(i) - dx * nz / zz, n.getY(i) - dy * nz / zz, nz / zz)
    }
    if (color) {
      const patina = Math.sin(0.83 * x + 0.61 * y) * Math.sin(0.54 * y - 0.2 * x)
      const glint = Math.sin(x * 3.53 + y * 1.23) * Math.cos(x * 1.89 - y * 3.17)
      const tone = 0.60 + patina * 0.18 + glint * 0.09 + 0.17 * (1 - Math.abs(nz))
      color.set([tone, tone * 0.98, tone * 0.94], i * 3)
    }
  }
  if (color) geometry.setAttribute('color', new BufferAttribute(color, 3))
  geometry.normalizeNormals()
}

export function studySurfaces (parts, pieces, family, frame) {
  const surfaces = new Map()
  const cap = family.startsWith('parks-cap-')
  const bronze = ['forest-fire-officer-metal', 'tree-metal-oval', 'lands-metal-oval'].includes(family)
  const warden = family === 'junior-warden'
  const boss = pieces.find(p => p.part === 'boss')
  const flower = family === 'parks-cap-dogwood'
  const raisedText = p => p.part === 'lettering' && p.kind === 'fill' && p.reliefRole !== 'letter-shoulder'
  const pine = p => ['branch', 'historic-pine', 'forest-service-conifer', 'root-mound', 'pine-tips'].includes(p.component)
  const contour = (keep, radius, lift) => strokeCrown(pieces.filter(keep).flatMap(p => frame.toFrame(p.rings)), radius, lift)
  const letters = contour(raisedText, warden ? 0.32 : 0.46, warden ? 0.08 : 0.15)
  const tree = bronze && contour(pine, 0.7, 0.25)
  const blossom = flower && contour(p => p.component === 'five-petal-dogwood' && p.kind === 'fill' && p.paint === '#65726c', 0.51, 0.23)
  const outline = boss && frame.toFrame(boss.rings).flat()
  const cx = boss && (Math.min(...outline.map(p => p[0])) + Math.max(...outline.map(p => p[0]))) / 2
  const cy = boss && (Math.min(...outline.map(p => p[1])) + Math.max(...outline.map(p => p[1]))) / 2
  const rx = boss && Math.max(...outline.map(p => p[0] - cx))
  const ry = boss && Math.max(...outline.map(p => p[1] - cy))
  for (const [mesh, p] of parts) {
    const text = raisedText(p) && p.component !== 'enamel-lip'
    const emblem = p === boss || !!p.emblem
    const aged = (bronze || warden) && ['lettering', 'edge', 'rim', 'emblem', 'detail'].includes(p.part)
    const plate = p.component === 'serial-plaque' || /^\d+$/.test(p.caption)
    const fold = p.component?.startsWith('fold-')
    const band = p.component?.startsWith('park-ranger-') || (family.startsWith('ranger-metal-green-') && p.caption && !plate)
    const conifer = bronze && pine(p)
    if (!cap && !text && !emblem && !aged && !plate && !band && !fold) continue
    if (aged) mesh.material.vertexColors = true
    const height = (x, y, z) => {
      // Model coordinates are centred before curvature. frame.z is the original field plane.
      const depth = z - frame.z
      let h = cap ? scrollHeight(x / frame.rx, y / frame.ry) : 0
      if (emblem) {
        const u = (x - cx) / rx
        const v = (y - cy) / ry
        h += clamp(depth / 0.86) * (flower ? dogwoodHeight(u, v) : armsHeight(u, v) * Math.min(1, rx / 10))
        if (blossom && p.kind === 'fill' && p.paint === '#65726c') h += blossom(x, y)
      }
      if (text || conifer) h += (text ? letters : tree)(x, y) * clamp((depth - 0.12) / 0.31)
      if (band) h += clamp(depth / 0.105) * (0.17 + 0.15 * Math.sin(x / 4 + y / 6) + 0.23 * bell((Math.abs(x) - 20) / 2.4, 0))
      if (plate) h += clamp(depth / 0.18) * (0.11 + 0.075 * Math.cos(x * 0.27) + 0.06 * Math.sin(y * 0.86))
      if (fold && !cap) h += clamp(depth / 0.42) * (0.22 + 0.21 * Math.cos(x * 1.13 + y * 0.34))
      return h
    }
    surfaces.set(mesh, {
      maxEdgeLength: text ? 0.61 : emblem ? 0.78 : conifer ? 0.62 : cap || band ? 1.04 : 1.5,
      apply: geometry => raiseSurface(geometry, height, aged)
    })
  }
  return surfaces
}
