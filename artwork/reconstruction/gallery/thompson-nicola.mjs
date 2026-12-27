import { contour } from '../contours.mjs'
import { published } from './native.mjs'

// The 2014 report retains green shadow faces on the mountains. All four
// later signatures here have the simpler ridge in the 2021 report.
const report = 'rd-thompson-nicola-horizontal-reverse-2021-report'
const guide = { '#78a13f': '#78a12f', '#8da354': '#8da355', '#4f69b1': '#4e68b0' }
const older = {
  '#78a13f': '#8ea556', '#8da354': '#8ea556', '#4f69b1': '#4d69b1',
  '#231f20': '#130f10', '#161213': '#130f10', '#161717': '#130f10',
}

function oval(fit, colours) {
  return published(report, 'oval', {
    fit, grid: [900, 182], colours, count: 85,
    select: i => i === 0 || i === 12 || i >= 27,
    adapt(doc) {
      for (const ref of Array.from(doc.getElementsByTagName('use'))) ref.parentNode.removeChild(ref)
    },
  })
}

function horizontal(slogan) {
  // A separate near-black lets the preview lift only the name and slogan,
  // keeping the dark ridge behind the white initials in both themes.
  const ink = slogan ? '#231f21' : '#000000'
  const name = published(report, 'district', {
    fit: slogan ? [32.114, -10.404, 1.776439, 1.7751] : [35.117, 39.345, 1.776376, 1.778764],
    grid: [900,182], count: 85, select: i => i < 27, colours: { '#ffffff': ink },
  })
  const tag = slogan ? published('rd-thompson-nicola-vertical-reverse-tagline-2021-report', 'slogan', {
    fit: [443.557, -319.825, 1.16044, 1.165152], grid: [900,556], count: 78,
    select: i => i < 33, colours: { '#ffffff': ink },
  }) : ''
  return [oval([34.497, 39.599, 1.777856, 1.778315], guide), name, tag].join('\n')
}

async function vertical({ drawing: { native } }) {
  const tag = await contour(native, (r,g,b,x,y) => y > 570 ? (255 - g) / 202 : 0,
    { id: 'italic-slogan', fill: '#3a3a3c', scale: 3, corner: .84, tolerance: .76 })
  return oval([64.781, 23.011, 2.808205, 2.809755], older) + '\n' + tag
}

const ribbon = `<path fill="#b88f3a" d="M.3 138.8Q85 117.8 205 100V198Q100 212 25 233.3L48.1 177.3Z"/>
<path fill="#130f10" d="M15.9 142.2Q94 122 205 106.6V191.3Q104 205.35 36 222.75L55.2 175.35Z"/>
<path fill="none" stroke="#ffffff" stroke-width="2" d="M201 112.4Q100 126.2 29.7 145.6L65.6 174.5L46.9 213.45Q113 197.4 202 186.2"/>`

async function anniversary({ drawing: { native } }) {
  const arc = await contour(native, (r,g,b,x,y) =>
    x > 155 && x < 524 && y < 82 && r - g > 12 && g - b > 22 && b < 215 ? (255 - b) / 194 : 0,
  { id: 'fiftieth-anniversary', fill: '#b88f3a', scale: 5, corner: .73, tolerance: .72 })
  const dates = await contour(native, (r,g,b,x,y) =>
    y > 138 && y < 185 && ((x > 71 && x < 147) || (x > 531 && x < 612)) ? (g - 15) / 240 : 0,
  { id: 'years-1967-2017', fill: '#ffffff', scale: 5, corner: .69, tolerance: .76 })
  return [
    '<g id="ribbon">' + ribbon + '<g transform="translate(679 0) scale(-1 1)">' + ribbon + '</g></g>',
    dates, oval([158.63, 44.701, 1.211965, 1.212839], older), arc,
  ].join('\n')
}

export const thompsonNicola = {
  'rd-thompson-nicola-horizontal': {
    notes: 'The oval and two lines of lettering share the paths on the front cover of the 2021 annual report.',
    fidelityNote: 'The visual strategy shows this spacing and black lettering. The older green shadow faces on the ridge are absent.',
    body: () => horizontal(false),
  },
  'rd-thompson-nicola-horizontal-tagline': {
    notes: 'The front and back covers of the 2021 report supply the colour oval, the district name and “The Region of BC’s Best”.',
    fidelityNote: 'The visual strategy moves the name up to accommodate the third line. All three lines have been set in the dark ink of the guide.',
    body: () => horizontal(true),
  },
  'rd-thompson-nicola-oval-tagline-2018': {
    notes: 'The colour oval shares the 2021 report’s ridge and treeline. The strategy cover sets “The Region of BC’s Best” in italic type.',
    fidelityNote: 'The italic lettering follows the cover scan. Small strokes and the apostrophe are approximate.',
    body: vertical,
  },
  'rd-thompson-nicola-anniversary-2017': {
    notes: 'The 50th anniversary cover places the colour oval over a black ribbon with the years 1967 and 2017.',
    fidelityNote: 'The tree line, river and initials match the 2021 report paths. The anniversary lettering and the gold and white ribbon edges follow the back cover.',
    body: anniversary,
  },
}
