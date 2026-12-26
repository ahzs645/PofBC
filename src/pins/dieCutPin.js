// The pins that are neither a pressed tin button nor plated metal, from a construction recipe
// (construction.js): a plastic plaque with a steel spike moulded into it, a thin plastic plate with
// a bar pin held under clear tape, and a square of printed film folded over a stiff insert. Each is
// cut to its drawing's outline as an enamel pin is (enamelPin.js), but the picture is only ink: no
// metal shows from the front. Millimetres, face at z = 0.

import * as THREE from 'three'
import { heightMm } from './construction.js'
import { blankGeometry, outlineMm, postPlace } from './enamelPin.js'
import { postAndClutch, wirePin } from './pinHardware.js'

const PLASTIC = '#f7f2e4'
/** How far each kind's edge is rounded, in mm. */
const EDGE = { 'moulded-pin': 0.3, 'printed-brooch': 0.16, 'folded-button': 0.55 }

/** The flat back as its own surface, so a drawing of the reverse can be printed on it. */
function reversePlate (recipe, material) {
  const { view } = recipe.face
  const width = recipe.widthMm
  const height = width * (view.h / view.w)
  const geometry = new THREE.ShapeGeometry(new THREE.Shape(outlineMm(recipe).map(({ x, y }) => new THREE.Vector2(-x, y))))
  geometry.rotateY(Math.PI)
  const position = geometry.getAttribute('position')
  const uv = geometry.getAttribute('uv')
  // It stops where the edge starts to round. The reverse is drawn as it is seen from behind.
  const edge = EDGE[recipe.kind]
  geometry.scale(1 - 2 * edge / width, 1 - 2 * edge / height, 1)
  for (let i = 0; i < position.count; i++) uv.setXY(i, 0.5 - position.getX(i) / width, 0.5 + position.getY(i) / height)
  const plate = new THREE.Mesh(geometry, material)
  plate.name = 'printed reverse'
  plate.position.z = -recipe.thicknessMm - 0.01
  return plate
}

/** The bar pin laid out from a recipe's `wire`, in shares of the width and the height. */
export const barLayout = ({ widthMm, face, wire: { span, offset, angle, x = 0 } }) => ({
  half: span * widthMm / 2, angle, x: x * widthMm, y: offset * widthMm * (face.view.h / face.view.w)
})

/** A bar pin whose lower leg is held under a tab of clear tape, its spring eye at the right. */
function brooch (recipe, metal) {
  const surface = -recipe.thicknessMm
  const { half, angle, x, y } = barLayout(recipe)
  const width = recipe.widthMm
  const gap = 0.1 * width
  const gauge = 0.0095 * width
  const group = new THREE.Group()
  group.name = 'bar pin under clear tape'
  // The tape rides up over the leg it holds, so it stands off the plate by the wire's thickness.
  const tape = new THREE.Mesh(new THREE.BoxGeometry(half * 1.5, 0.21 * width, 0.12), new THREE.MeshPhysicalMaterial({
    name: 'clear tape', color: '#cfc9bd', roughness: 0.14, transparent: true, opacity: 0.42, clearcoat: 0.8
  }))
  tape.name = 'clear tape'
  tape.position.z = surface - 2.2 * gauge
  tape.position.y = -gap
  const held = new THREE.Group()
  held.name = 'tape'
  held.add(tape)
  held.position.set(x, y, 0)
  held.rotation.z = -THREE.MathUtils.degToRad(angle)
  group.add(held, wirePin({ half, gap, gauge, angle, x, y, tabs: false, eyeRight: true }, surface, { wire: metal }))
  return group
}

/** The film turned over the insert on four sides, mitred at the corners, with the hole it hangs by. */
function foldedBack (recipe, film, metal) {
  const w = recipe.widthMm
  const h = w * (recipe.face.view.h / recipe.face.view.w)
  const surface = -recipe.thicknessMm
  const group = new THREE.Group()
  group.name = 'folded back'
  const add = (geometry, material, name) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.name = name
    group.add(mesh)
    return mesh
  }
  const card = new THREE.MeshStandardMaterial({ name: 'fibre insert', color: '#2f2d30', roughness: 0.82 })
  const dark = new THREE.MeshStandardMaterial({ name: 'opening', color: '#0c100e', roughness: 1 })
  add(new THREE.PlaneGeometry(w - 1.6, h - 1.6).rotateY(Math.PI), card, 'stiff insert').position.z = surface - 0.02
  const depth = 0.3
  const fold = 0.064 * w
  const seam = 0.07
  for (const [i, [long, across]] of [[w, h], [h, w], [w, h], [h, w]].entries()) {
    const outer = long / 2 - 0.5
    const flap = new THREE.Shape([
      [-outer + seam, across / 2 - 0.5], [outer - seam, across / 2 - 0.5],
      [outer - fold - seam, across / 2 - 0.5 - fold], [-outer + fold + seam, across / 2 - 0.5 - fold]
    ].map(([x, y]) => new THREE.Vector2(x, y)))
    const turned = new THREE.ExtrudeGeometry(flap, { depth: depth - 0.1, bevelThickness: 0.1, bevelSize: 0.06, bevelOffset: -0.06, bevelSegments: 3 })
    add(turned.rotateZ(i * Math.PI / 2), film, `folded edge ${i + 1}`).position.z = surface - depth + 0.1
  }
  // As seen from behind the hole is right of centre, which is −x here.
  add(new THREE.CircleGeometry(0.054 * w, 48).rotateY(Math.PI), dark, 'hanging hole').position.set(-0.08 * w, 0.28 * h, surface - 0.04)
  const layout = { ...barLayout(recipe), gap: 0.05 * w, gauge: 0.0085 * w }
  const turn = THREE.MathUtils.degToRad(-layout.angle)
  for (const side of [-1, 1]) {
    add(new THREE.CircleGeometry(0.036 * w, 40).rotateY(Math.PI), dark, 'port')
      .position.set(layout.x + side * layout.half * 0.94 * Math.cos(turn), layout.y + side * layout.half * Math.sin(turn) - 0.4 * layout.gap, surface - 0.04)
  }
  group.add(wirePin({ ...layout, tabs: false }, surface - 0.04, { wire: metal }))
  return group
}

/**
 * @param {object} recipe  A moulded pin's, printed brooch's or folded button's construction.
 * @param {{ map: THREE.Texture, reverse?: THREE.Texture|null }} options  The printed face, and a
 *   drawing of the reverse where the photographs show one.
 */
export function buildDieCutPin (recipe, { map, reverse = null }) {
  const folded = recipe.kind === 'folded-button'
  const gloss = { metalness: 0, roughness: 0.4, clearcoat: 0.75, clearcoatRoughness: 0.09 }
  const face = new THREE.MeshPhysicalMaterial({ name: folded ? 'printed film' : 'printed plastic', map, ...gloss })
  const body = new THREE.MeshPhysicalMaterial({
    name: folded ? 'film' : 'plastic', color: folded ? recipe.face.background : PLASTIC, ...gloss, clearcoat: 0.4
  })
  const metal = new THREE.MeshStandardMaterial({
    name: 'steel', color: recipe.fittingColor ?? '#c4c8cc', metalness: 0.95, roughness: 0.24, envMapIntensity: 1.5
  })
  const group = new THREE.Group()
  group.name = { 'moulded-pin': 'moulded plaque', 'printed-brooch': 'printed brooch', 'folded-button': 'square button' }[recipe.kind]
  const blank = blankGeometry(recipe, { bevel: EDGE[recipe.kind] })
  // Plastic has one surface behind its picture, so the flat back joins the side it follows.
  const flat = blank.groups.pop()
  blank.groups[1].count += flat.count
  const shell = new THREE.Mesh(blank, [face, body])
  shell.name = 'body'
  group.add(shell)
  if (reverse) group.add(reversePlate(recipe, new THREE.MeshPhysicalMaterial({ name: 'reverse', map: reverse, ...gloss, clearcoat: 0.4 })))
  if (folded) group.add(foldedBack(recipe, body, metal))
  else if (recipe.kind === 'printed-brooch') group.add(brooch(recipe, metal))
  else group.add(postAndClutch(postPlace(recipe), -recipe.thicknessMm, { metal, boss: body, clutch: recipe.clutch !== false }))
  return {
    group,
    shell,
    sizeMm: { width: recipe.widthMm, height: heightMm(recipe) },
    setMap (next) {
      face.map = next
      face.needsUpdate = true
    }
  }
}
