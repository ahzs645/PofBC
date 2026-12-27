import { contour } from '../contours.mjs'
import { part, page } from './guide-components.mjs'
import { published } from './native.mjs'

// Retain only the paths belonging to the design. Both PDFs and Illustrator
// sources can include print furniture or other graphics beyond the artboard.
function isolate(doc, selected) {
  const root = doc.documentElement
  while (root.firstChild) root.removeChild(root.firstChild)
  for (const path of selected) root.appendChild(path)
}

function stJohn() {
  const source = 'municipal-fort-st-john-ocp-2025-stacked'
  const segment = (name, from, to, fit) => published(source, name, {
    grid: [900, 595], count: 32, fit, select: i => i >= from && i <= to,
    colours: { '#f4a81d': '#f3a81f', '#0076bb': '#0a75b8' },
  })
  return [
    segment('sun-and-road', 28, 31, [-52.745104, -1.289161, .282498, .290361]),
    segment('fort-st', 1, 7, [153.47, -60.79, .227995, .23019]),
    segment('john', 8, 11, [156.527204, -60.763837, .229542, .230121]),
    '<path id="blue-rule" d="M154.2 51.07h207.6v.88H154.2Z" fill="#0a75b8"/>',
    segment('the-energetic-city', 12, 27, [151.891978, -62.689179, .23331, .234892]),
  ].join('\n')
}

function princeGeorge() {
  const piece = (name, start, end, fit) => published('municipal-prince-george-annual-report-2025-horizontal', name, {
    grid: [900, 393], fit, count: 22, select: i => i >= start && i < end, colours: { '#003970': '#003a78' },
  })
  return [
    piece('flower-and-stems', 18, 22, [31.784581, -.268575, .440868, .441451]),
    piece('city-of', 0, 6, [-34.446631, 169.106828, .238783, .23801]),
    piece('prince', 6, 12, [-69.020072, 164.348159, .275637, .275693]),
    piece('george', 12, 18, [-77.9522, 165.412564, .275538, .27614]),
  ].join('\n')
}

function vanderhoof() {
  // The centre of the disk is covered by two bitmap layers. Object 1966
  // is the 94 by 57 soft mask for object 1967. The website's bird matches
  // the mask, including the notch on the left wing and the forked tail.
  const dx = 33.5441 / 334, dy = 20.25067 / 203
  const bird = published('source-municipal-vanderhoof-website-logo', 'gold-bird', {
    grid: [900, 220], count: 15,
    fit: [379.96234 - 40.005663 * dx, 628.91888 - 66.11685 * dy, 1.325972 * dx, 1.349072 * dy],
    adapt(doc, paths) {
      paths[14].removeAttribute('class')
      paths[14].setAttribute('fill', '#fdd36b')
      isolate(doc, [paths[14]])
    },
  })
  return page({ id: 'the-heart-of-it-all', left: 848 / 3, top: 1592 / 3, body: part('vanderhoof') + '\n' + bird })
}

function stJames(name, fit, select, colours) {
  return published('fort-st-james-district-2013-vector', name, {
    grid: [900, 178], count: 24, fit, select,
    colours: { '#ffffff': '#1a1818', '#ffd457': '#ffc93f', '#5c8727': '#547519', '#6799c8': '#4c89be', ...colours },
  })
}

export const northernTowns = {
  'burns-lake-tourism-title-2015': {
    notes: 'The 2015 Northern British Columbia Travel Guide preserves the long descending R, the ampersand and the small capitals of THE LAKES DISTRICT on page 51. The outline of Discover… was used to lighten part of the photograph.',
    fidelityNote: 'The PDF supplies all the letter shapes. A translucent white fill approximates the lighter photograph behind Discover… on a dark ground. The landscape and photographer credit remain in the source.',
    body: () => page({ id: 'tourism-title', left: 98 / 3, top: 1174 / 3, body: part('burns-lake') }),
  },
  'source-municipal-fort-st-john-website-logo': {
    notes: 'The Official Community Plan has the same three arcs, converging roads, small capitals and italic signature in a stacked arrangement. The travel guide shows the black horizontal version.',
    fidelityNote: 'The published paths have been spaced to match the website. The website has a blue line below the name and more space after St.',
    body: stJohn,
  },
  'source-municipal-prince-george-website-logo': {
    notes: 'The flower, paired stems and eighteen letters use the city’s 2025 annual report outlines. This website signature places the city name in three lines beneath the flower.',
    fidelityNote: 'All four parts are individually positioned. CITY OF is smaller in relation to the other lettering than it is on the report.',
    body: princeGeorge,
  },
  'source-municipal-smithers-website-logo': {
    notes: 'The sun, mountain, water, fish and SMITHERS use all fourteen paths in the town’s New Resident Guide. The website adds A Town For All Seasons.',
    fidelityNote: 'The website has white lettering. The additional orange line follows the 2400-pixel header, with approximate curves at the letter edges.',
    async body({ drawing: { native } }) {
      const symbol = published('municipal-smithers-new-residents-guide-2026', 'mountain-and-name', {
        grid: [900, 379], fit: [30.141438, 21.033025, 2.59982, 2.599016], count: 14,
        colours: { '#445661': '#ffffff', '#afc38c': '#afc48c', '#8ea7bd': '#8ea8bd' },
      })
      const tagline = await contour(native, (r, g, b, x, y, a) => y > 1050 ? a / 255 : 0,
        { id: 'a-town-for-all-seasons', fill: '#f89924', scale: 1, dust: 5, corner: .83, tolerance: .32 })
      return symbol + '\n' + tagline
    },
  },
  'vanderhoof-heart-of-it-all-2015': {
    notes: 'Page 45 of the 2015 Northern British Columbia Travel Guide supplies the title, the words the heart of it all, the disk and the tiny District of Vanderhoof around its rim. The district website supplies the matching bird.',
    fidelityNote: 'The yellow bird is registered to the printed transparency mask. Its colour is approximated. The background photograph and shadows are omitted.',
    body: vanderhoof,
  },
  'source-recovered-municipal-fort-st-james-website-logo': {
    notes: 'The website sets Fort St. James beside the sun, hill and water. The letters and gold stop are also in the district’s travel guide signature.',
    fidelityNote: 'The 2013 paths are fitted to the website colours and spacing, without the word DISTRICT.',
    body: () => stJames('horizontal', [-.041682, .07709, .421546, .420783], i => i < 12 || i >= 20),
  },
  'fort-st-james-stacked-2012': {
    notes: 'The map on page 48 places the sun and hill above Fort St. James. The district’s separate website symbol and 2013 lettering supply the same shapes at larger sizes.',
    fidelityNote: 'The map cuts off the last edge of the S. Its curve follows the district lettering. The star and waterways are separate map features. The spacing and colours are approximate.',
    body: () => published('source-recovered-municipal-fort-st-james-website-symbol', 'hill-and-water', {
      grid: [900, 383], fit: [46.7712, 22.384724, .092319, .094419], count: 4,
      colours: { '#547519': '#5c883c', '#ffc93f': '#fbb61a', '#4c89be': '#6699cc' },
    }) + '\n' + stJames('town', [18.369172, 64.968295, .247316, .245607], i => i < 12, {
      '#ffffff': '#231f20', '#ffd457': '#fdaf17',
    }),
  },
  'source-recovered-municipal-houston-website-logo': {
    notes: 'The guide preserves the outlines of the seven tall capitals, the angler, the fishing line and the words NATURALLY AMAZING. The website reverses the lettering to white.',
    fidelityNote: 'The guide ends at the rod tip. The very fine loop of line above it is drawn from the transparent header. The line weight and colours are approximate.',
    body: () => published('houston-naturally-amazing-2015', 'angler', {
      grid: [900, 538], count: 178, fit: [8.079717, 16.135395, .300443, .300443],
      colours: { '#a2b2b6': '#ffffff', '#c8c191': '#ffffff', '#686b79': '#b3b5b8' },
      adapt: (doc, paths) => isolate(doc, paths.slice(121, 153)),
    }) + '\n<path id="cast-line" fill="none" stroke="#c6c8ca" opacity=".72" stroke-width=".43" stroke-linecap="round" d="M17.94 24.02C10.7 20.6 .1 15.5 .16 9.4 .21 .79 13.62 -.45 24 .57 75.2 5.58 118 64.95 171 53.7 182 51.36 189.86 45.49 189.86 35.75 189.86 12.5 161.28 3.12 141.37 24.97"/>',
  },
  'hudsons-hope-landscape-colour-2015': {
    notes: 'The four landscape shapes, lettering and handwritten Playground of the Peace match the district’s full website signature.',
    fidelityNote: 'The colours are sampled from the 2015 impression. The white paper, shadows and background photograph remain in the original page crop.',
    body: () => published('source-recovered-municipal-hudson-s-hope-website-logo', 'landscape', {
      grid: [900, 202], count: 27, fit: [23.88, 14.36, .67654, .6765],
      colours: { '#2993b3': '#3fb4d2', '#d5d743': '#d2df66', '#3a9e47': '#29a84e', '#004b7c': '#096398' },
    }),
  },
}
