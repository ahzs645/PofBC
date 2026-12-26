// A photographed pin as a GLB, made by the same builders as the site's 3D view (src/pins), so the
// file someone saves is the pin they were looking at. The builders give three.js meshes in
// millimetres. Here the face and the reverse are printed with resvg, and every part becomes a named
// node: `Obverse` is the printed front, `Reverse` the back, `Wire` the arm of a safety pin.
import * as T from 'three'
import { encode } from 'fast-png'
import { backingOf, isPlain } from '../../src/backs/backOptions.js'
import { backRelief } from '../../src/backs/backRelief.js'
import { constructionProblems } from '../../src/pins/construction.js'
import { buildDieCutPin } from '../../src/pins/dieCutPin.js'
import { backPiece, buildEnamelPin, paletteOf, reliefSettings } from '../../src/pins/enamelPin.js'
import { photoConstruction } from '../../src/pins/photoPin.js'
import { reliefPixels } from '../../src/pins/pinRelief.js'
import { buildPrintedButton } from '../../src/pins/printedButton.js'
import { render } from './check.mjs'
import { writer } from './glb.mjs'

const FLAT = 0.999
const NAMES = { 'pin arm': 'Wire', post: 'Post' }
const title = (name) => NAMES[name] ?? name[0].toUpperCase() + name.slice(1)

// Resolve fine inscriptions on the printed pieces. Quesnel's small
// country line is only 5 units high on a 235-unit face.
function printed(item, art, background) {
  const resolution = item.id === 'quesnel' ? 2048 : ['Button', 'Brooch'].includes(item.kind) ? 1536 : 768
  const image = render(art, Math.round(resolution * Math.min(1, item.w / item.h)))
  const { width, height, pixels } = image
  const ground = [1, 3, 5].map((i) => parseInt(background.slice(i, i + 2), 16))
  const rgba = new Uint8Array(pixels)
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 120) rgba.set(ground, i)
    rgba[i + 3] = 255
  }
  return { width, height, rgba }
}
function png({ width, height, rgba }) {
  const data = new Uint8Array(width * height * 3)
  for (let i = 0, j = 0; i < rgba.length; i += 4) for (let k = 0; k < 3; k++) data[j++] = rgba[i + k]
  return encode({ width, height, channels: 3, data })
}

/** One group of a mesh's triangles in the model's own space, without the slivers curves close with. */
function triangles(mesh, group) {
  const { geometry, matrixWorld } = mesh
  const { position, normal, uv } = geometry.attributes
  const index = geometry.index
  const flipped = matrixWorld.determinant() < 0
  const turn = new T.Matrix3().getNormalMatrix(matrixWorld)
  const end = Math.min(group.start + group.count, index?.count ?? position.count)
  const out = []
  const side = new T.Vector3(),
    other = new T.Vector3()
  for (let i = group.start; i < end; i += 3) {
    const corners = [i, i + (flipped ? 2 : 1), i + (flipped ? 1 : 2)].map((k) => {
      const v = index ? index.getX(k) : k
      return {
        at: new T.Vector3().fromBufferAttribute(position, v).applyMatrix4(matrixWorld),
        normal: new T.Vector3().fromBufferAttribute(normal, v).applyMatrix3(turn).normalize(),
        uv: uv ? [uv.getX(v), uv.getY(v)] : null
      }
    })
    const [a, b, c] = corners.map(({ at }) => at)
    const facing = side.subVectors(b, a).cross(other.subVectors(c, a)).clone()
    if (facing.length() > 1e-7) out.push({ corners, facing: facing.normalize() })
  }
  return out
}

/** Those triangles as indexed geometry, sharing the corners that are the same. */
function pack(faces, uvAt) {
  const seen = new Map()
  const position = [],
    normal = [],
    uv = [],
    index = []
  for (const { corners } of faces)
    for (const { at, normal: n, uv: own } of corners) {
      const key = [...at.toArray(), ...n.toArray()].map((v) => Math.round(v * 1e5)).join()
      if (!seen.has(key)) {
        seen.set(key, seen.size)
        position.push(...at.toArray())
        normal.push(...n.toArray())
        if (uvAt) uv.push(...uvAt(at, own))
      }
      index.push(seen.get(key))
    }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
  if (uvAt) geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(new T.BufferAttribute(seen.size < 65536 ? new Uint16Array(index) : new Uint32Array(index), 1))
  return geometry
}

/**
 * @param {object} item  The pin's catalogue record.
 * @param {string} art  Its drawing.
 * @param {string|null} [back]  The drawing of its reverse, where a photograph shows one.
 */
export function pinModel(item, art, back) {
  const recipe = photoConstruction(item, art)
  const problems = constructionProblems(recipe)
  if (problems.length) throw Error(item.id + ': ' + problems.join(' '))
  const stand = new T.Texture()
  const enamel = recipe.kind === 'enamel-pin'
  const build = { 'printed-button': buildPrintedButton, 'enamel-pin': buildEnamelPin }[recipe.kind] ?? buildDieCutPin
  const { group, shell } = build(recipe, {
    map: stand,
    relief: enamel ? { normal: stand, finish: stand } : null,
    reverse: back ? new T.Texture() : null
  })
  group.updateMatrixWorld(true)

  const { surface, mesh: add, finish } = writer(item.title, item.size, item.profile.height, 'Obverse')
  const face = printed(item, art, recipe.face.background)
  let maps = [],
    backing = []
  if (enamel) {
    const { width, height, rgba } = face
    const relief = reliefPixels(rgba, width, height, paletteOf(recipe), reliefSettings(recipe, width))
    const save = (pixels) => png({ width, height, rgba: pixels })
    maps = [relief.normal, relief.finish].map(save)
    if (!isPlain(backingOf(recipe))) {
      const { width: w, height: h, normal, tone } = backRelief(recipe, backPiece(recipe))
      backing = [normal, tone].map((rgba) => png({ width: w, height: h, rgba }))
    }
  }
  // The printed front is the finished size, so its outline's box places both drawings.
  const drawn = new T.Box3()
  const faceRun = Array.isArray(shell.material) ? shell.geometry.groups[0] : { start: 0, count: Infinity }
  for (const { corners, facing } of triangles(shell, faceRun))
    if (facing.z > 1e-6) for (const { at } of corners) drawn.expandByPoint(at)
  const [left, top, width, height] = item.profile.box
  const size = drawn.getSize(new T.Vector3())
  const front = ({ x, y }) => [
    (left + (width * (x - drawn.min.x)) / size.x) / item.w,
    (top + (height * (drawn.max.y - y)) / size.y) / item.h
  ]
  const behind = (at) => [1 - front(at)[0], front(at)[1]]

  const surfaces = new Map()
  function finishOf(material, use) {
    const key = material.uuid + use
    if (!surfaces.has(key)) {
      const { name, metalness, roughness, clearcoat: coat, opacity } = material
      const look = { coat, opacity: material.transparent ? opacity : 1 }
      const colour = material.map ? recipe.face.background : '#' + material.color.getHexString()
      surfaces.set(
        key,
        use === 'front'
          ? surface('Reconstructed face', '#ffffff', metalness, roughness, png(face), maps[0], { ...look, finish: maps[1] })
          : use === 'imprint'
            ? surface('Imprint study', '#ffffff', 0, roughness, render(back, item.kind === 'Brooch' ? 1536 : 512).asPng(), null, look)
            : use === 'backing'
              ? surface(name, colour, metalness, roughness, backing[1], backing[0], look)
              : surface(name, colour, material.map ? 0.03 : metalness, roughness, null, null, look)
      )
    }
    return surfaces.get(key)
  }

  let reverse = false
  function part(name, faces, material, use, uvAt) {
    if (faces.length) add(name, pack(faces, uvAt), finishOf(material, use))
  }
  group.traverse((mesh) => {
    if (!mesh.isMesh) return
    const materials = [mesh.material].flat()
    const all = { start: 0, count: Infinity, materialIndex: 0 }
    for (const run of materials.length > 1 ? mesh.geometry.groups : [all]) {
      const material = materials[run.materialIndex]
      const faces = triangles(mesh, run)
      if (run.materialIndex === 2) {
        reverse = true
        part('Reverse', faces, material, ...(backing.length ? ['backing', front] : ['plain']))
      } else if (mesh === shell && run.materialIndex === 0) {
        part('Obverse', faces.filter(({ facing }) => facing.z > 1e-6), material, 'front', front)
        part('Rolled edge', faces.filter(({ facing }) => facing.z <= 1e-6), material, 'edge')
      } else if (mesh.name === 'printed reverse') {
        reverse = true
        part('Reverse', faces, material, 'imprint', behind)
      } else if (mesh === shell || mesh.name === 'recessed back floor') {
        const flat = back ? [] : faces.filter(({ facing }) => facing.z < -FLAT)
        reverse ||= flat.length > 0
        part('Reverse', flat, material, 'plain')
        part(mesh === shell ? 'Edge' : 'Port edge', faces.filter((f) => !flat.includes(f)), material, 'plain')
      } else part(title(mesh.name), faces, material, 'plain')
    }
  })
  if (!reverse) throw Error(item.id + ' has no reverse')
  return finish()
}
