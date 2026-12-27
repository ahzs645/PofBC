// The guide uses the script twice on page 34. The website and report
// have separate renderings of the same landscape inside the name ring.
import positions from './taylor-letters.json' with { type: 'json' }
import { inscribe } from './type-on-curve.mjs'
import { layers, place } from './layers.mjs'
import { published } from './native.mjs'

function words(painted) {
  const fill = painted ? '#e3c373' : '#fcba27'
  const upper = inscribe('TAYLOR BC', positions[0], { id: 'town', type: 'tinos-400', fill }) +
    `<g fill="${fill}"><circle cx="230.6" cy="80.6" r="1.4"/><circle cx="250.2" cy="85.4" r="1.35"/></g>`
  const lower = inscribe('WHERE PEACE AND PROSPERITY MEET', positions[1],
    { id: 'motto', type: 'tinos-400', fill })
  return painted
    ? place(upper, [.24, 6.705, .709793, .670557]) + place(lower, [1.442, 7.628, .708512, .696283])
    : upper + lower
}

async function oval(painted) {
  // Remove the small type before fitting the landscape. Restrict this to the
  // black ring so the flowers overhanging it are preserved.
  const isolate = ({ data, info: { width } }) => {
    for (let p = 0; p < data.length; p += 4) {
      const u = p / 4 % width, v = Math.floor(p / 4 / width)
      const above = v < 100
      const x = !painted ? u : above ? (u - .24) / .709793 : (u - 1.442) / .708512
      const y = !painted ? v : above ? (v - 6.705) / .670557 : (v - 7.628) / .696283
      const edge = Math.hypot((x - 187.5) / 146.8, (y - 184) / 101)
      if (above ? y > 58 && y < 89 && x > 114 && x < 255 && edge > 1
        : y > 243 && x > 54 && x < 320 && edge > 1.009) {
        data[p] = 35
        data[p + 1] = 31
        data[p + 2] = 32
      }
    }
  }
  const inks = painted ? ['#201a18', '#356d43', '#578746', '#729640', '#8cb653', '#97c36f', '#b2ce80',
    '#c9d891', '#dbc991', '#a99664', '#6a552d', '#edef9b', '#faf6db', '#fffff6', '#72aac8',
    '#8ebcdb', '#aed2e0', '#d8ecf3', '#e5ad94', '#ee8b63', '#ecc965', '#699280', '#a9baa0']
    : ['#231f20', '#767566', '#967d51', '#baac80', '#7ca94c', '#b4d48c', '#8fb795', '#c8dfab',
      '#d5e9b2', '#f4f5d0', '#f3efb0', '#e3e29f', '#f7e373', '#d66963', '#f7ab79',
      '#72ad97', '#a8d5e4', '#c0e1ed', '#dbeaf2', '#f2f9ff', '#ffffff']
  const landscape = await layers(painted ? 'taylor-painted-oval-2024' : 'taylor-footer-oval', 'landscape',
    { inks, isolate, underlay: true, size: painted ? 790 : 1350,
      dust: painted ? 23 : 11, tolerance: painted ? .85 : .58 })
  return landscape + '\n' + words(painted)
}

function signature() {
  const ratio = 4 * 47.027 / 24.918
  const tx = 4 * (392.8883 - 308) - ratio * (320.3805 - 291.456)
  const ty = 4 * (413.6789 - 395) - ratio * (696.19183 - 694.278)
  const typeSize = 4 * 6.9073 / 3.6877
  const script = published('taylor-district-script-2015', 'visitor-campaign', {
    fit: [tx, ty, ratio, ratio], count: 101,
    colours: { '#231f20': '#ffffff', '#005eab': '#ffffff' },
    adapt(doc, paths) {
      const root = doc.documentElement
      const uses = Array.from(doc.getElementsByTagName('use')).filter(el => el.getAttribute('fill') === '#005eab')
      const table = new Map(uses.map(el => {
        const key = el.getAttribute('xlink:href').slice(1)
        return [key, doc.getElementById(key)]
      }))
      const title = uses.map(el => el.getAttribute('data-text')).join('')
      if (title !== 'DISTRICT OF') throw Error('Check title in Taylor ad')
      while (root.firstChild) root.removeChild(root.firstChild)
      const defs = doc.createElement('defs')
      for (const glyph of table.values()) defs.appendChild(glyph)
      root.appendChild(defs)
      for (const path of paths.slice(89)) root.appendChild(path)
      const type = doc.createElement('g')
      type.setAttribute('class', 'district')
      type.setAttribute('aria-label', title)
      type.setAttribute('transform', `translate(${(4 * 116.72171 - tx) / ratio} ${(4 * 34.82571 - ty) / ratio}) scale(${typeSize / ratio}) translate(-45.59619 -10.065697)`)
      for (const use of uses) type.appendChild(use)
      root.appendChild(type)
    },
  })
  return script
}

export const taylor = {
  'source-recovered-municipal-taylor-website-logo': {
    notes: 'The district’s larger website footer shows the outlined trees, flowers and Peace River valley. The travel guide uses a painted version of the scene.',
    fidelityNote: 'The lettering uses Tinos Regular fitted around the rim. The finest branches, hatch lines and reflections are approximate.',
    body: () => oval(false),
  },
  'taylor-visitor-landscape-and-script-2015': {
    notes: 'The script and DISTRICT OF use the native outlines from the second advertisement on page 34. The painted oval matches the larger impression in the district’s 2024 report.',
    fidelityNote: 'The flat drawing omits the aerial photograph and soft shadow. The guide’s white lettering and offset are retained. The trees and water are simplified and the oval lettering uses the website drawing.',
    async body() {
      return place(await oval(true), [18.629, 19.689, 1.01053, 1.00963]) + '\n' + signature()
    },
  },
}
