// Attaches the Wildlife Trees drawing to its parts.
//
// The drawing is the largest on the site (15 MB, about 4.5 MB as served compressed), so the poster
// opens on a stand-in and sharpens when the drawing arrives. The stand-in is a drawing of the same
// size holding one 200 KB image of the poster (preview.png), so the stage, its zoom, the hotspots,
// the panels and the story all work from the first moment; only the spotlight, which lights the
// drawing's own layers, and export wait for the real thing. The drawing is fetched as a file rather
// than built into a script, which would carry it as one escaped string to be parsed first.
//
// See artwork/posters/wildlife-trees/ for how the copy and the preview are made.

import drawingUrl from './wildlife-trees.svg?url'
import previewUrl from './preview.png'
import { POSTERS } from '../catalogue.js'
import { previewDrawing } from '../previewDrawing.js'
import { WILDLIFE_TREES } from './posters.js'
import referenceScan from './reference.jpg'

const { title, view } = POSTERS['wildlife-trees']
const open = previewDrawing({ drawingUrl, previewUrl, title, view })

// The Province's own scan of the sheet, reduced: the original to compare the reconstruction with.
// It is the whole sheet, so it sits on the whole drawing.
const REFERENCE = {
  src: referenceScan,
  box: WILDLIFE_TREES.parts.overview.box,
  caption: 'The original is the Province’s scan of the printed sheet (Stand-level Biodiversity Brochure, Side 2), reduced to 1202 pixels wide.'
}

export const load = async () => {
  const { parts, order, regions, spotlight } = WILDLIFE_TREES
  return { ...open(), parts, order, regions, spotlight, reference: REFERENCE }
}
