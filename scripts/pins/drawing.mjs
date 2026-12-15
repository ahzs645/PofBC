// Dimensions are artwork units, with the origin at the top left of the object.
// Keep lettering in the source as words, but export outlines for portability.
import { readFileSync, readdirSync } from 'node:fs'
import { openSync } from 'fontkit'
import { FLAG } from '../../src/assets/flagMark.js'
import { joinSvg, unwrapBlock } from '../../vendor/patcher/src/library-join.js'

export const gold = '#d6aa51',
  ink = '#161925',
  white = '#fffdf2',
  navy = '#13255c',
  red = '#c72030',
  yellow = '#ffc627',
  green = '#137654',
  blue = '#22569b'
export const xml = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
export const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
export const g = (tr, s, attr = '') => `<g transform="${tr}" ${attr}>${s}</g>`
export const move = (x, y, s, sx = 1, sy = sx) => g(`translate(${x} ${y}) scale(${sx} ${sy})`, s)
export const rot = (a, x, y, s) => g(`rotate(${a} ${x} ${y})`, s)
export const layer = (name, s) => `<g data-part="${xml(name)}">${s}</g>`
const paint = (f, s, w) => `fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ''}`
export const p = (d, f = 'none', s, w = 1) => `<path d="${d}" ${paint(f, s, w)}/>`
export const l = (d, s, w = 1) => p(d, 'none', s, w)
export const e = (x, y, a, b, f, s, w = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${paint(f, s, w)}/>`
export const c = (x, y, r, f, s, w = 1) => e(x, y, r, r, f, s, w)
export const rect = (w, h, r = 0, x = 0, y = 0) =>
  `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} -${r} ${r}h-${w - 2 * r}q-${r} 0 -${r} -${r}v-${h - 2 * r}q0 -${r} ${r} -${r}Z`
export const disc = 'M100 0A100 100 0 1 0 100 200A100 100 0 1 0 100 0Z'
export const inset = (d, w, h, n, f) => move(n, n, p(d, f), 1 - (2 * n) / w, 1 - (2 * n) / h)
const fonts = {
  b: 'NimbusSans-Bold',
  n: 'NimbusSans-Regular',
  cond: 'NimbusSansNarrow-Bold',
  plain: 'NimbusSansNarrow-Regular',
  serif: 'NimbusRoman-Bold',
  book: 'NimbusRoman-Regular',
  italic: 'NimbusRoman-Italic',
  slab: 'URWBookman-Demi',
  boldit: 'URWBookman-DemiItalic',
  round: 'URWGothic-Demi',
  light: 'URWGothic-Book',
  script: 'Z003-MediumItalic',
  heavy: '@fontsource/roboto-latin-900-normal',
  thin: '@fontsource/barlow-condensed-latin-500-normal'
}
const cache = {}
function font(key) {
  const name = fonts[key]
  return (cache[key] ??= openSync(
    name.startsWith('@')
      ? 'node_modules/@fontsource/' + name.slice(12).split('-latin')[0] + '/files/' + name.slice(12) + '.woff'
      : '/usr/share/fonts/opentype/urw-base35/' + name + '.otf'
  ))
}
function compose(s, face, track = 0) {
  const f = font(face),
    run = f.layout(s),
    { minX, minY, maxY, maxX } = run.bbox
  let x = 0
  const letters = run.glyphs.map((glyph, i) => {
    const { xOffset, yOffset, xAdvance } = run.positions[i],
      cx = x + xOffset
    x += xAdvance + track * f.unitsPerEm
    return { d: glyph.path.toSVG(), x: cx, y: yOffset, adv: xAdvance }
  })
  return {
    letters,
    minX,
    maxY,
    width: maxX - minX + track * f.unitsPerEm * (letters.length - 1),
    height: maxY - minY
  }
}
export function t(x, y, w, h, s, col = ink, face = 'b', track = 0) {
  const a = compose(s, face, track)
  const letters = a.letters.map((o) => (o.d ? move(o.x - a.minX, o.y - a.maxY, p(o.d, col)) : '')).join('')
  return layer(s, move(x, y, letters, w / a.width, -h / a.height))
}
// Radius is measured to the centre of capitals. Bottom lines read left to right.
export function arc(x, y, r, span, h, s, col, face = 'b', bottom = false, track = 0.045) {
  const a = compose(s, face, track),
    k = bottom ? -1 : 1
  return layer(
    s,
    a.letters
      .map((o) => {
        if (!o.d) return ''
        const centre = o.x - a.minX + o.adv / 2
        const angle = k * span * (centre / a.width - 0.5)
        return rot(
          angle,
          x,
          y,
          move(
            x,
            y - k * r - h / 2,
            move(-o.adv / 2, o.y - a.maxY, p(o.d, col)),
            (r * span * Math.PI) / 180 / a.width,
            -h / a.height
          )
        )
      })
      .join('')
  )
}
export const leaf =
  'M49 0L59 20L69 15L65 44L79 31L82 39L100 35L95 53L100 58L71 81L75 90L52 87L53 104L47 104L48 87L24 90L28 81L0 58L7 53L1 35L18 39L20 31L35 44L31 15L41 20Z'
export const tree = (x, y, h, col) =>
  move(
    x,
    y,
    p(
      'M0 0L-5 13L-3 13L-9 25L-5 24L-13 39L-7 37L-18 54L-10 51L-20 70L-12 67L-22 83L-3 79L-3 91L-18 96L-19 99H21L17 95L3 91V79L22 83L13 66L20 70L9 51L18 54L7 37L12 38L5 24L8 25L3 13L6 13Z',
      col
    ),
    h / 100
  )
export function flag(x, y, w, h, colors = [navy, red, yellow], edge) {
  const fills = ['#013366', '#ad0000', '#fcba19']
  return layer(
    'Province • flagMark.js',
    move(
      x,
      y,
      FLAG.shapes.map((o) => p(o.d, colors[fills.indexOf(o.fill)], edge, 12)).join(''),
      w / FLAG.width,
      h / FLAG.height
    )
  )
}
const read = (file) => readFileSync(file, 'utf8')
const bclc = [...read('artwork/bclc/bclc-legacy-symbol.svg').matchAll(/ d="([^"]+)"/g)].map((a) => a[1])
export function lottery(x, y, w, h) {
  const [sun, ...others] = bclc[0].split(/(?=M)/)
  const paths = [sun, ...others, bclc[1], bclc[2]].map((d, i) =>
    p(d, [yellow, '#ab1e2d', '#ab1e2d', navy, navy][i], gold, 0.19)
  )
  return layer(
    'BCLC • legacy sun and waves',
    move(x, y, move(-7.843, -13.77, paths.join('')), w / 23.812, h / 17.874)
  )
}
export const ferries = read('artwork/bc-ferries/legacy-lockup-reconstruction.svg')
  .split('</desc>')[1]
  .replace('</svg>', '')
  .replace(/#00977a|#080b0d/g, gold)
  .replace('#ffffff', navy)
const dir = 'vendor/patcher/library/shared/'
const bundle = Object.assign(
  {},
  ...readdirSync(dir)
    .filter((n) => n.endsWith('.json'))
    .map((n) => JSON.parse(read(dir + n)))
)
export function patcher(id) {
  return joinSvg(read('vendor/patcher/library/bc-sheriff-service/' + id + '.svg'), {
    block: (k) => unwrapBlock(k, read(dir + k + '.svg')),
    path: (k) => bundle[k]
  })
}
export const arms = joinSvg(
  unwrapBlock('uploaded-bc-modern-arms-8491a6243c', read(dir + 'uploaded-bc-modern-arms-8491a6243c.svg')),
  { path: (k) => bundle[k] }
)
export const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" stroke-linejoin="round" stroke-linecap="round"><title>${xml(title)}</title><desc>Interpretive reconstruction from a collector photograph. See associated catalogue for evidence and limits.</desc>${body}</svg>`
export const designs = []
export function add(id, title, org, kind, size, front, dimensions, content, notes, options = {}) {
  const [w, h, edge, base] = dimensions
  designs.push({ id, title, org, kind, size, front, w, h, edge, base, content, notes, ...options })
}
