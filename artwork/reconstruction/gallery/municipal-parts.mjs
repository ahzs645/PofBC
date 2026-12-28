import { contour } from '../contours.mjs'
import { part } from './guide-components.mjs'
import { published } from './native.mjs'

function radium(name, fit, select) {
  return published('recovered-radium-community-colour-2012', name, {
    grid: [900, 316], fit, count: 31, select: i => i <= 2 || select(i),
    colours: { '#0079c1': '#ffffff', '#61106a': '#ffffff' },
  })
}

function clearwater(name, fit, select) {
  return published('clearwater-adventure-starts-here-profile', name, {
    grid: [900, 366], fit, count: 60, select: i => !i || select(i),
    colours: { '#141e29': '#152530', '#0083c2': '#01a7e5', '#70c6e3': '#77ccef' },
  })
}

export const municipalParts = {
  'source-recovered-municipal-nakusp-website-logo': {
    notes: 'The village’s horizontal black signature supplies the two painted shapes of the N and both lines of lettering. The stacked version confirms the blue and green.',
    fidelityNote: 'The inks and placement follow the white website header. The lighter weight of the small capitals is difficult to resolve.',
    body: () => published('recovered-nakusp-horizontal-black-2023', 'nakusp', {
      grid: [900, 216], fit: [-1.01, -1.069, .446771, .445412], count: 21,
      adapt(doc, paths) {
        paths[1].setAttribute('fill', '#70a9c4')
        paths[2].setAttribute('fill', '#81a43c')
      },
    }),
  },
  'source-recovered-municipal-radium-hot-springs-website-logo': {
    notes: 'The Village of Radium Hot Springs website enlarges radium and reduces hot springs beneath it. Each part uses the original 2012 outlines, including the rotated VILLAGE OF.',
    fidelityNote: 'The lettering is reversed to white. Each line is scaled separately to the website’s proportions.',
    body: () => [
      radium('village-of', [14.436673, 2.407384, .555079, .548966], i => i < 12),
      radium('radium', [-2.57895, 4.999799, .801897, .808358], i => i >= 24),
      radium('hot-springs', [26.08786, 55.572514, .379254, .382697], i => i >= 12 && i <= 22),
    ].join('\n'),
  },
  'clearwater-district-of-annual-report-2015': {
    notes: 'The mountain, water and the words Clearwater and adventure starts here use the paths from the district’s profile. The annual report adds District of below the peak.',
    fidelityNote: 'The ridge is shifted to the left in this version. The added line follows the printed blue lettering and its small edges are approximate.',
    async body({ drawing: { native } }) {
      const district = await contour(native, (r, g, b, x, y) =>
        x > 108 && x < 291 && y >= 97 && y < 126 && g > r && b - r > 23 ? (252 - r) / 128 : 0,
      { id: 'district-of', fill: '#77ccef', scale: 5, corner: .8, dust: 30, tolerance: .65 })
      return [
        clearwater('ridge', [-17.111155, 3.115329, .665877, .651314], i => i >= 12 && i <= 18),
        district,
        clearwater('name-and-waves', [11.714442, 12.931885, .659695, .662138], i => i < 12 || i > 18),
      ].join('\n')
    },
  },
  'source-recovered-municipal-port-alberni-publication-logo': {
    notes: 'The four groups of green leaves, black stems, white centre and circular rim come from the city’s Bear Smart signature. This layout puts the emblem above a two-line sans serif name.',
    fidelityNote: 'The white centre and background disk follow the published paths. The green and black inks and the two lines of lettering follow the presentation image.',
    async body({ drawing: { native } }) {
      const emblem = published('municipal-port-alberni-bear-smart-serif', 'leaves', {
        grid: [900, 464], count: 48, fit: [-73.454118, 117.080105, .804913, .80447],
        select: i => i < 6 || i >= 26,
        adapt(doc, paths) {
          for (let i = 27; i < 48; i++) paths[i].setAttribute('fill', i < 31 || i === 47 ? '#232121' : '#2c743d')
        },
      })
      const line = (id, fill, first, last) => contour(native, (r, g, b, x, y) =>
        y > first && y < last ? (252 - r) / (first > 460 ? 208 : 221) : 0,
      { id, fill, scale: 2, dust: 30, corner: .74, tolerance: .55 })
      return [emblem, await line('city-of', '#232121', 390, 466), await line('port-alberni', '#22693b', 470, 576)].join('\n')
    },
  },
  'source-recovered-followup-municipality-keremeos-council-highlights-2024': {
    notes: 'The mountain faces, two-part river, oversized K and Incorporated 1956 share the 2011 development guide paths. The 2024 council header has lighter mountains without the heavy black edges.',
    fidelityNote: 'The white inside the lettering and the black edges of the name are retained. The blue, turquoise and greens are approximate colours sampled from the council header.',
    body: () => published('keremeos-development-guide-2011', 'keremeos', {
      grid: [900, 311], count: 48, fit: [-2.743336, -2.858869, .556397, .560459],
      select: i => ![3, 5, 7, 9, 11].includes(i),
      colours: { '#508fc6': '#4fa5f6', '#96a0ab': '#90b0bd', '#cfdfde': '#d0eddf',
        '#c8dbbe': '#c3e9b6', '#a3cad7': '#a5e8e4', '#0076be': '#0b88ec', '#53bee3': '#55dfff', '#008b3c': '#0ba61b' },
    }),
  },
  'official-raster-bc-vegetable-current': vegetableCommission(true),
  'official-raster-vegetable-marketing-2024-colour-lockup': vegetableCommission(false),
}

// The two Cs, V and pointed inner join of the M are drawn to the larger
// impression in the report. The previous drawing had a flat-bottomed M.
// Retain its Montserrat Bold outlines for the much smaller name below.
function vegetableCommission(web) {
  const c = 'M183.71 16.55C173.82 5.83 160.71 0 145.13 0C116.58 0 94 21.8 94 49.21S116.58 98.48 145.13 98.48C160.71 98.48 173.82 92.55 183.71 81.93L164.03 64.55C159.86 70.54 153.29 74.06 145.66 74.06 132.53 74.06 121.57 62.67 121.57 49.21S132.53 24.31 145.66 24.31C153.29 24.31 159.86 27.91 164.03 33.91Z'
  const initials = `<g fill="${web ? '#259a47' : '#259747'}" transform="scale(${web ? '.66071 .6556' : '1'})">
<path id="B" d="M0 1.77H51.79C70.03 1.77 81.38 12.46 81.38 26.42 81.38 35.62 76.79 42.7 68.37 46.96 79.87 51.47 85.63 59.64 85.63 70.42 85.63 86.15 73.39 96.62 54.69 96.62H0ZM26.52 24.27V38.58H45.2C50.37 38.58 53.85 35.52 53.85 31.33 53.85 27.08 50.37 24.27 45.2 24.27ZM26.52 58.92V73.95H49.53C54.82 73.95 58.25 70.99 58.25 66.36S54.82 58.92 49.53 58.92Z"/>
<path id="C1" d="${c}"/>
<path id="V" d="M186.32 1.77H216.8L237.93 56.83 259.03 1.77H289.3L253 96.62H222.9Z"/>
<path id="M" d="M297.62 96.62V1.77H324.42L349.6 46.96 374.73 1.77H401.46V96.62H374.73V45.98L349.6 91.27 324.42 45.98V96.62Z"/>
<path id="C2" transform="translate(320 0)" d="${c}"/>
</g>`
  return {
    notes: web
      ? 'The website repeats the green BCVMC initials, dividing rule and full commission name in the annual report. The letters below the rule in the transparent PNG are black.'
      : 'The website and report use the same five initials, including the pointed join of the M. Both versions share a drawing measured on the 504-pixel report impression.',
    fidelityNote: 'The initials and dividing rule follow the printed geometry. The full name uses the earlier reconstruction’s Montserrat Bold outlines and remains approximate.',
    body() {
      const ink = web ? '#000000' : '#161617'
      const label = part('vegetable-marketing').replace('#161617', ink)
      const fit = web ? 'translate(.07 88.80) scale(.015257 .01558)' : 'translate(.61 134.85) scale(.02306 .02335)'
      return [initials, `<path id="divider" fill="${ink}" d="${web ? 'M0 75.96H333v2H0Z' : 'M0 115.88H504v3H0Z'}"/>`,
        `<g id="name" transform="${fit} translate(-82.94635 711.77618)">${label}</g>`].join('\\n')
    },
  }
}
