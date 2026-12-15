// Physical mock-ups. The SVG cut line drives the mesh directly. All dimensions
// here are in millimetres. Scale once, at the root, for glTF's metre convention.
import * as T from 'three'
import { contour } from './geometry.mjs'
import { profile } from './profiles.mjs'
import { encode } from 'fast-png'
import { render } from './check.mjs'
import { vernon } from './vernon.mjs'
import { svg, p, disc, c, t, move } from './drawing.mjs'

// Pack independent meshes to keep hardware, face and rim editable in a DCC.
function writer(title, w, h) {
  const data = {
    asset: { version: '2.0', generator: 'PofBC • Collector studies' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ name: title, children: [], scale: [0.001, 0.001, 0.001] }],
    meshes: [],
    materials: [],
    accessors: [],
    bufferViews: [],
    textures: [],
    images: []
  }
  const buffers = []
  let cursor = 0
  function put(buf) {
    const i = data.bufferViews.push({ buffer: 0, byteOffset: cursor, byteLength: buf.byteLength }) - 1
    const pad = Buffer.alloc((4 - (buf.byteLength % 4)) % 4)
    buffers.push(buf, pad)
    cursor += buf.byteLength + pad.byteLength
    return i
  }
  function attribute(a, position) {
    const v = a.array
    const obj = {
      bufferView: put(Buffer.from(v.buffer, v.byteOffset, v.byteLength)),
      count: a.count,
      type: ['', 'SCALAR', 'VEC2', 'VEC3', 'VEC4'][a.itemSize],
      componentType: v instanceof Uint16Array ? 5123 : v instanceof Uint32Array ? 5125 : 5126
    }
    data.bufferViews[obj.bufferView].target = a.itemSize === 1 ? 34963 : 34962
    if (position) {
      const bbox = new T.Box3().setFromBufferAttribute(a)
      obj.min = bbox.min.toArray()
      obj.max = bbox.max.toArray()
      if (!obj.min.concat(obj.max).every(Number.isFinite)) throw Error(title + ' has invalid coordinates')
    }
    return data.accessors.push(obj) - 1
  }
  function image(png) {
    const source = data.images.push({ mimeType: 'image/png', bufferView: put(png) }) - 1
    return { index: data.textures.push({ source }) - 1 }
  }
  function surface(name, color, metallicFactor, roughnessFactor, texture, normalMap) {
    const pbr = { baseColorFactor: [...new T.Color(color).toArray(), 1], metallicFactor, roughnessFactor }
    const mat = { name, pbrMetallicRoughness: pbr }
    if (texture) pbr.baseColorTexture = image(texture)
    if (normalMap) mat.normalTexture = image(normalMap)
    return data.materials.push(mat) - 1
  }
  const pending = []
  const mesh = (name, geo, mat) => pending.push([name, geo, mat])
  function serialize(name, geo, material) {
    const attr = geo.attributes
    const primitive = {
      attributes: { POSITION: attribute(attr.position, true), NORMAL: attribute(attr.normal) },
      material
    }
    if (geo.index) primitive.indices = attribute(geo.index)
    if (data.materials[material].pbrMetallicRoughness.baseColorTexture)
      primitive.attributes.TEXCOORD_0 = attribute(attr.uv)
    if (data.materials[material].normalTexture) {
      // The face is planar, with U pointing east and V pointing down.
      const tangents = new Float32Array(attr.position.count * 4)
      for (let i = 0; i < tangents.length; i += 4) {
        tangents[i] = 1
        tangents[i + 3] = -1
      }
      geo.setAttribute('tangent', new T.BufferAttribute(tangents, 4))
      primitive.attributes.TANGENT = attribute(attr.tangent)
    }
    const id = data.meshes.push({ name, primitives: [primitive] }) - 1
    data.nodes[0].children.push(data.nodes.push({ name, mesh: id }) - 1)
  }
  function finish() {
    // Include the outer bevel and binding in the finished dimensions.
    const bounds = new T.Box3()
    for (const [, geo] of pending) {
      geo.computeBoundingBox()
      bounds.union(geo.boundingBox)
    }
    const size = bounds.getSize(new T.Vector3())
    const mid = bounds.getCenter(new T.Vector3())
    for (const [name, geo, mat] of pending) {
      geo.translate(-mid.x, -mid.y, 0).scale(w / size.x, h / size.y, 1)
      serialize(name, geo, mat)
    }
    data.buffers = [{ byteLength: cursor }]
    if (!data.images.length) {
      delete data.images
      delete data.textures
    }
    const j = Buffer.from(JSON.stringify(data)),
      json = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 32)])
    const words = (...v) => Buffer.from(new Uint32Array(v).buffer)
    return Buffer.concat([
      words(0x46546c67, 2, 28 + json.length + cursor, json.length, 0x4e4f534a),
      json,
      words(cursor, 0x004e4942),
      ...buffers
    ])
  }
  return { surface, mesh, finish }
}
// Relief follows paint boundaries. Woven material gets a diagonal twill.
// The model uses the reconstruction as its only source of colour.
function materialMaps(d, art) {
  // Resolve fine inscriptions on the printed pieces. Quesnel's small
  // country line is only 5 units high on a 235-unit face.
  const resolution = d.id === 'quesnel' ? 2048 : ['Button', 'Brooch'].includes(d.kind) ? 1536 : 768
  const img = render(art, Math.round(resolution * Math.min(1, d.w / d.h))),
    { width: w, height: h, pixels } = img
  const patch = d.kind === 'Patch',
    die = ['Enamel', 'Badge'].includes(d.kind)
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
    if (patch) relief[i] = (r + g + b) / 1300
    if (die) relief[i] = r > b * 1.5 && r > 140 && g > 100 ? 0.8 : 0.06
  }
  const save = (data) => encode({ width: w, height: h, channels: 3, data })
  if (!patch && !die) return [save(rgb)]
  const normals = new Uint8Array(rgb.length)
  for (let i = 0; i < w * h; i++) {
    const x = i % w,
      y = Math.floor(i / w)
    const h0 = (k) => relief[k] ?? relief[i]
    const fibre = patch ? Math.cos((x + Math.floor(y / 3) * 2) * 1.57) * 0.16 : 0
    const a = h0(i - 1) - h0(i + 1) + fibre,
      b = h0(i + w) - h0(i - w) + fibre * 0.6
    const v = 1 / Math.hypot(a, b, 1)
    normals.set([128 + 126 * a * v, 128 + 126 * b * v, 128 + 126 * v], 3 * i)
  }
  return [save(rgb), save(normals)]
}
function dome(radius) {
  const geo = new T.BufferGeometry(),
    rise = Math.min(1.7, radius * 0.04),
    points = [0, 0, 1.66 + rise],
    indices = [],
    uv = [0.5, 0.5],
    segments = 192
  for (let j = 1; j <= 18; j++) {
    const u = j / 18,
      k = 1 - (1 - u) ** 1.7,
      z = rise * (1 - k * k) + 1.67 * (1 - k ** Math.max(14, radius)) - 0.01
    for (let i = 0; i < segments; i++) {
      const a = (i * Math.PI * 2) / segments,
        x = k * Math.cos(a),
        y = k * Math.sin(a)
      points.push(x * radius, y * radius, z)
      uv.push(0.5 + x / 2, 0.5 - y / 2)
      const m = (j - 1) * segments + 1 + i,
        n = (j - 1) * segments + 1 + ((i + 1) % segments)
      if (j === 1) indices.push(0, m, n)
      else indices.push(m - segments, m, n, n, n - segments, m - segments)
    }
  }
  geo.setIndex(indices)
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.computeVertexNormals()
  return geo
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
    cy = cut.top + cut.height / 2,
    r = w / 2,
    patch = d.kind === 'Patch',
    btn = d.kind === 'Button',
    tag = d.kind === 'Brooch',
    mould = d.kind === 'Plastic',
    isRound = d.edge === disc
  const depth = patch ? 1.65 : btn ? 2.5 : tag ? 1.65 : mould ? 1.95 : 1.35
  const metal = surface('Brushed nickel', '#c1c5c5', 0.72, 0.34),
    gold = surface('Brass', '#dcaf56', 0.62, 0.31)
  const rim =
    patch || tag || mould || btn
      ? surface('Edge', tag || mould ? '#fff8e8' : d.base, 0.02, patch ? 0.85 : 0.36)
      : gold
  const backing = patch ? surface('Backing', '#403e36', 0, 0.98) : btn && isRound ? metal : rim
  const front = surface(
    'Reconstructed face',
    '#ffffff',
    patch ? 0 : btn ? 0.04 : tag || mould ? 0 : 0.25,
    patch ? 0.87 : btn ? 0.25 : 0.36,
    ...materialMaps(d, art)
  )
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
  mesh(patch ? 'Twill base' : btn ? 'Rolled shell' : 'Cut body', plate, rim)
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
  mesh('Obverse', btn && isRound ? dome(r) : face(false), front)
  const back = reverseArt(d)
  mesh(
    'Reverse',
    face(true),
    back ? surface('Imprint study', '#ffffff', 0, 0.5, render(back, d.imprint ? 1536 : 512).asPng()) : backing
  )
  const rod = (name, from, to, radius, material) => {
    const a = new T.Vector3(...from),
      b = new T.Vector3(...to),
      mid = a.clone().lerp(b, 0.5),
      dir = b.clone().sub(a)
    mesh(
      name,
      new T.CylinderGeometry(radius, radius, dir.length(), 20)
        .applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize()))
        .translate(...mid.toArray()),
      material
    )
  }
  if (patch) {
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
  } else if (btn || tag) {
    const wire = physical.wire
    const z = -depth
    const angle = (-wire.angle * Math.PI) / 180
    const x0 = d.id === 'coquihalla' ? 0.067 * w : 0
    const pos = (x, y, dz) => [
      x * Math.cos(angle) - y * Math.sin(angle) + x0,
      x * Math.sin(angle) + y * Math.cos(angle) + h * wire.offset,
      z - dz
    ]
    const width = w * wire.span
    let foot = 0.1
    if (btn && isRound) {
      // Raised rolled return surrounds a relatively recessed rear plate.
      const roll = Math.min(0.95, w * 0.0175)
      mesh('Rolled lip', new T.TorusGeometry(r - roll - 0.05, roll, 14, 192).translate(0, 0, z - 0.12), metal)
      mesh('Return seam', new T.TorusGeometry(r - 2.1 * roll, 0.16, 8, 192).translate(0, 0, z - 0.13), metal)
      const radius = r - 2.2 * roll
      if (['fun', 'fall-love'].includes(d.id)) {
        const steel = surface('Oxidized steel', '#354451', 0.54, 0.48)
        rod('Inner plate', [0, 0, z], [0, 0, z - 0.09], radius, steel)
      }
    } else if (btn) {
      const inset = surface('Fibre insert', '#383638', 0.06, 0.7)
      const hole = surface('Hanging hole shadow', '#121918', 0.02, 0.8)
      const ix = w * 0.44,
        iy = h * 0.44
      const card = new T.Shape()
      card.moveTo(-ix, -iy)
      card.lineTo(ix, -iy)
      card.lineTo(ix, iy)
      card.lineTo(-ix, iy)
      card.closePath()
      const eye = new T.Path()
      eye.absarc(-0.08 * w, 0.28 * h, 0.054 * w, 0, Math.PI * 2, false)
      card.holes.push(eye)
      mesh(
        'Punched insert',
        new T.ExtrudeGeometry(card, { depth: 0.42, bevelEnabled: false, curveSegments: 44 }).translate(
          0,
          0,
          z - 0.45
        ),
        inset
      )
      rod('Hanging hole', [-0.08 * w, 0.28 * h, z], [-0.08 * w, 0.28 * h, z - 0.025], 0.055 * w, hole)
      for (const sign of [-1, 1]) {
        mesh(
          'Top and bottom folds',
          new T.BoxGeometry(w - 0.6, h * 0.067, 0.74).translate(0, sign * 0.463 * h, z - 0.36),
          rim
        )
        mesh(
          'Side folds',
          new T.BoxGeometry(w * 0.067, h * 0.86, 0.74).translate(sign * 0.463 * w, 0, z - 0.36),
          rim
        )
        for (const side of [-1, 1])
          rod(
            'Mitre seam',
            [side * ix, sign * iy, z - 0.74],
            [side * (w * 0.5 - 0.35), sign * (h * 0.5 - 0.35), z - 0.74],
            0.092,
            inset
          )
      }
      foot = 0.45
    } else {
      const tape = surface('Adhesive tab', '#efe8da', 0.03, 0.33)
      mesh('Mounting tab', new T.BoxGeometry(width * 0.81, h * 0.27, 0.3).translate(...pos(0, 0, 0.16)), tape)
      mesh('Bar mount', new T.BoxGeometry(width, 3, 0.8).rotateZ(angle).translate(...pos(0, 0, 0.71)), metal)
      foot = 1.1
    }
    const height = foot + 1.75
    rod('Wire', pos(-width / 2, 0, height), pos(width / 2, 0, height), 0.29, metal)
    if (!['parks', 'gap'].includes(d.id))
      rod('Return wire', pos(-width / 2, -1.65, foot + 0.34), pos(width / 2, -1.65, foot + 0.34), 0.24, metal)
    for (const sign of [-1, 1]) {
      const x = (sign * width) / 2
      if (d.id === 'gap') rod('Circular seat', pos(x, 0, 0), pos(x, 0, 0.3), w * 0.05, metal)
      rod(sign > 0 ? 'Hinge' : 'Catch', pos(x, 0, foot - 0.1), pos(x, 0, height), 0.61, metal)
      if (!['gap', 'parks'].includes(d.id))
        rod('Return bend', pos(x, -1.65, foot + 0.34), pos(x, 0, foot + 0.34), 0.24, metal)
      mesh(
        'Loop',
        new T.TorusGeometry(0.8, 0.28, 8, 24)
          .rotateY(Math.PI / 2)
          .rotateZ(angle)
          .translate(...pos(x, 0, height - 0.12)),
        metal
      )
    }
  } else {
    const y = Math.min(h * 0.16, h * 0.5 - 4.4)
    if (d.id.startsWith('games-')) {
      const edge = surface('Stamp border', '#b88d45', 0.64, 0.42)
      for (const sign of [-1, 1]) {
        rod(
          'Cartouche rail',
          [-0.185 * w, -0.23 * h + sign * 0.13 * h, -depth - 0.05],
          [0.185 * w, -0.23 * h + sign * 0.13 * h, -depth - 0.05],
          0.09,
          edge
        )
        rod(
          'Cartouche side',
          [sign * 0.185 * w, -0.36 * h, -depth - 0.05],
          [sign * 0.185 * w, -0.1 * h, -depth - 0.05],
          0.09,
          edge
        )
      }
    }
    rod('Post seat', [0, y, -depth], [0, y, -depth - 0.8], 1.5, mould ? rim : gold)
    rod('Post', [0, y, -depth], [0, y, -depth - 7], 0.42, metal)
    rod('Clutch', [0, y, -depth - 3.7], [0, y, -depth - 4.4], 4.2, gold)
    for (const s of [-1, 1])
      mesh(
        'Butterfly wing',
        new T.TorusGeometry(1.52, 0.46, 8, 24)
          .scale(1, 1.45, 1)
          .rotateY(s * 0.67)
          .translate(s * 1.58, y, -depth - 5.3),
        gold
      )
  }
  return finish()
}
