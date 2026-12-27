import { contour, decode } from '../contours.mjs'
import { place } from './layers.mjs'
import { held, published } from './native.mjs'

function coast() {
  const part = (name, from, end, fit) => published('rd-north-coast-stacked', name, {
    count: 50, select: i => i < 19 || (i >= from && i < end), grid: [900, 600], fit,
    adapt(doc, paths) {
      const empty = doc.getElementById('glyph-0-0')
      if (empty.getElementsByTagName('*').length) throw Error('Review North Coast glyph')
      const ref = doc.getElementsByTagName('use')[0]
      ref.parentNode.removeChild(ref)
      for (const [i, path] of paths.entries()) {
        if (i < 19) continue
        path.setAttribute('fill', ({ 19: '#a0ddff', 20: '#a0b74b', 22: '#446df6' })[i] ?? '#163d54')
      }
    },
  })
  return [
    part('coast', 19, 24, [-125.848, -10.947, .440913, .43855]),
    part('north-coast', 24, 34, [139.178, -211.121, .665761, .664815]),
    part('district', 34, 50, [139.21, -210.485, .665717, .66297]),
  ].join('\n')
}

function panels() {
  const tile = 'M0 10Q0 0 10 0H70.55Q80.55 0 80.55 10V88.3Q80.55 98.3 70.55 98.3H10Q0 98.3 0 88.3Z'
  return [
    ['apple', 30.5, 12.25, '#1e468b'], ['sail', 118.98, 12.25, '#0f6db7'],
    ['river', 30.5, 118.8, '#116c37'], ['grain', 118.98, 118.8, '#2ea749'],
  ].map(([id,x,y,fill]) => `<path id="${id}-field" fill="${fill}" transform="translate(${x} ${y})" d="${tile}"/>`).join('\n')
}

function wheat() {
  const stalk = `<path fill="#fff" d="M-.9 0Q-6 -6.7 0 -12.4Q6 -6.7 .9 0H.7V56.5H-.7V0Z"/>`
  const pair = '<path fill="#fff" d="M0 0C-6 1 -10 -1.6 -10 -8C-4.6 -8 -.2 -6.65 0 0C.2 -6.65 4.6 -8 10 -8C10 -1.6 6 1 0 0Z"/>'
  const stem = stalk + [0, 1, 2, 3].map(i => `<g transform="translate(0 ${4.25 + 8.35 * i})">${pair}</g>`).join('')
  return place(stem, [159, 144.65, .965, 1.07]) + place(stem, [140.65, 155.3, .745, .905]) +
    place(stem, [178.1, 151.7, .815, .96])
}

async function northOkanagan() {
  // The budget file supplies a wider copy of all four quadrants and the
  // same two lines of type. The slogan below them isn't on the website.
  const id = 'rdno-budget-wordmark-2026'
  const { bytes, sha } = held(id)
  const { native } = await decode(bytes, {})
  const line = (id, from, to) => contour(native, (r,g,b,x,y,a) =>
    x > 224 && y >= from && y < to ? a / 255 : 0,
  { id, fill: '#000000', corner: .72, tolerance: .76, scale: 4 })
  const sign = await contour(native, (r,g,b,x,y,a) =>
    x < 208 ? Math.max(0, Math.min((r - 66) / 185, (235 - b) / 213) * a / 255) : 0,
  { id: 'rays', fill: '#ffc80b', corner: .77, scale: 7 })
  const tree = '<path d="M0 0L-3.6 7L-2.6 6.65L-5.8 12.5L-4.15 11.8L-8.4 18L-5.6 17.6L-9 22L-6 21.8L-11.1 26.8L-6.2 26.35L-12.7 32H-1.4L-2.1 38.1H2.2L1.3 32H12.7L6.2 26.35L11.1 26.8L6 21.8L9 22L5.6 17.6L8.4 18L4.15 11.8L5.8 12.5L2.6 6.65L3.6 7Z"/>'
  const scene = `${panels()}
<g fill="#fff" id="orchard">
<path d="M70 43C93 34 106 62 86.9 81.8C79 90 78 81 69.5 84.2C50 87.3 33.3 31.7 65.8 41.7ZM61 67Q58.8 51.4 62.35 49.2Q65 46.55 62 46.55C55.9 46.8 54.05 54.9 56 62.65Z"/>
<path d="M69 40Q68 35 65.9 34.3L67.4 32.4Q70 33.2 72 40ZM72.4 36.4Q73 28.4 88.2 27.9Q89.9 39.9 74.3 38L85.3 31.1Q78.6 32.35 72.4 36.4Z"/>
</g>
<g id="sailboat" fill="#fff">
<path d="M138 30.7C143 30.6 139 24 150.7 28.4L152.2 26.8Q161.1 51 177.9 68.8L158.8 63L151 30Q146.7 32.8 144.4 30.6Z"/>
<path d="M149.3 35.2Q143.6 51 156.9 65.2Q142.6 58.9 140.7 65.1Q127.8 46 149.3 35.2ZM136.7 68C147.4 64.5 168 69 186 71.7L188 77C168 68 156.5 93.1 136.7 68Z"/>
<path d="M137 77.45C156 95.2 173.8 67.1 192.8 82.3L190.7 84.7C174.8 73 155.6 99.6 137 77.45Z"/>
</g>
<g fill="#fff" id="forest">
${place(tree, [54.4, 157.3, .985, .993])}
${place(tree, [64.6, 136.65, .56, .53])}
${place(tree, [89.1, 144.25, .89, .873])}
<path d="M54.9 204.3C101 184.9 37.2 164.1 80.4 152.4C54.5 170 94.5 167.2 86.5 205.4Q69 203.65 54.9 204.3Z"/>
</g>
<g id="wheat">${wheat()}</g>
${sign}
<circle fill="#fff" cx="117" cy="115.6" r="23.8"/>
<circle fill="#ffc80b" cx="117" cy="115.6" r="20.45"/>`
  return `<g data-source="${id}" data-sha256="${sha}">
${place(scene, [-12.987, -4.398, .495341, .494204])}
${place(await line('district', 24, 117) + await line('north-okanagan', 117, 207), [-13.026, -4.469, .495453, .494772])}
</g>`
}

const slrd = (id, select, fit) => published('source-vector-slrd-2016-horizontal-colour', id, {
  grid: [900, 130], count: 43, select, fit, colours: { '#005f9f': '#004c97', '#ffd15e': '#fed141' },
})
function stacked() {
  return [
    slrd('mountains', i => i < 10, [-11.29, -15.097, 2.108525, 2.109143]),
    slrd('name', i => i === 0 || i >= 10, [-296.679, 228.924, 1.011043, 1.012841]),
  ].join('\n')
}

function powellRiver() {
  const fill = '#771f1f'
  const portions = (name, select, fit, icon = false) => published('rd-qathet-website', name, {
    fit, grid: [900,226], count: 38, select,
    colours: {
      '#b50938': icon ? '#850e18' : fill, '#ed174e': '#cf2228', '#d91246': '#c02927',
      '#ffcf01': '#fcbc34', '#fdbd08': '#f9a12b', '#f88321': '#ef701d',
      '#f35434': '#e85324', '#f03342': '#e83625', '#ee1e4b': '#c4322c',
    },
    adapt(doc, paths) {
      const top = doc.documentElement
      if (!icon) {
        // Printed small capitals repeated in the line above. The lettering
        // uses solid fills and no clipping or inherited paint.
        const letters = paths.filter((_, i) => select(i))
        while (top.lastChild) top.removeChild(top.lastChild)
        for (const path of letters) top.appendChild(path)
        return
      }
      const gradient = doc.getElementById('e')
      const source = doc.getElementById('c')
      if (gradient.getAttribute('xlink:href') !== '#c') throw Error('Review qathet gradient')
      gradient.removeAttribute('xlink:href')
      gradient.setAttribute('gradientUnits', source.getAttribute('gradientUnits'))
      for (const node of Array.from(source.childNodes)) gradient.appendChild(node.cloneNode(true))
    },
  })
  const letters = [
    ['o', 20, -111.335, -76.323, .633472, .632419],
    ['e', 17, 26.347, -75.685, .631409, .628591],
    ['l', 23, -110.781, -75.897, .635709, .629974],
    ['last-l', 23, -86.53, -75.822, .630375, .62964],
    ['r', 16, 132.11, -76.297, .629474, .632135],
    ['i', 19, 84.445, -75.843, .617751, .629652],
    ['second-e', 17, 173.204, -75.774, .626863, .629073],
    ['last-r', 28, -88.835, -76.384, .626252, .632836],
  ]
  return [
    portions('setting-sun', i => i <= 15, [.244, .173, .495267, .496469], true),
    portions('regional-district', i => i >= 16 && i <= 31, [-37.864, -36.879, .630073, .631833]),
    ...letters.map(([name, index, ...fit]) => portions(name, i => i === index, fit)),
    `<g id="powell-river" fill="${fill}">
<path id="p" d="M124 22.15H134.25C150 22.15 144.15 39.7 133.4 38.8V38Q139.6 37.5 139.6 30C139.6 25 136.7 23.5 131.75 23.8V46.1Q131.75 50.3 136 50.3V51.15H124.45V50.3Q127.2 50.3 127.2 46V25.6Q127.2 23 124 23Z"/>
<path id="w" d="M178 26.4H187.5V27.15Q184.8 27.4 185.7 30L190.5 43L197 26.2H198L204.3 43.1L209.5 29.6Q210.4 27.15 207.3 27.15V26.4H215.4V27.15Q213.1 27.4 212.2 29.75L203 51.9H202.1L196.05 35.1L189.3 51.9H188.25L180.8 29.6Q180 27.35 178 27.15Z"/>
<path id="v" d="M334 26.4H344.2V27.15Q341 27.4 342.2 30L348.6 44.7L355.4 30Q356.4 27.35 353.6 27.15V26.4H362.35V27.15Q359.9 27.4 358.8 29.8L347.8 51.8H346.9L337.1 29.5Q335.9 27.25 334 27.15Z"/>
</g>`,
  ].join('\\n')
}

export const regional = {
  'rd-qathet-powell-river-2017': {
    notes: 'The older Powell River and later qathet signatures share the setting sun and the words REGIONAL DISTRICT. Eight letters recur on the first line.',
    fidelityNote: 'The graduated colours, P, W and V follow the earlier report. The other letters and the sun use the district’s published outlines.',
    body: powellRiver,
  },
  'rd-north-coast-website': {
    notes: 'The website sets the coastal scene to the left of the two lines of type. All three parts come from the district’s website launch notice.',
    fidelityNote: 'The four inks and proportions follow the horizontal signature. The coast, lettering and spaces within the symbol match the stacked artwork.',
    body: coast,
  },
  'rd-north-okanagan-website': {
    notes: 'The yellow sun covers the four panels. A larger printing in the district’s budget presentation clarifies the apple leaf, sails, winding river and ears of grain.',
    fidelityNote: 'The website uses the two lines of lettering without the slogan. The smaller branches, flame tips and grain shapes are approximate.',
    body: northOkanagan,
  },
  'rd-squamish-lillooet-stacked': {
    notes: 'The district’s 2016 colour label supplies the paths for both the landscape and the name.',
    fidelityNote: 'The landscape is larger above the name in the news release. The blue page rule below the signature stays in the print example.',
    body: stacked,
  },
}
