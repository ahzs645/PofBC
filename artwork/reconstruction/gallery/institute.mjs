import { contour, decode, hash } from '../contours.mjs'
import { place } from './layers.mjs'
import { capitals } from './lettering.mjs'

const wi = 'bcwi-wi-mark'
const fir = '#0b4835'

async function crest({ drawing: { native } }) {
  const green = '#08753d'
  // Separate the rims and inner line work from the inscription. The O in
  // FOR nearly touches the outside rule at the top of this impression.
  const body = contour(native, (r, g, b) => (248 - r) / 237,
    { id: 'leaves-rims-and-interlace', fill: green, scale: 4, tolerance: .75, dust: 32,
      threshold: 150, component: ({ w, area }) => w > 28 || area < 70 })
  const letters = contour(native, r => (248 - r) / 237,
    { id: 'for-home-and-country', fill: green, scale: 4, tolerance: .92, threshold: 149, dust: 18,
      component: ({ y, h, w, area }) => (y < 49 || y >= 158) && area > 75 && h < 33 && w < 29 })
  return (await Promise.all([body, letters])).join('\n')
}

async function trees({ reference }, header) {
  const { native, bytes } = await decode(reference(wi).source, {})
  const colour = header ? fir : '#977d5c'
  // Only the small shapes of the trees and ripples require a fitted outline.
  const timber = (id, inside) => contour(native, (r, g, b, x, y) =>
    inside(x, y) ? Math.min((191 - r) / 175, (234 - g) / 151) : 0,
  { id, fill: fir, scale: 6, tolerance: .84, dust: 28 })
  const w = `<g id="double-u">
    <path fill="#fff" stroke="${colour}" stroke-width="3.8" stroke-linejoin="round"
      d="M19 88L56 88L57 169C57 186 81 187 81.7 169L81.7 88L119.5 87.7L120.4 169C121 187 143.4 187 144.6 169L144.6 87.7L182 87.7L182 182C182 224 118 237 101 193H99C83 235 19 225 19 182Z"/>
    ${await timber('forest-and-water', (x, y) => x < 181 && x > 21 && y > 91 &&
      (x < 55 || x >= 84 && x < 119 || x > 146 || y > 180) &&
      (x < 48 && y < 194 || x >= 48 && x < 151 && y < 213 || x >= 151 && y < 202))}
  </g>`
  const i = `<g id="stem">
    <path fill="#fff" stroke="${colour}" stroke-width="3.9" d="M209 88L244.5 87.5L246.2 217.5L210 218Z"/>
    ${await timber('trees-at-right', (x, y) => x > 211 && x < 244 && y > 90 && y < 211)}
  </g>`
  const sun = `<g id="sun">
    <path fill="none" stroke="${colour}" stroke-width="1.45" d="M205 57L167 56 M207 49L194 43 M214 41L194 19 M220 39L214 25 M226 39L226 19 M232 39L238 27 M241 43L270 18 M245 49L259 43 M247 56L287 55 M246 63L261 70 M242 72L262 99 M209 71L196 98 M206 67L189 83 M205 63L182 71"/>
    <circle fill="#fff" stroke="${colour}" stroke-width="3.8" cx="225.7" cy="59.4" r="20.5"/>
    <g id="initials" fill="${fir}">${capitals('BC', 51, 13, '211-221.5 227-238', 'arimo-700')}
    <circle cx="224" cy="62.6" r="1.5"/><circle cx="240" cy="62.5" r="1.5"/></g>
  </g>`
  const parts = header ? [place(w, [-6.515, -11.416, .362376, .412253]),
    place(i, [-15.366, -11.716, .402237, .417153]), place(sun, [-7.859, -12.772, .372427, .464997])]
    : [w, i, sun]
  return `<g id="wi" data-source="${wi}" data-sha256="${hash(bytes)}">\n${parts.join('\n')}\n</g>`
}

export const institute = {
  'bcwi-for-home-and-country-crest': {
    notes: 'FOR HOME AND COUNTRY follows the lettering on the Institute’s website crest. The maple leaves and the interlace between them are traced as printed.',
    fidelityNote: 'The scan fills the A in AND and merges the monogram’s upper crossings. Their order and the relationship to the badge described in 1912 remain uncertain.',
    body: crest,
  },
  [wi]: {
    notes: 'The tan outline, trees, ripples and sun follow the Institute’s standalone “wi”. The website header uses the same picture with a green border.',
    fidelityNote: 'The finest branches and breaks in the water are approximate. B.C. uses Arimo Bold fitted to the sun.',
    body: ctx => trees(ctx, false),
  },
  'bcwi-website-header': {
    notes: 'The forest, water and B.C. sun reuse the standalone mark. Its two letters and the sun are fitted separately to the narrow header. The name follows the two printed lines.',
    fidelityNote: 'The sun’s rays reach the top of the header. The contours of the name follow an 80-pixel image and some small counters are soft.',
    async body(ctx) {
      const name = await contour(ctx.drawing.native, (r, g, b, x, y, a) => x > 99 ? a / 255 : 0,
        { id: 'institute-name', fill: fir, scale: 7, tolerance: .85, dust: 22 })
      return await trees(ctx, true) + '\n' + name
    },
  },
}
