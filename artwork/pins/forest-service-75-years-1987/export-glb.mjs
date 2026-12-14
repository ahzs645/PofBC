/**
 * Rebuild the standalone pin using the production geometry and the viewer's own GLB exporter.
 * Run from the repository root:
 *   node artwork/pins/forest-service-75-years-1987/export-glb.mjs
 * Requires the repository dependencies and the optional Node canvas adapter @napi-rs/canvas.
 * No WebGL renderer is created. Dimensions in the resulting GLB are metres, as in the viewer.
 */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { CanvasElement, createCanvas, loadImage } from '@napi-rs/canvas'
import { Resvg } from '@resvg/resvg-js'
import * as THREE from 'three'
import { BadgeScene } from '../../../src/badges/badgeScene.js'
import { ANNIVERSARY_1987_CONSTRUCTION as recipe } from '../../../src/pins/forest-service/anniversary1987.js'
import { constructionProblems } from '../../../src/pins/construction.js'
import { buttonProfile } from '../../../src/pins/buttonProfile.js'
import { buildPrintedButton, FACE_TEXTURE_SIZE, faceTexture } from '../../../src/pins/printedButton.js'

const svgUrl = new URL('../../../src/pins/forest-service/forest-service-75-years-1987.svg', import.meta.url)
const outputUrl = new URL('forest-service-75-years-1987-domed.glb', import.meta.url)
assert.deepEqual(constructionProblems(recipe), [])
const svg = await readFile(svgUrl, 'utf8')

const browserCanvas = (width, height) => {
  const canvas = createCanvas(width, height)
  // Napi's non-DOM data() method otherwise makes GLTFExporter misidentify this as a DataTexture.
  Object.defineProperty(canvas, 'data', { value: undefined })
  return canvas
}

// The browser paints the SVG over its ivory ground at FACE_TEXTURE_SIZE. Resvg and a Node canvas
// do that here, while faceTexture supplies the identical sRGB texture settings used by the app.
const png = new Resvg(svg, {
  fitTo: { mode: 'width', value: FACE_TEXTURE_SIZE },
  background: recipe.face.background
}).render().asPng()
const image = await loadImage(png)
const canvas = browserCanvas(image.width, image.height)
canvas.getContext('2d').drawImage(image, 0, 0)
const map = faceTexture(canvas)
const model = buildPrintedButton(recipe, { map })

// GLTFExporter needs only these browser interfaces for its embedded PNG and binary encoding.
// @napi-rs/canvas supplies a genuine Canvas implementation, including drawImage and toBlob.
class BlobReader {
  readAsArrayBuffer (blob) {
    blob.arrayBuffer().then((result) => {
      this.result = result
      this.onload?.({ target: this })
      this.onloadend?.({ target: this })
    }).catch((error) => { this.error = error; this.onerror?.({ target: this }) })
  }
}
globalThis.FileReader = BlobReader
globalThis.HTMLCanvasElement = CanvasElement
globalThis.document = {
  createElement (name) {
    if (name !== 'canvas') throw new Error(`Unexpected element requested by GLTFExporter: ${name}`)
    return browserCanvas(1, 1)
  }
}

try {
  // Calling the actual method also preserves its vertex sharing, copied buffers, and 0.001
  // millimetre-to-metre wrapper. Its constructor and WebGL scene are intentionally unnecessary.
  const blob = await BadgeScene.prototype.glb.call({ model: model.group }, {
    pin: 'forest-service-75-years-1987',
    title: 'Managing For The Future',
    construction: recipe,
    physicalMeasurements: false,
    limitations: recipe.note,
    units: 'metres',
    sourceSvg: 'src/pins/forest-service/forest-service-75-years-1987.svg',
    sourceSvgSha256: createHash('sha256').update(svg).digest('hex')
  })
  const bytes = Buffer.from(await blob.arrayBuffer())
  const summary = validateGlb(bytes)
  await writeFile(outputUrl, bytes)
  console.log(JSON.stringify({ file: fileURLToPath(outputUrl), ...summary }, null, 2))
} finally {
  const materials = new Set()
  model.group.traverse((object) => {
    object.geometry?.dispose()
    if (object.material) materials.add(object.material)
  })
  for (const material of materials) material.dispose()
  map.dispose()
}

/** Check the self-contained binary, embedded PNG and scale before replacing the deliverable. */
function validateGlb (bytes) {
  assert.equal(bytes.readUInt32LE(0), 0x46546c67, 'GLB magic')
  assert.equal(bytes.readUInt32LE(4), 2, 'GLB version')
  assert.equal(bytes.readUInt32LE(8), bytes.length, 'GLB byte length')
  const jsonLength = bytes.readUInt32LE(12)
  assert.equal(bytes.readUInt32LE(16), 0x4e4f534a, 'JSON chunk')
  const json = JSON.parse(bytes.subarray(20, 20 + jsonLength).toString('utf8'))
  const binHeader = 20 + jsonLength
  assert.equal(bytes.readUInt32LE(binHeader + 4), 0x004e4942, 'BIN chunk')
  const binLength = bytes.readUInt32LE(binHeader)
  assert.equal(binHeader + 8 + binLength, bytes.length)
  const bin = bytes.subarray(binHeader + 8)
  assert.equal(json.asset.version, '2.0')
  assert.equal(json.buffers.length, 1)
  assert.equal(json.buffers[0].uri, undefined, 'no external buffer')
  assert.ok(json.buffers[0].byteLength <= binLength && binLength - json.buffers[0].byteLength < 4)
  for (const view of json.bufferViews) {
    assert.equal(view.buffer, 0)
    assert.equal((view.byteOffset ?? 0) % 4, 0)
    assert.ok((view.byteOffset ?? 0) + view.byteLength <= json.buffers[0].byteLength)
  }
  assert.equal(json.images.length, 1, 'one embedded printed face')
  const texture = json.images[0]
  assert.equal(texture.uri, undefined, 'no external image')
  assert.equal(texture.mimeType, 'image/png')
  const view = json.bufferViews[texture.bufferView]
  const embeddedPng = bin.subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength)
  assert.equal(embeddedPng.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(embeddedPng.readUInt32BE(16), FACE_TEXTURE_SIZE)
  assert.equal(embeddedPng.readUInt32BE(20), FACE_TEXTURE_SIZE)
  assert.ok(json.extensionsUsed.includes('KHR_materials_clearcoat'), 'glossy celluloid finish')
  const bounds = new THREE.Box3()
  const visit = (index, parent) => {
    const node = json.nodes[index]
    const local = node.matrix
      ? new THREE.Matrix4().fromArray(node.matrix)
      : new THREE.Matrix4().compose(
        new THREE.Vector3().fromArray(node.translation ?? [0, 0, 0]),
        new THREE.Quaternion().fromArray(node.rotation ?? [0, 0, 0, 1]),
        new THREE.Vector3().fromArray(node.scale ?? [1, 1, 1])
      )
    const world = new THREE.Matrix4().multiplyMatrices(parent, local)
    if (node.mesh !== undefined) {
      for (const primitive of json.meshes[node.mesh].primitives) {
        const positions = json.accessors[primitive.attributes.POSITION]
        assert.ok(positions.count > 0 && positions.min.every(Number.isFinite) && positions.max.every(Number.isFinite))
        const box = new THREE.Box3(new THREE.Vector3().fromArray(positions.min), new THREE.Vector3().fromArray(positions.max))
        bounds.union(box.applyMatrix4(world))
      }
    }
    for (const child of node.children ?? []) visit(child, world)
  }
  for (const node of json.scenes[json.scene].nodes) visit(node, new THREE.Matrix4())
  const size = bounds.getSize(new THREE.Vector3())
  assert.ok(Math.abs(size.x - recipe.diameterMm / 1000) < 1e-6, 'diameter exported in metres')
  assert.ok(Math.abs(size.y - recipe.diameterMm / 1000) < 1e-6, 'round face exported in metres')
  const { rise, backZ } = buttonProfile(recipe)
  assert.ok(Math.abs(size.z - (rise - backZ) / 1000) < 1e-6, 'shell depth in metres including the crown')
  assert.ok(json.nodes.some(({ extras }) => extras?.physicalMeasurements === false))
  return {
    bytes: bytes.length,
    meshes: json.meshes.length,
    materials: json.materials.length,
    embeddedTexture: `${FACE_TEXTURE_SIZE} × ${FACE_TEXTURE_SIZE} PNG`,
    extentsMetres: size.toArray(),
    sha256: createHash('sha256').update(bytes).digest('hex')
  }
}
