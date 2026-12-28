// Export: one SVG string in, a downloadable file out, in any of the generator's formats.
//
// SVG is the string itself. Rasters and PDF are made by brandkit's export module, shared with the
// logo generator; its raster limits (MAX_EDGE, MAX_AREA) are the ones the dialog offers widths by.

import { canEncode, pdf, rasteriseBlob } from '../../../vendor/brandkit/src/export/render.js'
import { downloadBlob } from '../../export/download.js'
import { restoreTitles } from '../stage/titles.js'

export { MAX_AREA, MAX_EDGE, maxWidthFor } from '../../../vendor/brandkit/src/export/render.js'

export const FORMATS = {
  svg: { label: 'SVG', ext: 'svg', mime: 'image/svg+xml', vector: true, note: 'Self-contained; any photographs are embedded.' },
  pdf: { label: 'PDF', ext: 'pdf', mime: 'application/pdf', vector: true, note: 'Vector, page sized to the artwork.' },
  png: { label: 'PNG', ext: 'png', mime: 'image/png', alpha: true, note: 'Lossless raster.' },
  webp: { label: 'WebP', ext: 'webp', mime: 'image/webp', alpha: true, note: 'Small raster, transparency kept.' },
  jpeg: { label: 'JPEG', ext: 'jpg', mime: 'image/jpeg', alpha: false, note: 'No transparency; composited onto a background.' }
}
export const FORMAT_ORDER = ['svg', 'pdf', 'png', 'webp', 'jpeg']

/** Whether this browser can encode the format. Vector formats always can. */
export const isFormatSupported = (format) => FORMATS[format].vector || canEncode(FORMATS[format].mime)

const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(reader.result)
  reader.onerror = reject
  reader.readAsDataURL(blob)
})

const dataUrlCache = new Map()

/** Replaces every external <image> reference in the element with a data URI, so the file stands alone. */
const inlineImages = async (root) => {
  for (const image of root.querySelectorAll('image')) {
    const href = image.getAttribute('href') || image.getAttribute('xlink:href')
    if (!href || href.startsWith('data:')) continue
    if (!dataUrlCache.has(href)) {
      const blob = await (await fetch(href)).blob()
      dataUrlCache.set(href, await blobToDataUrl(blob))
    }
    image.setAttribute('href', dataUrlCache.get(href))
    image.removeAttribute('xlink:href')
  }
}

/**
 * The poster as a complete SVG document, from the live drawing on the stage: hotspots removed,
 * highlighting and dimming cleared, the full page restored, any photo embedded. `view` is the
 * drawing's own viewBox and `page` its size in inches.
 */
export const posterSvgString = async (svgEl, { view, page }) => {
  const clone = svgEl.cloneNode(true)
  clone.querySelector('#hotspots')?.remove()
  // The titles the stage lifted off, so the browser would not show them as tooltips.
  restoreTitles(clone)
  // A reference picture laid over the drawing for comparison is the viewer's, not the poster's.
  clone.querySelector('#pv-reference')?.remove()
  // A highlight is only for the viewer's spotlight (see useHotspots).
  for (const el of clone.querySelectorAll('[data-highlight]')) el.remove()
  for (const el of clone.querySelectorAll('[style]')) el.removeAttribute('style')
  for (const el of clone.querySelectorAll('[class]')) {
    el.classList.remove('pv-active', 'pv-lit')
    if (!el.classList.length) el.removeAttribute('class')
  }
  clone.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`)
  clone.setAttribute('width', `${page.w}in`)
  clone.setAttribute('height', `${page.h}in`)
  clone.removeAttribute('preserveAspectRatio')
  await inlineImages(clone)
  return new XMLSerializer().serializeToString(clone)
}

/** Draws the SVG string at `width` pixels wide and encodes it. `background` is required for JPEG. */
export const rasterize = (svg, { width, format, quality = 0.92, background = null }) =>
  rasteriseBlob(svg, width, { type: FORMATS[format].mime, quality, background })

/** Vector PDF, page sized in inches. */
export const toPdf = async (svg, { widthIn, heightIn }) =>
  new Blob([await pdf([{ svg, width: widthIn, height: heightIn, unit: 'in' }], { creator: '' })], { type: FORMATS.pdf.mime })

/**
 * One call for every format. `inches` is the page size for PDF; rasters take `width` in pixels.
 */
export const exportSvg = async (svg, { format, width, inches, quality, background }) => {
  const spec = FORMATS[format]
  if (format === 'svg') return new Blob([svg], { type: spec.mime })
  if (format === 'pdf') return toPdf(svg, { widthIn: inches.w, heightIn: inches.h })
  return rasterize(svg, { width, format, quality, background })
}

export { downloadBlob }

export const formatBytes = (n) => (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.round(n / 1e3)} KB`)
