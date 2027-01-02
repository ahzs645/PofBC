// A fire-danger sign as it stands: its posts, its boards with the drawing on them as vector
// geometry (no picture textures), and its marker on the fastening that moves it. Built in metres
// from a spec (installations.js) and the drawing's pieces. Browser only: the drawing is read with
// the DOM.
//
// Ported from the B.C. Fire Danger 3D collection's scene.js
// (artwork/signs/fire-danger/package-src/scene.js): the same construction, hardware and poses, with
// materials made for each build (the scene disposes of them with the model), and three supports
// closer to their photographs (see installations.js).
//
// Coordinates: x across the face, y up from the ground, z out of the face. A point of the drawing
// is at world(x, y): the face's top edge is `clearance` plus its height above the ground.

import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { angleAt, clamp, positionAt, transitionPose } from './installations.js'

const loader = new SVGLoader()

export function makeMaterials () {
  const standard = (color, props = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, ...props })
  return {
    timber: standard(0x82705a, { roughness: 0.94 }),
    oldTimber: standard(0x6d695f, { roughness: 0.96 }),
    darkTimber: standard(0x45433c, { roughness: 0.96 }),
    brownTimber: standard(0x3f2e22, { roughness: 0.95 }),
    weathered: standard(0x77736b, { roughness: 0.97 }),
    grain: standard(0x625340, { roughness: 1 }),
    steel: standard(0xa3aaa8, { metalness: 0.72, roughness: 0.4 }),
    sheet: standard(0xd9dcd4, { metalness: 0.38, roughness: 0.48 }),
    roofing: standard(0xe2e0d8, { metalness: 0.3, roughness: 0.55, side: THREE.DoubleSide }),
    white: standard(0xf2f0e7, { roughness: 0.76 }),
    black: standard(0x343a38, { metalness: 0.15, roughness: 0.75 }),
    nylon: standard(0xddd9c7, { roughness: 0.55 }),
    hole: new THREE.MeshBasicMaterial({ color: 0x252e2d })
  }
}

export function part (parent, geometry, material, name, xyz = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.name = name
  mesh.position.set(...xyz)
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}
export const box = (parent, size, xyz, material, name) => part(parent, new THREE.BoxGeometry(...size), material, name, xyz)
export function cylinder (parent, r, length, xyz, material, name, sides = 16) {
  const mesh = part(parent, new THREE.CylinderGeometry(r, r, length, sides), material, name, xyz)
  mesh.rotation.x = Math.PI / 2
  return mesh
}
export function washer (parent, outer, inner, depth, xyz, material, name) {
  const shape = new THREE.Shape()
  shape.absarc(0, 0, outer, 0, Math.PI * 2, false)
  const hole = new THREE.Path()
  hole.absarc(0, 0, inner, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, steps: 1, bevelEnabled: false, curveSegments: 12 })
  geometry.translate(0, 0, -depth / 2)
  return part(parent, geometry, material, name, xyz)
}
export function hexNut (parent, xyz, m, nylon = false, name = 'nut') {
  const shape = new THREE.Shape()
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    const [x, y] = [0.0072 * Math.cos(a), 0.0072 * Math.sin(a)]
    if (i) shape.lineTo(x, y)
    else shape.moveTo(x, y)
  }
  shape.closePath()
  const hole = new THREE.Path()
  hole.absarc(0, 0, 0.00335, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.005, bevelEnabled: true, bevelSize: 0.00045, bevelThickness: 0.0004, bevelSegments: 1, steps: 1, curveSegments: 12 })
  const group = new THREE.Group()
  group.name = name
  group.position.set(...xyz)
  parent.add(group)
  part(group, geometry, m.steel, `${name}_hex`)
  if (nylon) washer(group, 0.0064, 0.0032, 0.0017, [0, 0, 0.005], m.nylon, `${name}_nylon_insert`)
  return group
}
function fixedBolt (parent, [x, y, z], m, name = 'mount') {
  const group = new THREE.Group()
  group.name = name
  group.position.set(x, y, z)
  parent.add(group)
  cylinder(group, 0.003, 0.12, [0, 0, -0.05], m.steel, `${name}_shaft`)
  washer(group, 0.01, 0.0032, 0.0018, [0, 0, 0.001], m.steel, `${name}_washer`)
  cylinder(group, 0.0062, 0.004, [0, 0, 0.0045], m.steel, `${name}_hex_head`, 6)
  hexNut(group, [0, 0, -0.095], m, false, `${name}_rear_nut`)
  return group
}

// ── Polygons, for clipping the drawing's triangles ──────────────────────────────────────────────

function area (poly) {
  let a = 0
  for (let i = 0; i < poly.length; i++) {
    const [p, q] = [poly[i], poly[(i + 1) % poly.length]]
    a += p[0] * q[1] - q[0] * p[1]
  }
  return a / 2
}
function halfPlane (poly, a, b, orientation = 1, keepInside = true) {
  const result = []
  const sign = orientation * (keepInside ? 1 : -1)
  const cross = (p) => sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]))
  for (let i = 0; i < poly.length; i++) {
    const [p, q] = [poly[i], poly[(i + 1) % poly.length]]
    const [dp, dq] = [cross(p), cross(q)]
    const [inP, inQ] = [dp >= -1e-7, dq >= -1e-7]
    if (inP) result.push(p)
    if (inP !== inQ) {
      const t = dp / (dp - dq)
      result.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
    }
  }
  return result
}
function clipConvex (poly, clip) {
  const sign = area(clip) >= 0 ? 1 : -1
  for (let i = 0; i < clip.length && poly.length; i++) poly = halfPlane(poly, clip[i], clip[(i + 1) % clip.length], sign)
  return poly
}
function subtractConvex (poly, hole) {
  const out = []
  const sign = area(hole) >= 0 ? 1 : -1
  let remain = poly
  for (let i = 0; i < hole.length && remain.length; i++) {
    const [a, b] = [hole[i], hole[(i + 1) % hole.length]]
    const outside = halfPlane(remain, a, b, sign, false)
    if (outside.length >= 3 && Math.abs(area(outside)) > 1e-7) out.push(outside)
    remain = halfPlane(remain, a, b, sign, true)
  }
  return out
}
const rectangle = ([x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
const circlePoly = (x, y, r, n = 16) => Array.from({ length: n }, (_, i) => [x + r * Math.cos((i * 2 * Math.PI) / n), y + r * Math.sin((i * 2 * Math.PI) / n)])
function hasPoint (poly, x, y) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = [poly[i], poly[j]]
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside
  }
  return inside
}

// ── The drawing as geometry ─────────────────────────────────────────────────────────────────────

const ancestorTransforms = (node) => {
  const out = []
  for (let n = node; n; n = n.parentElement) {
    const t = n.getAttribute?.('transform')
    if (t) out.unshift(t)
  }
  return out.join(' ')
}
function affineFor (node) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
  g.setAttribute('transform', ancestorTransforms(node))
  const m = g.transform.baseVal.consolidate()?.matrix
  return m ? new THREE.Matrix3().set(m.a, m.c, m.e, m.b, m.d, m.f, 0, 0, 1) : new THREE.Matrix3()
}
/** The drawing's convex clip paths, in the drawing's coordinates, for a node and its ancestors. */
function clipMasksFor (node, xml, cache) {
  const masks = []
  for (let n = node; n && n.tagName !== 'svg'; n = n.parentElement) {
    const attr = n.getAttribute?.('clip-path')
    if (!attr?.startsWith('url(#')) continue
    const id = attr.slice(5, -1)
    const key = `${id}|${ancestorTransforms(n)}`
    if (!cache.has(key)) {
      const def = [...xml.querySelectorAll('clipPath')].find((e) => e.id === id)
      if (!def) { cache.set(key, []); continue }
      const wrapped = `<svg xmlns="http://www.w3.org/2000/svg"><g transform="${ancestorTransforms(n)}">${def.innerHTML}</g></svg>`
      const polys = loader.parse(wrapped).paths.flatMap((p) => p.toShapes().map((s) => s.getPoints(12).map((q) => [q.x, q.y])))
      cache.set(key, polys)
    }
    masks.push(...cache.get(key))
  }
  return masks
}
/** Nested <svg> viewports become groups with the transform they imply, which SVGLoader follows. */
function flattenViewports (xml) {
  for (const n of [...xml.querySelectorAll('svg')].reverse()) {
    if (n === xml.documentElement) continue
    const vb = (n.getAttribute('viewBox') || '0 0 1 1').split(/[ ,]+/).map(Number)
    const w = parseFloat(n.getAttribute('width') || vb[2])
    const h = parseFloat(n.getAttribute('height') || vb[3])
    const x = parseFloat(n.getAttribute('x') || 0)
    const y = parseFloat(n.getAttribute('y') || 0)
    const pa = n.getAttribute('preserveAspectRatio') || 'xMidYMid meet'
    let [sx, sy, dx, dy] = [w / vb[2], h / vb[3], 0, 0]
    if (!pa.startsWith('none')) {
      sx = sy = pa.includes('slice') ? Math.max(sx, sy) : Math.min(sx, sy)
      dx = pa.includes('xMax') ? w - vb[2] * sx : pa.includes('xMin') ? 0 : (w - vb[2] * sx) / 2
      dy = pa.includes('YMax') ? h - vb[3] * sy : pa.includes('YMin') ? 0 : (h - vb[3] * sy) / 2
    }
    const g = xml.createElementNS('http://www.w3.org/2000/svg', 'g')
    for (const a of [...n.attributes]) if (!['x', 'y', 'width', 'height', 'viewBox', 'preserveAspectRatio', 'xmlns', 'transform'].includes(a.name)) g.setAttribute(a.name, a.value)
    g.setAttribute('transform', `${n.getAttribute('transform') || ''} translate(${x + dx} ${y + dy}) scale(${sx} ${sy}) translate(${-vb[0]} ${-vb[1]})`)
    while (n.firstChild) g.appendChild(n.firstChild)
    n.replaceWith(g)
  }
}
/** Metro Vancouver's colour bar: its gradient, sampled across the 1000-unit face. */
function gradientColor (x) {
  const stops = [[0, 0x1857a4], [0.25, 0x719648], [0.5, 0xd7c45b], [0.75, 0xdb7045], [1, 0xbf2530]]
  x = clamp(x)
  const i = Math.min(3, Math.floor(x * 4))
  const t = (x - stops[i][0]) / 0.25
  const [a, b] = [stops[i][1], stops[i + 1][1]]
  const channel = (shift) => (((a >> shift) & 255) * (1 - t) + ((b >> shift) & 255) * t) / 255
  return new THREE.Color().setRGB(channel(16), channel(8), channel(0), THREE.SRGBColorSpace)
}

/**
 * The drawing's filled shapes and strokes as triangles, in paint order, each a hair in front of the
 * last; with `depth`, a solid plate (the marker) with its face laid on it. `anchor` is the drawing
 * point at the group's origin; `clip` a rectangle of the drawing to keep; `holes` circles to cut.
 */
export function vectorMeshes (svg, { scale, anchor = [0, 0], clip = null, holes = [], depth = 0, mountHole = null, coverMountHole = false, name = 'vector_face', cache }) {
  if (!svg) return new THREE.Group()
  const xml = new DOMParser().parseFromString(svg, 'image/svg+xml')
  flattenViewports(xml)
  xml.querySelectorAll('[data-role="supports"]').forEach((n) => n.remove())
  xml.querySelectorAll('*').forEach((n) => {
    const style = n.getAttribute('style') || ''
    if ((n.getAttribute('fill') || '').startsWith('url(') || /fill\s*:\s*url\(/.test(style)) {
      n.setAttribute('data-vector-gradient', 'true')
      n.setAttribute('fill', '#ffffff')
      if (style) n.setAttribute('style', style.replace(/fill\s*:\s*url\([^)]*\)/g, 'fill:#ffffff'))
    }
  })
  const parsed = loader.parse(new XMLSerializer().serializeToString(xml.documentElement))
  const group = new THREE.Group()
  group.name = name
  const buckets = new Map()
  const maskCache = new Map()
  let layer = 0
  const masks = clip ? [rectangle(clip)] : []
  const holePolys = holes.map(([x, y, r]) => ({
    polygon: circlePoly(x, y, r), minX: x - r, maxX: x + r, minY: y - r, maxY: y + r
  }))
  const paint = (key, color, opacity) => {
    if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, opacity, transparent: opacity < 1 }))
    return cache.get(key)
  }

  function consume (geometry, color, opacity, gradient = false, pathMasks = [], z = 0) {
    const raw = geometry.index ? geometry.toNonIndexed() : geometry
    const arr = raw.attributes.position.array
    const positions = []
    const colours = []
    if (depth) {
      // An extrusion's front, back and edges, the drawing's y turned up.
      for (let i = 0; i < arr.length; i += 9) {
        for (const k of [0, 6, 3]) positions.push((arr[i + k] - anchor[0]) * scale, -(arr[i + k + 1] - anchor[1]) * scale, arr[i + k + 2] * scale - depth)
      }
    } else {
      for (let i = 0; i < arr.length; i += 9) {
        let polys = [[[arr[i], arr[i + 1]], [arr[i + 3], arr[i + 4]], [arr[i + 6], arr[i + 7]]]]
        for (const mask of [...masks, ...pathMasks]) polys = polys.map((p) => clipConvex(p, mask)).filter((p) => p.length >= 3)
        for (const { polygon: hole, minX, maxX, minY, maxY } of holePolys) {
          polys = polys.flatMap((p) => (p.every((q) => q[0] < minX) || p.every((q) => q[0] > maxX) || p.every((q) => q[1] < minY) || p.every((q) => q[1] > maxY) ? [p] : subtractConvex(p, hole)))
        }
        if (gradient) {
          polys = polys.flatMap((p) => {
            const sliced = []
            const lo = Math.max(0, Math.floor((Math.min(...p.map((q) => q[0])) / 1000) * 64))
            const hi = Math.min(63, Math.floor((Math.max(...p.map((q) => q[0])) / 1000) * 64))
            for (let j = lo; j <= hi; j++) {
              const slice = clipConvex(p, rectangle([(j * 1000) / 64, -10000, 1000 / 64, 20000]))
              if (slice.length >= 3) sliced.push(slice)
            }
            return sliced
          })
        }
        for (const poly of polys) {
          for (let k = 1; k < poly.length - 1; k++) {
            // Evaluate winding at the Float32 precision used by Three and GLB.
            // Clipping can collapse edge triangles and give them zero normals.
            const tri = [poly[0], poly[k], poly[k + 1]].map(([x, y]) =>
              [Math.fround((x - anchor[0]) * scale), Math.fround((anchor[1] - y) * scale)])
            const winding = area(tri)
            if (!winding) continue
            if (winding < 0) tri.reverse()
            for (const [x, y] of tri) {
              positions.push(x, y, z)
              const c = gradient ? gradientColor((x / scale + anchor[0]) / 1000) : color
              colours.push(c.r, c.g, c.b, opacity)
            }
          }
        }
      }
    }
    if (raw !== geometry) raw.dispose()
    geometry.dispose()
    if (!positions.length) return
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    g.computeVertexNormals()
    if (!depth) g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 4))
    const key = depth ? `${color.getHexString()}_${opacity}_solid` : 'ordered_vector_paint'
    if (!buckets.has(key)) {
      buckets.set(key, {
        geometries: [],
        material: depth ? paint(key, color, opacity) : new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.84, metalness: 0, transparent: true, depthWrite: false })
      })
    }
    buckets.get(key).geometries.push(g)
  }

  for (const path of parsed.paths) {
    const st = path.userData.style
    const node = path.userData.node
    if (st.visibility === 'hidden' || st.display === 'none') continue
    const opacity = Number(st.opacity ?? 1)
    const fillOpacity = opacity * Number(st.fillOpacity ?? 1)
    const strokeOpacity = opacity * Number(st.strokeOpacity ?? 1)
    const pathMasks = clipMasksFor(node, parsed.xml, maskCache)
    const z = ++layer * 0.000004
    if (st.fill !== 'none' && fillOpacity > 0) {
      const gradient = node.getAttribute('data-vector-gradient') === 'true'
      for (const shape of path.toShapes()) {
        if (depth && mountHole) {
          const pts = shape.getPoints(16)
          if (hasPoint(pts, mountHole[0], mountHole[1]) && !shape.holes.some((h) => hasPoint(h.getPoints(16), mountHole[0], mountHole[1]))) {
            const h = new THREE.Path()
            h.absarc(mountHole[0], mountHole[1], mountHole[2], 0, Math.PI * 2, true)
            shape.holes.push(h)
          }
        }
        const geometry = depth ? new THREE.ExtrudeGeometry(shape, { depth: depth / scale, bevelEnabled: false, steps: 1, curveSegments: 10 }) : new THREE.ShapeGeometry(shape, 10)
        consume(geometry, path.color, fillOpacity, gradient, pathMasks, z)
      }
    }
    if (st.stroke && st.stroke !== 'none' && strokeOpacity > 0 && !depth) {
      const matrix = affineFor(node)
      const inverse = matrix.clone().invert()
      const unscaled = node.getAttribute('vector-effect') === 'non-scaling-stroke'
      for (const sub of path.subPaths) {
        const points = sub.getPoints(10).map((p) => (unscaled ? p : p.clone().applyMatrix3(inverse)))
        const g = SVGLoader.pointsToStroke(points, st)
        if (!g) continue
        if (!unscaled) {
          const p = g.attributes.position
          for (let i = 0; i < p.count; i++) {
            const v = new THREE.Vector2(p.getX(i), p.getY(i)).applyMatrix3(matrix)
            p.setXY(i, v.x, v.y)
          }
        }
        consume(g, new THREE.Color(st.stroke), strokeOpacity, false, pathMasks, z + 0.000001)
      }
    }
  }
  for (const [key, bucket] of buckets) {
    const mesh = part(group, mergeGeometries(bucket.geometries, false), bucket.material, `${name}_${key}`)
    mesh.castShadow = Boolean(depth)
    bucket.geometries.forEach((g) => g.dispose())
  }
  if (depth) {
    // The plate, then its face with the drawing's strokes: a solid alone loses the outline.
    const face = vectorMeshes(svg, { scale, anchor, clip, holes: [...holes, ...(mountHole && !coverMountHole ? [mountHole] : [])], name: `${name}_surface`, cache })
    face.position.z = 0.0003
    face.traverse((o) => {
      if (!o.isMesh) return
      const c = o.geometry.attributes.color
      let opaque = true
      for (let i = 0; i < c.count; i++) if (c.getW(i) < 0.999999) { opaque = false; break }
      if (opaque) { o.material.transparent = false; o.material.depthWrite = true } else o.renderOrder = 20
    })
    group.add(face)
  }
  group.userData = { artwork: 'Triangulated SVG paths', rasterTextures: 0 }
  return group
}

export function timberGrain (parent, width, height, depth, material) {
  for (let i = 0; i < 4; i++) {
    const points = []
    for (let j = 0; j < 7; j++) points.push(new THREE.Vector3((i / 3 - 0.5) * width * 0.65 + Math.sin(i * 2 + j) * width * 0.035, (j / 6 - 0.5) * height, depth / 2 + 0.0005))
    part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 12, 0.0007, 3, false), material, `timber_grain_${i}`)
  }
}
function chain (parent, from, to, m, name) {
  const count = Math.max(3, Math.round(from.distanceTo(to) / 0.017))
  const group = new THREE.Group()
  group.name = name
  parent.add(group)
  for (let i = 0; i < count; i++) {
    const p = from.clone().lerp(to, i / (count - 1))
    const link = part(group, new THREE.TorusGeometry(0.0062, 0.00165, 5, 12), m.steel, `${name}_link_${i}`, p.toArray())
    link.scale.y = 1.3
    if (i % 2) link.rotation.y = Math.PI / 2
  }
  return group
}

const postMaterial = (spec, m) => {
  if (spec.posts.includes('steel')) return m.steel
  return { 'white-timber': m.white, 'dark-timber': m.darkTimber, 'brown-timber': m.brownTimber }[spec.posts] ?? (spec.id === 'fire-day-1938' ? m.oldTimber : m.timber)
}

/**
 * Build an installation. `assets` holds the drawing's pieces as SVG documents: `staticSvg` (the
 * face), `pointerSvg` (the marker at the documented rating), and where the sign has them `waterSvg`
 * and `banSvg`.
 * @returns {{ root: THREE.Group, spec, parts, pose, world, toDrawing, applyPose, motionClip }}
 */
export function buildInstallation (spec, assets) {
  const m = makeMaterials()
  const cache = new Map()
  const model = new THREE.Group()
  model.name = `installation_${spec.id.replaceAll('-', '_')}`
  model.userData = { variant: spec.id, units: 'metres', dimensionEvidence: spec.scaleNote, mechanism: spec.mechanism, construction: 'Interpretive model: see artwork/signs/fire-danger/MECHANICAL_EVIDENCE.md' }
  const parts = {}
  const s = spec.scale
  const [svgW, svgH] = [spec.svgWidth, spec.svgHeight]
  const top = spec.clearance + svgH * s
  const world = (x, y, z = 0) => new THREE.Vector3((x - svgW / 2) * s, top - y * s, z)
  const toDrawing = (v) => ({ x: v.x / s + svgW / 2, y: (top - v.y) / s })

  // Posts, and what spans them.
  const support = new THREE.Group()
  support.name = 'posts_and_crossmembers'
  model.add(support)
  parts.support = support
  const steelPosts = spec.posts.includes('steel')
  const postDepth = steelPosts ? 0.065 : 0.115
  const postHeight = top - (spec.postTopY ?? 0) * s + (spec.postTopY == null ? 0.07 : 0)
  const postWidth = spec.postWidthSvg ? spec.postWidthSvg * s : steelPosts ? 0.064 : 0.115
  spec.postX.forEach((x, i) => {
    const group = new THREE.Group()
    group.name = `post_${i}`
    group.position.copy(world(x, 0, -0.115))
    group.position.y = postHeight / 2 - 0.05
    support.add(group)
    if (spec.posts.startsWith('round-')) {
      const steel = spec.posts === 'round-steel'
      const radius = spec.postWidthSvg ? (spec.postWidthSvg * s) / 2 : null
      part(group, new THREE.CylinderGeometry(radius || (steel ? 0.035 : 0.061), radius || (steel ? 0.035 : 0.07), postHeight + 0.1, 16), steel ? m.steel : m.darkTimber, `round_post_${i}`)
      return
    }
    box(group, [postWidth, postHeight + 0.1, postDepth], [0, 0, 0], postMaterial(spec, m), `post_body_${i}`)
    if (steelPosts) {
      box(group, [postWidth + 0.004, 0.006, postDepth + 0.004], [0, postHeight / 2 + 0.003, 0], m.steel, `post_cap_${i}`)
      if (spec.posts === 'perforated-steel') {
        for (let j = 0; j < Math.floor(postHeight / 0.05); j++) {
          const dot = part(group, new THREE.CircleGeometry(0.0045, 10), m.hole, `perforation_${i}_${j}`, [0, -postHeight / 2 + j * 0.05, postDepth / 2 + 0.0004])
          dot.castShadow = false
        }
      }
    } else if (spec.posts !== 'white-timber') {
      timberGrain(group, postWidth, postHeight + 0.1, postDepth, m.grain)
    }
    // The photographs do not show the footings: the posts go on below the ground, on no plinth.
  })
  const [left, right] = [Math.min(...spec.postX), Math.max(...spec.postX)]
  if (spec.frameTop) {
    box(support, [(right - left + spec.postWidthSvg) * s, spec.frameTop.height * s, postDepth], world((left + right) / 2, spec.frameTop.y, -0.115).toArray(), m.darkTimber, 'photographed_top_crossbar')
  }
  if (spec.nameBoard) {
    // Kamloops: the site's name board between the posts, its lettering cropped out of the photograph.
    const [x, y, w, h] = spec.nameBoard
    box(support, [w * s, h * s, 0.04], world(x + w / 2, y + h / 2, -0.04).toArray(), m.brownTimber, 'site_name_board')
    box(support, [w * s - 0.05, 0.006, 0.003], world(x + w / 2, y + 14, -0.0185).toArray(), m.oldTimber, 'site_name_board_rule')
  }
  if (spec.groundRail) {
    // Smokey: a low rail from post to post just above the ground.
    box(support, [(right - left) * s + postWidth, 0.045, 0.03], [world((left + right) / 2, 0).x, spec.groundRail + 0.0225, -0.115 + postDepth / 2 + 0.015], m.weathered, 'low_ground_rail')
  }

  // The boards, with the drawing on their faces.
  const panels = new THREE.Group()
  panels.name = 'panel_assembly'
  model.add(panels)
  parts.panels = panels
  // Port Renfrew: all ten holes from the original's nonprinting drill-hole layer.
  const migrationHoles = spec.id === 'migration-2022'
    ? [...spec.centres.map((x) => [x, spec.mountY, spec.drill / (2 * s)]), [21.301583184, 20.053507487, 2.5], [939.946085612, 20.053507487, 2.5], [21.301583184, 367.553507487, 2.5], [939.946085612, 367.553507487, 2.5], [21.301583184, 699.422607422, 2.5], [939.946085612, 699.422607422, 2.5]]
    : []
  function makePanel (rect, index, svg, parent, material, thickness) {
    const [x, y, w, h] = rect
    const [cx, cy] = [x + w / 2, y + h / 2]
    const panel = new THREE.Group()
    panel.name = `panel_${index}`
    panel.position.copy(world(cx, cy))
    parent.add(panel)
    const [width, height] = [w * s, h * s]
    const shape = new THREE.Shape()
    const r = Math.min(spec.panelRadiusSvg || 0, w / 2, h / 2) * s
    const [l, rr, b, t] = [-width / 2, width / 2, -height / 2, height / 2]
    if (r) {
      shape.moveTo(l + r, b)
      shape.lineTo(rr - r, b)
      shape.quadraticCurveTo(rr, b, rr, b + r)
      shape.lineTo(rr, t - r)
      shape.quadraticCurveTo(rr, t, rr - r, t)
      shape.lineTo(l + r, t)
      shape.quadraticCurveTo(l, t, l, t - r)
      shape.lineTo(l, b + r)
      shape.quadraticCurveTo(l, b, l + r, b)
    } else {
      shape.moveTo(l, b)
      shape.lineTo(rr, b)
      shape.lineTo(rr, t)
      shape.lineTo(l, t)
      shape.closePath()
    }
    for (const [hx, hy, hr] of migrationHoles) {
      if (hx < x || hx > x + w || hy < y || hy > y + h) continue
      const hole = new THREE.Path()
      hole.absarc((hx - cx) * s, -(hy - cy) * s, hr * s, 0, 2 * Math.PI, true)
      shape.holes.push(hole)
    }
    const body = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 10 })
    body.translate(0, 0, -thickness)
    part(panel, body, material || (spec.material === 'painted timber' ? m.white : m.sheet), `panel_body_${index}`)
    const art = vectorMeshes(svg, { scale: s, anchor: [cx, cy], clip: rect, holes: migrationHoles, name: `vector_artwork_${index}`, cache })
    art.position.z = 0.001
    panel.add(art)
    parts[`art_${index}`] = art
    panel.userData = { rectSvg: rect, thicknessMetres: thickness }
    return panel
  }
  const queenCharlotte = spec.id === 'queen-charlotte-2008'
  spec.panels.forEach((rect, i) => {
    const panel = makePanel(rect, i, assets.staticSvg, panels, queenCharlotte && i === 1 ? m.darkTimber : null, queenCharlotte && i === 0 ? 0.003 : spec.thickness)
    if (spec.mechanism === 'notice') parts.notice = panel
    const [x, y, w, h] = rect
    const crossY = spec.id === 'migration-2022' ? [20.053507487, 367.553507487, 699.422607422] : h < 40 ? [y + h / 2] : [y + 18, y + h - 18]
    crossY.forEach((py, k) => {
      const raisedTopper = spec.panels.length > 1 && i === 0 && spec.postTopY > y
      const railWidth = spec.frontFixings === false ? Math.max(w * 0.84, raisedTopper ? 0 : right - left) : w
      box(support, [railWidth * s, 0.038, 0.045], world(x + w / 2, py, -0.058).toArray(), steelPosts ? m.steel : m.timber, `rear_crossmember_${i}_${k}`)
      // Rear studs bridge the board to its rail without adding fixings the photographs do not show
      // on the face. Inferred.
      if (spec.id === 'migration-2022' || spec.frontFixings !== false) return
      for (const [j, px] of [x + w * 0.15, x + w * 0.85].entries()) {
        const g = new THREE.Group()
        g.name = `inferred_rear_panel_mount_${i}_${k}_${j}`
        g.position.copy(world(px, py, -spec.thickness))
        g.userData.inferred = true
        panels.add(g)
        cylinder(g, 0.003, 0.096, [0, 0, -0.046], m.steel, `${g.name}_stud`)
        washer(g, 0.008, 0.0032, 0.002, [0, 0, -0.083 + spec.thickness], m.steel, `${g.name}_washer`)
        hexNut(g, [0, 0, -0.091 + spec.thickness], m, false, `${g.name}_nut`)
      }
    })
  })
  if (spec.postTopY > 0 && spec.panels.length > 1) {
    const [upper, lower] = spec.panels
    const [from, to] = [upper[1] + 20, lower[1] + 100]
    ;[upper[0] + upper[2] * 0.25, upper[0] + upper[2] * 0.75].forEach((x, i) => box(support, [0.026, (to - from) * s, 0.008], world(x, (from + to) / 2, -0.073).toArray(), m.steel, `inferred_rear_panel_link_${i}`))
  }
  if (spec.id === 'migration-2022') migrationHoles.slice(4).forEach(([x, y], i) => fixedBolt(panels, world(x, y, 0.005).toArray(), m, `perimeter_fixing_${i}`))
  if (spec.roof) buildRoof(support, spec, top, postWidth, m)

  // The marker and the fastening that moves it.
  let marker = null
  let fastener = null
  const baseAnchor = spec.pivot || [spec.centres?.[spec.reference] || 0, spec.mountY || 0]
  const migration = spec.id === 'migration-2022'
  if (assets.pointerSvg) {
    marker = new THREE.Group()
    marker.name = 'danger_marker_joint'
    marker.userData = { interactive: 'danger', jointType: spec.mechanism, positions: spec.labels.map((l) => l.id) }
    model.add(marker)
    parts.marker = marker
    const rearMount = spec.markerFastener === 'rear'
    marker.add(vectorMeshes(assets.pointerSvg, { scale: s, anchor: baseAnchor, depth: migration ? 0.002 : 0.0024, mountHole: migration ? null : [...baseAnchor, 0.0033 / s], coverMountHole: rearMount, name: 'separate_pointer_plate', cache }))
    fastener = new THREE.Group()
    fastener.name = 'moving_fastener_assembly'
    model.add(fastener)
    parts.fastener = fastener
    const bolt = new THREE.Group()
    bolt.name = 'moving_bolt'
    fastener.add(bolt)
    parts.bolt = bolt
    cylinder(bolt, 0.003, rearMount ? 0.06 : 0.07, [0, 0, rearMount ? -0.037 : -0.03], m.steel, 'bolt_shaft')
    cylinder(bolt, 0.0063, 0.004, [0, 0, rearMount ? -0.058 : 0.003], m.steel, 'bolt_hex_head', 6)
    washer(bolt, 0.0095, 0.0033, 0.0017, [0, 0, rearMount ? -0.055 : 0], m.steel, rearMount ? 'concealed_retainer_washer' : 'front_washer')
    for (let i = 0; i < 8; i++) washer(bolt, 0.00318, 0.00275, 0.00045, [0, 0, -0.011 - i * 0.0035], m.steel, `thread_ring_${i}`)
    parts.nut = hexNut(fastener, [0, 0, -0.032], m, migration, 'rear_nut')
    parts.backWasher = washer(fastener, 0.0095, 0.0033, 0.0017, [0, 0, -0.008], m.steel, 'rear_washer')
    if (spec.mechanism === 'pivot') {
      cylinder(model, 0.012, 0.015, world(...spec.pivot, -0.011).toArray(), m.steel, 'fixed_pivot_bushing')
      const stops = new THREE.Group()
      stops.name = 'inferred_pointer_travel_stops'
      model.add(stops)
      parts.stops = stops
      const radius = spec.id === 'vernon-2025' ? 0.105 : 0.065
      ;[angleAt(0) + 0.1, angleAt(3) - 0.1].forEach((a, i) => {
        const p = world(...spec.pivot, -0.035)
        p.x += Math.cos(a) * radius
        p.y += Math.sin(a) * radius
        cylinder(stops, 0.004, 0.018, p.toArray(), m.steel, `travel_stop_${i}`)
      })
    } else if (spec.mechanism === 'slider') {
      const y = spec.railY
      const [lo, hi] = [spec.centres[0] - 68, spec.centres.at(-1) + 68]
      const rail = new THREE.Group()
      rail.name = 'horizontal_guide'
      rail.position.copy(world((lo + hi) / 2, y, 0.015))
      model.add(rail)
      parts.rail = rail
      const length = (hi - lo) * s
      box(rail, [length, 0.012, 0.013], [0, 0, 0], m.steel, 'guide_channel_back')
      box(rail, [length, 0.003, 0.009], [0, 0.007, 0.009], m.steel, 'guide_upper_lip')
      box(rail, [length, 0.003, 0.009], [0, -0.007, 0.009], m.steel, 'guide_lower_lip')
      ;[-1, 1].forEach((a, i) => box(rail, [0.009, 0.02, 0.022], [(a * length) / 2, 0, 0.004], m.black, `guide_end_stop_${i}`))
      box(marker, [0.035, 0.01, 0.012], [0, -(y - spec.mountY) * s, 0.002], m.black, 'captive_slider_carriage')
    } else if (!migration && !rearMount) {
      spec.centres.forEach((x, i) => washer(model, 0.005, 0.0032, 0.001, world(x, spec.mountY, 0.002).toArray(), m.steel, `inferred_marker_seat_${i}`))
    }
  }
  let water = null
  if (assets.waterSvg && spec.water) {
    water = new THREE.Group()
    water.name = 'water_marker_joint'
    model.add(water)
    parts.water = water
    water.add(vectorMeshes(assets.waterSvg, { scale: s, anchor: [spec.water.centres[spec.water.reference], spec.water.mountY], depth: 0.002, name: 'water_marker_plate', cache }))
    spec.water.centres.forEach((x, i) => washer(model, 0.0045, 0.0025, 0.001, world(x, spec.water.mountY, 0.003).toArray(), m.steel, `water_marker_seat_${i}`))
  }
  let ban = null
  let banRest = null
  if (spec.banRect && assets.banSvg) {
    const [x, y, w, h] = spec.banRect
    const chains = spec.banType === 'chains'
    ban = new THREE.Group()
    ban.name = 'independent_ban_panel_joint'
    banRest = world(x + w / 2, chains ? 417 : y, spec.banType === 'insert' ? 0.009 : 0)
    ban.position.copy(banRest)
    model.add(ban)
    parts.ban = ban
    const board = makePanel(spec.banRect, 'independent_ban', assets.banSvg, ban, m.white, 0.012)
    board.position.copy(world(x + w / 2, y + h / 2, banRest.z).sub(banRest))
    if (chains) {
      const hanging = new THREE.Group()
      hanging.name = 'closure_suspension_chains'
      ban.add(hanging)
      parts.chains = hanging
      ;[169, 1031].forEach((cx, i) => {
        chain(hanging, world(cx, 417, 0.009).sub(banRest), world(cx, 500, 0.009).sub(banRest), m, `chain_${i}`)
        washer(ban, 0.009, 0.005, 0.003, world(cx, 500, 0.003).sub(banRest).toArray(), m.steel, `panel_eye_${i}`)
        washer(model, 0.009, 0.005, 0.003, world(cx, 417, 0.009).toArray(), m.steel, `fixed_suspension_eye_${i}`)
      })
    } else {
      ;[x + 28, x + w - 28].forEach((px, i) => fixedBolt(ban, [(px - x - w / 2) * s, -Math.min(20, h / 2) * s, 0.005], m, `ban_fixing_${i}`))
      if (spec.banType === 'insert') [-1, 1].forEach((a, i) => box(model, [0.012, h * s + 0.03, 0.026], world(x + w / 2 + a * (w / 2 + 3), y + h / 2, 0.006).toArray(), m.steel, `ban_insert_channel_${i}`))
    }
  }

  const pose = { q: spec.reference, release: 0, lift: 0, waterQ: spec.water?.reference || 0, waterLift: 0, banPresent: 1, noticePresent: 1, swing: 0, explode: 0 }
  /** Move the parts to a pose: the marker's rating and its fastening, the boards apart, a ban off. */
  function applyPose (next = {}) {
    Object.assign(pose, next)
    pose.q = clamp(pose.q, 0, Math.max(0, spec.labels.length - 1))
    pose.explode = clamp(pose.explode)
    const e = pose.explode
    panels.position.z = e * 0.23
    support.position.z = -e * 0.18
    if (marker) {
      const xy = spec.pivot || [positionAt(spec.centres, pose.q), spec.mountY]
      marker.position.copy(world(...xy, 0.009 + pose.lift * 0.055 + e * 0.52))
      marker.rotation.z = spec.mechanism === 'pivot' ? angleAt(pose.q) - angleAt(spec.reference) : 0
      fastener.position.copy(world(...xy, e * 0.23))
      const captive = spec.mechanism === 'pivot' || spec.mechanism === 'slider'
      const rearMount = spec.markerFastener === 'rear'
      parts.bolt.position.z = 0.014 + (captive ? 0 : pose.release * (rearMount ? -0.04 : 0.07)) + e * (rearMount ? -0.3 : 0.55)
      parts.bolt.rotation.z = captive ? 0 : pose.release * Math.PI * 6
      parts.nut.position.z = -0.034 - pose.release * (captive ? 0.003 : 0.055) - e * 0.2
      parts.nut.rotation.z = -pose.release * Math.PI * (captive ? 1 : 8)
      parts.backWasher.position.z = -0.008 - pose.release * (captive ? 0.001 : 0.045) - e * 0.12
      if (parts.rail) parts.rail.position.z = 0.015 + e * 0.35
    }
    if (water) water.position.copy(world(positionAt(spec.water.centres, clamp(pose.waterQ, 0, 3)), spec.water.mountY, 0.012 + pose.waterLift * 0.04 + e * 0.46))
    if (ban) {
      const detached = 1 - clamp(pose.banPresent)
      const chains = spec.banType === 'chains'
      const restHeight = (spec.banRect[3] + (chains ? spec.banRect[1] - 417 : 0) + spec.banRect[2] * 0.5 * Math.sin(0.12)) * s + 0.05
      ban.position.copy(banRest)
      ban.position.x += detached * (spec.width * 0.62)
      ban.position.y += (restHeight - banRest.y) * detached
      ban.position.z += e * 0.3 + detached * 0.25
      ban.rotation.x = detached * -0.18 + (chains ? (pose.swing * Math.PI) / 180 : 0)
      ban.rotation.z = detached * -0.12
    }
    if (parts.notice) {
      const detached = 1 - clamp(pose.noticePresent)
      const r = spec.panels[0]
      parts.notice.position.copy(world(r[0] + r[2] / 2, r[1] + r[3] / 2))
      parts.notice.position.x += detached * 0.65
      parts.notice.position.y -= detached * 0.55
      parts.notice.position.z += detached * 0.32
      parts.notice.rotation.x = detached * -0.23
      parts.notice.rotation.z = detached * -0.16
    }
    return pose
  }
  applyPose()

  /** An animation that operates the marker through every rating and back, for the GLB. */
  function motionClip () {
    if (!marker) return null
    const tracks = [[marker, 'position'], [marker, 'quaternion'], [fastener, 'position'], [parts.bolt, 'position'], [parts.bolt, 'quaternion'], [parts.nut, 'position'], [parts.nut, 'quaternion'], [parts.backWasher, 'position']]
    const values = tracks.map(() => [])
    const times = []
    const current = { ...pose }
    let [time, q] = [0, spec.reference]
    for (const target of [...spec.labels.keys(), spec.reference]) {
      for (let k = times.length ? 1 : 0; k <= 24; k++) {
        const t = k / 24
        applyPose({ ...transitionPose(spec.mechanism, q, target, t), explode: 0 })
        times.push(time + t * 2.4)
        tracks.forEach(([object, property], i) => values[i].push(...object[property].toArray()))
      }
      time += 2.4
      q = target
    }
    applyPose(current)
    return new THREE.AnimationClip('Operate_all_danger_positions', time, tracks.map(([object, property], i) => {
      const Track = property === 'quaternion' ? THREE.QuaternionKeyframeTrack : THREE.VectorKeyframeTrack
      return new Track(`${object.name}.${property}`, times, values[i])
    }))
  }

  return { root: model, spec, parts, pose, world, toDrawing, applyPose, motionClip }
}

/**
 * Lantzville's roof: a gable of pale sheet roofing on timber rafters, carried on a beam across the
 * post tops, as the photograph shows it. Its pitch, overhang and spacing are assumed.
 */
function buildRoof (support, spec, top, postWidth, m) {
  const roof = new THREE.Group()
  roof.name = 'roof_on_rafters'
  roof.position.set(0, top + 0.07, -0.115)
  support.add(roof)
  const span = spec.width + 0.35
  const pitch = 0.3
  const run = 0.3
  const slope = run / Math.cos(pitch)
  box(roof, [spec.width + postWidth + 0.16, 0.09, 0.1], [0, 0.0, 0], m.timber, 'header_beam')
  box(roof, [span, 0.06, 0.06], [0, 0.045 + run * Math.tan(pitch), 0], m.timber, 'ridge_beam')
  for (const side of [1, -1]) {
    const sheet = box(roof, [span, 0.012, slope + 0.04], [0, 0.11 + (run / 2) * Math.tan(pitch), (side * run) / 2], m.roofing, side > 0 ? 'roof_sheet_front' : 'roof_sheet_rear')
    sheet.rotation.x = side * pitch
    // Corrugations: shallow ribs along the slope.
    for (let i = 0; i < Math.floor(span / 0.11); i++) {
      const rib = box(sheet, [0.012, 0.008, slope + 0.04], [-span / 2 + 0.06 + i * 0.11, 0.009, 0], m.roofing, `roof_rib_${side > 0 ? 'front' : 'rear'}_${i}`)
      rib.castShadow = false
    }
    const count = 6
    for (let i = 0; i < count; i++) {
      const x = -span / 2 + 0.08 + (i * (span - 0.16)) / (count - 1)
      const rafter = box(roof, [0.045, 0.07, slope], [x, 0.065 + (run / 2) * Math.tan(pitch), (side * run) / 2], m.timber, `rafter_${side > 0 ? 'front' : 'rear'}_${i}`)
      rafter.rotation.x = side * pitch
    }
  }
}
