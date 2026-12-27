import { contour, decode } from '../contours.mjs'
import { held } from './native.mjs'
import { place } from './layers.mjs'

const original = 'school-district-57-logo-current'
const palette = [
  ['rim-and-eye', '#ffffff', 255,255,255],
  ['trees', '#6b8340', 107,131,64],
  ['hills', '#9fa13a', 159,161,58],
  ['river', '#5482a6', 84,130,166],
  ['salmon', '#d9715c', 217,113,92]
]

// The partly transparent pixels at the outside are navy. Inside, solve for
// each colour’s coverage over navy. This keeps the eye and the white rim
// as openings in each of the two single-colour applications.
function channels(native) {
  if (native.info.width !== 1733 || native.info.height !== 2048) throw Error('Check the district 57 master')
  const { info: { width, height }, data } = native
  const plates = palette.map(() => new Uint8Array(width * height))
  const key = new Uint8Array(width * height)
  for (let p = 0; p < key.length; p++) {
    const j = 4*p
    if (!data[j+3]) continue
    const r = data[j], g = data[j+1]-32, b = data[j+2]-61
    let best = Infinity, ink = 0, mix = 0
    for (let k = 0; k < palette.length; k++) {
      const x = palette[k][2], y = palette[k][3]-32, z = palette[k][4]-61
      const t = Math.max(0, Math.min(1, (r*x+g*y+b*z) / (x*x+y*y+z*z)))
      const error = (r-t*x)**2 + (g-t*y)**2 + (b-t*z)**2
      if (error < best) { best = error; ink = k; mix = t }
    }
    plates[ink][p] = Math.round(255*mix)
    key[p] = Math.round(data[j+3]*(1-mix))
  }
  return { plates, key }
}

let cache
async function master() {
  if (cache) return cache
  const { native, width } = await decode(held(original).bytes, {})
  const { plates, key } = channels(native)
  const outline = (id, mask, fill) => contour(native, (r,g,b,x,y) => mask[Math.floor(y)*width+Math.floor(x)]/255,
    { id, fill, scale: 1, dust: 25, tolerance: .76 })
  const navy = await outline('district-57', key, '#00203d')
  let layers = ''
  for (let i = 0; i < palette.length; i++) {
    const [name, ink] = palette[i]
    layers += `<g stroke="${ink}" stroke-width="9" stroke-linejoin="round">${await outline(name, plates[i], ink)}</g>\n`
  }
  cache = { navy, layers }
  return cache
}

function single(fit, ink) {
  return {
    notes: 'The trees, river, salmon, numerals and curved lettering all use the dark outlines from the district’s larger colour emblem. The positions come from this file’s margins.',
    fidelityNote: 'The gaps between the fields and the two rings are transparent here. The district’s small file remains available to compare the stroke edges.',
    async body() {
      const { navy } = await master()
      return `<g data-source="${original}">${place(navy.replaceAll('#00203d', ink), fit)}</g>`
    }
  }
}

export const princeGeorge = {
  [original]: {
    notes: 'The 2,048-pixel district artwork supplies the fish, river, two shades of green, border and lettering for three versions. Each colour is a separate group.',
    fidelityNote: 'The navy outlines were measured against both smaller prints. The coloured fields overlap slightly underneath the outline to close seams at high magnification.',
    async body() {
      const { navy, layers } = await master()
      return layers + navy
    }
  },
  'sd57-primary-reverse': single([-9.821428, -3.315461, .226483, .226568], '#ffffff'),
  'sd57-primary-black': single([-6.432756, -2.815156, .226353, .226445], '#00203d')
}
