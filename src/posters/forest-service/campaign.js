import camperDrawing from './bc-campers-code.svg?url'
import camperPreview from './bc-campers-code.preview.webp'
import ashtrayDrawing from './put-er-there-pal.svg?url'
import ashtrayPreview from './put-er-there-pal.preview.webp'
import { POSTERS } from '../catalogue.js'
import { previewDrawing } from '../previewDrawing.js'
import { CAMPAIGN_POSTERS } from './campaign-posters.js'

const drawings = {
  'bc-campers-code': { drawingUrl: camperDrawing, previewUrl: camperPreview },
  'put-er-there-pal': { drawingUrl: ashtrayDrawing, previewUrl: ashtrayPreview }
}

export const loaders = Object.fromEntries(Object.entries(drawings).map(([id, art]) => {
  const { title, view, background } = POSTERS[id]
  const open = previewDrawing({ ...art, title, view, background })
  return [id, () => ({ ...CAMPAIGN_POSTERS[id], ...open() })]
}))
