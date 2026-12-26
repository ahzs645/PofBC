// Write a model as one binary glTF file, in millimetres under a root scaled to metres.
import * as T from 'three'

// Pack independent meshes to keep hardware, face and rim editable in a DCC.
// `body` names the part whose outline is the finished size, where a fitting may stand out past it.
export function writer(title, w, h, body) {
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
  // `finish` holds roughness in green and metalness in blue. A `coat` is a clear layer over the top.
  function surface(
    name,
    color,
    metallicFactor,
    roughnessFactor,
    texture,
    normalMap,
    { finish, coat, opacity = 1 } = {}
  ) {
    const pbr = { baseColorFactor: [...new T.Color(color).toArray(), opacity], metallicFactor, roughnessFactor }
    const mat = { name, pbrMetallicRoughness: pbr }
    if (texture) pbr.baseColorTexture = image(texture)
    if (finish) pbr.metallicRoughnessTexture = image(finish)
    if (normalMap) mat.normalTexture = image(normalMap)
    if (opacity < 1) mat.alphaMode = 'BLEND'
    if (coat) {
      const extension = 'KHR_materials_clearcoat'
      mat.extensions = { [extension]: { clearcoatFactor: coat, clearcoatRoughnessFactor: 0.08 } }
      data.extensionsUsed = [extension]
    }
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
      // The face is planar, with U pointing east. A normal map's green points up the face on the
      // pins, and down it on the patches, whose weave is drawn that way.
      const tangents = new Float32Array(attr.position.count * 4)
      for (let i = 0; i < tangents.length; i += 4) {
        tangents[i] = 1
        tangents[i + 3] = body ? 1 : -1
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
    for (const [name, geo] of pending) {
      geo.computeBoundingBox()
      if (!body || name === body) bounds.union(geo.boundingBox)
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
