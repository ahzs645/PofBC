import { published } from './native.mjs'

// The cover of the airport financial statements gives us the paths. The
// five bitmaps on page 11 of the 2025 city guide give us their positions.
// Keep the clipped p and W with the outlines they belong to.
const pieces = [
  ['rosette', 34, 93],
  ['ylw', 94, 96],
  ['kelowna', 7, 13],
  ['international', 14, 26],
  ['airport', 27, 33],
]

const colours = {
  '#0077bd': '#0077be', '#d01543': '#ce1443', '#ed6723': '#ec6624',
  '#62afdf': '#60afe1', '#bfca24': '#becd25', '#f9921c': '#f7941d', '#ffb613': '#fdb813',
}

function guide(label, fits, ink = '#000000') {
  return {
    notes: label + ' The outlines come from the cover of Kelowna International Airport’s 2024 financial statements.',
    fidelityNote: 'The 2025 city guide shows this arrangement as a bitmap. The spacing and ink colours follow page 11.',
    body: () => fits.map((fit, i) => {
      if (!fit) return ''
      const [name, first, last] = pieces[i]
      return published('airport-cylw-signature-vector', name, {
        grid: [900, 388], count: 97, fit, select: j => j < 7 || (j >= first && j <= last),
        colours: { ...colours, '#212121': ink },
      })
    }).join('\n'),
  }
}

const stackedInitials = [-110.638, -17.501, .34655, .35221]

export const kelowna = {
  'airport-cylw-guide-horizontal-colour': guide('The coloured ring, initials and three lines of lettering sit side by side.', [
    [-7.82, -3.105, .34503, .34758], [-7.749, -3.206, .344828, .347778],
    [281.247, -112.233, .411883, .415268], [180.126, -87.497, .412037, .414968],
    [29.148, -62.748, .411912, .414972],
  ]),
  'airport-cylw-guide-vertical-colour': guide('The ring is centred above the wider initials. The three lines below start further in.', [
    [8.191, -5.011, .556037, .557067], [-113.978, 157.969, .356172, .35798],
    [3.957, 128.135, .42558, .421899], [-100.337, 151.828, .425202, .426531],
    [-256.051, 176.236, .42497, .429502],
  ]),
  'airport-cylw-guide-horizontal-wordmark': guide('The airport name sits to the right of YLW in one ink.', [
    null, [-107.873, -15.817, .337234, .336531],
    [174.682, -121.967, .40376, .403671], [75.956, -95.396, .402872, .395203],
    [-71.662, -71.219, .402691, .394212],
  ], '#221f20'),
  'airport-cylw-guide-stacked-wordmark': guide('The guide places the full name below the initials in one ink.', [
    null, stackedInitials, [3.898, -48.42, .414793, .419279],
    [-97.7, -22.385, .414271, .414887], [-249.164, 2.012, .413751, .416182],
  ]),
  'airport-cylw-guide-ylw-wordmark': guide('The same three capitals stand alone here.', [null, stackedInitials]),
}
