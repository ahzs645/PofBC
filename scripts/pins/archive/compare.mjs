// See drawings beside the squared photographs they follow, and the two laid over each other.
//   node scripts/pins/archive/compare.mjs OUT.png ID=FLAT.png [ID=FLAT.png ...]    up to five read well at once
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import { drawPin } from './build.mjs'

const [out, ...pairs] = process.argv.slice(2)
const size = pairs.length > 1 ? 400 : 620
const gap = 12
const uri = (type, data) => `data:image/${type};base64,${Buffer.from(data).toString('base64')}`
let top = 0
const rows = []
for (const pair of pairs) {
  const [id, flat] = pair.split('=')
  try {
    const { svg, record: { view: { w, h } } } = await drawPin(id)
    const scale = size / Math.max(w, h)
    const [W, H] = [w * scale, h * scale]
    const picture = (data, x, more = '') => `<image x="${x}" y="${top}" width="${W}" height="${H}" preserveAspectRatio="none" href="${uri('png', data)}" ${more}/>`
    const drawing = new Resvg(svg, { fitTo: { mode: 'width', value: Math.round(W) } }).render().asPng()
    const photo = flat ? picture(readFileSync(flat), 0) : ''
    rows.push(photo, picture(drawing, size + gap), flat ? picture(readFileSync(flat), 2 * (size + gap)) : '', picture(drawing, 2 * (size + gap), 'opacity="0.5"'))
    top += H + gap
  } catch (error) { console.error(error.message) }
}
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${3 * size + 2 * gap}" height="${Math.max(1, top - gap)}"><rect width="100%" height="100%" fill="#777"/>${rows.join('')}</svg>`
if (rows.length) writeFileSync(out, new Resvg(sheet).render().asPng())
console.log(`${out}: photograph, drawing, both`)
