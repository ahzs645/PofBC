// Bundles contain the source files and their attribution. No raster is wrapped in an SVG.
import { catalogueExport, isVector } from './catalogue.js'
import { assetUrl } from './assets.js'

const saveBlob = (blob, name) => {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const fetchSvg = async (file, title) => {
  const url = assetUrl(file)
  if (!url) throw new Error(`Artwork is unavailable for ${title}.`)
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not download ${title} (${response.status}).`)
  const bytes = new Uint8Array(await response.arrayBuffer())
  // Static hosts may return their HTML fallback for a missing asset.
  const start = new TextDecoder().decode(bytes.slice(0, 4096))
  if (!/<svg[\s>]/i.test(start) || /<!doctype\s+html|<html[\s>]/i.test(start)) throw new Error(`The file for ${title} is not an SVG.`)
  return bytes
}

export const downloadCatalogue = (flags) => {
  saveBlob(new Blob([JSON.stringify(catalogueExport(flags), null, 2) + '\n'], { type: 'application/json' }), 'pofbc-flags-catalogue.json')
}

export const downloadVectorBundle = async (flags, onProgress = () => {}) => {
  const selected = flags.filter((flag) => isVector(flag.artwork))
  if (!selected.length) throw new Error('There are no SVG files in this selection.')
  const { zipSync, strToU8 } = await import('fflate')
  const files = {}
  let completed = 0
  // Four concurrent requests keep the download responsive without flooding the host.
  let cursor = 0
  await Promise.all(Array.from({ length: Math.min(4, selected.length) }, async () => {
    while (cursor < selected.length) {
      const flag = selected[cursor++]
      files[`artwork/${flag.id}.svg`] = await fetchSvg(flag.artwork.file, flag.title)
      onProgress(++completed, selected.length)
    }
  }))
  const exported = catalogueExport(selected)
  exported.records = exported.records.map((record) => ({ ...record, bundleFile: `artwork/${record.id}.svg` }))
  files['catalogue.json'] = strToU8(JSON.stringify(exported, null, 2) + '\n')
  files['ATTRIBUTION.md'] = strToU8('# Flags of British Columbia\n\nEach drawing retains the terms of its source. Community drawings and reconstructions are identified in catalogue.json.\n\n' + selected.map((flag) => [
    `## ${flag.title}`, `File: artwork/${flag.id}.svg`, `Credit: ${flag.artwork.credit}`, `Reuse: ${flag.artwork.license}`,
    flag.artwork.licenseUrl ? `Terms: ${flag.artwork.licenseUrl}` : '', `Source: ${flag.artwork.sourceUrl}`,
    flag.artwork.method,
    ...(flag.references ?? []).map((item) => [item.label ?? item.title, item.credit, item.license, item.licenseUrl, item.sourceUrl].filter(Boolean).join(' · ')),
    ...(flag.artwork.elements ?? []).map((item) => [item.credit, item.license, item.licenseUrl, item.sourceUrl].filter(Boolean).join(' · ')),
    ...flag.sources.map((source) => `- ${source.title}: ${source.url}`)
  ].filter(Boolean).join('\n\n')).join('\n\n'))
  saveBlob(new Blob([zipSync(files, { level: 6 })], { type: 'application/zip' }), 'pofbc-flags-svg.zip')
}

export const downloadPieceBundle = async (pieces, onProgress = () => {}) => {
  if (!pieces.length) throw new Error('There are no artwork pieces in this selection.')
  const { zipSync, strToU8 } = await import('fflate')
  const files = {}
  for (let index = 0; index < pieces.length; index++) {
    const piece = pieces[index]
    files[`pieces/${piece.id}.svg`] = await fetchSvg(piece.file, piece.title)
    onProgress(index + 1, pieces.length)
  }
  files['components.json'] = strToU8(JSON.stringify({
    schemaVersion: 1,
    title: 'Flags of British Columbia — reusable artwork',
    note: 'These are source symbols and reconstruction components, not a set of complete flags. Each piece retains its own provenance and reuse terms.',
    components: pieces.map((piece) => ({ ...piece, bundleFile: `pieces/${piece.id}.svg` }))
  }, null, 2) + '\n')
  files['ATTRIBUTION.md'] = strToU8('# Reusable flag artwork\n\n' + pieces.map((piece) => [
    `## ${piece.title}`, `File: pieces/${piece.id}.svg`, `Credit: ${piece.credit}`, `Reuse: ${piece.license}`,
    piece.licenseUrl ? `Terms: ${piece.licenseUrl}` : '', `Source: ${piece.sourceUrl}`,
    ...piece.sources.map((source) => `- ${source.title}: ${source.url}`)
  ].filter(Boolean).join('\n\n')).join('\n\n'))
  saveBlob(new Blob([zipSync(files, { level: 6 })], { type: 'application/zip' }), 'pofbc-flag-pieces-svg.zip')
}
