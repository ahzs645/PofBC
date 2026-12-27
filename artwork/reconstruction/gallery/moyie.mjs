import { contour, decode } from '../contours.mjs'

const anniversary = 'ss-moyie-125th-anniversary-2023'
const society = 'ss-moyie-sternwheeler-emblem'
const brown = '#3e2808'
const black = '#0c0b0b'

// The water and the ribbon have independent cuts. Finish the common
// steamship just before the water at the top edge of the postcard.
const joint = (x, y) => -51.89072 + .274843 * y - .002194 * x
const dash = (x, y) => Math.hypot(x - 900.55, y - 880.4)
const print = (r, g, b) => r - b < 43 ? (239 - r) / 190 : 0
const engraving = ({ native }, fill) =>
  contour(native, (r, g, b, x, y) => {
    if (joint(x, y) > 205.3 || x < 400 || x > 1370 || y < 305 || dash(x, y) > 605.8) return 0
    return print(r, g, b)
  }, { id: 'sternwheeler', scale: 2, corner: 1.1, tolerance: .63, fill, dust: 15 })

async function emblem({ drawing, reference }) {
  const { source } = reference(anniversary)
  const boat = await engraving(await decode(source, {}), brown)
  const detail = (id, inside, opts = {}) => contour(drawing.native, (r, g, b, x, y, a) =>
    inside(x, y) ? a / 255 : 0, { id, fill: brown, scale: 5, corner: .99, tolerance: .63, dust: 12, ...opts })
  const name = (x, y) => x > 128 && x < 271 && y > 278 && y < 296 + .00345 * (x - 198) ** 2 + 15
  return `<defs>
  <clipPath id="pennant-gap">
    <path d="M0 0H400V398H0ZM252 91L265 87 267 79 299 79V101L263 97 258 96Z" clip-rule="evenodd" fill-rule="evenodd"/>
  </clipPath>
</defs>
<g clip-path="url(#pennant-gap)">
  <g transform="matrix(.281308 -.002194 .002194 .274843 -55.453714 -51.89072)">
    ${boat}
  </g>
</g>
${await detail('pennant-and-masts', (x, y) => (x > 213 && x < 222 && y > 66 && y < 111) ||
    (x > 302 && x < 310 && y > 60 && y <= 207) || (x > 250 && x < 303 && y > 79 && y < 104), { threshold: 104, dust: 4 })}
${await detail('water-and-scroll', (x, y) => y > 204 && !name(x, y))}
${await detail('name', name, { dust: 4 })}`
}

// Two fine rules sit just inside the scalloped edge. There are 350 points
// on the outer ring, with the same pitch right around the frame.
function rim() {
  const p = (r, t) => {
    const a = t * Math.PI * 2 / 350
    return [(900 + r * Math.cos(a)).toFixed(2), (897.36 + r * Math.sin(a)).toFixed(2)].join(' ')
  }
  const curves = Array.from({ length: 350 }, (_, i) =>
    'Q' + p(848.48, i + .5) + ' ' + p(857.1, i + 1)).join('')
  return `<g id="rim" fill="none" stroke="${black}">
  <path stroke-width="1.38" d="M${p(857.1, 0)}${curves}Z"/>
  <circle cx="900" cy="897.36" r="847.2" stroke-width="2.15"/>
  <circle cx="900" cy="897.36" r="837.13" stroke-width="2.16"/>
  <path stroke-width="3.59" stroke-dasharray="11.08 4.41" d="M344 1126.8A608.64 608.64 0 1 1 1442.6 1157"/>
</g>`
}

async function commemorative({ drawing }) {
  const { native } = drawing
  const layer = (id, density, options = {}) => contour(native, density,
    { id, fill: black, dust: 20, scale: 2, corner: 1.06, tolerance: .64, ...options })
  const etching = await layer('water-scroll-and-inscriptions', (r, g, b, x, y) => {
    if (joint(x, y) < 203.85 || y > 1510 || x < 268 || x > 1511 ||
      (y < 1186 && dash(x, y) > 605.8 && (x < 344 || x > 1434))) return 0
    return print(r, g, b)
  })
  const flourishes = await layer('ornaments', (r, g, b, x, y) =>
    y > 1510 && y < 1615 && ((x > 440 && x < 602) || (x > 1198 && x < 1345))
      ? print(r, g, b) : 0, { dust: 8 })
  const colour = (r, g, b) => (r - b) / 60
  const gold = await layer('anniversary-legend', colour, { fill: '#c79f50', dust: 90, corner: .83, tolerance: .79 })
  const shine = await layer('gold-highlights', (r, g, b) => Math.min(colour(r, g, b), (r - 186) / 41),
    { fill: '#dfc691', dust: 206, corner: 1.26, tolerance: 1.6 })
  const shade = await layer('gold-shadows', (r, g, b) => Math.min(colour(r, g, b), (197 - r) / 46),
    { fill: '#a48036', dust: 140, corner: 1.28, tolerance: 1.6 })
  return [rim(), await engraving(drawing, black), etching, flourishes, gold, shine, shade].join('\n')
}

export const moyie = {
  [society]: {
    notes: 'The anniversary print preserves the same steamship in finer detail. The pennant marked MOYIE, second mast, water, dates and folded ribbon follow the society’s brown emblem.',
    fidelityNote: 'The engraving is fitted to the smaller print. Fine railing strokes, wave hatching and the lettering on the pennant are approximate.',
    body: emblem
  },
  [anniversary]: {
    notes: 'The 125th anniversary design leaves out the pennant and one mast, adds National Historic Site under the ship’s name and encloses the engraving in an anniversary ring.',
    fidelityNote: 'The outlines follow the society’s 1,800-pixel file. Three flat inks approximate the gold shading. The thinnest hatching and the spacing of the scallops are approximate.',
    body: commemorative
  }
}
