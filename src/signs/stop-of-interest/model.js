import { Box3, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

// Extrude a unique outline once. Repeated glyphs share a mesh buffer, even
// when the tracking, cap height, colour or relief varies on another line.
export function buildPlaque (spec) {
  const { w, h, scale, sections } = spec.drawing
  const root = new Group()
  root.name = spec.id
  root.userData = {
    units: 'metres', inventory: spec.key, design: spec.family, inscription: spec.reading,
    evidence: spec.evidence, reconstruction: true, limitations: spec.scaleNote
  }
  const panels = new Group()
  panels.name = 'flat_plaque'
  root.add(panels)
  const world = (x, y, z = 0) => new Vector3((x - w / 2) * scale, (h - y) * scale, z)
  const toDrawing = p => ({ x: p.x / scale + w / 2, y: h - p.y / scale })
  const outlines = [...new Set(sections.flatMap(section => section.pieces.map(piece => piece.d)))]
  const raw = outlines.map(d => '<path d="' + d + '"/>').join('')
  const { paths } = new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg">' + raw + '</svg>')
  if (paths.length !== outlines.length) throw new Error('Unparsed plaque outlines for ' + spec.id)
  const meshes = new Map()
  paths.forEach((path, i) => {
    const shapes = path.toShapes()
    if (!shapes.length) throw new Error('Empty outline ' + i + ' in ' + spec.id)
    const geometry = new ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false, curveSegments: i < 14 ? 12 : 4 })
    // The extrusion can produce zero-area triangles at coincident font
    // control points. Exclude them rather than exporting zero normals.
    const normal = geometry.getAttribute('normal')
    const triangles = []
    for (let j = 0; j < normal.count; j += 3) {
      if (normal.getX(j) || normal.getY(j) || normal.getZ(j)) triangles.push(j, j + 1, j + 2)
    }
    geometry.deleteAttribute('uv')
    geometry.clearGroups()
    geometry.setIndex(triangles)
    const indexed = mergeVertices(geometry, 1e-6)
    geometry.dispose()
    meshes.set(outlines[i], indexed)
  })
  const materials = new Map()
  const layers = sections.map(({ id, pieces, spread }) => {
    const layer = new Group()
    layer.name = id
    layer.userData = { part: id, kind: id === 'blank' ? 'casting' : 'relief' }
    panels.add(layer)
    pieces.forEach(({ at: [x, y, sx, sy, angle = 0], fill, z, rise, d }, index) => {
      const key = fill + (id === 'fasteners' ? '-steel' : '')
      if (!materials.has(key)) {
        const material = new MeshStandardMaterial({
          color: fill, metalness: id === 'fasteners' ? 0.54 : 0.14, roughness: 0.58
        })
        material.name = key
        materials.set(key, material)
      }
      const part = new Mesh(meshes.get(d), materials.get(key))
      part.name = id + '_' + index
      part.position.copy(world(x, y, z * scale))
      part.scale.set(scale * sx, -scale * sy, scale * rise)
      part.rotation.z = -angle * Math.PI / 180
      layer.add(part)
    })
    return { layer, spread }
  })
  const pose = { q: 0, explode: 0, banPresent: 1 }
  const applyPose = next => {
    Object.assign(pose, next)
    pose.explode = Math.max(0, Math.min(1, pose.explode))
    for (const { layer, spread } of layers) layer.position.z = pose.explode * spread * w * scale
    return pose
  }
  const box = new Box3().setFromObject(root)
  if (!Number.isFinite(box.max.z) || box.isEmpty()) throw new Error('Invalid 3D plaque ' + spec.id)
  return { root, spec, parts: { panels }, world, toDrawing, pose, applyPose, motionClip: () => null }
}
