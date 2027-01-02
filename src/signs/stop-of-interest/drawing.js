import { CURRENT_MARK } from '../../assets/currentMark.js'
import { circle, rect, frame, dogwood, crest, mule } from './relief.js'
import { line, wrap, measure } from './type.js'
import { headings, isPanel, palette, size } from './design.js'

const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const matrix = ([x, y, sx, sy, angle = 0]) =>
  `translate(${x} ${y}) rotate(${angle}) scale(${sx} ${sy})`
const identity = [0, 0, 1, 1]

function provincialMarks (add, r, artwork) {
  const both = r.family === 'bc150'
  const shift = ['128', '153'].includes(r.key) ? 52 : 0
  const x = shift + (both ? 411 : 500)
  const colours = { mountains: '#223c52', knockout: '#fcf2cf', wordmark: '#f7e8bf', sun: '#ffc146' }
  const m = CURRENT_MARK.en
  const k = 84 / m.width
  m.shapes.forEach((shape, i) => add(shape.d, colours[shape.role], 22 + i * 0.14, 0.14, [x - 42, 768, k, k]))
  line(add, 'THE BEST PLACE ON EARTH', x - 66, 851, 132, 7.5, { font: 'credit', ink: '#f7e8bf', z: 22, h: 0.55 })
  if (!both) return
  if (!artwork) throw new Error('Missing published anniversary mark')
  let level = 0
  for (const [, colour, paths] of artwork.matchAll(/<g fill="(#[\da-f]+)">([\s\S]*?)<\/g>/gi)) {
    const fill = colour === '#004b8d' ? '#f3e7ca' : colour
    for (const [, d] of paths.matchAll(/<path d="([^"]+)"/g)) add(d, fill, 22 + level * 0.4, 0.4, [488 + shift, 772, 1.12, 1.12])
    level++
  }
  if (level !== 3) throw new Error('BC150 source changed. Review its path groups.')
}

function footer (add, r, ink, anniversary) {
  const credit = (s, x, y, width, cap = 20) =>
    line(add, s, x, y, width, cap, { font: 'credit', ink: ink.type, gap: 0.1, z: r.family === 'rectangle' ? 18 : 22, h: 2.6 })
  if (['unknown', 'obscured'].includes(r.family)) return
  if (r.family === 'rectangle') {
    if (r.key === '34') {
      credit('PROVINCE OF', 310, 642, 380, 16)
      credit('BRITISH     COLUMBIA', 265, 667, 470, 16)
    } else credit('PROVINCE OF BRITISH COLUMBIA', 100, 663, 800, 25)
    credit(r.face, 409, 696, 182, 23)
  } else if (['bc150', 'sunrise'].includes(r.family)) {
    provincialMarks(add, r, anniversary)
  } else {
    const dept = r.family === 'department'
    if (r.family !== 'dogwood' || r.key === '90') {
      credit(dept ? 'DEPARTMENT   OF' : 'PROVINCE   OF', 284, 771, 432, 23)
      credit(dept ? 'RECREATION' : 'BRITISH', 169, 809, 225)
      credit(dept ? '&' : 'COLUMBIA', dept ? 465 : 582, 809, dept ? 70 : 218)
      if (dept) credit('CONSERVATION', 562, 809, 275)
    }
    if (r.face) {
      credit(r.face.slice(0, 2), 353, 856, 84, 26)
      credit(r.face.slice(2), 563, 856, 84, 26)
    }
    if (r.key !== '74') dogwood(add, 500, dept ? 855 : 839, dept ? 0.92 : 1.08, 22, false, ['3', '4'].includes(r.key))
  }
}

function textBlock (add, rows, x, top, width, height, ink, z, opts = {}) {
  const leading = height / rows.length
  const cap = Math.min(leading * (opts.panel ? 0.67 : 0.71), opts.max || 39)
  const font = opts.panel || opts.book ? 'title' : 'cast'
  const gap = opts.panel ? 0.015 : opts.book ? 0.025 : 0.063
  const typical = rows.map(s => measure(s, font, cap, gap * cap)).sort((a, b) => a - b)[Math.floor(rows.length / 2)]
  rows.forEach((s, i) => {
    const short = measure(s, font, cap, gap * cap) < 0.83 * typical
    line(add, s, x, top + cap + i * leading, width, cap, {
      font, align: opts.panel ? 'centre' : 'left', justify: !short && !opts.panel,
      stretch: opts.panel ? Math.min(1, width / typical) : width / typical, gap,
      ink, z, h: opts.panel ? 0.7 : 3.4
    })
  })
}

// Position the surviving type around the known image windows. The unfilled
// spaces locate the missing inserts without substituting a different photograph.
function panelCopy (add, r, ink) {
  if (!r.text) return
  const body = (s, n, x, y, w, h) => textBlock(add, wrap(s, n, 'title', 0.015), x, y, w, h, ink.type, 48, { panel: true })
  const inset = (x, y, w, h) => {
    add(rect(x, y, w, h), '#b7c6b3', 48, 0.7)
    add(rect(x + 3, y + 3, w - 6, h - 6), '#306961', 48.7, 0.5)
  }
  const k = r.key
  if (['139', '144', '149', '148', '133'].includes(k)) {
    const atTop = ['133', '148'].includes(k)
    const words = r.text.split(' ')
    const split = Math.ceil(words.length / 2)
    for (let i = 0; i < 2; i++) {
      const col = i ? words.slice(split) : words.slice(0, split)
      const cut = Math.round(col.length * (atTop ? 0.45 : 0.74))
      body(col.slice(0, cut).join(' '), atTop ? 11 : 12, atTop ? 190 + 448 * i : 190 + 327 * i, 644, atTop ? 171 : 291, 342)
      body(col.slice(cut).join(' '), 7, atTop ? 190 + 327 * i : 190 + 486 * i, 999, atTop ? 291 : 133, 203)
    }
    if (atTop) inset(382, 646, 236, 309)
    else inset(344, 1001, 312, 195)
  } else if (k === '136') {
    const [top, text] = r.text.split('\n')
    body(top, 2, 197, 652, 606, 88)
    body(text, 21, 176, 773, 648, 474)
  } else {
    const count = ['38', '132', '134', '146'].includes(k) ? 2 : k === '150' ? 3 : 1
    const rows = k === '150' ? 17 : 13
    body(r.text, rows, 192, 648, 616, k === '150' ? 420 : 356)
    const w = count === 1 ? 336 : count === 2 ? 239 : 161
    for (let i = 0; i < count; i++) inset(500 + (i - count / 2) * (w + 29) + 14.5, k === '150' ? 1101 : 1030, w, k === '150' ? 159 : 167)
  }
  const credit = { 132: 'FORT STEELE HERITAGE TOWN', 133: 'VISITOR INFORMATION CENTRE', 135: 'VISITOR INFORMATION CENTRE', 139: 'GREENWOOD MUSEUM', 140: 'BOUNDARY MUSEUM', 142: 'GREENWOOD MUSEUM', 144: 'KETTLE RIVER MUSEUM', 145: 'KETTLE RIVER MUSEUM', 148: 'SOUTH SIMILKAMEEN MUSEUM', 149: 'OSOYOOS MUSEUM' }[k]
  if (credit) line(add, credit, 210, 1279, 580, 14, { font: 'title', gap: 0.12, ink: ink.type, z: 48, h: 0.7 })
}

function copyRows (r) {
  if (!r.text) return []
  if (r.wordsPerLine) {
    const words = r.text.split(' ')
    const rows = r.wordsPerLine.map(n => words.splice(0, n).join(' '))
    if (words.length || rows.includes('')) throw new Error('Review breaks for ' + r.key)
    return rows
  }
  const lines = Math.max(8, Math.min(14, Math.round(Math.sqrt(r.text.length / 2.93))))
  return wrap(r.text, lines)
}

export function draw (r, anniversary) {
  const { w, h, scale } = size(r)
  const colours = palette(r)
  const panel = isPanel(r)
  const square = r.family === 'rectangle'
  const book = ['sunrise', 'bc150'].includes(r.family)
  const key = r.key
  const sections = []
  const section = (id, label, x, y, width, height, spread) => {
    const pieces = []
    sections.push({ id, label, box: { x, y, w: width, h: height }, pieces, spread })
    return (d, fill, z, rise, at = identity) => pieces.push({ d, fill, z, rise, at })
  }
  frame(section('blank', 'Profile and rim', 0, 0, w, h, 0), panel ? 'panel' : r.family, colours)
  if (panel && r.family !== 'unknown') {
    const add = section('crest', 'Provincial relief', 144, 25, 712, 301, 0.12)
    crest(add)
    line(add, 'BRITISH COLUMBIA', 115, 316, 770, 54, { font: 'title', ink: '#5e6660', z: 39, h: 6 })
    dogwood(section('footer', 'Cast dogwood', 382, 1420, 236, 206, 0.12), 500, 1512, 1.69, 31, true)
  }
  const titles = headings[key] ?? [book ? r.title : r.title.toUpperCase()]
  const titleEnd = panel ? 508 : square ? 116 : titles.length === 1 ? 123 : titles.length === 2 ? 167 : 198
  const titleStart = panel ? 363 : 44
  const title = section('name', 'Name and lettering', 100, titleStart, 800, titleEnd - titleStart, 0.18)
  const pitch = (titleEnd - titleStart) / titles.length
  const z = square ? 18 : panel ? 48 : 22
  if (key === '102') {
    for (const x of [437, 489, 541]) title(rect(x, 45, 22, 67), colours.type, z, 4)
  } else titles.forEach((s, i) => {
    const han = key === '47' && i === 1
    const special = key === '37'
    const cap = special ? 45 : han ? 39 : panel ? (i ? 25 : 34) : Math.min(50, pitch * 0.76)
    const width = special ? 666 : panel ? 654 : 766
    line(title, s, (1000 - width) / 2, titleStart + pitch * (i + 0.5) + cap / 2, width, cap, {
      font: special ? 'heading' : han ? 'han' : book || panel ? 'title' : 'cast',
      gap: han ? 0.4 : special ? 0.125 : book ? 0.025 : 0.083, stretch: special ? 1.3 : 1,
      justify: special, ink: colours.type, z, h: panel ? 1.2 : 4.5
    })
  })
  if (key === '106') mule(section('insert', 'Pack mule', 360, 121, 280, 74, 0.15))
  const start = panel ? 589 : square ? 132 : key === '106' ? 210 : titleEnd + 14
  const bottom = panel ? 1347 : square ? 609 : 714
  const width = square ? 866 : panel ? 746 : 798
  const add = section('inscription', 'Inscription', (1000 - width) / 2, start, width, bottom - start, 0.24)
  if (panel) panelCopy(add, r, colours)
  else if (r.text) textBlock(add, copyRows(r), (1000 - width) / 2, start, width, bottom - start, colours.type, z, { book })
  if (!r.text) sections.pop()
  if (!panel && !['unknown', 'obscured'].includes(r.family)) {
    footer(section('footer', 'Credit and device', 98, square ? 615 : 732, 804, square ? 94 : 189, 0.16), r, colours, anniversary)
  }
  if (!square && !panel && !['unknown', 'obscured'].includes(r.family) && !['3', '4', '17'].includes(key)) {
    const addBolt = section('fasteners', 'Corner fittings', 82, 25, 836, 705, 0.32)
    for (const x of [106, 894]) for (const y of [46, 718]) {
      addBolt(circle(x, y, 9.2), '#5f695c', 22, 2)
      addBolt(circle(x, y, 7.8), '#e0dcba', 24, 2)
      addBolt('M-6 0L-3 -5H3L6 0L3 5H-3Z', '#a19f88', 26, 5, [x, y, 1, 1])
      addBolt(circle(x, y, 3.3), '#e3dfc5', 31, 0.8)
    }
    sections.at(-1).boxes = [106, 894].flatMap(x => [46, 718].map(y => ({ x: x - 17, y: y - 17, w: 34, h: 34 })))
  }
  return { w, h, scale, sections }
}

export function asSvg (record, drawing) {
  const { w, h, sections } = drawing
  const groups = sections.map(({ id, pieces }) => {
    const paths = pieces.map(({ d, fill, at }) =>
      `<path fill="${fill}" transform="${matrix(at)}" d="${d}"/>`).join('')
    return `<g id="plaque-${id}">${paths}</g>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><title>${esc(record.title)} · reconstruction</title>${groups.join('')}</svg>`
}
