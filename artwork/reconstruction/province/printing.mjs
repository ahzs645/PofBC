import { hatched } from '../../shared/hatched.mjs'
import { DOCUMENT_ARMS_LETTERING as letters } from '../../../src/documentArms/geometry.generated.js'
import { contour, decode, escapeXml, hash } from '../contours.mjs'

export function print({ original, rect, title, id }, desc, body) {
  const [x, y, w, h] = rect ?? [0, 0, original.width, original.height]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(title)} · preliminary reconstruction</title>
  <desc id="desc">${escapeXml(desc)}</desc>
  <g data-source="${id}" data-sha256="${hash(original.bytes)}">
    ${body}
  </g>
</svg>
`
  return { svg }
}

// Fit the document generator’s outlined stand-ins to the ink bounds of
// individual specimens. Neither order numbers nor signatures are in the marks.
function line(key, [x, y, w, h]) {
  const item = letters[key]
  const scale = [w / item.width, h / item.height].map(n => +n.toFixed(7)).join(' ')
  return `<path id="${key}" aria-label="${item.text}" transform="translate(${x} ${y}) scale(${scale})" d="${item.path}"/>`
}
export const caption = (upper, lower) =>
  `<g id="government-caption" fill="#191817">
    ${line('government', upper)}
    ${line('province', lower)}
  </g>`

// The grant has enough resolution to retain its actual lettering, including
// the low loop on B and the open C. Preserve separate editable letters.
async function blackletter(source) {
  const groups = [
    ['British', [279, 362, 400, 428, 461, 486, 533, 583]],
    ['Columbia', [980, 1054, 1095, 1123, 1175, 1246, 1290, 1320, 1366]]
  ]
  const paths = []
  for (const [word, boundaries] of groups) {
    paths.push(`<g id="word-${word}" fill-rule="evenodd" aria-label="${word}">`)
    for (const [i, letter] of [...word].entries()) {
      const x = boundaries[i], width = boundaries[i + 1] - x
      const { native } = await decode(source, { crop: [x, 290, width, 130] })
      const path = await contour(native, (r, g) => (249 - g) / 231,
        { id: word + '-' + (i + 1) + '-' + letter, fill: '#101010', scale: 6, dust: 16, tolerance: .39, corner: .88 })
      paths.push(`  <g transform="translate(${x} 290)">${path}</g>`)
    }
    paths.push('</g>')
  }
  return paths.join('\n')
}

const origin = 'Adapted from No. 37 with the longer fork visible on the 1968 museum cover. The supplied reconstruction had a generated reference. The fine lines are provisional.'
function job(registration, { ink, weight, rect, label, note } = {}) {
  return {
    rect,
    async build(input) {
      const body = [hatched(registration, ink, weight)]
      if (label) body.push(await label(input.source))
      return print(input, [origin, note].filter(Boolean).join(' '), body.join('\n'))
    }
  }
}

export const printing = {
  13: job([20.44, 6.407, .184432, .182537, -.000099, .00168], { ink: '#176796', weight: .38 }),
  14: job([5.767, 8.33, .184314, .181915, -.000329, .001372], { ink: '#704739' }),
  15: job([15.05, 16.75, .167356, .167432, .000236, -.00142], {
    weight: .92, label: () => caption([64, 222, 135, 10.7], [14, 242.5, 238, 11.7]),
    note: 'The two lines of capitals use outlined Barlow Condensed Bold.'
  }),
  16: job([36.87, 2.23, .270676, .272054, -.004181, .003828], { weight: .31 }),
  19: job([228.97, 4.84, .136328, .142652, -.004911, .005067], {
    weight: .97, rect: [95, 2, 491, 182],
    label: () => `<g id="split-serif" fill="#101010">
      ${line('serifBritish', [103.4, 81.4, 113.3, 22.2])}
      ${line('serifColumbia', [424, 82, 153, 22.4])}
    </g>`,
    note: 'The two words use outlined Noto Serif Bold.'
  }),
  20: job([117.34, 8.33, .168234, .176344, -.001762, .001887], {
    weight: 1.2, rect: [104, 5, 259, 262],
    label: () => caption([164.2, 223.6, 136, 12.6], [112.7, 244.8, 241.8, 13.4]),
    note: 'The two lines of capitals use outlined Barlow Condensed Bold.'
  }),
  21: job([677.07, 228.26, .151998, .159117, -.00043, .000923], {
    weight: 1.15, rect: [270, 222, 1105, 202],
    label: blackletter, note: 'The blackletter words follow the supplied scan of the grant.'
  })
}
