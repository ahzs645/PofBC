// Builds the Signs view's fire-danger rating signs from the B.C. Fire Danger 3D collection
// (artwork/signs/fire-danger, see its README). For each sign it writes, in src/signs/fire-danger/:
//
//   <id>.svg             the drawing: the face, then one copy of the danger marker for each rating,
//                        moved there as the sign's mechanism moves it (installations.js), only the
//                        documented rating's copy shown. Lantzville's water marker and fire-ban
//                        panel sit on its face and are drawn too. Each piece is a group named by
//                        `data-piece` (face, ban, water, marker) so the 3D view can take them apart;
//                        each marker copy says its rating in `data-at`.
//   <id>.ban.svg         a separate ban or closure board that stands outside the face (Golden Ears,
//                        Port Renfrew), for the 3D view only.
//   <id>.reference.webp  the collection's registered photograph, flattened to the drawing's frame.
//   records.json         what the panels and the 3D view need from the collection's catalogue, the
//                        boards' grounds (kept lit in a spotlight), and where each part was found: a part is every element the build named with
//                        `data-part`, and its box is measured in the browser, not typed.
//
// Ids are prefixed with the sign's id so that a page can hold several drawings. The package's
// interactive labels ("Set historical demonstration to …") and its state attributes are dropped.
// The fire-day notice (1938) is the existing forest-service/fire-day.svg and is not rebuilt here.
//
// Run: node scripts/build-fire-danger-signs.mjs (needs Playwright's Chromium).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { CONFIG_BY_ID, installationSpec, markerTransform } from '../src/signs/fire-danger/installations.js'

// Required rather than imported, so a globally installed Playwright is found too.
const { chromium } = createRequire(import.meta.url)('playwright')
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const data = (name) => JSON.parse(readFileSync(resolve(root, 'artwork/signs/fire-danger/data', name), 'utf8'))
const ART = data('vector-art.json')
const CATALOGUE = data('catalogue.json')
const OVERLAYS = data('overlays.json')
const out = resolve(root, 'src/signs/fire-danger')

// What each part of a sign is, in the package's own drawing: CSS selectors, or a box { x, y, w, h }
// that takes every shape lying wholly inside it (for a face drawn as one group, or lettering without
// ids). The marker's copies, and the ban and water pieces, are named by the build as well.
const PICKS = {
  'archival-five-class': {
    heading: ['#text1'],
    scale: ['[data-level]'],
    marker: [],
    station: ['#rect7', '#rect8', '#rect9', '#text13', '#text14'],
    emblem: ['[data-role="reconstructed-emblem"]']
  },
  'deer-lake-1960s': {
    heading: ['g[aria-label="FOREST FIRE HAZARD RATING"]'],
    scale: ['[data-level]'],
    marker: [],
    station: ['[data-role="station-panel"]']
  },
  'surrey-1962': {
    heading: [{ x: 150, y: 80, w: 700, h: 60 }],
    scale: ['[data-level]'],
    marker: [],
    hall: [{ x: 60, y: 300, w: 880, h: 150 }],
    message: [{ x: 60, y: 455, w: 880, h: 60 }],
    permits: [{ x: 60, y: 530, w: 880, h: 70 }]
  },
  'queen-charlotte-2008': {
    heading: ['#text13'],
    scale: ['[data-level]'],
    marker: [],
    district: ['[data-role="district-board"]'],
    emblem: ['[data-role="interpretive-forest-service-oval"]'],
    supports: ['[data-role="supports"]']
  },
  'lantzville-2010': {
    department: ['g[aria-label="Lantzville Fire Department"]'],
    heading: ['g[aria-label="Forest Fire Danger"]'],
    scale: ['[data-level]'],
    marker: [],
    ban: [],
    smoke: ['g[aria-label="Smoke Detectors Save Lives"]'],
    water: ['[data-role="water-panel"]']
  },
  'metro-vancouver-2016': {
    reserve: ['#rect6', '#g6', '#text7'],
    heading: ['#text8'],
    scale: ['#g19', '#g22'],
    bar: ['#rect8', '#g27'],
    marker: []
  },
  'bcfs-flame': {
    flame: ['[data-role="simplified-flame"]'],
    report: ['#text4', '#text5', '#text6', '#text7'],
    service: ['[data-role="reconstructed-emblem"]', '#text11'],
    heading: ['#text14'],
    scale: ['[data-level]'],
    marker: ['#rect18', '#line18', '#rect19', '#line19', '#rect20', '#line20', '#rect21', '#line21']
  },
  'bcfs-smokey': {
    mascot: ['[data-role="simplified-mascot"]'],
    message: ['#text36', '#text37', '#text38'],
    service: ['[data-role="reconstructed-emblem"]', '#text42'],
    report: ['#text43', '#text44', '#text45'],
    heading: ['#text46'],
    scale: ['[data-level]'],
    marker: ['#circle50', '#circle51', '#circle52', '#circle53']
  },
  'lake-cowichan-2019': {
    logos: ['[data-role="simplified-logo"]'],
    heading: ['#text15'],
    message: ['#text16'],
    report: ['#text17', '#text18'],
    scale: ['#text19', '[data-level]'],
    marker: ['#rect24', '#rect25', '#rect26', '#rect27', '#rect28']
  },
  'migration-2022': {
    emblem: [{ x: 30, y: 25, w: 200, h: 210 }],
    heading: [{ x: 225, y: 70, w: 720, h: 140 }],
    report: [{ x: 25, y: 225, w: 920, h: 130 }],
    scale: [{ x: -3, y: 370, w: 966, h: 353 }],
    marker: []
  },
  'firesmart-dial-2022': {
    heading: ['#text1'],
    scale: ['[data-level]'],
    marker: []
  },
  'kamloops-2023': {
    report: ['#text1', '#text2'],
    heading: ['#text3'],
    scale: ['[data-level]'],
    marker: ['#line7', '#line8']
  },
  'golden-ears-2024': {
    heading: ['#text1'],
    scale: ['[data-level]'],
    marker: ['#circle5', '#circle6', '#circle7', '#circle8']
  },
  'vernon-2025': {
    heading: ['#text2'],
    scale: ['[data-level]', '#text5', '#text6', '#text7', '#text8'],
    marker: ['#g20'],
    footer: ['#path9', '[data-role="simplified-vernon-fire-rescue-logo"]', '#text13', '[data-role="simplified-city-of-vernon-logo"]']
  }
}

// Bans and closures on the face are drawn; one that hangs or stands apart is the 3D view's alone.
const BAN_ON_FACE = new Set(['lantzville-2010'])

// The catalogue's own words, with its dashes made commas: the panels have none.
const words = (text) => (typeof text === 'string' ? text.replace(/\s+—\s+/g, ', ') : text)
const record = (entry) => Object.fromEntries(Object.entries({
  id: entry.id,
  title: entry.title,
  dateLabel: entry.dateLabel,
  dateKind: entry.dateKind,
  issuer: entry.issuer,
  sourceUrl: entry.sourceUrl,
  summary: entry.summary,
  limitations: [entry.limitations].flat(),
  confidence: entry.confidence,
  labels: entry.labels,
  defaultLevel: entry.defaultLevel,
  overlayNote: OVERLAYS[entry.id]?.note ?? null
}).map(([key, value]) => [key, Array.isArray(value) && key === 'limitations' ? value.map(words) : words(value)]))

// In the page: parse the pieces, name the parts, prefix the ids, compose and measure.
function compose ({ id, title, viewBox, picks, pieces, markers, banOnFace }) {
  const NS = 'http://www.w3.org/2000/svg'
  const [vx, vy, vw, vh] = viewBox
  const body = (text) => {
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
    if (doc.querySelector('parsererror')) throw new Error(`${id}: a piece does not parse`)
    return doc.documentElement
  }
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('viewBox', viewBox.join(' '))
  svg.setAttribute('width', vw)
  svg.setAttribute('height', vh)
  document.body.replaceChildren(svg)

  const group = (attrs, source) => {
    const g = document.createElementNS(NS, 'g')
    for (const [k, v] of Object.entries(attrs)) if (v != null) g.setAttribute(k, v)
    for (const child of [...source.childNodes]) g.appendChild(document.importNode(child, true))
    return g
  }
  // Every id in a piece gets the prefix, and every reference to one follows it.
  const prefix = (container, stem) => {
    const map = new Map()
    for (const el of container.querySelectorAll('[id]')) { map.set(el.id, `${stem}-${el.id}`); el.id = `${stem}-${el.id}` }
    for (const el of [container, ...container.querySelectorAll('*')]) {
      for (const attr of [...el.attributes]) {
        let value = attr.value.replace(/url\(#([^)]+)\)/g, (m, ref) => (map.has(ref) ? `url(#${map.get(ref)})` : m))
        if ((attr.name === 'href' || attr.name === 'xlink:href') && value.startsWith('#') && map.has(value.slice(1))) value = `#${map.get(value.slice(1))}`
        if (value !== attr.value) el.setAttribute(attr.name, value)
      }
    }
  }
  const tidy = (container) => {
    for (const el of [container, ...container.querySelectorAll('*')]) {
      for (const name of ['data-active', 'data-selected', 'data-requested-level', 'data-display-level', 'data-selected-level', 'data-indicates', 'data-indicator-level', 'data-ban-visible', 'data-water-stage', 'data-station-visible', 'tabindex']) el.removeAttribute(name)
      if (/^Set historical demonstration to /.test(el.getAttribute('aria-label') ?? '')) el.setAttribute('aria-label', el.getAttribute('aria-label').replace(/^Set historical demonstration to /, ''))
    }
  }
  const toRoot = (el) => svg.getScreenCTM().inverse().multiply(el.getScreenCTM())
  const boxOf = (el) => {
    let bb
    try { bb = el.getBBox() } catch { return null }
    if (!bb.width && !bb.height) return null
    const m = toRoot(el)
    const pts = [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m))
    const xs = pts.map((p) => p.x)
    const ys = pts.map((p) => p.y)
    return { x: Math.min(...xs), y: Math.min(...ys), x2: Math.max(...xs), y2: Math.max(...ys) }
  }
  const LEAVES = 'path, rect, circle, ellipse, line, polygon, polyline'

  // The face, its parts named in the package's own ids, then prefixed.
  const face = group({ id: `${id}-face`, 'data-piece': 'face' }, body(pieces.staticSvg))
  svg.appendChild(face)
  for (const [part, list] of Object.entries(picks)) {
    for (const pick of list) {
      const found = typeof pick === 'string'
        ? [...face.querySelectorAll(pick)]
        : [...face.querySelectorAll(LEAVES)].filter((el) => {
            if (el.closest('defs, clipPath, mask')) return false
            const b = boxOf(el)
            return b && b.x >= pick.x - 2 && b.y >= pick.y - 2 && b.x2 <= pick.x + pick.w + 2 && b.y2 <= pick.y + pick.h + 2
          })
      if (!found.length && list.length) throw new Error(`${id}/${part}: nothing matches ${JSON.stringify(pick)}`)
      for (const el of found) if (!el.hasAttribute('data-part')) el.setAttribute('data-part', part)
    }
  }
  // The boards' grounds stay lit when a part is spotlit, as paper does on a poster.
  const grounds = [...face.querySelectorAll(':scope > rect, :scope > g > rect')].filter((el) => {
    if (el.closest('[data-part]')) return false
    const b = boxOf(el)
    return b && (b.x2 - b.x) * (b.y2 - b.y) >= 0.2 * vw * vh
  })
  grounds.forEach((el, i) => { if (!el.id) el.id = `ground-${i}` })
  tidy(face)
  prefix(face, id)
  const keep = grounds.map((el) => el.id)

  if (pieces.banSvg && banOnFace) {
    const ban = group({ id: `${id}-ban`, 'data-piece': 'ban', 'data-part': 'ban' }, body(pieces.banSvg))
    tidy(ban)
    prefix(ban, `${id}-ban`)
    svg.appendChild(ban)
  }
  if (pieces.waterSvg) {
    const water = group({ id: `${id}-water`, 'data-piece': 'water', 'data-part': 'water' }, body(pieces.waterSvg))
    tidy(water)
    prefix(water, `${id}-water`)
    svg.appendChild(water)
  }
  const copies = markers.map(({ at, transform }) => {
    const pointer = body(pieces.pointerSvg)
    pointer.querySelectorAll('[data-role="station-panel"]').forEach((el) => el.remove())
    const copy = group({ id: `${id}-marker-${at}`, 'data-piece': 'marker', 'data-part': 'marker', 'data-at': at, transform: transform || null }, pointer)
    tidy(copy)
    prefix(copy, `${id}-marker-${at}`)
    svg.appendChild(copy)
    return copy
  })

  // Measure with every marker showing, so the marker's part is its whole travel.
  const parts = {}
  for (const part of Object.keys(picks)) {
    const boxes = [...svg.querySelectorAll(`[data-part="${part}"]`)].map(boxOf).filter(Boolean)
    if (!boxes.length) throw new Error(`${id}/${part}: nothing drawn`)
    const x = Math.max(vx, Math.min(...boxes.map((b) => b.x)))
    const y = Math.max(vy, Math.min(...boxes.map((b) => b.y)))
    const x2 = Math.min(vx + vw, Math.max(...boxes.map((b) => b.x2)))
    const y2 = Math.min(vy + vh, Math.max(...boxes.map((b) => b.y2)))
    const r = (n) => Math.round(n * 10) / 10
    parts[part] = { box: { x: r(x), y: r(y), w: r(x2 - x), h: r(y2 - y) } }
  }
  copies.forEach((copy, i) => { if (!markers[i].shown) copy.setAttribute('display', 'none') })

  const titleEl = document.createElementNS(NS, 'title')
  titleEl.textContent = title
  svg.insertBefore(titleEl, svg.firstChild)
  const markup = new XMLSerializer().serializeToString(svg)
  const ban = pieces.banSvg && !banOnFace
    ? (() => {
        const lone = document.createElementNS(NS, 'svg')
        lone.setAttribute('viewBox', viewBox.join(' '))
        const g = group({ id: `${id}-ban`, 'data-piece': 'ban' }, body(pieces.banSvg))
        lone.appendChild(g)
        svg.after(lone)
        tidy(g)
        prefix(g, `${id}-ban`)
        return new XMLSerializer().serializeToString(lone)
      })()
    : null
  return { markup, parts, ban, keep }
}

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent('<!doctype html><html><body style="margin:0"></body></html>')
const records = {}
for (const entry of CATALOGUE) {
  if (entry.id === 'fire-day-1938') continue
  const config = CONFIG_BY_ID[entry.id]
  const spec = installationSpec(config, entry)
  if (entry.labels[spec.reference]?.id !== entry.defaultLevel) throw new Error(`${entry.id}: the drawing's rating is not the catalogue's`)
  const viewBox = String(entry.viewBox).split(/[\s,]+/).map(Number)
  const markers = entry.labels.map(({ id: at }, i) => ({ at, transform: markerTransform(spec, i), shown: i === spec.reference }))
  const { markup, parts, ban, keep } = await page.evaluate(compose, {
    id: entry.id,
    title: `${entry.title}: a reconstruction from the B.C. Fire Danger 3D collection`,
    viewBox,
    picks: PICKS[entry.id],
    pieces: ART[entry.id],
    markers,
    banOnFace: BAN_ON_FACE.has(entry.id)
  })
  for (const banned of ['image', 'text', 'script', 'foreignObject', 'use']) {
    if (new RegExp(`<${banned}\\b`).test(markup)) throw new Error(`${entry.id}: has a <${banned}>`)
  }
  mkdirSync(out, { recursive: true })
  writeFileSync(resolve(out, `${entry.id}.svg`), `${markup}\n`)
  if (ban) writeFileSync(resolve(out, `${entry.id}.ban.svg`), `${ban}\n`)
  const overlay = OVERLAYS[entry.id]?.sourceData
  if (overlay) {
    const [, type, base64] = /^data:image\/(\w+);base64,(.*)$/.exec(overlay)
    if (type !== 'webp') throw new Error(`${entry.id}: the overlay is ${type}`)
    writeFileSync(resolve(out, `${entry.id}.reference.webp`), Buffer.from(base64, 'base64'))
  }
  records[entry.id] = { ...record(entry), viewBox, keep, parts }
  console.log(`${entry.id}: ${Math.round(markup.length / 1024)} KB, parts ${Object.keys(parts).join(', ')}; grounds ${keep.join(', ')}`)
}
await browser.close()
writeFileSync(resolve(out, 'records.json'), `${JSON.stringify(records, null, 1)}\n`)
