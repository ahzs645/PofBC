// The publications' artwork, by book and file name (records name files relative to their folder).
// Only URLs: nothing is fetched until a card or a book shows it. Kept apart from the catalogue so
// the records can be read and tested without Vite.

import { RASTER, thumbFileOf } from './catalogue.js'

const FILES = import.meta.glob('./books/*/*.{svg,webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' })

/** The served URL of a file in a book's folder, or null. */
export const assetUrl = (record, file) => (file ? FILES[`./books/${record.id}/${file}`] ?? null : null)

/**
 * What a card, a shelf spine or a list should show for a surface: its small copy where the artwork
 * is a large raster (made by scripts/build_publication_thumbs.py, with any crop applied), or the
 * artwork itself where it is vector or no small copy has been made yet. `cropped` says whether the
 * picture is already cut to the surface.
 */
export const previewOf = (record, name, surface) => {
  if (!surface?.file) return null
  if (RASTER.test(surface.file)) {
    const thumb = FILES[`./books/${record.id}/${thumbFileOf(name)}`]
    if (thumb) return { url: thumb, cropped: true }
  }
  const url = assetUrl(record, surface.file)
  return url ? { url, cropped: !surface.crop && surface.from === 'file' } : null
}
