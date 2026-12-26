// The embroidered patches' models, and the drawings of the pins' reverses. The pins themselves are
// built by pinModel.mjs. The SVG cut line drives the mesh directly. All dimensions here are in
// millimetres. Scale once, at the root, for glTF's metre convention.
import * as T from 'three'
import { contour } from './geometry.mjs'
import { profile } from './profiles.mjs'
import { encode } from 'fast-png'
import { render } from './check.mjs'
import { writer } from './glb.mjs'
import { vernon } from './vernon.mjs'
import { svg, p, disc, c, t, move } from './drawing.mjs'

// Relief follows the thread's lightness under a diagonal twill.
// The model uses the reconstruction as its only source of colour.
function materialMaps(d, art) {
  const img = render(art, Math.round(768 * Math.min(1, d.w / d.h))),
    { width: w, height: h, pixels } = img
  const relief = new Float32Array(w * h),
    rgb = new Uint8Array(w * h * 3)
  const fallback = new T.Color(d.base)
    .convertLinearToSRGB()
    .toArray()
    .map((v) => v * 255)
  for (let i = 0; i < w * h; i++) {
    const [r, g, b] = pixels[i * 4 + 3] < 120 ? fallback : [pixels[i * 4], pixels[i * 4 + 1], pixels[i * 4 + 2]]
    rgb[i * 3] = r
    rgb[i * 3 + 1] = g
    rgb[i * 3 + 2] = b
    relief[i] = (r + g + b) / 1300
  }
  const save = (data) => encode({ width: w, height: h, channels: 3, data })
  const normals = new Uint8Array(rgb.length)
  for (let i = 0; i < w * h; i++) {
    const x = i % w,
      y = Math.floor(i / w)
    const h0 = (k) => relief[k] ?? relief[i]
    const fibre = Math.cos((x + Math.floor(y / 3) * 2) * 1.57) * 0.16
    const a = h0(i - 1) - h0(i + 1) + fibre,
      b = h0(i + w) - h0(i - w) + fibre * 0.6
    const v = 1 / Math.hypot(a, b, 1)
    normals.set([128 + 126 * a * v, 128 + 126 * b * v, 128 + 126 * v], 3 * i)
  }
  return [save(rgb), save(normals)]
}
export function reverseArt(d) {
  if (d.imprint) return vernon(d)
  if (d.kind === 'Plastic' && d.id !== 'bc-high')
    return svg(
      160,
      218,
      'Moulded stamp',
      move(d.w, 0, p(d.edge, '#fff9e9'), -1, 1) +
        c(80, 134, 31, 'none', '#e7dcc3', 1) +
        ['MADE', 'IN BC', 'CANADA']
          .map((s, i) => t([63, 64, 56][i], 119 + i * 11, [34, 32, 48][i], 8, s, '#d8cbb1'))
          .join('')
    )
}
export function model(d, art) {
  const cut = contour(d)
  const physical = profile(d)
  const { surface, mesh, finish } = writer(d.title, d.size, physical.height)
  const w = d.size,
    h = physical.height,
    unit = w / cut.width,
    cx = cut.left + cut.width / 2,
    cy = cut.top + cut.height / 2
  const depth = 1.65
  const rim = surface('Edge', d.base, 0.02, 0.85)
  const backing = surface('Backing', '#403e36', 0, 0.98)
  const front = surface('Reconstructed face', '#ffffff', 0, 0.87, ...materialMaps(d, art))
  const outline = cut.verts
    .map((pt) => new T.Vector2((pt.x - cx) * unit, (cy - pt.y) * unit))
    .filter((pt, i, a) => !i || pt.distanceToSquared(a[i - 1]) > 1e-12)
  if (outline[0].distanceToSquared(outline.at(-1)) < 1e-12) outline.pop()
  const shape = new T.Shape(outline)
  const plate = new T.ExtrudeGeometry(shape, {
    depth: depth - 0.33,
    bevelThickness: 0.16,
    bevelSize: 0.11,
    bevelOffset: -0.11,
    bevelSegments: 3,
    curveSegments: 24
  }).translate(0, 0, -depth + 0.16)
  mesh('Twill base', plate, rim)
  function face(back) {
    const geo = new T.ShapeGeometry(shape),
      { position, uv } = geo.attributes
    if (back) geo.rotateY(Math.PI)
    for (let i = 0; i < position.count; i++)
      uv.setXY(i, ((back ? d.w - cx : cx) + position.getX(i) / unit) / d.w, (cy - position.getY(i) / unit) / d.h)
    if (back) {
      // Flip the *winding*, not the outline, on asymmetric objects.
      geo.rotateY(-Math.PI)
      const indices = geo.index.array
      for (let i = 0; i < indices.length; i += 3) [indices[i], indices[i + 1]] = [indices[i + 1], indices[i]]
      geo.computeVertexNormals()
    }
    return geo.translate(0, 0, back ? -depth - 0.005 : 0)
  }
  mesh('Obverse', face(false), front)
  mesh('Reverse', face(true), backing)
  // A sewn edge built as a continuous cord around the actual boundary.
  const n = Math.ceil((cut.length * unit) / 0.55)
  let points = cut
    .spaced(n)
    .map(
      (pt) =>
        new T.Vector3(((pt.x - cx) * (w - 1.58)) / cut.width, ((cy - pt.y) * (h - 1.58)) / cut.height, -0.48)
    )
  // Round only the cord centreline at tight points so the inner radius
  // stays positive. Keep every corner of the field itself intact.
  for (let pass = 0; pass < 24; pass++)
    points = points.map((pt, i) =>
      pt
        .clone()
        .multiplyScalar(2)
        .add(points[(i + n - 1) % n])
        .add(points[(i + 1) % n])
        .multiplyScalar(0.25)
    )
  const path = new T.CatmullRomCurve3(points, true, 'centripetal')
  path.arcLengthDivisions = n * 2
  mesh('Bound edge', new T.TubeGeometry(path, n, 0.78, 7, true), rim)
  return finish()
}
