import { contour } from '../contours.mjs'
import { published } from './native.mjs'
import positions from './survey-letters.json' with { type: 'json' }

// The 1999 cover and 2022 map use different versions of the map inside the
// seal. The angular coasts and the bends in the geological bands agree with
// the later map. The earlier file supplies the bold, outlined letters.
function lettering() {
  return published('bcgs-hammer-seal-1999', 'legend', {
    grid: [720, 720], count: 56, colours: { '#231f20': '#322e2f' },
    select: i => i >= 3 && i <= 17 || i >= 40,
    adapt(doc, paths) {
      for (const [n, row] of positions.entries()) {
        const [x, y, a, d, c, b] = row
        const path = paths[n < 15 ? n + 3 : n + 25]
        const matrix = `matrix(${a} ${b} ${c} ${d} ${x / 12} ${y / 12})`
        path.setAttribute('transform', matrix + ' ' + path.getAttribute('transform'))
      }
    },
  })
}

const map = () => published('bcgs-founding-year-vector-2022', 'geology', {
  grid: [720, 720], fit: [13.447, -1.21, .478025, .485523], count: 22,
  select: i => i >= 4 && i < 20,
  colours: { '#ffb936': '#ffcc2a', '#f52e20': '#ee3147', '#60a876': '#00a85a' },
  adapt(doc, paths) {
    paths[18].setAttribute('fill', '#0d65af')
    for (let i = 5; i < 20; i += 2) {
      paths[i].setAttribute('stroke-width', '.17')
      paths[i].setAttribute('stroke', '#353b50')
    }
  },
})

const disc = `<defs>
  <linearGradient id="cyan" x1=".3" y1=".04" x2=".7" y2=".96">
    <stop stop-color="#a9e6fa"/><stop offset=".13" stop-color="#53caf4"/>
    <stop offset=".53" stop-color="#00aff0"/><stop offset="1" stop-color="#489bb9"/>
  </linearGradient>
  <radialGradient id="rim">
    <stop offset=".9" stop-color="#00a4e8" stop-opacity="0"/>
    <stop offset="1" stop-color="#0095d8" stop-opacity=".9"/>
  </radialGradient>
</defs>
<circle fill="#fff" stroke="#342e30" stroke-width="5" cx="180" cy="180" r="177.2"/>
<circle fill="url(#cyan)" cx="180" cy="180" r="137.3"/>
<circle fill="url(#rim)" stroke="#342e30" stroke-width="4.8" cx="180" cy="180" r="137.3"/>`

// The plotted centenary mark is made up of small filled triangles and
// stroked lines. Unite the hatch marks and thicken the rules for the black
// title-page impression. The dates, figures and seal have different scales.
const dates = i => i >= 87 && i < 128 || i === 267 || i === 268 || i >= 290 && i < 442
const closingLine = [
  [13.162, -165.18, .607794, .851269], [-1.371, -172.446, .603902, .86232],
  [-14.69, -169.658, .603384, .855937], [-24.085, -175.567, .593814, .864041],
]
// The two publications set the same lettering at different intervals.
// Each row locates one letter from the map on the shorter title-page arc.
// Path indices, target pivot, rotation, scale and source pivot in PDF points.
const legend = [
  [[193],69.3679,26.9369,2.404,0.9993,68.3164,28.8641],
  [[191,192],70.7418,24.3882,5.078,1.0143,69.3523,26.2967],
  [[190],72.1812,22.6932,8.52,1.0305,70.9233,24.2876],
  [[188,189],73.3212,21.064,0.311,1.0099,72.1227,22.248],
  [[187],75.2505,20.0128,2.787,1.0318,74.2852,20.8544],
  [[182,183],76.9404,19.0073,1.12,1.0147,76.6289,19.3724],
  [[184,185,186],79.7377,17.8317,2.105,1.0362,79.6362,18.0576],
  [[194,195],84.0095,17.0186,-0.314,1.0325,84.7963,17.0833],
  [[196],87.3204,17.112,-1.456,1.0202,88.2852,17.2466],
  [[197,200],90.0191,18.0839,-3.511,1.0257,91.0721,18.3886],
  [[198,199],92.9775,18.9321,-4.594,1.0371,94.0505,19.7023],
  [[201,202,203,204],95.7515,20.832,-4.57,1.018,96.8489,21.6765],
  [[205],98.1794,22.974,2.149,0.9939,98.9107,24.0268],
  [[206],99.536,24.7259,-6.34,1.0224,100.33,25.9154],
  [[207,208],100.4947,26.8146,-5.185,1.0333,101.2952,28.5054],
  [[236],69.5493,42.4045,-15.191,1.0275,68.061,38.6985],
  [[234,235],70.9523,44.6591,-10.185,0.9896,68.9895,41.5225],
  [[233],72.8604,46.921,-15.117,1.0003,70.2159,43.9878],
  [[232],74.2987,48.6754,-12.369,1.0134,71.5439,46.2491],
  [[231],76.9918,49.9768,-19.054,1.0363,73.7108,48.0004],
  [[229,230],79.6241,51.1131,-12.985,1.0167,76.3634,49.8434],
  [[228],81.5539,51.6244,-3.558,1.0146,78.8981,50.9761],
  [[226,227],83.3521,51.9096,-8.121,0.9888,81.4809,51.7464],
  [[223,224,225],86.0187,52.1469,-5.688,1.0105,84.6616,52.3356],
  [[222],88.1957,52.0781,0.583,0.9954,87.93,52.3232],
  [[221],91.3742,50.7963,7.807,0.9659,92.9361,50.2806],
  [[220],93.7937,49.6727,8.315,1.02,95.56,48.6151],
  [[217,218,219],95.9832,48.0141,4.63,0.9959,97.7973,46.4395],
  [[216],97.9,46.0157,11.261,0.9909,99.5734,44.0657],
  [[214,215],99.5221,44.1299,15.066,0.981,101.1089,41.5994],
  [[212,213],100.7331,41.3308,10.782,0.9978,101.8353,38.8043],
]
const outline = [488, 490, 491]
function centennial() {
  const set = (name, fit, select, adapt) => published('bcgs-centennial-vector-1995', name,
    { grid: [980, 599], count: 544, fit, select,
      adapt(doc, paths) {
        paths.forEach((path, i) => {
          if (!select(i)) return
          path.setAttribute('stroke-linejoin', 'round')
          path.setAttribute('stroke-linecap', 'round')
          if (i < 176) {
            path.setAttribute('stroke', '#000000')
            path.setAttribute('stroke-width', '.4')
          }
          if (adapt) adapt(path, i)
        })
      },
    })
  return [
    set('anniversary-years', [-.892, 5.619, .581513, .574768, -.002416, -.004484], dates),
    set('hundred', [-.894, -2.201, .584314, .577614, .003754, -.004604],
      i => [442, 447, 452].includes(i), (path, i) => {
        path.setAttribute('fill', '#000000')
        path.setAttribute('fill-rule', 'evenodd')
        if (i === 452) return
        // The black printing has a smooth narrow opening in each zero.
        const y = i === 447 ? 170.99 : 148.45
        path.setAttribute('d', path.getAttribute('d') +
          `Z M2497.7 ${y - 2.72} a15.8 2.72 0 1 0 0 5.44 a15.8 2.72 0 1 0 0 -5.44Z`)
      }),
    set('survey-seal', [.586, -.811, .571806, .568199, .000087, .00063],
      i => i >= 176 && i < 237 || outline.includes(i), (path, i) => {
        const letter = legend.find(([indices]) => indices.includes(i))
        if (letter) {
          const [, x, y, angle, size, cx, cy] = letter
          const fit = `translate(${x} ${y}) rotate(${angle}) scale(${size}) translate(${-cx} ${-cy})`
          path.setAttribute('transform', fit + ' ' + path.getAttribute('transform'))
        }
        path.setAttribute('stroke-width', letter ? '.74' : i < 178 ? '.81' : '.8')
        if (outline.includes(i)) {
          path.setAttribute('fill', '#000000')
          path.setAttribute('transform', 'matrix(0.967592 -0.0163421 0.0131724 0.985335 2.47966 1.5475732) ' + path.getAttribute('transform'))
        }
      }),
    set('closing-line', [0, 0, 1, 1], i => i >= 497, (path, i) => {
      const word = i >= 527 ? 3 : i >= 516 || i < 502 ? 2 : i <= 505 ? 1 : 0
      const [x, y, sx, sy] = closingLine[word]
      const matrix = `matrix(${sx} 0 0 ${sy} ${x * 108 / 980} ${y * 108 / 980})`
      path.setAttribute('transform', matrix + ' ' + path.getAttribute('transform'))
      path.setAttribute('stroke-width', '.705')
    }),
  ].join('\n')
}

export const geology = {
  'bcgs-survey-seal': {
    notes: 'The 1999 exploration review supplies the lettering around the seal. The 2022 Dease Lake map supplies the island and mainland outlines. The 2017 cover shows different picks and a blue eastern band.',
    fidelityNote: 'The picks follow the cover. The lettering is fitted one outline at a time. The blue shading and fine boundary strokes are approximate.',
    async body({ drawing: { native } }) {
      const picks = await contour(native, (r, g, b, x, y) =>
        (x > 6 && x < 39 && y > 160 && y < 216 || x > 319 && x < 351 && y > 153 && y < 211) ?
          1 - (r + g + b) / 765 : 0,
      { fill: '#000000', id: 'rock-picks', scale: 6, tolerance: .8, dust: 35 })
      return [disc, map(), lettering(), picks].join('\n')
    },
  },
  'bcgs-centennial-1995': {
    notes: 'The dates, 100, seal and province use the native paths from Open File 1995-23. Their solid black treatment follows the title page of Information Circular 1995-1. The title page sets the legend on shorter arcs than the map. Each letter has its own position on the seal.',
    fidelityNote: 'The title-page scan fills the hatching and the map. The thickness of the seal and the small letters in the closing line are approximate.',
    body: centennial,
  },
}
