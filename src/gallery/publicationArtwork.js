// The profile owns the collection. A publication only dates the specimen it shows.
// Keep earlier acquisitions and their stable IDs (especially the CNC timeline).
import records from './publicationArtwork.json' with { type: 'json' }

// The four opening designs show the early monogram, the fish and the
// change in the tree between two successive education regulators.
const highlights = ['fisheries-renewal-colour', 'cnc-broad-monogram', 'ppsec-tree', 'pctia-tree']
const labels = new Map(records.flatMap(record => record.assets.filter(asset => !asset.variantOf).map(asset => [asset.id, asset.label])))
export const publicationDesigns = [...highlights, ...[...labels.keys()].filter(id => !highlights.includes(id))]
export const publicationLabel = id => labels.get(id)

export function withPublicationArtwork(bodies) {
  const byId = new Map(bodies.map((body) => [body.id, body]))
  for (const record of records) {
    const existing = byId.get(record.id)
    const assets = [...(existing?.assets ?? []), ...record.assets]
    const details = existing?.assets?.length ? existing : { ...existing, ...record }
    byId.set(record.id, { ...details, status: 'asset-collected', assets })
  }
  return [...byId.values()]
}
