// Artwork is constructed in the drawing's own coordinate system. Keep the parts
// named and the lettering outlined so a downloaded SVG is self-contained.
import { alphabets } from '../../../vendor/sheetmetalsigns/src/kit.ts'
import { roadSpacing } from '../../../vendor/sheetmetalsigns/src/roadSpacing.ts'
import { symbols } from '../../../vendor/sheetmetalsigns/src/roadSymbols.ts'

export const black = '#1a1716'
export const white = '#ffffff'
export const red = '#e8182d'
export const yellow = '#fff000'
export const orange = '#f47d2a'
export const blue = '#0056a4'
export const green = '#007a67'
export const gold = '#ffcd00'

export const n = value => +value.toFixed(5)
export const xml = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export const layer = (name, body) => `<g data-part="${xml(name)}">${body}</g>`
export const transform = (matrix, body) => `<g transform="${matrix}">${body}</g>`
export const move = (x, y, body) => transform(`translate(${n(x)} ${n(y)})`, body)
export const fit = (x, y, width, height, w, h, body) =>
  transform(`translate(${n(x)} ${n(y)}) scale(${n(width/w)} ${n(height/h)})`, body)
export const mirror = (w, body) => transform(`translate(${w} 0) scale(-1 1)`, body)

export const drawing = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`
export const path = (d, color = black) => `<path fill="${color}" d="${d}"/>`
export const line = (d, color, weight, cap = 'round', join = 'round') =>
  `<path fill="none" stroke="${color}" stroke-width="${weight}" stroke-linecap="${cap}" stroke-linejoin="${join}" d="${d}"/>`
export const rect = (x,y,w,h,color,r=0) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${color}"/>`
export const disc = (x,y,r,color) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${color}"/>`
export const ring = (x,y,r,color,t) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r-t/2)}" fill="none" stroke="${color}" stroke-width="${n(t)}"/>`

// Concentric corners. Inset and thickness are measured to the outside of the rule.
export function plate(w, h, fill, ink, r = 38, inset = 12, thickness = 15) {
  const face = (i, color) => rect(i,i,w-2*i,h-2*i,color,Math.max(0,r-i))
  const keyline = (inset ? fill : ink) === white ? Math.min(w,h)*.0025 : 0
  const outer = keyline ? face(0,black)+face(keyline,white) : face(0,inset ? fill : ink)
  return layer('panel', !ink ? face(0,fill) :
    outer + (inset ? face(inset,ink) : '') + face(inset+thickness,fill))
}

export function diamond(size, color = yellow, radius = .048*size, inset = .015*size, width = .015*size) {
  // A round corner shortens the diagonal of the square at both ends.
  const side = size / Math.SQRT2 + (2-Math.SQRT2)*radius
  return transform(`translate(${size/2} ${size/2}) rotate(45) translate(${n(-side/2)} ${n(-side/2)})`,
    plate(side,side,color,width ? black : null,radius,inset,width))
}

export function symbol(name, x, y, w, h, color = black) {
  const shape = symbols[name]
  if (!shape) throw new RangeError('Unknown road symbol ' + name)
  return layer(name, fit(x,y,w,h,shape.width,shape.height,path(shape.d,color)))
}

// Text is set by its centre, cap line, ink width and capital height. Each line
// retains a single baseline and scale. Spaces and side bearings are in ems of
// cap height. Outlines come from the same alphabets used for editable fields.
const metrics = new Map()
export function glyph(face, character) {
  const key = face + ':' + character
  if (metrics.has(key)) return metrics.get(key)
  const { capital, alphabet } = alphabets[face]
  const source = alphabet[character]
  if (!source) throw new RangeError(`No ${face} glyph for ${character}`)
  const [advance, d] = source
  const xs = Array.from(d.matchAll(/(-?[\d.]+) -?[\d.]+/g), pair => +pair[1])
  const result = { d, left: Math.min(...xs), right: Math.max(...xs), advance, capital }
  metrics.set(key,result)
  return result
}

export function label(text, cx, top, width, height, ink = black, series = 'c', options = {}) {
  const face = series.length <= 2 ? 'gothic-' + series : series
  const { track = 0, space = .4, weight = 0, hollow = 0 } = options
  const { capital } = alphabets[face]
  const spacing = roadSpacing[face]
  const letters = []
  let x = 0
  for (const ch of text) {
    if (ch === ' ') { x += space*capital; continue }
    const shape = glyph(face,ch)
    const [before, after] = spacing?.[ch] ?? [0,0]
    x += before*capital/100
    letters.push({ ...shape, x })
    x += shape.advance + (after/100+track)*capital
  }
  const x0 = letters[0].x + letters[0].left
  const x1 = letters.at(-1).x + letters.at(-1).right
  const sy = height / capital
  const sx = width ? width / (x1-x0) : sy
  const translate = `translate(${n(cx-(x0+x1)*sx/2)} ${top}) scale(${n(sx)} ${n(sy)})`
  const outline = weight || hollow ? ` stroke="${ink}" stroke-width="${n((hollow || weight)*capital)}" stroke-linejoin="round"` : ''
  const shapes = letters.map(l => `<path transform="translate(${n(l.x)} 0)" d="${l.d}"/>`).join('')
  return `<g data-legend="${xml(text)}" fill="${hollow ? 'none' : ink}"${outline} transform="${translate}">${shapes}</g>`
}
