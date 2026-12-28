// Fit the outlines to the published pixels. Generated studies are visual checks only.
// Each colour is an independently editable compound path in the source's coordinate space.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'
import { adjustInks, outline, sampleGrid } from './curves.mjs'

// All five builders share one setting. Supplying a Potrace executable is
// enough to reproduce the archived fits. The JS fitter works without it.
const fitter = process.env.POFBC_FITTER ?? (process.env.POTRACE ? 'potrace' : 'curves')
if (!['potrace', 'curves'].includes(fitter)) throw Error('Unknown POFBC_FITTER: ' + fitter)
export const useCurves = () => fitter === 'curves'

export const hash = bytes => createHash('sha256').update(bytes).digest('hex')
export const escapeXml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const colourCode = rgb => '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join('')
const hexToRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
const square = n => n * n
const distance = (r, g, b, ink) => square(r - ink[0]) + square(g - ink[1]) + square(b - ink[2])

export function render(bytes, longSide) {
  const source = new Resvg(bytes, { font: { loadSystemFonts: false } })
  return new Resvg(bytes, { fitTo: { mode: source.width >= source.height ? 'width' : 'height', value: longSide },
    font: { loadSystemFonts: false } }).render()
}

export async function decode(path, settings = {}) {
  const bytes = Buffer.isBuffer(path) ? path : readFileSync(path)
  const meta = await sharp(bytes).metadata()
  const [left, top, width, height] = settings.crop ?? [0, 0, meta.width, meta.height]
  const side = Math.max(width, height)
  // Raster-in-SVG files often have a very small CSS width. Read the embedded artwork at its own resolution.
  const input = meta.format === 'svg' && !settings.nativeSvg
    ? render(bytes, settings.inputSize ?? Math.max(side, 1500)).asPng() : bytes
  let image = sharp(input, { pages: 1 }).toColourspace('srgb').ensureAlpha()
  if (settings.crop) image = image.extract({ left, top, width, height })
  const native = await image.raw().toBuffer({ resolveWithObject: true })
  return { bytes, width, height, native }
}

// Strongly prefer samples from flat areas. Otherwise antialiasing creates fictitious
// intermediate colours and a thin second outline around every counter.
function sampleInks({ data, info }, settings) {
  if (settings.inks) return settings.inks.map(hexToRgb)
  const bins = new Map()
  const stride = info.width * 4
  const step = Math.max(1, Math.floor(Math.sqrt(data.length / 6e6))) * 4
  for (let i = 0; i < data.length; i += step) {
    if (data[i + 3] < 140) continue
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const index = (r >> 2) * 4096 + (g >> 2) * 64 + (b >> 2)
    let point = bins.get(index)
    if (!point) {
      point = { r: 0, g: 0, b: 0, mass: 0, error: Infinity }
      bins.set(index, point)
    }
    let gradient = 0
    for (const j of [i - 4, i + stride]) {
      if (j >= 0 && j < data.length) {
        gradient += Math.abs(r - data[j]) + Math.abs(g - data[j + 1]) + Math.abs(b - data[j + 2])
      }
    }
    const weight = (gradient < 6 ? 12 : gradient < 32 ? 3 : 0.25) * (data[i + 3] / 255) ** 3
    point.r += r * weight
    point.g += g * weight
    point.b += b * weight
    point.mass += weight
  }
  const points = [...bins.values()].sort((a, b) => b.mass - a.mass)
  if (!points.length) throw Error('No opaque source samples')
  for (const p of points) {
    p.r /= p.mass
    p.g /= p.mass
    p.b /= p.mass
  }
  const palette = []
  let pick = points[0]
  const total = points.reduce((s, p) => s + p.mass, 0)
  while (pick && palette.length < (settings.colours ?? 12)) {
    const ink = [pick.r, pick.g, pick.b].map(v => Math.round(v))
    palette.push(ink)
    let score = 0
    pick = null
    for (const p of points) {
      p.error = Math.min(p.error, distance(p.r, p.g, p.b, ink))
      if (p.error < square(settings.separation ?? 37)) continue
      const impact = p.error * p.mass ** 0.65
      if (impact > score) { score = impact; pick = p }
    }
    if (score < (total ** 0.65) * (settings.cutoff ?? 9)) break
  }
  return palette
}

function assign(data, inks, { alpha = 128, neutral = 0 }) {
  const fields = new Uint8Array(data.length / 4)
  const greys = inks.map(ink => Math.max(...ink) - Math.min(...ink) < 16)
  if (neutral && !greys.includes(true)) throw Error('No neutral swatch')
  // Cache the nearest ink for each occupied RGB cell.
  const table = new Uint8Array(64 ** 3)
  for (let i = 0, j = 0; i < data.length; i += 4, j++) {
    if (data[i + 3] < alpha) continue
    const r = data[i] >> 2, g = data[i + 1] >> 2, b = data[i + 2] >> 2
    const slot = r * 4096 + g * 64 + b
    if (!table[slot]) {
      // Blurred black outlines on white paper often fall closer to the
      // mid-tone red ink than to black. Do not turn grey edges red.
      const monochrome = 4 * (Math.max(r, g, b) - Math.min(r, g, b)) < neutral
      let error = Infinity
      for (let k = 0; k < inks.length; k++) {
        if (monochrome && !greys[k]) continue
        const d = distance(4 * r + 1.5, 4 * g + 1.5, 4 * b + 1.5, inks[k])
        if (d < error) { table[slot] = k + 1; error = d }
      }
    }
    fields[j] = table[slot]
  }
  return fields
}

// Expand an earlier ink under the next by one sample where two colours touch.
// Keep outer edges and cut-outs unchanged. A full flood under all later colours
// would add a dark fringe to isolated lettering on clear grounds.
function mask(fields, w, h, number, options) {
  const stride = Math.ceil(w / 8)
  const pixels = Buffer.alloc(stride * h)
  let area = 0
  for (let y = 0; y < h; y++) {
    const row = y * stride
    for (let x = 0, i = y * w; x < w; x++, i++) {
      const v = fields[i]
      if (v === number || (v > number && ((number === 1 && options.underlay) || (
        !options.noTrap && ((x && fields[i - 1] === number) || (x + 1 < w && fields[i + 1] === number) ||
          (y && fields[i - w] === number) || (y + 1 < h && fields[i + w] === number)))))) {
        pixels[row + (x >> 3)] |= 128 >> (x & 7)
        area++
      }
    }
  }
  return area && Buffer.concat([Buffer.from(`P4\n${w} ${h}\n`), pixels])
}

function trace(input, options) {
  const svg = execFileSync(process.env.POTRACE ?? 'potrace', [
    '--svg', '--flat', '--unit', '5', '--turdsize', String(options.dust ?? 4),
    '--alphamax', String(options.corner ?? 1), '--opttolerance', String(options.tolerance ?? 0.32), '-o', '-', '-'
  ], { input, maxBuffer: 48e6, encoding: 'utf8' })
  return [...svg.matchAll(/<path d="([^"]+)"/g)].map(([, d]) => d.replace(/\s+/g, ' ')
    .replace(/ ([a-zA-Z-])/g, '$1').replace(/([a-zA-Z]) /g, '$1')).join(' ')
}

// Measure an ink separately from a photograph or a printed ground. Keep the
// continuous edge until sampling at the drawing resolution, so a faint thin
// stroke does not jump by a whole pixel when it crosses the halfway level.
function connected(fields, width, height, test) {
  const queue = new Uint32Array(fields.length)
  for (let j = 0; j < fields.length; j++) {
    if (fields[j] !== 1) continue
    let left = width, right = 0, top = height, bottom = 0
    let end = 0
    function take(p) {
      if (fields[p] !== 1) return
      fields[p] = 2
      queue[end++] = p
    }
    take(j)
    for (let i = 0; i < end; i++) {
      const at = queue[i]
      const x = at % width, y = (at - x) / width
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
      if (x) take(at - 1)
      if (x + 1 < width) take(at + 1)
      if (y) take(at - width)
      if (y + 1 < height) take(at + width)
    }
    const keep = test({ left, right, top, bottom, area: end })
    for (let i = 0; i < end; i++) fields[queue[i]] = keep ? 3 : 0
  }
  return fields.map(v => v === 3 ? 1 : 0)
}

export async function contour(native, density, options = {}) {
  const { data, info: { width, height } } = native
  const scale = options.scale ?? Math.max(2, Math.min(8, Math.round(1700 / Math.max(width, height))))
  const w = width * scale, h = height * scale
  const ink = Buffer.alloc(width * height)
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i++) {
      const p = i * 4
      const value = density(data[p], data[p + 1], data[p + 2], x + 0.5, y + 0.5, data[p + 3])
      ink[i] = Math.round(255 * Math.max(0, Math.min(1, value)))
    }
  }
  let field
  if (useCurves()) {
    // Sample the mask as opacity to preserve narrow lines on clear ground.
    const rgba = new Uint8Array(4 * ink.length)
    for (let i = 0; i < ink.length; i++) rgba[i * 4 + 3] = ink[i]
    const grid = sampleGrid({ data: rgba, info: { width, height } }, Math.max(w, h))
    field = new Uint8Array(w * h)
    for (let i = 0; i < field.length; i++) field[i] = grid.data[4 * i + 3]
  } else field = await sharp(ink, { raw: { width, height, channels: 1 } })
    .resize(w, h, { kernel: sharp.kernel.cubic }).greyscale().raw().toBuffer()
  const inked = field.map(v => Number(v >= (options.threshold ?? 128)))
  const pixels = options.component ? connected(inked, w, h, box => options.component({
    x: box.left / scale, y: box.top / scale, w: (box.right + 1 - box.left) / scale,
    h: (box.bottom + 1 - box.top) / scale, area: box.area / (scale * scale)
  })) : inked
  const fit = { dust: scale * scale * 2, tolerance: 0.5, ...options }
  const d = fitMask(pixels, w, h, 1, fit)
  if (!d) throw Error('Empty ink ' + options.id)
  const k = +(1 / (scale * 5)).toFixed(10)
  return `<path id="${options.id}" fill="${options.fill}" transform="translate(0 ${height}) scale(${k} -${k})" d="${d}"/>`
}

function fitMask(fields, width, height, number, options) {
  if (useCurves()) return outline(fields, width, height, number, options)
  const input = mask(fields, width, height, number, options)
  return input && trace(input, options)
}

export async function draw({ source, title, id, note, settings = {} }) {
  const { native: original, bytes, width, height } = await decode(source, settings)
  const sha = hash(bytes)
  const frame = (attributes = '', layers = []) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(title)} · preliminary reconstruction</title>
  <desc id="desc">PofBC study based on the published image. ${escapeXml(note)}</desc>
  <g id="artwork" data-source="${id}" data-sha256="${sha}"${attributes}>
${layers.join('\n')}
  </g>
</svg>\n`
    return { svg, width, height, sourceSha256: sha, colours: layers.length, native: original }
  }
  if (settings.frameOnly) return frame()
  const native = settings.isolate ? { ...original, data: Buffer.from(original.data) } : original
  if (settings.isolate) settings.isolate(native)
  const inks = adjustInks(sampleInks(native, settings), native, settings)
  const side = Math.max(native.info.width, native.info.height)
  const size = settings.size ?? Math.min(1700, Math.max(1100, Math.round(side * 1.6)))
  const { data, info: { width: w, height: h } } = useCurves() ? sampleGrid(native, size) : await sharp(native.data, { raw: native.info })
    .resize(size, size, { fit: 'inside', kernel: sharp.kernel.cubic })
    .raw().toBuffer({ resolveWithObject: true })
  const fields = assign(data, inks, settings)
  const layers = []
  for (const [i, rgb] of inks.entries()) {
    const d = fitMask(fields, w, h, i + 1, settings)
    if (d) layers.push(`    <path id="ink-${i + 1}" fill="${colourCode(rgb)}" d="${d}"/>`)
  }
  if (!layers.length) throw Error('Empty drawing for ' + id)
  const scale = (length, samples) => Number((length / (samples * 5)).toFixed(10))
  return frame(` fill-rule="evenodd" transform="translate(0 ${height}) scale(${scale(width, w)} -${scale(height, h)})"`, layers)
}
