// A pin's model from its recipe and its drawing: the one place that knows which builder makes which
// kind of object, what textures it needs and how the stage lights it. Browser only (it rasterises
// the drawing on a canvas); the catalogue's GLBs use the same builders from a script.

import { backMaps } from '../backs/backMaps.js'
import { backingWords } from '../backs/backOptions.js'
import { buildDieCutPin } from './dieCutPin.js'
import { backPiece, buildEnamelPin, enamelFacePoint, reliefTextures } from './enamelPin.js'
import { buildPrintedButton, faceCanvas, facePoint, faceTexture } from './printedButton.js'

const button = {
  noun: 'button',
  build: buildPrintedButton,
  point: (recipe, view, px, py) => ({ ...facePoint(recipe, view, recipe.dome, px, py), z: recipe.dome * recipe.diameterMm }),
  lighting: 'printed'
}
const cut = (noun) => ({ noun, build: buildDieCutPin, point: enamelFacePoint, lighting: 'printed' })

export const KIND = {
  'printed-button': button,
  // Fading the face towards pale metal would make the dimmed areas look plated.
  'enamel-pin': { noun: 'pin', build: buildEnamelPin, point: enamelFacePoint, lighting: 'enamel', dimGround: '#2b2a27' },
  'moulded-pin': cut('plaque'),
  'printed-brooch': cut('brooch'),
  'folded-button': cut('button')
}

/** What the back is, for the Back view's title. */
export function backWords (recipe) {
  const seen = recipe.fittingStatus === 'seen' ? 'from the back photograph' : 'not photographed, so a usual one is shown'
  const back = {
    'enamel-pin': backingWords(recipe),
    'moulded-pin': recipe.clutch === false ? 'moulded plastic with a bare steel post' : 'moulded plastic with a post and butterfly clutch',
    'printed-brooch': 'printed plastic with a bar pin under clear tape',
    'folded-button': 'film folded over a stiff insert, with a safety pin'
  }[recipe.kind]
  if (back) return `${back}, ${seen}`
  const fitting = {
    'stamped-wire': 'an upper wire fitting', 'brooch-pin': 'a lower brass-coloured safety pin', 'spring-wire': 'one spring wire from rim to rim'
  }[recipe.fittingStyle] ?? 'a safety pin'
  return `${recipe.backStyle === 'recessed-well' ? 'recessed tin' : 'tin'} with ${fitting}, ${seen}`
}

/**
 * @param {object} recipe  construction.js
 * @param {string} svg  The drawing, with any variation's colours in place.
 * @param {{ background?: string, reverse?: string|null, anisotropy?: number }} options  The ground
 *   colour in place of the recipe's, and a drawing of the reverse.
 * @returns the builder's model, with `map` (the face as printed, the caller's to replace),
 *   `textures` (everything else to dispose of with the model) and `lighting`.
 */
export async function buildPin (recipe, svg, { background = recipe.face.background, reverse = null, anisotropy = 8 } = {}) {
  const kind = KIND[recipe.kind]
  const canvas = await faceCanvas(svg, background)
  const map = faceTexture(canvas, { anisotropy })
  const struck = recipe.kind === 'enamel-pin'
  const relief = struck ? reliefTextures(canvas, recipe) : null
  const pattern = struck ? backMaps(recipe, backPiece(recipe)) : null
  const back = reverse ? faceTexture(await faceCanvas(reverse, '#f7f2e4', 1024), { anisotropy }) : null
  if (back) back.name = 'reverse'
  const model = kind.build(recipe, { map, relief, reverse: back, back: pattern })
  return { ...model, map, lighting: kind.lighting, textures: [relief?.normal, relief?.finish, back, pattern?.normal, pattern?.tone].filter(Boolean) }
}
