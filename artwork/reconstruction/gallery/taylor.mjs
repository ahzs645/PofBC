// The guide uses the script twice on page 34. Keep the small website
// illustration and its separately fitted type as one editable master.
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
  return place(upper + lower, [0, 0, 201 / 361, 173 / 312])
}

async function oval(painted) {
  // Remove the small type before fitting the landscape. Restrict this to the
  // black ring so the flowers overhanging it are preserved.
  const isolate = ({ data, info: { width } }) => {
    for (let p = 0; p < data.length; p += 4) {
      const u = p / 4 % width, v = Math.floor(p / 4 / width)
      const x = u * 361 / width, y = v * 312 / 173
      const above = y < 100
      const edge = Math.hypot((x - 187.5) / 146.8, (y - 184) / 101)
      if (above ? y > 58 && y < 89 && x > 114 && x < 255 && edge > 1
        : y > 243 && x > 54 && x < 320 && edge > 1.009) {
        data[p] = 35
        data[p + 1] = 31
        data[p + 2] = 32
      }
    }
  }
  const inks = ['#231f20', '#767566', '#967d51', '#baac80', '#7ca94c', '#b4d48c', '#8fb795', '#c8dfab',
      '#d5e9b2', '#f4f5d0', '#f3efb0', '#e3e29f', '#f7e373', '#d66963', '#f7ab79',
      '#72ad97', '#a8d5e4', '#c0e1ed', '#dbeaf2', '#f2f9ff', '#ffffff']
  const landscape = await layers('source-recovered-municipal-taylor-website-logo', 'landscape',
    { inks, isolate, underlay: true, size: 1210, dust: 10, tolerance: .57 })
  return landscape + '\n' + words(painted)
}

function signature() {
  const ratio = 4 * 47.027 / 24.918
  const tx = 4 * (392.8883 - 308) - ratio * (320.3805 - 291.456)
  const ty = 4 * (413.6789 - 395) - ratio * (696.19183 - 694.278)
  const typeSize = 4 * 6.9073 / 3.6877
  const script = published('taylor-district-script-2015', 'visitor-campaign', {
    fit: [tx, ty, ratio, ratio], count: 101,
    colours: { '#231f20': '#ffffff', '#005eab': '#ffffff', '#0733a1': '#1c448d' },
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
    notes: 'The district’s website shows the outlined trees, flowers and Peace River valley. The travel guide uses a painted version of the scene.',
    fidelityNote: 'The lettering uses Tinos Regular fitted around the rim. The finest branches, hatch lines and reflections are approximate.',
    body: () => oval(false),
  },
  'taylor-visitor-landscape-and-script-2015': {
    notes: 'The script and DISTRICT OF use the native outlines from the second advertisement on page 34. The painted oval is approximated with the district’s website illustration.',
    fidelityNote: 'The flat drawing omits the aerial photograph and soft shadow. The white lettering, offset and blue script follow the guide. The crop clips the treetops and the tail of the y. Both are completed from the related artwork. The tree canopies, reflections and oval type remain approximate.',
    extraHeight: 56,
    async body() {
      return place(await oval(true), [84.5, 8, .958, .984]) + '\n' +
        place(signature(), [70.6875, 2.859375, .750413, .75071])
    },
  },
}
