// Export one reconstructed pin through PofBC's actual enamel engine and BadgeScene.glb.
// No WebGL or browser acceptance is claimed. Run --help for portable paths/dependencies.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { existsSync, readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'

const here = dirname(fileURLToPath(import.meta.url))
const usage = `Export the BC E-Team pin through the actual PofBC enamel engine.

Usage: node export-bc-e-team.mjs [--repo PATH] [--output PATH] [--report-dir PATH]
  --repo        PofBC checkout. Default: ../../.. from this script's directory,
                appropriate for artwork/pins/environment-youth-team/.
  --output      Destination for GLB and construction JSON. Default:
                <repo>/public/initiatives/environment-youth-team/.
  --report-dir  Destination for validation JSON and MODEL-README.md.
                Default: this script's directory.
  --svg         Reconstructed SVG. Default: <repo>/public/initiatives/
                environment-youth-team/bc-e-team-flat.svg.
  --module      Pin data module, relative to --repo. Default:
                src/pins/environment-youth-team/pins.js.
  --modules     Optional external node_modules directory. By default,
                dependencies are resolved from the repo's node_modules.
  --help        Show this information.

Requires Node.js and esbuild, @napi-rs/canvas, @resvg/resvg-js, plus the
application's dependencies (including the same Three.js version as PofBC).
Temporary bundled code is created outside the checkout and removed on exit.
`
const args = process.argv.slice(2)
if (args.includes('--help')) { console.log(usage); process.exit(0) }
const allowed = new Set(['--repo', '--output', '--report-dir', '--svg', '--module', '--modules'])
const options = {}
for (let i = 0; i < args.length; i += 2) {
  if (!allowed.has(args[i]) || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`Invalid argument: ${args[i]}\n${usage}`)
  options[args[i]] = args[i + 1]
}
const project = resolve(options['--repo'] || resolve(here, '../../..'))
assert.ok(existsSync(join(project, 'src/pins/enamelPin.js')), 'Cannot locate PofBC; provide --repo PATH')
const output = resolve(options['--output'] || join(project, 'public/initiatives/environment-youth-team'))
const reportDir = resolve(options['--report-dir'] || here)
const moduleFile = resolve(project, options['--module'] || 'src/pins/environment-youth-team/pins.js')
const svgFile = resolve(options['--svg'] || join(project, 'public/initiatives/environment-youth-team/bc-e-team-flat.svg'))
const dependencyRequire = createRequire(join(resolve(options['--modules'] || join(project, 'node_modules')), '_bc-e-team-tools.cjs'))
const { build } = dependencyRequire('esbuild')
const canvasTools = dependencyRequire('@napi-rs/canvas')
const { Resvg } = dependencyRequire('@resvg/resvg-js')
const sha256 = (value) => createHash('sha256').update(value).digest('hex')
mkdirSync(output, { recursive: true })
mkdirSync(reportDir, { recursive: true })

const temporary = mkdtempSync(join(tmpdir(), 'pofbc-e-team-export-'))
process.on('exit', () => rmSync(temporary, { recursive: true, force: true }))
const bundleFile = join(temporary, 'pin-engine.bundle.mjs')
await build({
  stdin: {
    contents: `
      export { buildEnamelPin, reliefCanvases, reliefTexture } from './src/pins/enamelPin.js';
      export { faceTexture } from './src/pins/printedButton.js';
      export { constructionProblems } from './src/pins/construction.js';
      export { BadgeScene } from './src/badges/badgeScene.js';
      export * as THREE from 'three';
      import * as pinData from ${JSON.stringify(moduleFile)};
      export { pinData };`,
    resolveDir: project,
    sourcefile: 'bc-e-team-export-entry.js',
  },
  outfile: bundleFile,
  bundle: true,
  platform: 'node',
  format: 'esm',
  plugins: [{ name: 'existing-three', setup(builder) {
    builder.onResolve({ filter: /^three(?:\/.*)?$/ }, ({ path }) => ({
      path: path === 'three' ? dependencyRequire.resolve('three').replace(/three\.cjs$/, 'three.module.js') : dependencyRequire.resolve(path),
      external: true,
    }))
  } }],
  logLevel: 'warning',
})

function makeCanvas(width = 1, height = 1) {
  const canvas = canvasTools.createCanvas(width, height)
  canvas.toBlob = (done, mimeType = 'image/png') => done(new Blob([canvas.toBuffer(mimeType)], { type: mimeType }))
  return canvas
}
globalThis.document = { createElement(name) {
  if (name !== 'canvas') throw new Error(`Unexpected DOM element: ${name}`)
  return makeCanvas()
} }
globalThis.HTMLCanvasElement = makeCanvas().constructor
globalThis.ImageData = canvasTools.ImageData
class BlobReader {
  readAsArrayBuffer(blob) { this.read(blob, false) }
  readAsDataURL(blob) { this.read(blob, true) }
  async read(blob, asDataUrl) {
    try {
      const data = await blob.arrayBuffer()
      this.result = asDataUrl ? `data:${blob.type};base64,${Buffer.from(data).toString('base64')}` : data
      this.onloadend?.({ target: this })
    } catch (error) { this.error = error; this.onerror?.({ target: this }) }
  }
}
globalThis.FileReader = BlobReader

const { THREE, buildEnamelPin, reliefCanvases, reliefTexture, faceTexture, constructionProblems, BadgeScene, pinData } = await import(pathToFileURL(bundleFile).href)
const candidates = Object.values(pinData)
const entry = candidates.find(value => value?.id === 'bc-e-team' && value.construction) || candidates.map(value => value?.['bc-e-team']).find(value => value?.construction)
assert.ok(entry?.construction, 'Exported module must contain the real bc-e-team construction recipe')
const recipe = entry.construction
assert.deepEqual(constructionProblems(recipe), [], 'Application recipe validation')
assert.equal(recipe.kind, 'enamel-pin')

const svg = readFileSync(svgFile, 'utf8')
const pixels = new Resvg(svg, { fitTo: { mode: 'width', value: 2048 } }).render().asPng()
const sourceImage = await canvasTools.loadImage(pixels)
const face = makeCanvas(sourceImage.width, sourceImage.height)
const context = face.getContext('2d')
context.fillStyle = recipe.face.background
context.fillRect(0, 0, face.width, face.height)
context.drawImage(sourceImage, 0, 0)
const map = faceTexture(face)
const layers = reliefCanvases(face, recipe.face.metal)
const relief = { height: reliefTexture(layers.height, 'reconstructed metal height'), finish: reliefTexture(layers.finish, 'metalness and roughness') }
const built = buildEnamelPin(recipe, { map, relief })
built.group.updateMatrixWorld(true)

const sourceMeshes = []
built.group.traverse(mesh => {
  if (!mesh.isMesh) return
  const position = mesh.geometry.getAttribute('position')
  const normal = mesh.geometry.getAttribute('normal')
  assert.ok(position?.count > 0 && normal?.count === position.count)
  for (const attribute of [position, normal]) for (const value of attribute.array) assert.ok(Number.isFinite(value), 'Finite source geometry')
  sourceMeshes.push({ name: mesh.name, vertices: position.count, indexed: Boolean(mesh.geometry.index) })
})
const caveats = [
  'Modern reconstruction from photographs; not an original manufacturer model or measured scan.',
  'Width is nominal and illustrative; a dealer describes an approximately three-quarter-inch specimen.',
  'The reverse photograph shows the stippled finish and round gold-tone clutch. The grain, thickness, post and clutch dimensions are estimates.',
  'Colours and enamel/metal finishes are photographic estimates, not an official material specification.',
  'The outline is extruded geometry; lettering and enamel boundaries are texture/bump shading, not separate raised manufacturing solids.',
  'The GLB uses EXT_materials_bump. Viewers without that optional extension may display the colour and metalness textures with reduced surface relief.',
  'This validation checks generated geometry, textures, materials and GLB structure without WebGL; it is not a browser-rendering or fabrication test.',
]
const extras = {
  pin: 'bc-e-team',
  title: 'BC E-Team — reconstructed enamel pin',
  construction: recipe,
  faceVariation: 'reconstructed-colour',
  physicalMeasurements: false,
  limitations: [recipe.note, ...caveats].filter(Boolean).join(' '),
  provenance: {
    source: 'PofBC enamelPin.js and BadgeScene.glb; headless export of the application construction recipe',
    artworkSha256: sha256(svg),
    recipeModuleSha256: sha256(readFileSync(moduleFile)),
    engineSha256: sha256(readFileSync(join(project, 'src/pins/enamelPin.js'))),
    exporterSha256: sha256(readFileSync(join(project, 'src/badges/badgeScene.js'))),
    units: 'metres; application geometry in millimetres under a 0.001 wrapper scale',
  },
}
const blob = await BadgeScene.prototype.glb.call({ model: built.group }, extras)
const buffer = Buffer.from(await blob.arrayBuffer())
const target = join(output, 'bc-e-team-pin.glb')
writeFileSync(target, buffer)

// Inspect the actual exported bytes independently of the source object's bounding box.
assert.equal(buffer.readUInt32LE(0), 0x46546c67, 'GLB magic')
assert.equal(buffer.readUInt32LE(4), 2, 'GLB v2')
assert.equal(buffer.readUInt32LE(8), buffer.length, 'Declared file size')
assert.equal(buffer.readUInt32LE(16), 0x4e4f534a, 'JSON chunk')
const jsonLength = buffer.readUInt32LE(12)
const gltf = JSON.parse(buffer.subarray(20, 20 + jsonLength).toString('utf8').trim())
assert.equal(gltf.asset.version, '2.0')
const binHeader = 20 + jsonLength
assert.equal(buffer.readUInt32LE(binHeader + 4), 0x004e4942, 'Binary chunk')
const binary = buffer.subarray(binHeader + 8, binHeader + 8 + buffer.readUInt32LE(binHeader))
assert.equal(gltf.buffers.length, 1)
assert.ok(gltf.buffers[0].byteLength <= binary.length)
const wrapperIndex = gltf.nodes.findIndex(node => node.extras?.pin === 'bc-e-team')
assert.ok(wrapperIndex >= 0, 'Pin provenance survives export')
const wrapper = gltf.nodes[wrapperIndex]
assert.equal(wrapper.extras.physicalMeasurements, false)
const scale = wrapper.scale || [wrapper.matrix[0], wrapper.matrix[5], wrapper.matrix[10]]
assert.deepEqual(scale, [0.001, 0.001, 0.001], 'Millimetres exported in metres')

const accessorComponents = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }
const accessorRead = (index) => {
  const accessor = gltf.accessors[index]
  assert.equal(accessor.componentType, 5126, 'Geometry accessor Float32')
  const width = accessorComponents[accessor.type]
  assert.ok(width)
  const view = gltf.bufferViews[accessor.bufferView]
  const start = (view.byteOffset || 0) + (accessor.byteOffset || 0)
  const stride = view.byteStride || width * 4
  assert.ok(start + (accessor.count - 1) * stride + width * 4 <= binary.length)
  return Array.from({ length: accessor.count }, (_, vertex) => Array.from({ length: width }, (_, component) => {
    const value = binary.readFloatLE(start + vertex * stride + component * 4)
    assert.ok(Number.isFinite(value), 'Exported float is finite')
    return value
  }))
}
let primitiveCount = 0
let vertexCount = 0
let triangleCount = 0
for (const mesh of gltf.meshes) for (const primitive of mesh.primitives) {
  assert.equal(primitive.mode ?? 4, 4, 'Triangle primitives')
  const positions = accessorRead(primitive.attributes.POSITION)
  const normals = accessorRead(primitive.attributes.NORMAL)
  assert.equal(positions.length, normals.length)
  assert.ok(normals.every(normal => Math.hypot(...normal) > 0.5), 'Nonzero normals')
  if (primitive.attributes.TEXCOORD_0 !== undefined) assert.equal(accessorRead(primitive.attributes.TEXCOORD_0).length, positions.length)
  primitiveCount++
  vertexCount += positions.length
  triangleCount += (primitive.indices === undefined ? positions.length : gltf.accessors[primitive.indices].count) / 3
}
const boundsMetres = new THREE.Box3()
const visitNode = (index, parentMatrix) => {
  const node = gltf.nodes[index]
  const local = node.matrix ? new THREE.Matrix4().fromArray(node.matrix) : new THREE.Matrix4().compose(new THREE.Vector3(...(node.translation || [0, 0, 0])), new THREE.Quaternion(...(node.rotation || [0, 0, 0, 1])), new THREE.Vector3(...(node.scale || [1, 1, 1])))
  const world = parentMatrix.clone().multiply(local)
  if (node.mesh !== undefined) for (const primitive of gltf.meshes[node.mesh].primitives) for (const point of accessorRead(primitive.attributes.POSITION)) boundsMetres.expandByPoint(new THREE.Vector3(...point).applyMatrix4(world))
  for (const child of node.children || []) visitNode(child, world)
}
for (const rootNode of gltf.scenes[gltf.scene || 0].nodes) visitNode(rootNode, new THREE.Matrix4())
const sizeMetres = boundsMetres.getSize(new THREE.Vector3()).toArray()
assert.ok(Math.abs(sizeMetres[0] - recipe.widthMm / 1000) < 0.00001, 'Expected nominal model width in metres')
assert.ok(sizeMetres.every(value => value > 0 && Number.isFinite(value)))

const images = []
for (const [index, imageDef] of (gltf.images || []).entries()) {
  assert.equal(imageDef.mimeType, 'image/png', 'Embedded PNG textures')
  assert.equal(imageDef.uri, undefined, 'No external texture dependency')
  const view = gltf.bufferViews[imageDef.bufferView]
  const encoded = binary.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength)
  assert.equal(encoded.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG signature')
  const decoded = await canvasTools.loadImage(encoded)
  assert.ok(decoded.width >= 512 && decoded.height >= 512)
  images.push({ index, width: decoded.width, height: decoded.height, byteLength: encoded.length, sha256: sha256(encoded) })
}
const faceMaterial = gltf.materials.find(material => material.name === 'enamel face')
assert.ok(faceMaterial?.pbrMetallicRoughness.baseColorTexture)
assert.ok(faceMaterial.pbrMetallicRoughness.metallicRoughnessTexture)
assert.ok(faceMaterial.extensions?.EXT_materials_bump?.bumpTexture, 'Bump map exported through supported exporter extension')
const backMaterial = gltf.materials.find(material => material.name === 'plated metal')
assert.ok(backMaterial?.normalTexture, 'The reverse carries the stippled normal map')
assert.ok(images.length >= 4, 'Colour, finish, face relief and reverse texture embedded')
for (const material of gltf.materials) for (const property of ['metallicFactor', 'roughnessFactor']) if (material.pbrMetallicRoughness?.[property] !== undefined) assert.ok(Number.isFinite(material.pbrMetallicRoughness[property]))

const report = {
  result: 'pass',
  scope: 'Targeted headless GLB structure, geometry, material, embedded PNG texture and scale validation; no WebGL rendering or manufacturing validation.',
  artifact: 'bc-e-team-pin.glb',
  byteLength: buffer.length,
  sha256: sha256(buffer),
  engine: 'PofBC src/pins/enamelPin.js buildEnamelPin',
  exportPath: 'PofBC src/badges/badgeScene.js BadgeScene.prototype.glb',
  threeVersion: THREE.REVISION,
  recipe: { widthMm: recipe.widthMm, thicknessMm: recipe.thicknessMm, sizeStatus: recipe.sizeStatus, fittingStatus: recipe.fittingStatus, enamel: recipe.enamel },
  physicalMeasurements: false,
  units: 'metres',
  wrapperScale: scale,
  sizeMetres,
  sizeMm: sizeMetres.map(value => value * 1000),
  sourceMeshes,
  exported: { meshes: gltf.meshes.length, primitives: primitiveCount, vertices: vertexCount, triangles: triangleCount, materials: gltf.materials.map(material => material.name), images, extensionsUsed: gltf.extensionsUsed || [] },
  checks: { validGlbV2: true, finitePositionNormalAndUvData: true, nonzeroNormals: true, embeddedPngTexturesDecoded: true, colourAndMetalnessAndBumpMaps: true, noExternalTextureDependencies: true, metreScale: true, provenanceRetained: true, physicalMeasurementsFalse: true },
  sourceHashes: extras.provenance,
  caveats,
}
writeFileSync(join(reportDir, 'bc-e-team-pin-validation.json'), JSON.stringify(report, null, 2) + '\n')
writeFileSync(join(output, 'bc-e-team-pin-construction.json'), JSON.stringify(recipe, null, 2) + '\n')
writeFileSync(join(reportDir, 'MODEL-README.md'), `# BC E-Team reconstructed 3D pin\n\nThe GLB is exported through PofBC's actual enamel-pin builder and the application's GLB export method. Its reconstructed SVG is carried as an embedded face texture.\n\nNominal width: ${recipe.widthMm} mm. Illustrative blank thickness: ${recipe.thicknessMm} mm. GLB units: metres, using the application's 0.001 scale wrapper.\n\n## Reproduce the model\n\nFrom the repository root, run:\n\n\`\`\`sh\nnode artwork/pins/environment-youth-team/export-bc-e-team.mjs\n\`\`\`\n\nThe default paths are resolved from the script location, so this command can also be run from another directory. For an external script copy or separate output location, use:\n\n\`\`\`sh\nnode export-bc-e-team.mjs --repo /path/to/PofBC --output /path/to/model-output --report-dir /path/to/model-reports\n\`\`\`\n\nThe export requires the project's dependencies and esbuild, @napi-rs/canvas and @resvg/resvg-js. An external dependency installation can be selected with --modules /path/to/node_modules. Use the same Three.js version as the application; this artifact was generated with revision ${THREE.REVISION}. Run --help for the optional source SVG and module paths. Temporary bundled code is removed on exit and does not belong in version control.\n\nThe GLB and construction JSON default to public/initiatives/environment-youth-team. Validation JSON and this model README default to the script's directory.\n\n## Limitations\n\n${caveats.map(note => '- ' + note).join('\n')}\n\n## Validation\n\nThe accompanying JSON records ${gltf.meshes.length} meshes, ${triangleCount} triangles, ${images.length} embedded PNG textures and the checked world bounds. All position, normal and UV values inspected were finite. The original application construction recipe and file hashes are preserved.\n`)
console.log(JSON.stringify({ result: report.result, file: target, bytes: report.byteLength, meshes: gltf.meshes.length, triangles: triangleCount, textures: images.length, sizeMm: report.sizeMm, sha256: report.sha256 }, null, 2))
