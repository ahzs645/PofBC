// Small host adapter. The physical object and its surface artwork are rendered by
// Template Printer; PofBC owns the historical records and their editable SVGs.
import { zipSync, strToU8 } from 'fflate'

export const assetUrl = (path) => `${import.meta.env?.BASE_URL ?? '/'}${String(path).replace(/^\//, '')}`
const SVG_NS = 'http://www.w3.org/2000/svg'

export const sampleValues = (card) => Object.fromEntries(card.fields.map((field) => [field.key, field.value ?? '']))
export const clampNumber = (value, fallback, min, max) => Number.isFinite(Number(value)) && value !== ''
  ? Math.max(min, Math.min(max, Number(value))) : fallback

export function readCardPlace(search, cards) {
  const params = new URLSearchParams(search)
  const id = params.get('card') ?? params.get('identification')
  const mode = params.get('mode')
  return {
    id: cards.some((card) => card.id === id) ? id : cards[0].id,
    mode: ['flat', 'overlay', 'assembled', 'exploded'].includes(mode) ? mode : 'flat',
  }
}

function parseSvg(source) {
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml')
  if (doc.querySelector('parsererror') || doc.documentElement.localName !== 'svg') throw new Error('The card artwork could not be read.')
  return doc
}
const serialize = (doc) => new XMLSerializer().serializeToString(doc.documentElement)

/** Fill only declared fields, using DOM text nodes so punctuation cannot become markup. */
export function editCardSvg(source, card, { values, widthMm, insertRadiusMm = card.cornerRadiusMm, showPhoto = true, showSignatures = true } = {}) {
  const doc = parseSvg(source)
  const fields = new Map(card.fields.map((field) => [field.key, field]))
  for (const element of doc.querySelectorAll('[data-field-id]')) {
    const key = element.getAttribute('data-field-id')
    if (!fields.has(key) || fields.get(key).kind === 'image' || !Object.hasOwn(values ?? {}, key)) continue
    element.textContent = String(values[key]).slice(0, 120)
  }
  if (!showPhoto) doc.querySelectorAll('[data-component="photo"], #portrait, #photo').forEach((node) => node.remove())
  if (!showSignatures) doc.querySelectorAll('[data-component="signature"], #signatures, #employee-signature, #director-signature, #minister-signature').forEach((node) => node.remove())
  const width = clampNumber(widthMm, card.widthMm, 30, 250)
  const view = doc.documentElement.getAttribute('viewBox').trim().split(/[ ,]+/).map(Number)
  const radius = Math.min(clampNumber(insertRadiusMm, card.cornerRadiusMm, 0, 30) * view[2] / width, view[2] / 2, view[3] / 2)
  doc.querySelector('#paper')?.setAttribute('rx', String(radius))
  doc.querySelector('#card-insert-clip rect')?.setAttribute('rx', String(radius))
  const defs = doc.createElementNS(SVG_NS, 'defs')
  const clip = doc.createElementNS(SVG_NS, 'clipPath')
  clip.setAttribute('id', 'pofbc-identification-trim')
  const rect = doc.createElementNS(SVG_NS, 'rect')
  for (const [key, value] of Object.entries({ x: view[0], y: view[1], width: view[2], height: view[3], rx: radius })) rect.setAttribute(key, String(value))
  clip.appendChild(rect); defs.appendChild(clip)
  const trimmed = doc.createElementNS(SVG_NS, 'g')
  trimmed.setAttribute('clip-path', 'url(#pofbc-identification-trim)')
  for (const child of [...doc.documentElement.children]) {
    if (!['title', 'desc', 'metadata', 'defs', 'style'].includes(child.localName)) trimmed.appendChild(child)
  }
  doc.documentElement.appendChild(defs)
  doc.documentElement.appendChild(trimmed)
  doc.documentElement.setAttribute('width', `${width}mm`)
  doc.documentElement.setAttribute('height', `${width * card.heightMm / card.widthMm}mm`)
  return serialize(doc)
}

/** Both drawings use the same insert coordinate system. This is a view, never an implicit print layer. */
export function combineArtwork(front, layer) {
  if (!layer) return front
  const doc = parseSvg(front)
  const top = parseSvg(layer)
  const group = doc.createElementNS(SVG_NS, 'g')
  group.setAttribute('id', 'surface-artwork')
  group.setAttribute('data-component', 'surface-artwork')
  for (const child of top.documentElement.children) {
    if (!['title', 'desc', 'metadata'].includes(child.localName)) group.appendChild(doc.importNode(child, true))
  }
  doc.documentElement.appendChild(group)
  return serialize(doc)
}

const fontCache = new Map()
async function readFont(record) {
  if (!fontCache.has(record.path)) {
    fontCache.set(record.path, (async () => {
      const [opentype, response] = await Promise.all([import('opentype.js'), fetch(assetUrl(record.path))])
      if (!response.ok) throw new Error(`The ${record.family} font could not be loaded.`)
      const bytes = await response.arrayBuffer()
      return { bytes, font: (opentype.parse ?? opentype.default.parse)(bytes) }
    })().catch((error) => { fontCache.delete(record.path); throw error }))
  }
  return fontCache.get(record.path)
}

/** Outline live fields with the same bundled faces used by the historical study. */
export async function outlineCardSvg(source, fonts) {
  const doc = parseSvg(source)
  const loaded = await Promise.all(fonts.map(async (record) => [record.family, await readFont(record)]))
  const byFamily = new Map(loaded)
  for (const node of [...doc.querySelectorAll('text')]) {
    if (node.querySelector('tspan')) throw new Error('This text layout needs its supplied outlined master.')
    const family = (node.getAttribute('font-family') || '').split(',')[0].replace(/["']/g, '').trim()
    const entry = byFamily.get(family)
    if (!entry) throw new Error(`The font “${family}” is missing; no substitute has been exported.`)
    const size = Number(node.getAttribute('font-size')) || 16
    const x = Number(node.getAttribute('x')) || 0
    const y = Number(node.getAttribute('y')) || 0
    const spacing = Number(node.getAttribute('letter-spacing')) || 0
    const options = { kerning: node.getAttribute('font-kerning') !== 'none', letterSpacing: spacing / size }
    const value = node.textContent || ''
    const advance = entry.font.getAdvanceWidth(value, size, options)
    const wanted = Number(node.getAttribute('textLength')) || advance
    const scale = advance ? wanted / advance : 1
    const anchor = node.getAttribute('text-anchor')
    const offset = anchor === 'middle' ? -wanted / 2 : anchor === 'end' ? -wanted : 0
    const group = doc.createElementNS(SVG_NS, 'g')
    // Preserve authored transforms, fill, opacity and field identifiers, but not text-only attributes.
    for (const attr of node.attributes) {
      if (!['x', 'y', 'font-family', 'font-size', 'font-weight', 'letter-spacing', 'textLength', 'lengthAdjust', 'text-anchor'].includes(attr.name)) group.setAttribute(attr.name, attr.value)
    }
    const path = doc.createElementNS(SVG_NS, 'path')
    path.setAttribute('d', entry.font.getPath(value, 0, 0, size, options).toPathData(3))
    path.setAttribute('transform', `translate(${x + offset} ${y}) scale(${scale} 1)`)
    group.setAttribute('aria-label', value)
    group.appendChild(path)
    node.replaceWith(group)
  }
  doc.querySelectorAll('style').forEach((node) => node.remove())
  return serialize(doc)
}

/** A portable version-1 Template Printer package; reference photographs stay outside it. */
export async function cardPackageBytes({ card, frontSvg, laminate, values, fonts }) {
  const doc = parseSvg(frontSvg)
  const view = doc.documentElement.getAttribute('viewBox').trim().split(/[ ,]+/).map(Number)
  const holder = document.createElement('div')
  holder.setAttribute('aria-hidden', 'true')
  holder.style.cssText = 'position:fixed;left:-99999px;top:0;width:0;height:0;overflow:hidden;visibility:hidden'
  const root = document.importNode(doc.documentElement, true)
  holder.appendChild(root)
  document.body.appendChild(holder)
  const positions = new Map()
  try {
    for (const node of root.querySelectorAll('text[data-field-id]')) {
      // getCTM includes the mm-to-screen conversion; dividing by the root CTM
      // leaves only the SVG's authored group/element transforms (including crop offsets).
      const matrix = root.getCTM().inverse().multiply(node.getCTM())
      const point = new DOMPoint(Number(node.getAttribute('x')) || 0, Number(node.getAttribute('y')) || 0).matrixTransform(matrix)
      positions.set(node.getAttribute('data-field-id'), { x: point.x, y: point.y, scale: Math.hypot(matrix.a, matrix.b) })
    }
  } finally { holder.remove() }
  const fields = card.fields.filter((field) => field.kind !== 'image').flatMap((field) => {
    const node = [...doc.querySelectorAll('[data-field-id]')].find((item) => item.getAttribute('data-field-id') === field.key)
    if (!node) return []
    const position = positions.get(field.key)
    if (!position) throw new Error(`The ${field.label} field could not be positioned.`)
    return [{
      id: field.key, sourceId: node.id || field.key, label: field.label, type: 'text',
      x: (position.x - view[0]) / view[2] * 100,
      y: (position.y - view[1]) / view[3] * 100,
      fontSize: Number(node.getAttribute('font-size')) || 16,
      fontFamily: node.getAttribute('font-family'), color: node.getAttribute('fill') || '#222222',
      width: (Number(node.getAttribute('textLength')) || view[2]) * position.scale / view[2] * 100,
      align: ({ middle: 'center', end: 'right' })[node.getAttribute('text-anchor')] || 'left',
    }]
  })
  const files = { 'front.svg': strToU8(frontSvg) }
  const packagedFonts = []
  for (const record of fonts) {
    const { bytes } = await readFont(record)
    const filename = record.path.split('/').pop()
    const file = `fonts/${filename}`
    files[file] = new Uint8Array(bytes)
    packagedFonts.push({ name: record.family, file, fileName: filename, mimeType: /\.otf$/i.test(filename) ? 'font/otf' : 'font/ttf' })
  }
  for (const filename of ['NOTICE.md', 'GUST-FONT-LICENSE.txt', 'CourierPrime-OFL.txt', 'UnifrakturCook-OFL.txt']) {
    const response = await fetch(assetUrl(`identification/fonts/${filename}`))
    if (!response.ok) throw new Error(`The font licence ${filename} could not be loaded.`)
    files[`fonts/${filename}`] = new Uint8Array(await response.arrayBuffer())
  }
  const { frontArtworkSvg, backArtworkSvg, ...physical } = laminate
  const laminateManifest = { version: 1, ...physical }
  if (frontArtworkSvg) {
    files['laminate/front.svg'] = strToU8(frontArtworkSvg)
    laminateManifest.frontArtworkFile = 'laminate/front.svg'
  }
  if (backArtworkSvg) {
    files['laminate/back.svg'] = strToU8(backArtworkSvg)
    laminateManifest.backArtworkFile = 'laminate/back.svg'
  }
  const manifest = {
    format: 'template-printer-package', version: 1, createdAt: new Date().toISOString(),
    name: `${card.title} — historical reconstruction`,
    // These are historical transcription fields, not inferred person-record fields.
    // Unmapped declared ids remain editable through Template Printer's headless API.
    sides: { front: { file: 'front.svg', name: card.title, fields, mappings: [] } },
    fonts: packagedFonts, sampleData: values, laminate: laminateManifest,
    provenance: {
      source: card.reference.path, arms: card.armsSource,
      status: 'Historical reconstruction; physical size is an unmeasured study setting.',
      back: 'Not documented in the supplied reference.',
    },
  }
  files['manifest.json'] = strToU8(JSON.stringify(manifest, null, 2))
  files['README.txt'] = strToU8(`${card.title}\nHistorical layout reconstruction from the supplied scan.\nThe scan itself is not included. Portrait crops, when selected, remain raster artwork.\nThe size is an adjustable study setting, not a measured original.\nSurface artwork is stored separately in the laminate metadata and is not printed on the insert.\nNo reverse was supplied.\n`)
  return zipSync(files, { level: 6 })
}
