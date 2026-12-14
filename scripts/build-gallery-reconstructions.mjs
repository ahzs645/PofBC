// Refresh the standalone SVGs from the same drawings as the Logos downloads.
import { mkdirSync, writeFileSync } from 'node:fs'
import { findGalleryEntry } from '../src/gallery/collections.js'
import { renderReconstructionSvg } from '../src/gallery/renderSupplied.js'

for (const [id, directory] of [
  ['bc-centenary-1958', 'events/bc-centenary-1958'],
  ['bc-handle-with-care', 'initiatives/handle-with-care']
]) {
  const entry = findGalleryEntry(id)
  // The initiative directory also serves its SVGs directly from the public tree.
  const roots = directory.startsWith('initiatives/') ? ['artwork', 'public'] : ['artwork']
  const folders = roots.map((root) => new URL(`../${root}/${directory}/`, import.meta.url))
  for (const folder of folders) mkdirSync(folder, { recursive: true })
  for (const variant of entry.variants) {
    const title = `${entry.label} — ${variant.label}`
    const { svg } = renderReconstructionSvg(variant, { title })
    for (const folder of folders) writeFileSync(new URL(`${id}-${variant.id}.svg`, folder), svg + '\n')
  }
}
