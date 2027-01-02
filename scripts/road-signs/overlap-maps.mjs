// Vite plugin: serves SignForge's ink comparisons (vendor/signforge/public/overlaps) at
// `${base}road-signs/overlaps/`, in `vite dev` and in the built site alike.
import { fileURLToPath } from 'node:url'
import { manualPages } from '../../vendor/brandkit/src/vite.js'

const dir = fileURLToPath(new URL('../../vendor/signforge/public/overlaps', import.meta.url))

// brandkit's plugin serves and copies any folder; only its name says manuals.
export const overlapMaps = () => ({ ...manualPages({ pack: 'bc', mount: 'road-signs/overlaps', dir }), name: 'signforge-overlap-maps' })
