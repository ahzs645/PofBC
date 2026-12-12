// Separate from the acquisition register. Several clippings can point to one drawing.
import { COLLECTED_BODIES, COLLECTED_SPECIMENS } from './collectedData.js'
import { assetUrl } from './collectedCollections.js'
import archive from './vectorReviewArchive.json' with { type: 'json' }
import options from './vectorOptions.json' with { type: 'json' }

export const VECTOR_METHODS = {
  existing: 'Existing SVG',
  conversion: 'EPS conversion',
  adaptation: 'Adaptation',
  trace: 'Trace',
  redraw: 'Redraw',
  study: 'Approximation',
  detail: 'Partial artwork'
}

// Follow the original comparison list. The current register has since
// replaced a number of these rasters with published vectors. Those earlier
// sources are kept out of the gallery's version and default-artwork choices.
const sources = new Map([...COLLECTED_BODIES, ...COLLECTED_SPECIMENS].flatMap((body) =>
  body.assets.map((asset) => [asset.id, { name: body.name || body.program, shortName: body.shortName, asset }])
))
const source = (id) => sources.get(id) ?? archive[id]
export const VECTOR_REVIEW = Object.entries(options).map(([id, option]) => ({
  ...source(id), option, basis: source(option.basis)?.asset
}))

export const vectorFiles = (rows) => [...new Set(rows.map(({ option }) => option.file))]

const credit = ({ file, sha256, publisher, creator, sourcePage, sourceUrl, license, license_url }) =>
  ({ file, sha256, publisher, creator, sourcePage, sourceUrl, license, license_url })

// Keep every comparison in the index, even when the files are shared.
export const vectorBundle = async (rows) => {
  const { strToU8, zipSync } = await import('fflate')
  const index = rows.map(({ name, asset, option, basis }) => ({
    name, specimen: asset.label, source: credit(asset), vector: option.file,
    method: VECTOR_METHODS[option.kind], note: option.note,
    darkBackground: Boolean(option.dark), basedOn: credit(basis)
  }))
  const files = await Promise.all(vectorFiles(rows).map(async (file) => {
    const response = await fetch(assetUrl(file))
    if (!response.ok) throw new Error(file)
    const data = new Uint8Array(await response.arrayBuffer())
    // A missing asset may get the site's HTML fallback with a 200 status.
    if (!/<(?:\w+:)?svg\b/i.test(new TextDecoder().decode(data.subarray(0, 1024)))) throw new Error(file)
    return [file, data]
  }))
  return new Blob([zipSync({
    ...Object.fromEntries(files),
    'comparisons.json': strToU8(JSON.stringify(index, null, 2))
  })], { type: 'application/zip' })
}
