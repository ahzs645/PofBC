// Inspect the actual SVG export and the unmodified source at a common size on one ground.
// An error measure flags missed colours and poor alignment, never historical certainty.
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { render } from './contours.mjs'

export async function compare(drawing, ground, output, id, side = 720) {
  const { svg, native } = drawing
  const background = ground?.startsWith('#') ? ground : ground === 'dark' ? '#1d3048' : '#ffffff'
  const sample = render(svg, side)
  const { width, height } = sample
  const raw = {width, height, channels: 3}
  const original = await sharp(native.data, { raw: native.info }).resize(width, height, { fit: 'fill' })
    .flatten({ background }).raw().toBuffer()
  const vector = sample.asPng()
  const redrawn = await sharp(vector).flatten({ background }).raw().toBuffer()
  // Both layers have the same opaque ground, as in ArtworkComparison.
  // The mid-point must be exactly halfway between the two endpoints.
  let error = 0, severe = 0
  const half = Buffer.alloc(original.length)
  for (let i = 0; i < original.length; i += 3) {
    let max = 0
    for (let j = i; j < i + 3; j++) {
      const delta = Math.abs(original[j] - redrawn[j])
      max = Math.max(max, delta)
      error += delta
      half[j] = Math.round((original[j] + redrawn[j]) / 2)
    }
    if (max > 64) severe++
  }
  if (output) {
    mkdirSync(output, { recursive: true })
    const layers = [original, half, redrawn].map((input, i) => ({ input, raw, top:0, left:i * (width + 4) }))
    await sharp({ create:{ width: width * 3 + 8, height, channels: 3, background: '#c7c7c7' } })
      .composite(layers).webp({ quality: 94 }).toFile(resolve(output, id + '.webp'))
  }
  return { mean: +(error / original.length).toFixed(2), over64: +(100 * severe / (width * height)).toFixed(2) }
}

export async function exportPng(svg, dir, id) {
  mkdirSync(dir, { recursive: true })
  const rendered = render(svg, 2400)
  if (Math.max(rendered.width, rendered.height) !== 2400) throw Error('Export size for ' + id)
  writeFileSync(resolve(dir, id + '.png'), rendered.asPng())
}

export function placed(svg, [w, h, x, y, width, height, shearX = 0, shearY = 0]) {
  const root = svg.slice(svg.indexOf('<svg')).replace(/<svg\b([^>]*)>/, (_, attrs) =>
    '<svg ' + attrs.replace(/\s(?:x|y|width|height|preserveAspectRatio)="[^"]*"/g, '') +
    ' width="' + width + '" height="' + height + '" preserveAspectRatio="none">')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><g transform="matrix(1 ${shearY} ${shearX} 1 ${x} ${y})">${root}</g></svg>`
}
