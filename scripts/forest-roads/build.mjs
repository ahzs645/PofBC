// Regenerate the self-contained, outlined editions. Run from the project root.
import { readFileSync, writeFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import opentype from 'opentype.js'
import { studies } from '../../src/signs/forest-roads/records.js'
import { caution, dimensions, registerCsv } from '../../src/signs/forest-roads/signs.js'
import { faces } from './faces.mjs'

const load = path => {
  const { buffer, byteOffset, byteLength } = readFileSync(path)
  return opentype.parse(buffer.slice(byteOffset, byteOffset + byteLength))
}
const heros = ['regular', 'bold'].map(weight => load('src/fonts/stand-in/texgyreheros-' + weight + '.ttf'))
const condensed = load('node_modules/@fontsource/roboto-condensed/files/roboto-condensed-latin-700-normal.woff')
// The inscriptions are plain Latin. Skip contextual substitutions unsupported by opentype.js.
delete condensed.tables.gsub
const num = n => Number(n.toFixed(5))

function outline(svg) {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  const inherited = (t, attr) => t?.getAttribute?.(attr) || (t?.parentNode ? inherited(t.parentNode, attr) : '')
  for (const t of Array.from(doc.getElementsByTagName('text'))) {
    const text = t.textContent
    const font = inherited(t, 'font-family').includes('Helvetica') ? heros[+(inherited(t, 'font-weight') === '700')] : condensed
    const width = +t.getAttribute('textLength')
    const size = +t.getAttribute('font-size')
    const x = +t.getAttribute('x') - (inherited(t, 'text-anchor') === 'middle' ? width / 2 : 0)
    const scale = width / font.getAdvanceWidth(text, size)
    const path = doc.createElement('path')
    path.setAttribute('aria-label', text)
    path.setAttribute('transform', `translate(${x} ${t.getAttribute('y')}) scale(${num(scale)} 1)`)
    if (t.hasAttribute('fill')) path.setAttribute('fill', t.getAttribute('fill'))
    // Round before serializing. Near-integral coordinates otherwise reach the
    // OpenType writer in exponent notation and can produce an invalid contour.
    const glyphs = font.getPath(text, 0, 0, size)
    for (const c of glyphs.commands) for (const key of Object.keys(c)) {
      if (key !== 'type') c[key] = +c[key].toFixed(2)
    }
    const d = glyphs.toPathData({ decimalPlaces: 2, flipY: false })
    if (/NaN|Infinity/.test(d)) throw new Error('Invalid outline for ' + text)
    path.setAttribute('d', d)
    t.parentNode.replaceChild(path, t)
  }
  return new XMLSerializer().serializeToString(doc).replace(/^ +$/gm, '')
}

// Cyan squares have one-twelfth the width of the blank. The red line is
// the expected rule, the white or black divider belongs to the drawing.
function grid({ grid, x, y, w }) {
  if (!grid) return ''
  const square = w / 12
  const ticks = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i * 100)).join('')
  return `<g transform="translate(${x} ${y}) scale(${square / 100})" fill="none">
    <path d="${ticks(12, x => 'M' + x + ' 0v600')}${ticks(6, y => 'M0 ' + y + 'h1200')}" stroke="#19cce7" stroke-width="3.5"/>
    <path d="M0 ${grid[0] * 100}h1200" stroke="#f22e46" stroke-width="7" stroke-dasharray="22 12"/>
  </g>`
}

function elevation(site) {
  const { view: { w, h } } = dimensions(site)
  const drawing = site.boards.map(b => {
    const art = faces[site.id][b.id]()
    const scale = site.id === 'managed-forest' ? ' scale(' + b.w / 1200 + ')' : ''
    const bolts = b.bolts.map(({ x, y }) => `<circle cx="${x}" cy="${y}" r="12" fill="#c4c3b7" stroke="#484a43" stroke-width="2"/><circle cx="${x - 2}" cy="${y - 2}" r="5" fill="#efefe9"/>`)
    return `<g id="face-${b.id}" transform="translate(${b.x} ${b.y})${scale}">${art}</g>
      <g id="hardware-${b.id}">${bolts.join('')}</g>`
  })
  const supports = site.posts.map(p => {
    const x = p.x - p.width / 2
    const steel = p.material === 'steel'
    return `<rect x="${x}" y="${p.top}" width="${p.width}" height="${h - p.top}" fill="${steel ? '#999f9b' : '#866b53'}"/>
      <path d="M${x + p.width * 0.85} ${p.top}V${h}" stroke="${steel ? '#6f7876' : '#5c4732'}" stroke-width="${p.width * 0.3}"/>
      ${steel ? Array.from({ length: Math.floor((h - p.top) / 50) }, (_, i) => `<circle cx="${p.x}" cy="${p.top + 25 + i * 50}" r="6" fill="#434640"/>`).join('') : ''}`
  })
  const guides = site.boards.map(grid).join('')
  return outline(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
    <title>${site.title} · ${site.confidence}</title><desc>${caution} ${site.text}</desc>
    <g id="supports" data-role="supports">${supports.join('')}</g>
    ${drawing.join('\n')}
    ${guides ? '<g id="grid" display="none" pointer-events="none">' + guides + '</g>' : ''}
  </svg>`)
}
for (const site of studies) writeFileSync('src/signs/forest-roads/' + site.id + '.svg', elevation(site) + '\n')
writeFileSync('research/road-signs/forest-roads/BC-Forest-Sign-Register.csv', registerCsv().replaceAll('\r\n', '\n'))
