import { contour } from '../contours.mjs'
import { print } from './printing.mjs'
import { inscription } from './print-mottos.mjs'
import positions from './print-mottos.json' with { type: 'json' }

// These monochrome records include two relief impressions. Preserve broken
// edges, irregular spacing and light on the relief rather than inventing type.
async function tones({ original }, layers, options, inside = () => true) {
  const paths = []
  for (const [id, value, fill, changes] of layers) {
    paths.push(await contour(original.native,
      (r, g, b, x, y) => inside(x, y) ? .5 + (value - g) / 108 : 0,
      { id, fill, ...options, ...changes }))
  }
  return '<g fill-rule="evenodd">\n' + paths.join('\n') + '\n</g>'
}

async function first(input) {
  const plate = await tones(input, [
    ['paper', 238, '#f0efee', { dust: 20 }],
    ['highlights', 202, '#d9d8d7', { dust: 32 }],
    ['relief', 167, '#b0afae', { dust: 22 }],
    ['shadows', 131, '#888786', { dust: 14 }],
    ['engraving', 89, '#545353', { dust: 8 }],
    ['deep-lines', 50, '#191818', { dust: 5 }]
  ], { scale: 2, tolerance: .44, corner: .85 },
  (x, y) => Math.hypot((x - 648) / 619, (y - 644) / 636) < 1)
  return print(input,
    'Colonial seal of Vancouver Island. Six tones after the photograph. Fine lettering and the worn relief of the royal arms, beaver and crossed implements remain approximate.',
    '<ellipse cx="643" cy="645" rx="571" ry="590" fill="#fdfdfd"/>' + plate)
}

async function initials(input) {
  const layers = await tones(input, [
    ['faint-lines', 222, '#d6d6d6', { dust: 81 }],
    ['leaves', 183, '#b1b1b1', { dust: 33 }],
    ['modelling', 144, '#878787'],
    ['shadow', 100, '#575757'],
    ['outlines', 56, '#1b1b1b']
  ], { scale: 5, tolerance: .37, dust: 15 },
  (x, y) => !(x > 306 && y > 263 || x < 10 || y < 1 || x > 343))
  return print(input,
    'Royal crest between the initials B and C, with laurel and oak. The tips of the stems meet the edge of the printed page. Leaf veins and the lion’s face are indistinct.',
    layers)
}

async function wreath(input) {
  const path = await contour(input.original.native, (r, g) => (255 - g) / 255,
    { id: 'line-print', fill: '#111111', scale: 4, tolerance: .29, dust: 8, corner: .82,
      component: ({ area }) => area >= 1.6 })
  return print(input,
    'Royal crest, branches and SPLENDOR SINE OCCASU. The scroll retains the lettering of the line drawing printed in The Blazon, Winter 2012.',
    '<g fill-rule="evenodd">' + path + '</g>')
}

async function seal(input) {
  const relief = await tones(input, [
    ['paper', 224, '#d1d1d1', { dust: 135, corner: .56, component: ({ area }) => area > 1000 }],
    ['relief', 195, '#bdbdbd', { dust: 95 }],
    ['shadow', 169, '#9b9b9b', { dust: 58 }],
    ['letters', 126, '#636363', { dust: 24 }],
    ['deep-lines', 73, '#1f1f1f', { dust: 18 }]
  ], { scale: 6, tolerance: .5 }, (x, y) => Math.hypot(x - 125.5, y - 123.5) < 120.8)
  return print(input,
    'Great Seal with the sun above the flag. This study shows the visible impression, including the toothed edge. Wear, illumination and the small photograph obscure sections of the legend.',
    '<ellipse cx="125" cy="124" rx="102" ry="102" fill="#f9f9f9"/>' + relief)
}

export const earlier = { 1: { build: first }, 2: { build: initials }, 4: { build: wreath }, 5: { build: beanlands }, 6: { build: seal } }

// On the small government GIF the monochrome conventions are still legible.
// Blue fields have horizontal lines. Red fields have vertical lines. Keep
// these as actual paths at any output size, including the diagonal stripes.
function unionFlag() {
  const outer = 'M92.2 95.1L165.7 94.8L166.6 135C166.7 147 161.8 154 153.5 155.6Q150 156.6 141 157Q134.2 157.6 128.6 161.1Q123 157.3 114 156.8Q93.4 156.6 91.9 141.5Z'
  const hatches = (from, to, gap, line) => {
    let d = ''
    for (let i = from; i < to; i += gap) d += line(+i.toFixed(2))
    return d
  }
  const horizontal = hatches(95, 161, 1.85, y => 'M90 ' + y + 'h78')
  const vertical = hatches(92, 167, 1.74, x => 'M' + x + ' 93v70')
  return `<g id="printed-flag" stroke="#121212" fill="#fff" stroke-width=".77" stroke-linejoin="round">
    <defs>
      <clipPath id="flag-edge"><path d="${outer}"/></clipPath>
      <clipPath id="george"><path d="M121.7 93H136.4V118H168V131.9H136.4V163H121.7V131.9H90V118H121.7Z"/></clipPath>
    </defs>
    <g clip-path="url(#flag-edge)">
      <path d="${outer}" stroke="none"/>
      <path d="${horizontal}" fill="none" stroke-width=".87"/>
      <path fill="none" stroke-width="12.1" d="M87 90L168 163M87 163L169 91"/>
      <path fill="none" stroke="#fff" stroke-width="10.5" d="M87 90L168 163M87 163L169 91"/>
      <path fill="none" stroke-width="1.32" d="M87 90L168 163M87 163L169 91M91 89L172 162M91 164L173 92"/>
      <path d="M118.6 93H139.5V114.7H168V135H139.5V163H118.6V135H90V114.7H118.6Z"/>
      <path d="M121.7 93H136.4V118H168V131.9H136.4V163H121.7V131.9H90V118H121.7Z"/>
      <path d="${vertical}" clip-path="url(#george)" stroke-width=".88" fill="none"/>
    </g>
    <path d="${outer}" stroke-width=".95" fill="none"/>
  </g>`
}

function printDetails() {
  return `<g id="ribbon" fill="#fff" stroke="#111" stroke-linejoin="round" stroke-width="1.04">
    <path d="M26.5 157Q42 161 61 150.7C71 144.9 83 136.1 92.2 135.7L95 145.7C82 146 71 160.1 52 167.3Q37 171.6 25 166.6L26.2 164.5Z"/>
    <path d="M166.4 135.1C179 137.2 189 147 198 151.3Q215 159.5 225.4 156.3L225.1 168C206 173 184 154.7 172 148.4L165.4 146Z"/>
    <path d="M94 160Q95 157 108 157L116 157L109 165L95 162Z M159 159Q158 155 143 156L137 157L144.5 165L156 162Z"/>
    <path d="M93.9 159.2Q123.6 173 158.9 158.5L162.6 170.4Q128 182.8 91.6 170.9Z"/>
    <path fill="#111" stroke="none" d="M95 160.5L93.7 165.7L97.6 168L99.6 164ZM158 161.4L154.7 164.6L156.4 167.9L160 165ZM29 158.2L28 162.7L32.5 164.5ZM221.7 158.4L223 164.6L219.1 158.8Z"/>
  </g>
  <g id="antler-repairs" fill="none" stroke="#111" stroke-linecap="round" stroke-width=".91">
    <path d="M15.7 37L22.8 36.9L34.6 40.9L42.7 43.7L49.2 46.8M21.9 36.8L21.5 30.4M32.8 40L29 35.4L27.8 26.8M41.4 43.5L38.4 39.6L37.5 30.3M45.8 43L47.1 33.2M50.2 43.9L56.1 43.5M54.2 44.2Q51 34 46.9 31.1L38.4 27.5M43 29.3L43.4 23.5M50.5 31.6L51.1 26.8M54.6 48.4Q57.2 42 60.6 41.7Q70 33 64.7 23.4"/>
  </g>
  <path id="sun" stroke="#111" stroke-width=".74" fill="#fff" d="M110.3 94.7L103.5 86.8L113.7 90.6L108.5 82.9L118.8 87.5L114.8 78L124.1 85.2L121.9 75.1L127.5 83.6L132.8 75.4L131.9 84L141.1 77L137.6 86.3L147.8 81.1L141.5 90L150.4 87L145.2 94.8Z"/>`
}

async function beanlands(input) {
  const legend = positions[5].map(([, x, y, angle, w, h]) => ({
    x, y, w, h, c: Math.cos(angle * Math.PI / 180), s: Math.sin(angle * Math.PI / 180)
  }))
  const path = await contour(input.original.native, (r, g, b, x, y, a) => {
    if (y > 135 && y < 175 && legend.some(l => {
      const dx = x - l.x, dy = y - l.y
      return Math.abs(dx * l.c + dy * l.s) < l.w / 2 + 1.12 && Math.abs(dy * l.c - dx * l.s) < l.h / 2 + .69
    })) return 0
    if (y > 158 && y < 179 && x > 92 && x < 162 || y >= 95 && y <= 144 && x >= 92 && x <= 166 || y > 144 && y <= 150 && x > 96 && x < 162 ||
        y > 150 && y < 155 && x > 103 && x < 153) return 0
    return a / 255 * (1 - g / 255)
  }, { id: 'line-work', fill: '#111', scale: 8, threshold: 132, dust: 18, corner: .83, tolerance: .55,
    component: ({ area }) => area > .45 })
  return print(input,
    'Beanlands arms after the small provincial line print. The flag is hatched below the setting sun. Motto in fitted Arimo Bold. The animal faces, finer hatching and scroll folds are approximate.',
    `<g fill-rule="evenodd">${path}</g>\n    ${printDetails()}\n    ${unionFlag()}\n    ${inscription(5, '#111', .12)}`)
}
