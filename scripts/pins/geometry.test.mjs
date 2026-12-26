import { backingOf } from '../../src/backs/backOptions.js'
import { photoConstruction } from '../../src/pins/photoPin.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { decode } from 'fast-png'
import { Resvg } from '@resvg/resvg-js'
import { Box3, BufferAttribute, Matrix4, Quaternion, Vector3 } from 'three'

const root = new URL('../../public/pins/', import.meta.url)
const { items } = JSON.parse(readFileSync(new URL('catalogue.json', root)))

// Read the exported triangles, independently of the generator and accessor
// bounds. The GLBs use tightly packed vectors and optional integer indices.
function* parts(id) {
  const bytes = readFileSync(new URL('models/' + id + '.glb', root))
  const end = 20 + bytes.readUInt32LE(12)
  const gltf = JSON.parse(bytes.toString('utf8', 20, end))
  function attribute(index) {
    const a = gltf.accessors[index]
    const view = gltf.bufferViews[a.bufferView]
    const Type = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }[a.componentType]
    const size = { VEC2: 2, VEC3: 3, SCALAR: 1 }[a.type]
    const offset = bytes.byteOffset + end + 8 + (view.byteOffset ?? 0) + (a.byteOffset ?? 0)
    assert.ok(Type && size && !a.sparse && !view.byteStride, id + ' unsupported accessor ' + index)
    return new BufferAttribute(new Type(bytes.buffer, offset, a.count * size).slice(), size)
  }
  function* visit(index, parent) {
    const node = gltf.nodes[index]
    const local = node.matrix
      ? new Matrix4().fromArray(node.matrix)
      : new Matrix4().compose(
          new Vector3(...(node.translation ?? [0, 0, 0])),
          new Quaternion(...(node.rotation ?? [0, 0, 0, 1])),
          new Vector3(...(node.scale ?? [1, 1, 1]))
        )
    const world = local.premultiply(parent)
    if (node.mesh != null) {
      for (const p of gltf.meshes[node.mesh].primitives) {
        assert.equal(p.mode ?? 4, 4, id + ' expected triangles')
        const positions = attribute(p.attributes.POSITION).applyMatrix4(world)
        const normals = attribute(p.attributes.NORMAL)
        const indices = p.indices == null ? null : attribute(p.indices).array
        const texture = gltf.materials[p.material].pbrMetallicRoughness?.baseColorTexture
        let png, uv
        if (texture) {
          const image = gltf.images[gltf.textures[texture.index].source]
          const view = gltf.bufferViews[image.bufferView]
          const start = end + 8 + (view.byteOffset ?? 0)
          png = bytes.subarray(start, start + view.byteLength)
          uv = attribute(p.attributes.TEXCOORD_0)
        }
        yield { name: node.name, positions, normals, indices, world, png, uv }
      }
    }
    for (const child of node.children ?? []) yield* visit(child, world)
  }
  const mm = new Matrix4().makeScale(1000, 1000, 1000)
  for (const node of gltf.scenes[gltf.scene ?? 0].nodes) yield* visit(node, mm)
}

function inspect({ name, positions, normals, indices, world }, bounds, profile) {
  const count = indices?.length ?? positions.count
  assert.ok(count && count % 3 === 0 && positions.count === normals.count, name)
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3()
  const normal = new Vector3(),
    tmp = new Vector3()
  const inverse = world.clone().invert().transpose()
  const face = name === 'Obverse' ? silhouette(bounds, profile) : null
  let degenerate = 0,
    inverted = 0
  for (let i = 0; i < count; i += 3) {
    const j = indices?.[i] ?? i,
      k = indices?.[i + 1] ?? i + 1,
      l = indices?.[i + 2] ?? i + 2
    a.fromBufferAttribute(positions, j)
    b.fromBufferAttribute(positions, k)
    c.fromBufferAttribute(positions, l)
    face?.draw(a, b, c)
    const cross = b.sub(a).cross(c.sub(a))
    normal
      .fromBufferAttribute(normals, j)
      .add(tmp.fromBufferAttribute(normals, k))
      .add(tmp.fromBufferAttribute(normals, l))
      .transformDirection(inverse)
    if (!(cross.lengthSq() > 1e-16)) degenerate++
    else if (
      !(cross.dot(normal) > 0) ||
      (name === 'Obverse' && cross.z <= 0) ||
      (name === 'Reverse' && cross.z >= 0)
    )
      inverted++
  }
  return { degenerate, inverted, iou: face?.score() }
}

// Rasterize the projected triangle union at pixel centres. Resvg supplies an
// independent reference by filling the SVG cut path on the same pixel grid.
// Compare the face silhouette separately from the finished outer dimensions
// so that the narrow bevel around the printed area is not a shape error.
function silhouette(bounds, profile) {
  const n = 384
  const mesh = new Uint8Array(n * n)
  const cut = new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" preserveAspectRatio="none"
          viewBox="${profile.box.join(' ')}"><path d="${profile.cut}"/></svg>`,
    { font: { loadSystemFonts: false } }
  ).render().pixels
  const size = bounds.getSize(new Vector3())
  const row = (p) => Math.ceil(((bounds.max.y - p.y) * n) / size.y - 0.5)
  function column(a, b, y) {
    const x = a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y)
    return Math.ceil(((x - bounds.min.x) * n) / size.x - 0.5)
  }
  function draw(a, b, c) {
    if (a.y < b.y) [a, b] = [b, a]
    if (b.y < c.y) [b, c] = [c, b]
    if (a.y < b.y) [a, b] = [b, a]
    // Split at the middle row so a flat top or base never becomes a divisor.
    const middle = row(b),
      end = row(c)
    for (let i = row(a); i < end; i++) {
      const y = bounds.max.y - ((i + 0.5) * size.y) / n
      const from = column(a, c, y)
      const to = i < middle ? column(a, b, y) : column(b, c, y)
      mesh.fill(1, i * n + Math.min(from, to), i * n + Math.max(from, to))
    }
  }
  function score() {
    let intersection = 0,
      union = 0
    for (let i = 0; i < mesh.length; i++) {
      const expected = cut[i * 4 + 3] >= 128 ? 1 : 0
      intersection += expected & mesh[i]
      union += expected | mesh[i]
    }
    return intersection / union
  }
  return { draw, score }
}

// Recover the cylindrical wire axis from the vertex cloud. A reverse view
// inverts X, so the reverse-view slope has the opposite sign.
function wireMeasurements(positions, box) {
  const centre = box.getCenter(new Vector3())
  let xx = 0,
    yy = 0,
    xy = 0
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i) - centre.x,
      y = positions.getY(i) - centre.y
    xx += x * x
    yy += y * y
    xy += x * y
  }
  const radians = Math.atan2(2 * xy, xx - yy) / 2
  const axis = new Vector3(Math.cos(radians), Math.sin(radians), 0)
  const point = new Vector3()
  let low = Infinity,
    high = -Infinity
  for (let i = 0; i < positions.count; i++) {
    const p = point.fromBufferAttribute(positions, i).dot(axis)
    low = Math.min(low, p)
    high = Math.max(high, p)
  }
  return { angle: (-radians * 180) / Math.PI, offset: centre.y, span: high - low }
}

test('Every GLB in the collection has a matching catalogue profile', () => {
  assert.ok(items.length)
  const names = readdirSync(new URL('models/', root)).filter((file) => file.endsWith('.glb'))
  assert.deepEqual(names.sort(), items.map(({ id }) => id + '.glb').sort())
  for (const { id, profile } of items) {
    assert.ok(profile?.height > 0 && profile.box?.length === 4 && profile.cut, id)
  }
})

// The reverse photographs show these two pins' round clutches standing out past the top edge.
const OVERHANG = ['games-opening', 'games-closing']

test('Exported pin dimensions, triangle winding, silhouettes and reverse wire measurements', (t) => {
  const errors = []
  let worst = Infinity,
    worstId,
    triangles = 0,
    wires = 0
  for (const item of items) {
    const { id, size, profile } = item
    const bounds = new Box3(),
      clutch = new Box3()
    function check(label, actual, expected, tolerance = 0.02, unit = 'mm') {
      if (!(Math.abs(actual - expected) <= tolerance))
        errors.push(`${id} ${label} measures ${actual?.toFixed(4)} ${unit}, expected ${expected} ${unit}`)
    }
    let iou, wire
    for (const part of parts(id)) {
      const box = new Box3().setFromBufferAttribute(part.positions)
      const held = OVERHANG.includes(id) && /^(Clutch|Rolled edge$)/.test(part.name) && box.max.z < -1
      ;(held ? clutch : bounds).union(box)
      const stats = inspect(part, box, profile)
      triangles += (part.indices?.length ?? part.positions.count) / 3
      if (stats.degenerate || stats.inverted)
        errors.push(
          `${id} ${part.name} has ${stats.degenerate} degenerate and ${stats.inverted} inverted triangles`
        )
      if (part.name === 'Obverse') {
        iou = stats.iou
        const face = box.getSize(new Vector3())
        check('face width', face.x, size)
        check('face height', face.y, profile.height)
      }
      if (part.name === 'Wire') wire = wireMeasurements(part.positions, box)
    }
    const { x, y } = bounds.getSize(new Vector3())
    check('overall width', x, size)
    check('overall height', y, profile.height)
    if (OVERHANG.includes(id)) {
      const over = clutch.max.y - bounds.max.y
      if (!(over > 0 && over < 2)) errors.push(id + ' clutch overhangs by ' + over + ' mm')
    }
    if (!(iou >= 0.99)) errors.push(id + ' front silhouette IoU ' + iou)
    if (iou < worst) {
      worst = iou
      worstId = id
    }
    if (profile.wire) {
      wires++
      check('reverse wire angle', wire?.angle, profile.wire.angle, 0.25, '°')
      check('wire span', wire?.span, profile.wire.span * size)
      check('wire offset', wire?.offset, profile.wire.offset * profile.height)
    } else if (wire) {
      // A struck pin has an arm only where its recipe gives it a bar pin, lying as the recipe says.
      const recipe = photoConstruction(item, readFileSync(new URL('svg/' + id + '.svg', root), 'utf8'))
      const { fitting, bar } = backingOf(recipe)
      if (recipe.kind !== 'enamel-pin' || fitting !== 'bar-pin') errors.push(id + ' has an unexpected wire')
      else check('bar pin angle', wire.angle, bar.angle, 0.25, '°')
    }
  }
  t.diagnostic(
    `${items.length} models, ${triangles} triangles, ${wires} wires, minimum silhouette IoU ${worst.toFixed(4)} (${worstId})`
  )
  assert.equal(errors.length, 0, errors.join('\n'))
})

test('Each printed surface preserves its SVG pixels and maps to the correct face at every vertex', (t) => {
  let fronts = 0,
    backs = 0,
    pixelsChecked = 0,
    worstUV = 0
  for (const d of items) {
    const [left, top, width, height] = d.profile.box
    const unit = d.size / width
    for (const part of parts(d.id)) {
      const reverse = part.name === 'Reverse'
      if (part.name !== 'Obverse' && !(reverse && d.reverse)) continue
      const image = decode(part.png)
      const file = reverse ? d.reverse : 'svg/' + d.id + '.svg'
      const svg = readFileSync(new URL(file, root), 'utf8')
      const minimum = reverse
        ? d.kind === 'Brooch'
          ? 1536
          : 512
        : d.id === 'quesnel'
          ? 2048
          : ['Button', 'Brooch'].includes(d.kind)
            ? 1536
            : 768
      assert.ok(Math.max(image.width, image.height) >= minimum - 1, file + ' low texture resolution')
      const rendered = new Resvg(svg, {
        fitTo: { mode: 'width', value: image.width },
        font: { loadSystemFonts: false }
      }).render()
      assert.equal(rendered.height, image.height, file)
      const rgba = rendered.pixels
      let checked = 0
      for (let i = 0; i < rgba.length; i += 4) {
        if (rgba[i + 3] !== 255) continue
        const j = (i * image.channels) / 4
        if (rgba[i] !== image.data[j] || rgba[i + 1] !== image.data[j + 1] || rgba[i + 2] !== image.data[j + 2]) {
          assert.fail(file + ' stale model texture at pixel ' + i / 4)
        }
        checked++
      }
      assert.ok(checked > 1000, file)
      pixelsChecked += checked
      const { positions, uv } = part
      assert.equal(positions.count, uv.count)
      for (let i = 0; i < positions.count; i++) {
        const u = (left + width / 2 + positions.getX(i) / unit) / d.w
        const v = (top + height / 2 - positions.getY(i) / unit) / d.h
        const err = Math.hypot(((reverse ? 1 - u : u) - uv.getX(i)) * image.width, (v - uv.getY(i)) * image.height)
        assert.ok(err < 0.01, d.id + ' ' + part.name + ' UV error ' + err + ' px')
        worstUV = Math.max(err, worstUV)
      }
      if (reverse) backs++
      else fronts++
    }
  }
  assert.equal(fronts, items.length)
  assert.equal(backs, items.filter((d) => d.reverse).length)
  t.diagnostic(
    fronts +
      ' fronts, ' +
      backs +
      ' imprints, ' +
      pixelsChecked +
      ' opaque pixels, maximum mapping error ' +
      worstUV.toFixed(5) +
      ' px'
  )
})
