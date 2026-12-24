// Attaches each design's drawing, and the fact sheet the 1987 overview shows, to its parts. One
// loader per design, so opening one fetches that drawing and nothing else.

import { COAT_OF_ARMS_POSTERS } from './posters.js'
import factSheet from './fact-sheet.webp'

const FIGURES = { 'coat-of-arms': { 'fact-sheet': factSheet } }

const DRAWINGS = {
  'coat-of-arms-1895': () => import('./coat-of-arms-1895.svg?raw'),
  'coat-of-arms-1906': () => import('./coat-of-arms-1906.svg?raw'),
  'coat-of-arms': () => import('./coat-of-arms.svg?raw')
}

export const loaderFor = (id) => async () => {
  const { default: svgRaw } = await DRAWINGS[id]()
  const { parts, order, regions, spotlight } = COAT_OF_ARMS_POSTERS[id]
  return { svgRaw, parts, order, regions, spotlight, figures: FIGURES[id] }
}
