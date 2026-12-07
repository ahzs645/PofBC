// Rebuild the downloadable button using the same printed-button engine as the application.
// This is a headless geometry/texture export, not a browser rendering or fabrication test.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const here = dirname(fileURLToPath(import.meta.url))
const help = `Export the reconstructed Three Billionth Tree printed button.

Usage: node artwork/pins/three-billionth-tree/export-model.mjs [options]
  --repo PATH           PofBC checkout (default: ../../.. from this script).
  --svg PATH            SVG face (default: src/pins/forest-service/three-billionth-tree-1993.svg).
  --module PATH         Recipe module exporting THREE_BILLIONTH_TREE_CONSTRUCTION
                        (default: src/pins/forest-service/pins.js).
  --output FILE         GLB file (default: beside this script, three-billionth-tree-1993.glb).
  --report FILE         Validation JSON (default: beside output, model-validation.json).
  --canvas-modules PATH Optional node_modules containing @napi-rs/canvas.
  --help                Show this help.

Source paths are relative to --repo; output paths are relative to the working directory.
Requires the application's Three.js and @resvg/resvg-js, plus @napi-rs/canvas.
Canvas resolves from --canvas-modules, the project, or CODEX_PRIMARY_RUNTIME_NODE_MODULES.
No browser, GPU, bundler or additional package installation is needed.
The face is printed artwork; no raised lettering or enamel relief is invented.
All physical dimensions remain illustrative. The GLB uses metres.
`
const args = process.argv.slice(2)
if (args.includes('--help')) { console.log(help); process.exit(0) }
const allowed = new Set(['--repo', '--svg', '--module', '--output', '--report', '--canvas-modules'])
const options = {}
for (let i = 0; i < args.length; i += 2) {
  if (!allowed.has(args[i]) || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`Invalid argument: ${args[i]}\n${help}`)
  options[args[i]] = args[i + 1]
}
const repo = resolve(options['--repo'] || join(here, '../../..'))
const svgFile = resolve(repo, options['--svg'] || 'src/pins/forest-service/three-billionth-tree-1993.svg')
const moduleFile = resolve(repo, options['--module'] || 'src/pins/forest-service/pins.js')
const output = resolve(options['--output'] || join(here, 'three-billionth-tree-1993.glb'))
const reportFile = resolve(options['--report'] || join(dirname(output), 'model-validation.json'))
assert.ok(existsSync(join(repo, 'src/pins/printedButton.js')), 'Cannot locate the PofBC printed-button engine')
const projectRequire = createRequire(join(repo, 'package.json'))
const { Resvg } = projectRequire('@resvg/resvg-js')
let canvasTools
const moduleRoots = [options['--canvas-modules'], join(repo, 'node_modules'), process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES].filter(Boolean)
for (const root of moduleRoots) {
  try { canvasTools = createRequire(join(resolve(root), '_pofbc-export.cjs'))('@napi-rs/canvas'); break } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error
  }
}
assert.ok(canvasTools, 'Cannot find @napi-rs/canvas; provide --canvas-modules PATH')
const THREE = await import(pathToFileURL(projectRequire.resolve('three').replace(/three\.cjs$/, 'three.module.js')).href)
const { GLTFExporter } = await import(pathToFileURL(projectRequire.resolve('three/addons/exporters/GLTFExporter.js')).href)
const { buildPrintedButton, faceTexture } = await import(pathToFileURL(join(repo, 'src/pins/printedButton.js')).href)
const { constructionProblems } = await import(pathToFileURL(join(repo, 'src/pins/construction.js')).href)
const { THREE_BILLIONTH_TREE_CONSTRUCTION: recipe } = await import(pathToFileURL(moduleFile).href)
assert.ok(recipe, 'Recipe module must export THREE_BILLIONTH_TREE_CONSTRUCTION')
assert.deepEqual(constructionProblems(recipe), [], 'Application construction validation')
assert.equal(recipe.kind, 'printed-button')
assert.equal(recipe.backStyle, 'recessed-well')
assert.equal(recipe.fittingStyle, 'stamped-wire')
assert.equal(recipe.diameterStatus, 'illustrative')

function makeCanvas (width = 1, height = 1) {
  const canvas = canvasTools.createCanvas(width, height)
  // Native canvas has a data() method which DOM canvases do not. Three treats any defined
  // image.data as a DataTexture, so hide it or the exported PNG becomes fully transparent.
  Object.defineProperty(canvas, 'data', { value: undefined })
  canvas.toBlob = (done, type = 'image/png') => done(new Blob([canvas.toBuffer(type)], { type }))
  return canvas
}
globalThis.document = { createElement (name) {
  if (name !== 'canvas') throw new Error(`Unexpected DOM element: ${name}`)
  return makeCanvas()
} }
globalThis.HTMLCanvasElement = makeCanvas().constructor
globalThis.ImageData = canvasTools.ImageData
globalThis.FileReader = class {
  readAsArrayBuffer (blob) { this.read(blob, false) }
  readAsDataURL (blob) { this.read(blob, true) }
  async read (blob, dataUrl) {
    try {
      const bytes = await blob.arrayBuffer()
      this.result = dataUrl ? `data:${blob.type};base64,${Buffer.from(bytes).toString('base64')}` : bytes
      this.onloadend?.({ target: this })
    } catch (error) { this.error = error; this.onerror?.({ target: this }) }
  }
}
const sha256 = (value) => createHash('sha256').update(value).digest('hex')
const svg = readFileSync(svgFile, 'utf8')
const pixels = new Resvg(svg, { fitTo: { mode: 'width', value: 2048 } }).render().asPng()
const image = await canvasTools.loadImage(pixels)
const canvas = makeCanvas(image.width, image.height)
const context = canvas.getContext('2d')
context.fillStyle = recipe.face.background
context.fillRect(0, 0, canvas.width, canvas.height)
context.drawImage(image, 0, 0)
const map = faceTexture(canvas)
const built = buildPrintedButton(recipe, { map })
const wrapper = new THREE.Group()
wrapper.name = 'Three Billionth Tree button, reconstructed 1993 design'
wrapper.scale.setScalar(0.001)
const caveats = [
  'Reconstructed from front and back photographs; not an original manufacturing model.',
  'Diameter, dome, recess depth, sheet thickness and wire dimensions are illustrative, not measured.',
  'The recessed metal centre and upper wire arrangement follow the back photograph; fine mounting details are approximate.',
  'The front is a smooth printed dome with an embedded PNG face texture derived from the separate editable SVG. Lettering is not raised geometry.',
  'Colours and material finishes are interpreted from photographs, not measured material specifications.',
  'Validation checks exported geometry, textures, materials, units and provenance without WebGL; it does not certify fabrication.',
]
wrapper.userData = {
  pin: 'three-billionth-tree-1993',
  construction: recipe,
  physicalMeasurements: false,
  units: 'metres',
  limitations: caveats,
  sourceHashes: {
    artworkSha256: sha256(svg),
    recipeModuleSha256: sha256(readFileSync(moduleFile)),
    engineSha256: sha256(readFileSync(join(repo, 'src/pins/printedButton.js'))),
    profileSha256: sha256(readFileSync(join(repo, 'src/pins/buttonProfile.js'))),
    exporterSha256: sha256(readFileSync(fileURLToPath(import.meta.url))),
  },
}
wrapper.add(built.group)
wrapper.updateMatrixWorld(true)
const exported = await new GLTFExporter().parseAsync(wrapper, { binary: true, onlyVisible: true, maxTextureSize: 2048 })
const buffer = Buffer.from(exported)
assert.equal(buffer.readUInt32LE(0), 0x46546c67)
assert.equal(buffer.readUInt32LE(4), 2)
assert.equal(buffer.readUInt32LE(8), buffer.length)
assert.equal(buffer.readUInt32LE(16), 0x4e4f534a)
const jsonLength = buffer.readUInt32LE(12)
const gltf = JSON.parse(buffer.subarray(20, 20 + jsonLength).toString('utf8').trim())
const binHeader = 20 + jsonLength
assert.equal(buffer.readUInt32LE(binHeader + 4), 0x004e4942)
const binary = buffer.subarray(binHeader + 8, binHeader + 8 + buffer.readUInt32LE(binHeader))
assert.equal(gltf.asset.version, '2.0')
assert.equal(gltf.buffers.length, 1)
assert.equal(gltf.buffers[0].uri, undefined)
assert.ok(gltf.buffers[0].byteLength <= binary.length)
const root = gltf.nodes.find((node) => node.extras?.pin === 'three-billionth-tree-1993')
assert.ok(root)
assert.equal(root.extras.physicalMeasurements, false)
const scale = root.scale || [root.matrix[0], root.matrix[5], root.matrix[10]]
assert.deepEqual(scale, [0.001, 0.001, 0.001])
for (const name of ['recessed back shoulder', 'recessed back floor', 'upper pin wire', 'pressed mounting tab 1', 'pressed mounting tab 2']) {
  assert.ok(gltf.nodes.some((node) => node.name === name), `Missing model part: ${name}`)
}

const widths = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }
const readAccessor = (index) => {
  const accessor = gltf.accessors[index]
  assert.equal(accessor.componentType, 5126)
  const width = widths[accessor.type]
  assert.ok(width)
  const view = gltf.bufferViews[accessor.bufferView]
  const offset = (view.byteOffset || 0) + (accessor.byteOffset || 0)
  const stride = view.byteStride || width * 4
  assert.ok(offset + (accessor.count - 1) * stride + width * 4 <= binary.length)
  return Array.from({ length: accessor.count }, (_, vertex) => Array.from({ length: width }, (_, component) => {
    const value = binary.readFloatLE(offset + vertex * stride + component * 4)
    assert.ok(Number.isFinite(value))
    return value
  }))
}
let vertices = 0
let triangles = 0
for (const mesh of gltf.meshes) for (const primitive of mesh.primitives) {
  assert.equal(primitive.mode ?? 4, 4)
  const positions = readAccessor(primitive.attributes.POSITION)
  const normals = readAccessor(primitive.attributes.NORMAL)
  assert.equal(normals.length, positions.length)
  assert.ok(normals.every((normal) => Math.hypot(...normal) > 0.5))
  if (primitive.attributes.TEXCOORD_0 !== undefined) assert.equal(readAccessor(primitive.attributes.TEXCOORD_0).length, positions.length)
  vertices += positions.length
  triangles += (primitive.indices === undefined ? positions.length : gltf.accessors[primitive.indices].count) / 3
}
const wellNode = gltf.nodes.find((node) => node.name === 'recessed back floor')
for (const primitive of gltf.meshes[wellNode.mesh].primitives) {
  assert.ok(readAccessor(primitive.attributes.NORMAL).every((normal) => normal[2] < -0.99), 'The well floor faces the back')
}
const bounds = new THREE.Box3()
const visit = (index, parent) => {
  const node = gltf.nodes[index]
  const local = node.matrix ? new THREE.Matrix4().fromArray(node.matrix) : new THREE.Matrix4().compose(
    new THREE.Vector3(...(node.translation || [0, 0, 0])),
    new THREE.Quaternion(...(node.rotation || [0, 0, 0, 1])),
    new THREE.Vector3(...(node.scale || [1, 1, 1]))
  )
  const world = parent.clone().multiply(local)
  if (node.mesh !== undefined) for (const primitive of gltf.meshes[node.mesh].primitives) {
    for (const point of readAccessor(primitive.attributes.POSITION)) bounds.expandByPoint(new THREE.Vector3(...point).applyMatrix4(world))
  }
  for (const child of node.children || []) visit(child, world)
}
for (const index of gltf.scenes[gltf.scene || 0].nodes) visit(index, new THREE.Matrix4())
const sizeMetres = bounds.getSize(new THREE.Vector3()).toArray()
for (const size of sizeMetres.slice(0, 2)) assert.ok(Math.abs(size - recipe.diameterMm / 1000) < 1e-7)
const images = []
for (const definition of gltf.images || []) {
  assert.equal(definition.mimeType, 'image/png')
  assert.equal(definition.uri, undefined)
  const view = gltf.bufferViews[definition.bufferView]
  const bytes = binary.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength)
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  const decoded = await canvasTools.loadImage(bytes)
  assert.equal(decoded.width, 2048)
  const check = makeCanvas(decoded.width, decoded.height)
  const checkContext = check.getContext('2d')
  checkContext.drawImage(decoded, 0, 0)
  const colours = new Set()
  let comparedPixels = 0
  // CanvasTexture is exported with a vertical flip. Inspect actual embedded pixels, so an
  // encoded but blank image cannot pass merely because its PNG header and dimensions are valid.
  for (let y = 32; y < canvas.height; y += 97) for (let x = 32; x < canvas.width; x += 97) {
    const original = context.getImageData(x, y, 1, 1).data
    const embedded = checkContext.getImageData(x, canvas.height - 1 - y, 1, 1).data
    assert.equal(embedded[3], 255, 'Embedded face pixels must be opaque')
    for (let i = 0; i < 4; i++) assert.ok(Math.abs(original[i] - embedded[i]) <= 1, 'Embedded texture must match the source canvas')
    colours.add(Array.from(embedded.slice(0, 3)).join(','))
    comparedPixels++
  }
  assert.ok(colours.size >= 3, 'The face must preserve paper, dark ink and green ink')
  images.push({ width: decoded.width, height: decoded.height, byteLength: bytes.length, sha256: sha256(bytes), comparedPixels, sampledColours: colours.size })
}
assert.equal(images.length, 1, 'One embedded printed face texture')
const face = gltf.materials.find((material) => material.name === 'celluloid face')
assert.ok(face?.pbrMetallicRoughness.baseColorTexture)
assert.equal(face.pbrMetallicRoughness.metallicFactor, 0)
assert.ok(!face.normalTexture && !face.extensions?.EXT_materials_bump, 'Printed artwork has no invented raised relief')
const report = {
  result: 'pass',
  artifact: basename(output),
  scope: 'Headless exported geometry, materials, texture, metre-scale and provenance validation. No browser rendering or fabrication certification.',
  byteLength: buffer.length,
  sha256: sha256(buffer),
  threeRevision: THREE.REVISION,
  physicalMeasurements: false,
  units: 'metres',
  wrapperScale: scale,
  sizeMm: sizeMetres.map((value) => value * 1000),
  construction: recipe,
  exported: { meshes: gltf.meshes.length, vertices, triangles, images, materials: gltf.materials.map((material) => material.name), extensionsUsed: gltf.extensionsUsed || [] },
  checks: { glbV2: true, finiteGeometry: true, backwardFacingWell: true, embeddedPng: true, embeddedPixelsMatchSource: true, noExternalImages: true, metreScale: true, provenance: true, printedFaceWithoutRelief: true },
  sourceHashes: wrapper.userData.sourceHashes,
  caveats,
}
mkdirSync(dirname(output), { recursive: true })
mkdirSync(dirname(reportFile), { recursive: true })
writeFileSync(output, buffer)
writeFileSync(reportFile, JSON.stringify(report, null, 2) + '\n')
map.dispose()
const materials = new Set()
built.group.traverse((object) => {
  object.geometry?.dispose()
  if (object.material) materials.add(object.material)
})
for (const material of materials) material.dispose()
console.log(JSON.stringify({ result: 'pass', output, report: reportFile, bytes: buffer.length, triangles, textures: images.length, sizeMm: report.sizeMm }, null, 2))
