// The back's surface as three.js textures, for the viewers. The scripts take backRelief's pixels.

import * as THREE from 'three'
import { backingOf, isPlain, metalColour } from './backOptions.js'
import { backRelief } from './backRelief.js'

/** @returns {{ normal: THREE.Texture, tone: THREE.Texture } | null} null when the back is plain. */
export function backMaps (recipe, piece) {
  if (isPlain(backingOf(recipe))) return null
  const { width, height, normal, tone } = backRelief(recipe, piece)
  const texture = (pixels, name, colorSpace) => {
    const canvas = Object.assign(document.createElement('canvas'), { width, height })
    canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer), width, height), 0, 0)
    const map = new THREE.CanvasTexture(canvas)
    return Object.assign(map, { name, colorSpace, anisotropy: 8 })
  }
  return { normal: texture(normal, 'back relief', THREE.NoColorSpace), tone: texture(tone, 'back tone', THREE.SRGBColorSpace) }
}

/** Put those maps on a metal, for the flat of a back. */
export function patterned (metal, maps, recipe) {
  const back = metal.clone()
  back.name = 'back'
  back.color.set(metalColour(backingOf(recipe)) ?? metal.color)
  if (maps) Object.assign(back, { normalMap: maps.normal, map: maps.tone })
  return back
}
