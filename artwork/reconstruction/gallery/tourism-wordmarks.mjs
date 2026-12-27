import { contour, decode } from '../contours.mjs'
import { place } from './layers.mjs'
import { published, held } from './native.mjs'

// The horizontal signature has one path per letter. ROCKIES and TOURISM
// use wider tracking on the stacked card. Preserve each original glyph.
function rockies() {
  const id = 'krt-horizontal-vector'
  const colours = { '#000000': '#191718', '#4b87cd': '#417daf', '#757575': '#797979' }
  const part = (name, select, fit, grid = [340, 73]) => published(id, name, {
    select, fit, colours, grid, count: 25,
  })
  const words = [
    [17, -197.2142, 142.5222, 1.278, 1.2727],
    [22, -194.4831, 142.5944, 1.2835, 1.2709],
    [18, -189.0838, 142.4472, 1.2797, 1.274],
    [23, -187.318, 142.4052, 1.2948, 1.2753],
    [19, -179.5216, 142.4906, 1.2859, 1.2732],
    [24, -170.7183, 142.343, 1.2782, 1.2767],
    [20, -164.6282, 142.5553, 1.2823, 1.2718],
    [3, -266.6391, 125.2754, 1.6364, 1.6336],
    [4, -268.1299, 126.9053, 1.6216, 1.6082],
    [5, -269.8319, 125.8624, 1.6141, 1.6226],
    [6, -278.9106, 124.8355, 1.6349, 1.6396],
    [7, -336.1556, 124.187, 1.8319, 1.649],
    [8, -277.6397, 127.0215, 1.6156, 1.6067],
    [9, -277.4156, 124.7889, 1.6099, 1.6401],
  ]
  return [
    part('river-and-peaks', i => i <= 2, [.953, -.044, 1.824178, 1.81142]),
    part('kootenay', i => (i >= 10 && i <= 16) || i === 21, [-164.142026, 142.224398, 1.280834, 1.277752]),
    ...words.map(([index, x, y, w, h], i) => part((i < 7 ? 'rockies-' : 'tourism-') + i,
      n => n === index, [x, y, w / 3, h / 3], [1020, 218])),
  ].join('\n')
}

function northern() {
  const ink = '#080712'
  const piece = (name, select, fit, colour = ink) => published('nbcta-horizontal', name, {
    grid: [950, 221], count: 32, select, fit, colours: { '#004b55': colour },
  })
  return [
    `<circle id="roundel" cx="170.8" cy="74.4" r="71.5" fill="${ink}"/>`,
    piece('tree', i => i >= 28, [111.231565, 15.178677, .536866, .536605], '#ffffff'),
    piece('northern-bc', i => i < 10, [-123.484692, 141.761706, .491508, .490594]),
    piece('association', i => i >= 10 && i < 28, [-123.461771, 141.365767, .491503, .492538]),
  ].join('\n')
}

function treeIcon() {
  const tree = published('nbcta-travel-tree-2012', 'travel', {
    grid: [490, 389], count: 31, select: i => i <= 1 || i === 30,
    fit: [-127.66496, 25.66038, .894263, .899614], colours: { '#231f20': 'url(#enamel)' },
  })
  return `<defs>
  <clipPath id="tile"><rect x="16" y="14.3" width="220.3" height="220.4" rx="34.2"/></clipPath>
  <linearGradient id="green" x1="0" y1="0" x2="0" y2="1">
    <stop offset=".46" stop-color="#066337"/><stop offset=".7" stop-color="#098241"/>
    <stop offset="1" stop-color="#38b34a"/>
  </linearGradient>
  <radialGradient id="centre" cx=".5" cy=".86" r=".51">
    <stop stop-color="#47b64a"/><stop offset=".65" stop-color="#21a64e" stop-opacity=".9"/>
    <stop offset="1" stop-color="#1f8948" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sheen" cx=".5" cy="1.09" r=".5">
    <stop stop-color="#37b951"/><stop offset=".57" stop-color="#03a151"/>
    <stop offset="1" stop-color="#0d8b4b"/>
  </radialGradient>
  <linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#d3eadf"/><stop offset=".47" stop-color="#d7e8df"/>
    <stop offset=".52" stop-color="#a6d3ba"/><stop offset="1" stop-color="#abd4ab"/>
  </linearGradient>
</defs>
<g clip-path="url(#tile)">
  <path fill="url(#green)" d="M16 14H237V235H16Z"/>
  <path fill="url(#centre)" d="M16 14H237V235H16Z"/>
  <path fill="url(#sheen)" d="M16 14H237V113Q126 151 16 113Z"/>
  <rect x="26.6" y="25.4" width="199" height="198" rx="28" fill="none" stroke="#d9f3de" stroke-opacity=".4" stroke-width="6.5"/>
</g>
${tree}`
}

async function tota(horizontal) {
  const initials = published('tota-initials', 'initials', {
    grid: [444, 172], count: 4, colours: { '#ffffff': horizontal ? '#004a55' : '#78acaa' },
    fit: horizontal ? [8.604, 72.487, .540024, .542094] : [.788383, 6.696818, .740335, .74283],
  })
  const { native } = await decode(held('tota-stacked-current').bytes, {})
  const lines = await Promise.all(['region', 'association'].map((id, i) => contour(native,
    (r, g, b, x, y) => (i ? y >= 178 : y >= 145 && y < 178) ? (255 - r) / 125 : 0,
    { id, fill: horizontal ? '#004a55' : '#78a7a4', scale: 9, corner: .82, dust: 30, tolerance: .44 })))
  if (!horizontal) return [initials, ...lines].join('\n')
  return [initials, place(lines[0], [246.957975, -4.748879, .729484, .722918]),
    place(lines[1], [243.298534, -4.56606, .729726, .722955])].join('\n')
}
const totaNote = 'Both signatures use the same four original TOTA outlines and the two lines of the association name reconstructed from the larger stacked print.'
const lettering = 'The small lettering follows the printed pixels. The pointed T and A keep the cuts in the original initials.'

export const tourismWordmarks = {
  'krt-stacked': {
    notes: 'The mountains, river and individual letter shapes come from the horizontal Kootenay Rockies Tourism signature.',
    fidelityNote: 'Letter spacing, scale and the three ink colours follow the smaller stacked impression.', body: rockies,
  },
  'nbcta-stacked': {
    notes: 'The four tree and water paths and all 28 letters come from the association’s horizontal artwork.',
    fidelityNote: 'The dark circle, white symbol and two lines of dark type follow the stacked printing.', body: northern,
  },
  'nbcta-northern-bc-app': {
    notes: 'The app tile uses the early tree in the Travel Northern British Columbia signature. Compare its single branching stroke with the later circular symbol.',
    fidelityNote: 'The printed icon supplies the green highlights and rounded corners. The soft shadow and print texture remain in the page detail.',
    body: treeIcon,
  },
  'tota-horizontal': { notes: totaNote, fidelityNote: lettering, body: () => tota(true) },
  'tota-stacked-current': { notes: totaNote, fidelityNote: lettering, body: () => tota(false) },
}
