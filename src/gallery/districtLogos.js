// A school district's logos as the gallery shows them, for the School districts view: the designs of
// its collection with the cover first. Each is drawn by the gallery's own tile renderer, so the view
// gets the same choices the gallery makes: a matched source vector or a labelled reconstruction over a
// published raster, and the display copy for the page's theme (trimmed, and redrawn where its ink
// would vanish on a dark page). Loaded on demand, like galleryLogos.js for the government panel.

import { collectionById, entriesOf } from './collections.js'
import { collectedDisplay, defaultCollectedAsset, onPage, tileArt } from './tileArt.js'

const kindOf = (asset) => asset.reconstruction ? 'Reconstruction' : asset.isVector ? 'Source vector' : 'Published image'

/**
 * The designs of a district's collection, cover first, drawn for the theme; null when the gallery
 * holds no collection for it. `asset` is the version the gallery shows by default for the design.
 */
export const districtLogos = (districtId, theme = 'light') => {
  const collection = collectionById(`collected-${districtId}`)
  if (!collection) return null
  const entries = entriesOf(collection)
  const cover = entries.find((entry) => entry.id === collection.cover)
  const ordered = cover ? [cover, ...entries.filter((entry) => entry !== cover)] : entries
  if (!ordered.length) return null
  return {
    collection: collection.id,
    entries: ordered.map((entry) => {
      const asset = entry.kind === 'collected' ? defaultCollectedAsset(entry, theme) : entry.asset
      return {
        id: entry.id,
        label: entry.label ?? asset?.label,
        years: entry.years,
        note: entry.note,
        asset,
        preview: asset && collectedDisplay(asset, theme)?.file,
        kind: asset ? kindOf(asset) : null,
        versions: entry.versions?.length ?? 1,
        ground: onPage(entry, theme) ? 'page' : 'own',
        image: entry.kind === 'collected' && !onPage(entry, theme),
        html: tileArt(entry, theme)
      }
    })
  }
}
