// Layouts and colours a publisher documents but no held file has, composed from the unaltered parts of
// the vector that is held (scripts/build-recreated-logos.mjs, which records how closely each matches the
// published image it stands beside). The published image keeps its own entry and stays selectable.
import recreated from './recreatedLogos.json' with { type: 'json' }

export const RECREATED_LOGOS = recreated

const percent = (share) => `${Math.round(share * 100)}%`

/** Each recreated drawing as a version of the design it shows, opening first where no source vector is held. */
export const withRecreatedLogos = (body) => {
  const assets = body.assets ?? []
  if (!assets.some(({ id }) => recreated[id])) return body
  const opensFirst = new Map()
  const versions = assets.filter(({ id }) => recreated[id]).map((source) => {
    const record = recreated[source.id]
    const design = assets.find(({ id }) => id === (source.variantOf ?? source.id))
    const id = `recreated-${source.id}`
    if (design === source && !design.preferredVector) opensFirst.set(design.id, id)
    return {
      id,
      label: source.label,
      variantOf: design.id,
      versionLabel: design === source ? 'Recreated from the held vector' : `${record.colour.replace(/^./, (letter) => letter.toUpperCase())}, recreated`,
      ...(design === source ? {} : { setupColour: record.colour }),
      derivedFrom: record.vector,
      reconstruction: true,
      recreated: true,
      provenance: 'recreated',
      evidenceType: 'recreated-from-held-artwork',
      file: record.file,
      sha256: record.sha256,
      format: 'svg',
      isVector: true,
      containsRaster: false,
      sourceGround: record.darkBackground ? 'dark' : 'light',
      ...(record.darkBackground ? { darkBackground: true } : {}),
      notes: record.notes,
      publisher: source.publisher ?? body.name,
      sourcePage: source.sourcePage,
      sourceUrl: source.sourceUrl,
      sourceLocator: source.sourceLocator,
      observedDate: source.observedDate,
      sourceDate: source.sourceDate,
      specimenDate: source.specimenDate,
      dateNote: source.dateNote,
      role: source.role,
      rights: source.rights,
      fidelity: 'source compared',
      fidelityNote: `Recreated from the held artwork: the publisher shows this version, but no vector file of it is held. ` +
        `Laid over the published image at its own size (${record.comparison.width} × ${record.comparison.height} pixels), ` +
        `${percent(record.comparison.overlap)} of the inked area coincides; the rest is the soft edge of the image.`
    }
  })
  return {
    ...body,
    assets: [...assets.map((asset) => opensFirst.has(asset.id)
      ? { ...asset, versionLabel: asset.versionLabel ?? 'Published image', preferredReconstruction: opensFirst.get(asset.id) }
      : asset), ...versions]
  }
}
