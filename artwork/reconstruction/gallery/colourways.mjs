// One drawing can appear as a white reverse in a report and a small colour
// raster on the web. No outline here comes from an automatic trace.
import { published } from './native.mjs'

const north = ['#b1a699', '#1ba5b2', '#008c99', '#008c99', '#008c99',
  '#95b45b', '#95b45b', '#95b45b', '#78a22f', '#78a22f', '#78a22f',
  '#34aab6', '#88c6ce', '#88c6ce', '#34aab6', '#34aab6', '#34aab6',
  '#ced656', '#8fb052', '#ced656', '#78a22f', '#78a22f']

function bus() {
  const part = (name, first, last, fit) =>
    published('source-vector-coast-mountain-bus-company-2022-white', name, {
      grid: [608, 248], count: 56, fit, select: i => i < 29 || (i >= first && i <= last),
      colours: { '#ffffff': '#00598b', '#00355f': '#fec72c' },
    })
  return [
    part('waves', 29, 32, [-6.401, -19.621, .722397, .69318]),
    part('coast-mountain', 33, 45, [-6.792, -18.073, .728185, .671889]),
    part('bus-company', 46, 55, [.122, -17.535, .714723, .679438]),
  ].join('\n')
}

export const colourways = {
  '4vi-2022': {
    notes: 'The seven outlines from the 2023 impact report carry the colours of the grant guidelines. The top three waves retain their published fills.',
    fidelityNote: 'The dark teal of the last wave and letters is sampled from the small JPEG. The publisher’s reverse remains available.',
    body: () => published('4vi-2023-native-reverse', 'four-waves', {
      grid: [600, 256], fit: [2.722, 59.172, .324885, .324436], count: 8,
      colours: { '#ffffff': '#063b49' },
    }),
  },
  'sunshine-coast-signature': {
    notes: 'All 33 paths come from the reverse on the cover of the Visitor Services Strategy. The 2024 annual report shows the yellow sun, green land and blue water around white lettering.',
    fidelityNote: 'Colour and overall proportions follow the annual report. The separate white SVG retains the published reverse.',
    body: () => published('sunshine-coast-tourism-white', 'sunshine-coast', {
      grid: [690, 441], fit: [66.342, 72.708, 1.261726, 1.332223], count: 33,
      adapt(doc, paths) {
        paths.forEach((p, i) => p.setAttribute('fill', i < 20 ? '#ffffff' :
          i < 31 ? '#f1c116' : i === 31 ? '#789c49' : '#61b3e4'))
      },
    }),
  },
  'source-expanded-bc-cannabis-wholesale-website-logo': {
    notes: 'All 19 letter outlines come from the 2022 quarterly sales report. The website prints them in black and leaves off the tapered underline.',
    fidelityNote: 'The green version with the underline is available as the original report vector. The website file sets the height and spacing of this adaptation.',
    body: () => published('bc-cannabis-wholesale-2022-green-vector', 'website-lettering', {
      grid: [900, 75], fit: [.708, 1.083, .344152, .342087], count: 20, select: i => i !== 19,
      colours: { '#005432': '#000000' },
    }),
  },
  'source-expanded-coast-mountain-bus-company-route-map-logo': {
    notes: 'The symbol and both lines of lettering use the outlines of the published reverse. The Route 403 diagram shows blue waves and a yellow disc.',
    fidelityNote: 'The disc and the two lines of type are positioned independently. The small differences in the wave ends and letter spacing are approximate.',
    body: bus,
  },
  'source-recovered-municipal-north-saanich-website-logo': {
    notes: 'The district’s annual report preserves all 34 outlines. The website identifies the separate colours of the landscape, water and name.',
    fidelityNote: 'The two greens and teal in the wordmark and landscape come from flat areas in the PNG. Colour boundaries at the smallest joins are approximate.',
    body: () => published('municipal-north-saanich-annual-report-reverse', 'district', {
      grid: [850, 289], fit: [-13.355, 3.442, .401598, .401531], count: 34,
      adapt(doc, paths) {
        paths.forEach((p, i) => p.setAttribute('fill', north[i] ?? (i < 27 ? '#78a22f' : '#008c99')))
      },
    }),
  },
}
