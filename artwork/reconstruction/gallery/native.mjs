// Place actual published outlines on the pixel grid used for the comparison.
// Flatten local references so every exported SVG can be used on its own.
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { findGalleryEntry } from '../../../src/gallery/collections.js'
import { hash } from '../contours.mjs'

export function held(id) {
  const entry = findGalleryEntry(id)
  const asset = entry?.versions?.find(item => item.id === id) ?? entry?.asset
  if (asset?.id !== id) throw Error('Missing file ' + id)
  const file = new URL('../../../public/' + asset.file, import.meta.url)
  const bytes = readFileSync(file)
  const sha = hash(bytes)
  if (asset.sha256 && asset.sha256 !== sha) throw Error('File changed ' + id)
  return { asset, bytes, sha }
}

function expand(doc) {
  const references = [...Array.from(doc.getElementsByTagName('use'))]
  for (const ref of references) {
    const href = ref.getAttribute('href') || ref.getAttribute('xlink:href')
    const source = href?.startsWith('#') && doc.getElementById(href.slice(1))
    if (!source || source.tagName !== 'path') throw Error('Check local path ' + href)
    const parent = doc.createElement('g')
    for (const { name, value } of Array.from(ref.attributes)) {
      if (!['href', 'xlink:href', 'x', 'y'].includes(name)) parent.setAttribute(name, value)
    }
    const copy = source.cloneNode(true)
    copy.removeAttribute('id')
    const x = ref.getAttribute('x') || 0
    const y = ref.getAttribute('y') || 0
    if (+x || +y) copy.setAttribute('transform', `translate(${x} ${y}) ${copy.getAttribute('transform') ?? ''}`.trim())
    parent.appendChild(copy)
    ref.parentNode.replaceChild(parent, ref)
  }
}

const number = x => +x.toFixed(9)

export const published = (id, name, options) => transfer(id, name, false, options)
export const reconstructed = (id, name, options) => transfer(id, name, true, options)

function transfer(id, name, previous, {
  grid, fit = [0, 0, 1, 1], select, colours = {}, count, adapt, replaceImages,
} = {}) {
  const { asset, bytes, sha } = held(id)
  if (Boolean(asset.reconstruction) !== previous || asset.format !== 'svg' ||
      (replaceImages ? !asset.containsRaster : (!asset.isVector || asset.containsRaster))) throw Error('Check vector ' + id)
  const doc = new DOMParser().parseFromString(bytes.toString(), 'image/svg+xml')
  const root = doc.documentElement
  const [x, y, w, h] = root.getAttribute('viewBox').split(/[ ,]+/).map(Number)
  const sx = grid ? grid[0] / w : 1, sy = grid ? grid[1] / h : 1
  // The comparison raster is centred in the integer-sized preview grid.
  const ratio = Math.min(sx, sy)
  const dx = number(((grid?.[0] ?? w) - ratio * w) / 2)
  const dy = number(((grid?.[1] ?? h) - ratio * h) / 2)
  const [left, top, width, height, shearX = 0, shearY = 0] = fit
  // Some PDF extractions preserve the lettering, subject and clipping
  // outlines but use embedded rasters as fills. Replace only those fills.
  const images = Array.from(doc.getElementsByTagName('image'))
  if (images.length && !replaceImages) throw Error('Unexpected bitmap ' + id)
  if (replaceImages) {
    const fragments = replaceImages(images)
    if (fragments.length !== images.length) throw Error('Check bitmap count ' + id)
    images.forEach((node, i) => {
      const element = new DOMParser().parseFromString(fragments[i], 'image/svg+xml').documentElement
      node.parentNode.replaceChild(doc.importNode(element, true), node)
    })
  }
  const paths = Array.from(doc.getElementsByTagName('path'))
  if (count && paths.length !== count) throw Error('Check path selection ' + id)
  if (select) paths.forEach((path, index) => {
    if (!select(index, path)) path.parentNode.removeChild(path)
  })
  if (adapt) adapt(doc, paths)
  expand(doc)
  const serialise = new XMLSerializer()
  const content = Array.from(root.childNodes).filter(n => n.nodeType === 1 && !['title', 'desc', 'metadata'].includes(n.nodeName))
    .map(n => serialise.serializeToString(n)).join('\n')
    // Removing an unselected path can leave a line of indentation behind.
    .replace(/^[ \t]+\n/gm, '')
    .replace(/\sxmlns(?::[\w-]+)?="[^"]*"/g, '')
    .replace(/\s(?:inkscape|sodipodi):[\w-]+="[^"]*"/g, '')
    .replace(/\bid="([^"]+)"/g, `id="${name}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${name}-$1)`)
    .replace(/#[a-f\d]{6}\b/gi, ink => colours[ink.toLowerCase()] ?? ink)
  const rule = root.getAttribute('fill-rule') || 'nonzero'
  return `<g id="${name}" data-source="${id}" data-sha256="${sha}" fill-rule="${rule}" transform="matrix(${width} ${shearY} ${shearX} ${height} ${left} ${top}) translate(${dx} ${dy}) scale(${number(ratio)}) translate(${-x} ${-y})">
${content}
</g>`
}
