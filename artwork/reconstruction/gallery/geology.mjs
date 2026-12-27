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
        path.setAttribute('stroke-width', i < 178 ? '.81' : '.8')
        if (outline.includes(i)) path.setAttribute('fill', '#000000')
      }),
    set('closing-line', [0, 0, 1, 1], i => i >= 497, (path, i) => {
      const word = i >= 527 ? 3 : i >= 516 || i < 502 ? 2 : i <= 505 ? 1 : 0
      const [x, y, sx, sy] = closingLine[word]
      const matrix = `matrix(${sx} 0 0 ${sy} ${x * 108 / 980} ${y * 108 / 980})`
      path.setAttribute('transform', matrix + ' ' + path.getAttribute('transform'))
      path.setAttribute('stroke-width', '1.01')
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
    notes: 'The dates, 100, seal and province use the native paths from Open File 1995-23. Their solid black treatment follows the title page of Information Circular 1995-1. The plotted map version remains available separately.',
    fidelityNote: 'The title-page scan fills the hatching and the map. The thickness of the seal and the small letters in the closing line are approximate.',
    body: centennial,
  },
}
