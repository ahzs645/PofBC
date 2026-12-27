import { readFileSync } from 'node:fs'
import { place } from './layers.mjs'

// Four lockups of the same emblem. build_artwork_repairs.py fits it to the
// fifth file, a 160 × 171 emblem with slightly different proportions.
const batch = new URL('../../../research/identity/artwork-repairs-2026-12-27/', import.meta.url)
const plate = readFileSync(new URL('sd50-emblem.svg', batch), 'utf8')
const shapes = [...plate.matchAll(/<path[^>]* d="([^"]+)"/g)].map(m => m[1].split(/(?=M)/))
if (shapes.map(p => p.length).join() !== '499,27') throw Error('Check the district plate')

// Keep all the black contours. The red mask has eight painted areas.
// Other red subpaths are colour fringes on otherwise black lines.
const red = shapes[0].filter(d => {
  const coords = d.match(/-?[\d.]+/g).map(Number)
  const extent = v => Math.ceil(Math.max(...v)) - Math.floor(Math.min(...v))
  return extent(coords.filter((_, i) => !(i % 2))) * extent(coords.filter((_, i) => i % 2)) > 200
})
if (red.length !== 8) throw Error('Check red separation')

function school(id, matrix, colour, white = false) {
  const name = readFileSync(new URL(`./lettering/${id}.svgfrag`, import.meta.url), 'utf8').trim()
  const left = `<g id="district-emblem" data-source="sd50-primary-large" transform="translate(-2 -2)" fill-rule="evenodd">
  <path fill="${white ? '#ffffff' : '#990000'}" d="${red.join('')}"/>
  <path fill="${white ? '#ffffff' : '#000000'}" d="${shapes[1].join('')}"/>
</g>`
  const shift = id.endsWith('-large') ? `scale(${6566 / 2600} ${2810 / 1113}) ` : ''
  const right = `<g id="district-words" transform="${shift}translate(-2 -2)" fill="${colour}" fill-rule="evenodd">${name}</g>`
  return [id, {
    notes: 'The district’s 6,566-pixel signature supplies the emblem. The lettering follows this particular file, including its line breaks and typeface.',
    fidelityNote: white
      ? 'The district prints the banner in white. Both parts of the emblem reverse together. Fine outlines are easiest to see against a dark background.'
      : 'The islands, openings and fine outlines follow the larger print. The same emblem also appears with other lettering.',
    body: () => place(left, matrix) + '\n' + right
  }]
}

export const district50 = Object.fromEntries([
  school('sd50-primary-large', [0, 0, 2500 / 1300, 2810 / 1461], '#000000'),
  school('sd50-primary-2022', [.024128, .533302, .343147, .343126], '#202020'),
  school('sd50-primary-2023-banner', [-.450869, .332742, .230705, .230424], '#ffffff', true),
  school('sd50-primary-2024', [38.357981, 30.029904, .17195, .171822], '#000000')
])
