// A drawing is an optional version of a published design. Its source can be
// a clearer scan or colourway registered under that same design.
import drawings from './rasterReconstructions.json' with { type: 'json' }

export const withRasterReconstructions = (body) => {
  const assets = body.assets ?? []
  const versions = []
  const originals = assets.map((asset) => {
    const drawing = drawings[asset.id]
    if (!drawing || asset.variantOf) return asset
    const source = assets.find(({ id }) => id === drawing.sourceId)
    if (!source || source.isVector || (source.variantOf ?? source.id) !== asset.id) {
      throw new Error(`Missing raster source for ${asset.id}`)
    }
    versions.push({
      ...drawing,
      id: `redrawn-${asset.id}`,
      label: asset.label,
      variantOf: asset.id,
      versionLabel: drawing.versionLabel ?? 'SVG reconstruction',
      derivedFrom: source.id,
      reconstruction: true,
      reconstructionDate: '2026-12-13',
      provenance: 'third_party_reconstruction',
      evidenceType: 'raster-reconstruction',
      format: 'svg',
      isVector: true,
      containsRaster: false,
      publisher: source.publisher,
      sourcePage: source.sourcePage,
      sourceUrl: source.sourceUrl,
      sourceLocator: source.sourceLocator,
      observedDate: source.observedDate,
      specimenDate: source.specimenDate ?? source.sourceDate,
      fidelityNote: drawing.fidelityNote ?? 'Reconstructed from the published image. Colours and fine details are approximate.',
    })
    return asset.versionLabel ? asset : { ...asset, versionLabel: 'Published image' }
  })
  return versions.length ? { ...body, assets: [...originals, ...versions] } : body
}
