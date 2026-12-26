// The back of a badge built by Medal Forge (medalBadge.js): the same four layers as a pin's
// (src/backs), put on the flat of its body before the badge is bent, so they bend with it.

import * as THREE from 'three'
import { backMaps, patterned } from '../backs/backMaps.js'
import { backingOf, metalColour } from '../backs/backOptions.js'
import { backFitting } from '../backs/fittings.js'

/** The usual back of a metal badge: a bar pin standing up and down. Tooled leather has none here. */
export const usualBacking = (metal) => (metal === 'leather' ? { fitting: 'none' } : { fitting: 'bar-pin', bar: { span: 0.5, offset: 0, angle: 90 } })

/** The body's flat back as its own mesh, taken out of the body, with the front's own coordinates. */
function splitBack (body, { width, height }) {
  const source = body.geometry
  const position = source.getAttribute('position')
  const normal = source.getAttribute('normal')
  source.computeBoundingBox()
  const z = source.boundingBox.min.z
  const flat = { position: [], normal: [], uv: [] }
  const rest = { position: [], normal: [] }
  const rings = []
  for (let i = 0; i < position.count; i += 3) {
    const corners = [i, i + 1, i + 2]
    const back = corners.every((k) => position.getZ(k) < z + 0.01)
    const into = back ? flat : rest
    for (const k of corners) {
      into.position.push(position.getX(k), position.getY(k), position.getZ(k))
      into.normal.push(normal.getX(k), normal.getY(k), normal.getZ(k))
      if (back) flat.uv.push(position.getX(k) / width + 0.5, position.getY(k) / height + 0.5)
    }
    if (back) rings.push(corners.map((k) => [position.getX(k) + width / 2, position.getY(k) + height / 2]))
  }
  const made = (from) => {
    const geometry = new THREE.BufferGeometry()
    for (const [name, values] of Object.entries(from)) geometry.setAttribute(name, new THREE.Float32BufferAttribute(values, name === 'uv' ? 2 : 3))
    return geometry
  }
  body.geometry = made(rest)
  source.dispose()
  return { geometry: made(flat), rings, z }
}

/**
 * Finish a badge's back. Changes `badge.group` and returns the textures the scene must dispose of.
 * @param {{ group: THREE.Group, metal: string, sizeMm: { width: number, height: number } }} badge
 */
export function dressBack (badge, backing) {
  const recipe = { backing }
  // Several body meshes can be stacked: the back is the one that reaches furthest behind.
  const bodies = badge.group.children.filter((mesh) => mesh.userData.part === 'body')
  const depth = (mesh) => new THREE.Box3().setFromObject(mesh).min.z
  const body = bodies.sort((a, b) => depth(a) - depth(b))[0]
  if (!body) return []
  const { width, height } = badge.sizeMm
  const { geometry, rings, z } = splitBack(body, badge.sizeMm)
  const maps = backMaps(recipe, { width, height, rings })
  const back = new THREE.Mesh(geometry, patterned(body.material, maps, recipe))
  back.name = 'back'
  back.userData.part = 'back'
  badge.group.add(back)
  const metal = new THREE.MeshStandardMaterial({
    name: 'fitting', color: metalColour(backingOf(recipe)) ?? body.material.color, metalness: 0.9, roughness: 0.3
  })
  const held = backFitting(recipe, { width, height, z, post: { x: 0, y: 0.1 * height }, metal })
  if (held) badge.group.add(held)
  else metal.dispose()
  return maps ? [maps.normal, maps.tone] : []
}
