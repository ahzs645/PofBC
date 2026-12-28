import { fileURLToPath } from 'node:url'
import * as fontkit from 'fontkit'
import { held } from './native.mjs'
import { place } from './layers.mjs'

// The 174 px district header is not a uniform reduction of the plan.
// The outer crescent fills the canvas. The mountains and three horses
// measure about 92% as wide, leaving room for the serif inscription.
const plan = 'school-district-74-strategic-plan-gold-trail'
// The header uses light Roman capitals, including a hyphen after TRAIL.
// Angles (radians from twelve o’clock) and radii to the centre of each
// capital were measured independently. Use a single size throughout.
const arc = [
  ['G', -1.262277, 72.207], ['O', -1.139093, 72.513], ['L', -1.033527, 72.9],
  ['D', -0.926659, 72.55], ['T', -0.776858, 72.752], ['R', -0.672474, 72.852],
  ['A', -0.561089, 73.345], ['I', -0.477946, 73.207], ['L', -0.397248, 73.297],
  ['-', -0.321757, 73.35], ['S', -0.2494, 73.208], ['C', -0.154658, 73.195],
  ['H', -0.034814, 73.047], ['O', 0.077103, 73.345], ['O', 0.191623, 73.303],
  ['L', 0.298491, 73.255], ['D', 0.44699, 73.295], ['I', 0.528764, 73.148],
  ['S', 0.60184, 73.15], ['T', 0.698572, 73.245], ['R', 0.800353, 72.992],
  ['I', 0.880362, 73.302], ['C', 0.967528, 72.755], ['T', 1.068008, 72.65],
  ['7', 1.196991, 72.345], ['4', 1.280561, 72.653]
]
function wording() {
  const font = fontkit.openSync(fileURLToPath(new URL('../../posters/super-natural-spring/source/fonts/texgyretermes-regular.otf', import.meta.url)))
  const scale = 11.45 / font.unitsPerEm
  const outlines = arc.map(([ch, t, radius]) => {
    const glyph = font.glyphForCodePoint(ch.codePointAt(0))
    const c = Math.cos(t)
    const s = Math.sin(t)
    const half = glyph.advanceWidth * scale / 2
    const base = radius - .331 * 11.45
    const matrix = [c * scale, s * scale, s * scale, -c * scale, 92 + s * base - c * half, 86 - c * base - s * half].map(v => +v.toFixed(7))
    return `<path transform="matrix(${matrix.join(' ')})" d="${glyph.path.toSVG()}"/>`
  })
  return `<g id="serif-inscription" fill="#164572">${outlines.join('\n')}</g>`
}

function goldTrail() {
  const { bytes } = held(plan)
  const master = bytes.toString()
  const marks = [...master.split('</defs>')[1].matchAll(/<path\b[^>]+>/g)]
  if (marks.length !== 35) throw Error('Check Gold Trail source path order')
  const swatches = ['', '3d8ca0', 'a4c7cf', '3d8ca0', '164572', 'a4c7cf', '164572', 'f1b94e']
  const defs = [...master.matchAll(/<clipPath id="clip-(\d+)">[\s\S]*?<\/clipPath>/g)]
    .filter(m => +m[1] >= 4 && +m[1] <= 17).map(m => m[0].replace('id="clip-', 'id="trail-')).join('\n')
  const groups = [...master.split('</defs>')[1].matchAll(/<g clip-path="url\(#clip-(\d+)\)">\s*<g clip-path="url\(#clip-(\d+)\)">\s*<path[^>]+>\s*<\/g>\s*<\/g>/g)]
  const part = (n, id) => {
    const [group, a, b] = groups[n - 1]
    if (+a !== 2 * n + 2 || +b !== 2 * n + 3 || !defs.includes(`id="trail-${b}"`)) throw Error(`Check ${id} mask`)
    return group.replaceAll('#clip-', '#trail-').replace(/<path fill="[^"]+"/, `<path id="${id}" fill="#${swatches[n]}"`)
      .replace(/<path fill-rule="nonzero" fill="[^"]+"/, `<path id="${id}" fill-rule="nonzero" fill="#${swatches[n]}"`)
  }
  const scale = 'scale(1.672079 1.661019) translate(-6.333 -6) scale(1.333333333)'
  const outer = place(`<g transform="${scale}">${part(6, 'outer-crescent')}</g>`,
    [-.009889, 1.565239, .985391, .9928, .011351, -.010668])
  const centre = place(`<g transform="${scale}">
    ${part(1, 'ridges')}
    ${part(2, 'slope')}
    ${part(3, 'far-horse')}
    ${part(4, 'near-horse')}
    ${part(5, 'lower-horse')}
    ${part(7, 'inner-crescent')}
  </g>`, [7.047, 6.494, .912557, .924892])
  return `<defs>${defs}</defs>\n<g data-source="${plan}" fill-rule="nonzero">${outer}\n${centre}</g>\n` + wording()
}
export const sharedDistricts = {
  'school-district-74-logo-current': {
    notes: 'The district’s strategic plan supplies the mountains, horses and two crescents. The smaller interior is fitted separately inside the blue ring.',
    fidelityNote: 'The 174-pixel header has light serif capitals. TeX Gyre Termes approximates the type, with each letter positioned from the smaller print.',
    body: goldTrail
  }
}
