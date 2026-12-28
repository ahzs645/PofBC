import { readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'
import { contour, hash } from '../contours.mjs'
import { place } from './layers.mjs'

export function part(name) {
  return readFileSync(new URL(`./guide-parts/${name}.xml`, import.meta.url), 'utf8').trim()
}

// The ship and arrow are one-bit stencils in otherwise vector PDF artwork.
// Fit once at the highest published resolution. Reuse the same outline at
// each size, without resampling it to the smaller catalogue impressions.
const outlines = new Map()
export async function stencil(key, placement) {
  const stencils = JSON.parse(readFileSync(new URL('./guide-parts/stencils.json', import.meta.url), 'utf8'))
  const { bits, width, height, sha256, matrix, xref } = stencils[key]
  if (!outlines.has(key)) {
    const mask = inflateSync(Buffer.from(bits, 'base64'))
    const unpacked = Buffer.alloc(width * height)
    const data = Buffer.alloc(width * height * 4)
    const stride = Math.ceil(width / 8)
    for (let i = 0; i < unpacked.length; i++) {
      const x = i % width, y = (i - x) / width
      const sample = mask[y * stride + (x >> 3)] & (128 >> (x & 7)) ? 255 : 0
      data[i * 4] = unpacked[i] = sample
    }
    if (hash(unpacked) !== sha256) throw Error('Changed stencil ' + key)
    const shape = await contour({ data, info: { width, height } }, r => r / 255, {
      id: key + '-pdf-' + xref, fill: '#231f20', scale: 2, dust: 3, corner: .86, tolerance: .24,
    })
    outlines.set(key, shape)
  }
  if (Array.isArray(placement)) return place(outlines.get(key), placement)
  const [w, , , h, left, top] = placement === 'next' ? stencils[key].nextMatrix : matrix
  return place(outlines.get(key), [left, top, w / width, h / height])
}

// Transform from PDF points to the pixel grid of the catalogue impression.
export function page({ id, body, left, top, scale = 3 }) {
  return `<g id="${id}" transform="scale(${scale}) translate(${-left} ${-top})">\n${body}\n</g>`
}
