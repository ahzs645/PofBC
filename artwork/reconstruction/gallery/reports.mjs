import { contour } from '../contours.mjs'
import { published, reconstructed } from './native.mjs'

const grey = '#757472'
async function power({ drawing }) {
  const line = await contour(drawing.native, (r, g, b, x, y) => y > 189 ? (249 - r) / 242 : 0,
    { id: 'positive-energy', fill: '#049cbb', tolerance: .58, scale: 5 })
  return `<g id="columbia" fill="${grey}">
  <path d="M75 23H61.3A29.2 29.2 0 1 0 61.4 61H75.3A40 40 0 1 1 75 23Z"/>
  <circle cx="122.6" cy="42" r="34.7" fill="none" stroke="${grey}" stroke-width="10.9"/>
  <path d="M177 3H188V70H217V81H177ZM227 3H238V56C238 77 268 77 268 56V3H279V56C279 91 227 91 227 56Z"/>
  <path id="trees" fill="#89bd51" d="M307.9 21L313.8 3Q318 -4 322.3 3L328 21ZM306.5 25H329.6L335 42H301.5ZM300.5 46H336L341.3 63.3H295ZM357.9 21L363.4 3Q368 -4 372.1 3L378 21ZM356.6 25H379.3L385 42H351.3ZM350.3 46H385.9L391.4 63.3H345ZM293.9 67.6H392.4L396.6 81H290Z"/>
  <path d="M410 3H430C458 3 459 31 448 39C465 46 465 81 434 81H410ZM421 13.6V35.1H432C447 35 447 13.6 431 13.6ZM421 46V70.1H434C452 70.1 451 46 432 46ZM476 3H487V81H476ZM503 81L532.4 3H542.6L572 81H559.8L553 62H522L515 81ZM526.4 51H548.9L537.5 17.4Z"/>
</g>
<g id="power" fill="${grey}">
  <path d="M102 97H124C160 97 160 143 125 143H113V174H102ZM113 107.3V132.8H125C146 132.8 146 107.3 125 107.3Z"/>
  <circle cx="200.8" cy="135.2" r="34.8" fill="none" stroke="${grey}" stroke-width="10.9"/>
  <path id="waves" fill="#049cbb" d="M246 97H352.5L349.2 109C320 98 280 117.5 250.5 111.6ZM251.4 116Q276 118.7 297.6 113L291.3 132.8Q272 135 257 133.5ZM300.2 112.5Q330 106 348 113L343 129.6Q326 127 305.6 130ZM258.6 137.7Q273 139 290.3 137L284.6 156.7L264.5 157ZM307 134Q324 131 341.9 133.8L336.1 151.3Q324 150 312.5 152ZM265.8 161L283.3 160.6L278 175.8Q274 180.5 270.5 175.8ZM313.7 156Q323 154.6 334.9 155.5L328.6 175.8Q324.5 180 321.3 175.5Z"/>
  <path d="M366 97H407.4V107H377V130H407.4V140.4H377V164H407.4V174H366ZM425 97H449C485 97 486 144 454 145.3L476 174H461.9L436 140.4V174H425ZM436 107V136H449C471 136 469 107 448 107Z"/>
</g>` + line
}

async function board({ drawing }) {
  const symbol = published('lrb-symbol-site-2023', 'lrb', {
    grid: [426, 344], fit: [118.846, 411.378, .750046, .749408], count: 2,
    adapt(doc, paths) {
      const style = doc.getElementsByTagName('style')[0]
      style.parentNode.removeChild(style)
      paths.forEach((p, i) => {
        p.removeAttribute('class')
        p.setAttribute('fill', i ? '#00394f' : '#1a5a7d')
      })
    },
  })
  const line = (id, test) => contour(drawing.native, (r, g, b, x, y, a) => test(x, y) ? a / 255 : 0,
    { id, fill: '#00394f', scale: 2, dust: 8, tolerance: .6 })
  return [symbol, await line('initials', x => x > 430 && x < 980),
    await line('province', (x, y) => x > 980 && y < 542),
    await line('name', (x, y) => x > 980 && y > 542)].join('\n')
}

async function vch({ drawing }) {
  const line = (id, mask, n = 27, tol = .46) => contour(drawing.native,
    (r, g, b, x, y) => mask(x, y) ? (255 - r) / (255 - n) : 0,
    { id, fill: n === 27 ? '#1b1b1b' : '#919191', scale: 4, dust: 6, tolerance: tol })
  return [await line('vancouver-coastal', (x, y) => y < 46 && x < 428),
    await line('health', (x, y) => y < 149 && x < 580 && (y >= 46 || x >= 428), 145),
    await line('authority', (x, y) => y < 149 && x >= 580),
    await line('regions', (x, y) => y >= 149, 27, .33)].join('\n')
}

async function island({ drawing }) {
  const symbol = published('islands-trust-fund-2006', 'islands-trust', {
    grid: [500, 262], fit: [-6.199, -3.516, .81714, .82079], count: 35,
  })
  const text = await contour(drawing.native, (r, g, b, x, y) => y > 224 ? (252 - r) / 228 : 0,
    { id: 'legacy', fill: '#1d1d1b', scale: 5, tolerance: .4 })
  return symbol + text
}

async function rural({ drawing }) {
  const part = (name, fit, title) => published('rccbc-original-stacked', name, {
    grid: [780, 408], count: 73, fit, select: i => i <= 4 || (i < 32) === title,
  })
  const text = await contour(drawing.native, (r, g, b, x, y) => x > 316 && y > 83 ? (252 - r) / 249 : 0,
    { id: 'education', fill: '#05659b', scale: 5, tolerance: .47 })
  return [
    part('mountains', [-29.084, -17.564, .467727, .471437], false),
    part('coordination-centre', [266.457, -146.355, .61144, .611798], true), text,
  ].join('\n')
}

async function reverse({ drawing }, full) {
  const white = (name, test) => contour(drawing.native,
    (r, g, b, x, y, a) => test(x, y) ? a / 255 : 0, { id: name, fill: '#ffffff', scale: 3, dust: 6, tolerance: .45 })
  if (full) {
    return await white('mountains-and-river', (x, y) => y < 653) +
      await white('rural-health-services', (x, y) => y > 654 && y < 746) +
      await white('research-network', (x, y) => y > 746)
  }
  const symbol = reconstructed('redrawn-rhsrnbc-mountains-river-emblem', 'mountains', {
    grid: [479, 340], fit: [-3.566, -12.038, .871336, .87964], count: 4,
    select: i => i === 0, colours: { '#00365d': '#ffffff' },
  })
  return symbol + await white('sans-initials', (x, y) => y >= 177 && y < 244 && (x < 135 || x > 223))
}

export const reportMarks = {
  'cpc-2014-positive-energy-colour': {
    notes: 'The green M and blue W describe the trees and water. Each stripe follows the annual report cover, including the plus sign in POSITIVE ENERGY.',
    fidelityNote: 'The earlier Corporation signature has different letters and more waves. The curves and spacing here follow the 2014/15 printing.',
    body: power,
  },
  'vch-2002-serif-authority': {
    notes: 'Four groups preserve the black and grey lines of the report cover, including North Shore/Coast Garibaldi, Vancouver & Richmond.',
    fidelityNote: 'The shapes of the serifs, the small italic line and its punctuation follow the cover image. The typefaces are unconfirmed.',
    body: vch,
  },
  'lrb-lockup-2024': {
    notes: 'The two curved shapes are the Board’s published icon. Its website signature gives the two blue inks, LRB and the expanded name.',
    fidelityNote: 'The three groups of letters follow the large transparent PNG. The icon remains separately available as a native SVG.',
    body: board,
  },
  'islands-fund-tagline-2006': {
    notes: 'The Fund’s separate 35-path printed signature supplies the tree, hills and name. The second line reads Creating a legacy of special places.',
    fidelityNote: 'The small italic line follows the 399-pixel report image. Its letter spacing is approximate.',
    body: island,
  },
  'rccbc-original-education-tagline': {
    notes: 'The mountains, sun, initials, water and full name are the stacked signature’s outlines fitted separately to the compact horizontal printing.',
    fidelityNote: 'The italic line Enhancing Rural Health Through Education follows the small image on page 25 of the guide.',
    body: rural,
  },
  'rhsrnbc-mountains-river-emblem-reverse': {
    notes: 'The mountain and river use the gallery’s blue emblem in reverse. The white printing has sans serif initials, drawn here from the newsletter.',
    fidelityNote: 'The bend of the river and lower rule are approximate. Compare the lettering with the blue serif version.',
    body: ctx => reverse(ctx, false),
  },
  'rhsrnbc-mountains-river-reverse': {
    notes: 'The cover shows a wider bend in the river, a different centre peak and a two-line name. Each line is retained separately.',
    fidelityNote: 'The lettering and the meeting of the river with the lower rule follow the larger white printing.',
    body: ctx => reverse(ctx, true),
  },
}
