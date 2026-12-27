// The publications' artwork, by book and file name (records name files relative to their folder).
// Only URLs: nothing is fetched until a card or a book shows it. Kept apart from the catalogue so
// the records can be read and tested without Vite.

import { BINDING_ORDER } from './handbook.js'
import { RASTER, isShared, thumbFileOf } from './catalogue.js'

const FILES = import.meta.glob('./books/*/*.{svg,webp,png,jpg,jpeg,pdf,md}', { eager: true, query: '?url&no-inline', import: 'default' })
// Artwork kept elsewhere in the repository and named by its path from the root ("/artwork/…"). The
// same folders as catalogue.js SHARED_ARTWORK: a folder added there is added here too.
const SHARED = import.meta.glob('../../artwork/recreation-conservation/handbook_templates/*.svg', { eager: true, query: '?url', import: 'default' })

/** The served URL of a file in a book's folder, or of shared artwork named from the root, or null. */
export const assetUrl = (record, file) => {
  if (!file) return null
  if (isShared(file)) return SHARED[`../..${file}`] ?? null
  return FILES[`./books/${record.id}/${file}`] ?? null
}

/**
 * What a card, a shelf spine or a list should show for a surface: its small copy where the artwork
 * is a large raster (made by scripts/build_publication_thumbs.py, with any crop applied), or the
 * artwork itself where it is vector or no small copy has been made yet. `cropped` says whether the
 * picture is already cut to the surface.
 */
export const previewOf = (record, name, surface) => {
  if (!surface?.file) return null
  // Each version has its own thumbnail. A selected alternative must never silently display the
  // source photo while its label and download describe different artwork.
  if (RASTER.test(surface.file)) {
    const thumb = FILES[`./books/${record.id}/${thumbFileOf(name, surface.variantId)}`]
    if (thumb) return { url: thumb, cropped: true }
  }
  const url = assetUrl(record, surface.file)
  return url ? { url, cropped: !surface.crop && surface.from === 'file' && surface.orientation !== 'horizontal' } : null
}

// Only fetch the SVG sources for a requested full cover or export.
export const readHandbook = async (record, signal) => {
  const entries = await Promise.all(BINDING_ORDER.map(async name => {
    const url = assetUrl(record, record.surfaces[name].file)
    if (!url) throw Error('Missing artwork for ' + record.artworkCode)
    const response = await fetch(url, { signal })
    if (!response.ok) throw Error('Could not load ' + url)
    return [name, await response.text()]
  }))
  return Object.fromEntries(entries)
}
