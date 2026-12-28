// Reviewed drawings open first unless the design has a preferred source vector.
// Keep each published specimen on its original design for attribution and download.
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
    const reverse = asset.darkVariant && assets.find((version) => version.id === asset.darkVariant)
    const mixed = asset.preferredReconstruction && assets.find(version =>
      version.id === asset.preferredReconstruction && version.variantOf === asset.id &&
      version.reconstruction && version.containsRaster)
    const id = `redrawn-${asset.id}`
    versions.push({
      ...drawing,
      id,
      label: asset.label,
      variantOf: asset.id,
      versionLabel: drawing.versionLabel ?? 'SVG reconstruction',
      derivedFrom: source.id,
      ...(reverse?.isVector && !reverse.containsRaster && { darkVariant: reverse.id }),
      reconstruction: true,
      reconstructionDate: drawing.reconstructionDate ?? '2026-12-13',
      provenance: 'reconstructed',
      evidenceType: 'raster-reconstruction',
      // Keep the original inks on their intended ground and adapt the opposite preview.
      sourceGround: drawing.darkBackground ? 'dark' : 'light',
      format: 'svg',
      isVector: true,
      containsRaster: false,
      publisher: source.publisher ?? body.name ?? body.program,
      sourceCreator: source.creator,
      sourcePage: source.sourcePage,
      sourceUrl: source.sourceUrl,
      sourceLocator: source.sourceLocator,
      observedDate: source.observedDate,
      sourceDate: source.sourceDate,
      // A magazine can show an earlier design. Keep both the date of
      // the printing and the historical label when the drawing opens.
      ...(source.sourceReproduction && {
        sourceReproduction: true, historicalDateLabel: source.historicalDateLabel,
      }),
      ...('useDate' in source && { useDate: source.useDate }),
      role: asset.role,
      dateNote: source.dateNote,
      rights: source.rights,
      alsoSeen: source.alsoSeen,
      specimenDate: source.specimenDate ?? source.sourceDate,
      fidelityNote: drawing.fidelityNote ?? 'Reconstructed from the published image. Colours and fine details are approximate.',
    })
    return {
      ...asset,
      versionLabel: asset.versionLabel ?? 'Published image',
      preferredReconstruction: mixed ? id : asset.preferredReconstruction ?? id,
    }
  })
  return versions.length ? { ...body, assets: [...originals, ...versions] } : body
}
