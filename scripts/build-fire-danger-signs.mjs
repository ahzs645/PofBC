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
import { MERGED_INTO } from '../src/signs/fire-danger/merged.js'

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
  // Drawn on the Deer Lake board's drawing (rangerStation, below), so named in its ids.
  'archival-five-class': {
    heading: ['g[aria-label="FOREST FIRE HAZARD RATING"]'],
    scale: ['[data-level]'],
    marker: [],
    emblem: ['[data-role="reconstructed-emblem"]'],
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
    mascot: ['[data-role="smokey-line-drawing"]'],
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

// ── Where PofBC departs from the collection ────────────────────────────────────────────────────
//
// The Deer Lake photograph (1960s) and the BC Archives one (I-19233) show the same ranger-station
// board. They are one sign here (MERGED_INTO, in merged.js): the BC Archives entry, in its colours
// and with its five classes (NIL to EXTREME), drawn on the Deer Lake drawing, whose geometry,
// condensed lettering, raised RANGER STATION and frame are the more fully reconstructed. Deer Lake's
// own entry is not built. See rangerStation() below.
//
// Some marks are swapped for artwork PofBC holds elsewhere (ADAPTATIONS): the Forest Service tree
// oval of Departmental Logos, outlined by scripts/build-forest-service-tree-oval.mjs; its
// yellow-sky oval, on the ranger-station board; and Metro Vancouver's 2011 symbol and wordmark from
// the gallery, as extracted from its brand book.
const TREE_OVAL = readFileSync(resolve(root, 'artwork/signs/adaptations/forest-service-tree-oval.svg'), 'utf8')
// The yellow-sky oval as Departmental Logos shows it, in its own colours, without its title, its
// description or the editor's layer names.
const YELLOW_SKY = readFileSync(resolve(root, 'src/internal/forest-service-yellow-sky.svg'), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '')
  .replace(/<title[^>]*>[\s\S]*?<\/title>|<desc[^>]*>[\s\S]*?<\/desc>/g, '')
  .replace(/ (xmlns:)?inkscape(:\w+)?="[^"]*"/g, '')
// Smokey Bear, from the supplied vector reconstruction of a signed line drawing
// (artwork/signs/adaptations/smokey): all paths, no images or fonts.
const SMOKEY = readFileSync(resolve(root, 'artwork/signs/adaptations/smokey/smokey-reconstructed.svg'), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '')
  .replace(/<title[^>]*>[\s\S]*?<\/title>|<desc[^>]*>[\s\S]*?<\/desc>/g, '')
  .replace(/ (xmlns:)?inkscape(:\w+)?="[^"]*"/g, '')
const METRO_2011 = readFileSync(resolve(root, 'public/identity-regional-districts/metro-vancouver/metro-2011.svg'), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '')
  .replace(/id="clip-/g, 'id="mv-clip-').replace(/url\(#clip-/g, 'url(#mv-clip-')

/** An SVG path's contours in absolute M, L, C, Q and Z commands (no arcs). */
function absoluteContours (d) {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g)
  const contours = []
  let x = 0, y = 0, sx = 0, sy = 0, cmd = null, i = 0, current = null
  const num = () => Number(tokens[i++])
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++]
    const rel = cmd === cmd.toLowerCase()
    const C = cmd.toUpperCase()
    if (C === 'Z') { current.push(['Z']); x = sx; y = sy; continue }
    if (C === 'M') {
      x = num() + (rel ? x : 0); y = num() + (rel ? y : 0); sx = x; sy = y
      current = [['M', x, y]]; contours.push(current); cmd = rel ? 'l' : 'L'; continue
    }
    if (C === 'H') { x = num() + (rel ? x : 0); current.push(['L', x, y]); continue }
    if (C === 'V') { y = num() + (rel ? y : 0); current.push(['L', x, y]); continue }
    const n = { L: 1, Q: 2, C: 3 }[C]
    if (!n) throw new Error(`path command ${cmd} is not handled`)
    const pts = []
    for (let k = 0; k < n; k++) pts.push(num() + (rel ? x : 0), num() + (rel ? y : 0))
    ;[x, y] = pts.slice(-2)
    current.push([C, ...pts])
  }
  return contours
}
const boxOfContour = (c) => {
  const xs = c.flatMap(([, ...v]) => v.filter((_, j) => j % 2 === 0))
  const ys = c.flatMap(([, ...v]) => v.filter((_, j) => j % 2 === 1))
  return { x: Math.min(...xs), y: Math.min(...ys), x2: Math.max(...xs), y2: Math.max(...ys) }
}
const unionBox = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), x2: Math.max(a.x2, b.x2), y2: Math.max(a.y2, b.y2) })

// The Smokey sign's service line without the points after B and C, as its photograph reads it: its
// own outlined letters (#text42, one path of 24 contours: B in three, the points, C, then Forest
// Service), the two points removed and what follows each moved left by the room it took, so the
// spacing is the face's own. Then set to the photographed line's box: its left end and cap height
// (measured on the flattened photograph, x 586.4 to 867.6, caps 299.1 to 329.3).
const SMOKEY_SERVICE = (() => {
  const d = /<path\b[^>]*\bd="([^"]*)"[^>]*\bid="text42"/.exec(ART['bcfs-smokey'].staticSvg)?.[1]
  if (!d) throw new Error('bcfs-smokey: no service lettering (#text42)')
  const contours = absoluteContours(d)
  if (contours.length !== 24) throw new Error(`bcfs-smokey: #text42 has ${contours.length} contours, not 24`)
  const boxes = contours.map(boxOfContour)
  const [B, point1, C, point2] = [[0, 1, 2], [3], [4], [5]].map((i) => i.map((k) => boxes[k]).reduce(unionBox))
  // A point's room: from the end of what precedes it to the start of what follows, less the gap
  // the face leaves between those two letters without a point between them (the next gap along).
  const room1 = C.x - B.x2 - (C.x - point1.x2)
  const room2 = boxes[6].x - C.x2 - (boxes[6].x - point2.x2)
  const kept = contours.map((c, i) => [c, i < 3 ? 0 : i === 4 ? -room1 : i >= 6 ? -(room1 + room2) : null])
    .filter(([, dx]) => dx !== null)
  const moved = kept.map(([c, dx]) => c.map(([cmd, ...xy]) => [cmd, ...xy.map((v, j) => (j % 2 ? v : v + dx))]))
  const box = moved.map((c) => boxOfContour(c)).reduce(unionBox)
  // Its cap height and both ends: the photographed line is about 3% narrower for its height.
  const k = (329.3 - 299.1) / (box.y2 - box.y)
  const kx = (867.6 - 586.4) / (box.x2 - box.x)
  const at = (x, y) => [586.4 + (x - box.x) * kx, 299.1 + (y - box.y) * k]
  const path = moved.map((c) => c.map(([cmd, ...xy]) => cmd + (xy.length ? ' ' + xy.reduce((out, v, j) => j % 2 ? [...out, ...at(xy[j - 1], v)] : out, []).map((v) => Math.round(v * 1000) / 1000).join(' ') : '')).join(' ')).join(' ')
  return `<svg xmlns="http://www.w3.org/2000/svg"><path d="${path}" fill="#191b1a" aria-label="BC Forest Service"/></svg>`
})()

/** The tree oval in one sign's colours: its paper, the field in its inner ring, the flecks in the
 *  tree, the ink of its rings, separators and lettering, and the ink of its tree and landscape. */
const treeOval = ({ paper, field, fleck, ink, scene = ink }) => TREE_OVAL.replace(/<(?:path|g)\b[^>]*data-tone[^>]*>/g, (tag) => {
  const colour = { paper, field, fleck, ink, scene }[/data-tone="(\w+)"/.exec(tag)?.[1]]
  return colour == null ? tag : tag.replace(/ (fill|stroke)="(?!none)[^"]*"/g, ` $1="${colour}"`)
})

// Each adaptation puts new artwork where the collection drew something: `svg`, cut to the shapes
// lying wholly inside `pick` (its own units) if given, recoloured by `recolour`, is fitted into the
// box of `fit` (the face's own selector), centred, by height (`by: 'height'`) or to fit within it,
// then optionally scaled about that box's centre and moved (`adjust: { scale, dx, dy }`, face units),
// and takes the place of `replace`, keeping its id and data-role so the parts still find it.
const ADAPTATIONS = {
  'archival-five-class': [{
    replace: '[data-role="reconstructed-emblem"]',
    fit: '[data-role="reconstructed-emblem"]',
    by: 'height',
    // The station board's oval: the yellow-sky oval of Departmental Logos in the board's colours, as
    // the BC Archives photograph shows it: one green ink (the palette's emblem, read from the
    // photographed lettering) on the station board's pale ground. Its sky, olive band, snow, rock and
    // lake take the ground; its rings, lettering, tree and foreground take the ink. Fitted to the old
    // emblem's height, then moved and scaled to where the photograph's oval lies (edge correlation
    // over scale and shift, 2× the flattened photograph).
    svg: YELLOW_SKY,
    adjust: { scale: 0.94, dx: -12.5, dy: -22.5 },
    recolour: {
      ...Object.fromEntries(['#30312d', '#303833', '#203f34', '#659451', '#6e9c51'].map((c) => [c, '#43896a'])),
      ...Object.fromEntries(['#e6dfc9', '#cecf8f', '#f2df83', '#f7f1de', '#c6c8b8', '#899486', '#cbd7c7', '#a9c39a'].map((c) => [c, '#e5e7d5']))
    }
  }],
  'queen-charlotte-2008': [{
    replace: '[data-role="interpretive-forest-service-oval"]',
    fit: '[data-role="interpretive-forest-service-oval"]',
    by: 'height',
    // The photographed oval: light lettering and rings on the board's dark paint, a light field, a dark tree.
    // Moved and scaled to where the photograph's oval lies (scripts/measure-fire-danger-overlap.py).
    svg: TREE_OVAL,
    adjust: { scale: 1.02, dx: 6, dy: -2.5 },
    tones: { paper: '#292929', field: '#e4e4e4', fleck: '#e4e4e4', ink: '#ececec', scene: '#232323' }
  }],
  'bcfs-flame': [{
    replace: '[data-role="reconstructed-emblem"]',
    fit: '[data-role="reconstructed-emblem"]',
    by: 'height',
    // One dark ink on the red header, as in the photograph; the paper is the header's own red.
    svg: TREE_OVAL,
    tones: { paper: 'none', field: 'none', fleck: 'none', ink: '#1c2219', scene: '#1c2219' }
  }],
  'bcfs-smokey': [{
    // The photograph reads BC Forest Service, not B.C. (SMOKEY_SERVICE), already in face units.
    replace: '#text42',
    svg: SMOKEY_SERVICE,
    place: [1, 0, 0]
  }, {
    replace: '[data-role="simplified-mascot"]',
    svg: SMOKEY,
    // The bear alone: the photograph shows no tree, plants or ground beside him, and the board's
    // lower edge crops him at the trousers, so the feet, the signature and the date fall below it.
    drop: ['#forest-background', '#foreground-plants', '#fallen-wood', '#ground', '#signature', '#remaining-ink'],
    // One scale for the whole figure, set by the photograph's raised paw (its top at y 52, its left
    // at x 42) and its span to the shovel's blade. The flattened photograph is squeezed a little
    // upright (it would give 0.69 down, 0.77 across), so the scale is between, not a stretch.
    // The photograph shows the trousers painted blue (#304670, the median of its trouser pixels);
    // the drawing is line only, so a flat blue is laid under it. Its outline follows the drawing's
    // own ink: the trousers' outer edges, measured row by row from the trousers layer, and the
    // belt strap's lower edge, read from the drawing, so the waistband and its loops are blue too
    // and the buckle's cut-out letters are not. Below y 716 the board's edge cuts it.
    underlay: [{
      name: 'trousers-paint',
      fill: '#304670',
      d: 'M204 605 L278 605 L319 606 L319 620 L401 620 L404 617 L429 620 L461 631 L458 660 L459 680 L461 700 L462 715 L463 730 L464 760 L207 760 L207 740 L212 720 L206 700 L205 680 L204 660 L203 645 Z'
    }],
    place: [0.73, -54, 23],
    clip: [0, 0, 1100, 546],
    recolour: { '#000': '#26282a' },
    role: 'smokey-line-drawing'
  }],
  'metro-vancouver-2016': [{
    replace: '#g6 > circle, #g6 > path:not([aria-label])',
    fit: '#g6 > circle',
    svg: METRO_2011,
    pick: { x: 8, y: 4.5, w: 25, h: 25.5 },
    role: 'metro-vancouver-symbol'
  }, {
    replace: '#g6 > path[aria-label="metrovancouver"]',
    fit: '#g6 > path[aria-label="metrovancouver"]',
    by: 'height',
    svg: METRO_2011,
    pick: { x: 35, y: 6, w: 121, h: 12.5 },
    // The wordmark reversed out of the band, as the photograph shows it: white for the brand blue.
    recolour: { 'rgb(0%, 33.332825%, 72.157288%)': '#ffffff' },
    role: 'metro-vancouver-wordmark'
  }]
}
for (const list of Object.values(ADAPTATIONS)) for (const a of list) if (a.tones) a.svg = treeOval(a.tones)

// The ranger-station board's colours, from the BC Archives drawing: its cream rating board and
// light-green station board, dark-green lettering, green oval and orange pointer. The raised
// letters' shadow is a darker tone of the board, as Deer Lake's grey shadow is of its grey board.
const RANGER_STATION = {
  from: 'deer-lake-1960s',
  board: '#eeead7',
  boardEdge: '#bfc7ae',
  line: '#f6f0db',
  heading: '#075d4c',
  label: '#075747',
  station: '#e5e7d5',
  stationEdge: '#bfc7ae',
  stationLine: '#f3eed6',
  rule: '#bfc7ae',
  emblem: '#43896a',
  lettering: '#075c49',
  shadow: '#aab59d',
  pointer: '#e66c26',
  // The BC Archives photograph, registered to its own drawing's boards, is moved onto Deer Lake's:
  // each board's rectangle in the one drawing is mapped onto the same board's in the other.
  boards: [
    { from: [165, 20, 770, 250], to: [145, 3, 710, 240] },
    { from: [20, 265, 1060, 535], to: [20, 248, 960, 472] }
  ]
}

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
function compose ({ id, title, viewBox, picks, pieces, markers, banOnFace, adaptations = [] }) {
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
  // New artwork where the collection drew a mark (ADAPTATIONS): cut, recoloured, fitted, swapped in.
  for (const [n, { replace, fit, by, svg: art, pick, drop = [], underlay = [], place, adjust, clip, recolour = {}, role }] of adaptations.entries()) {
    const box = place ? [] : [...face.querySelectorAll(fit)].map(boxOf).filter(Boolean)
    const olds = [...face.querySelectorAll(replace)]
    if ((!place && !box.length) || !olds.length) throw new Error(`${id}: adaptation ${n} finds nothing at ${fit} or ${replace}`)
    const target = place ? null : { x: Math.min(...box.map((b) => b.x)), y: Math.min(...box.map((b) => b.y)), x2: Math.max(...box.map((b) => b.x2)), y2: Math.max(...box.map((b) => b.y2)) }
    const source = body(art)
    const holder = document.createElementNS(NS, 'g')
    for (const child of [...source.childNodes]) holder.appendChild(document.importNode(child, true))
    olds[0].before(holder)
    for (const el of [...holder.querySelectorAll(drop.join(', ') || ':not(*)')]) el.remove()
    // Paint laid under the artwork, in its own units: a colour the line drawing does not carry.
    for (const { d, fill, name } of [...underlay].reverse()) {
      const paint = document.createElementNS(NS, 'path')
      for (const [k2, v] of Object.entries({ d, fill, 'data-underlay': name })) paint.setAttribute(k2, v)
      holder.insertBefore(paint, holder.firstChild)
    }
    for (const el of [holder, ...holder.querySelectorAll('*')]) {
      for (const name of ['fill', 'stroke']) {
        const value = el.getAttribute(name)
        if (value && recolour[value]) el.setAttribute(name, recolour[value])
      }
      el.removeAttribute('data-tone')
    }
    // Keep only the shapes lying wholly inside `pick`, in the artwork's own units.
    if (pick) {
      const own = (el) => { const b = el.getBBox(); const m = holder.getScreenCTM().inverse().multiply(el.getScreenCTM()); const p = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m)); return { x: p[0].x, y: p[0].y, x2: p[1].x, y2: p[1].y } }
      const inside = (b) => b.x >= pick.x && b.y >= pick.y && b.x2 <= pick.x + pick.w && b.y2 <= pick.y + pick.h
      for (const el of [...holder.querySelectorAll(LEAVES)]) if (!el.closest('defs, clipPath') && !inside(own(el))) el.remove()
      for (const g of [...holder.querySelectorAll('g')].reverse()) if (!g.querySelector(LEAVES)) g.remove()
    }
    // Definitions nothing left refers to go with what used them.
    for (const defs of [...holder.querySelectorAll('defs')]) {
      const used = [...defs.querySelectorAll('[id]')].some((el) => holder.innerHTML.includes(`url(#${el.id})`))
      if (!used) defs.remove()
    }
    // The artwork's box in its own units, before it is placed.
    const own = holder.getBBox()
    const placed = { x: own.x, y: own.y, x2: own.x + own.width, y2: own.y + own.height }
    const [tw, th, pw, ph] = place ? [] : [target.x2 - target.x, target.y2 - target.y, placed.x2 - placed.x, placed.y2 - placed.y]
    const [k, tx, ty] = place ?? (() => {
      const { scale = 1, dx = 0, dy = 0 } = adjust ?? {}
      const k = (by === 'height' ? th / ph : Math.min(tw / pw, th / ph)) * scale
      return [k, (target.x + target.x2) / 2 - ((placed.x + placed.x2) / 2) * k + dx, (target.y + target.y2) / 2 - ((placed.y + placed.y2) / 2) * k + dy]
    })()
    // The placement is in the face's units; the holder sits in the replaced shape's parent.
    const m = DOMMatrix.fromMatrix(toRoot(holder.parentNode)).inverse().multiply(new DOMMatrix([k, 0, 0, k, tx, ty]))
    holder.setAttribute('transform', `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map((v) => Math.round(v * 1e6) / 1e6).join(' ')})`)
    for (const name of ['id', 'data-role']) if (olds[0].hasAttribute(name)) holder.setAttribute(name, olds[0].getAttribute(name))
    if (role) holder.setAttribute('data-role', role)
    holder.setAttribute('data-adapted', 'true')
    // Cut off at an edge of the face, [x, y, w, h] in its units, as a board's edge crops a figure.
    if (clip) {
      const m = DOMMatrix.fromMatrix(toRoot(holder.parentNode)).inverse()
      const [a, b] = [new DOMPoint(clip[0], clip[1]).matrixTransform(m), new DOMPoint(clip[0] + clip[2], clip[1] + clip[3]).matrixTransform(m)]
      const clipPath = document.createElementNS(NS, 'clipPath')
      clipPath.id = `adaptation-${n}-clip`
      const rect = document.createElementNS(NS, 'rect')
      for (const [k2, v] of Object.entries({ x: a.x, y: a.y, width: b.x - a.x, height: b.y - a.y })) rect.setAttribute(k2, Math.round(v * 1000) / 1000)
      clipPath.appendChild(rect)
      const defs = document.createElementNS(NS, 'defs')
      defs.appendChild(clipPath)
      const wrap = document.createElementNS(NS, 'g')
      wrap.setAttribute('clip-path', `url(#${clipPath.id})`)
      holder.before(defs, wrap)
      wrap.appendChild(holder)
    }
    olds.forEach((old) => old.remove())
  }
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

// In the page: the ranger-station board, from Deer Lake's drawing, in the BC Archives colours and
// classes. The boxes keep Deer Lake's positions; each class's word is set in Deer Lake's lettering
// (an outlined condensed sans) and centred in its box. NIL, which Deer Lake does not have, is put
// together from that lettering's own N (from RATING), I (from HIGH) and L (from LOW), spaced as I
// and N are in RATING. The pointer is moved to the documented class, HIGH. The BC Archives
// photograph is moved onto Deer Lake's boards, for the reference overlay.
async function rangerStation ({ pieces, labels, palette, reference, centres, photo }) {
  const NS = 'http://www.w3.org/2000/svg'
  const parse = (text) => new DOMParser().parseFromString(text, 'image/svg+xml').documentElement
  const svg = document.importNode(parse(pieces.staticSvg), true)
  document.body.replaceChildren(svg)
  const set = (el, attrs) => { for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v) }

  // A word's outline, in font units, split into glyphs: an outer contour with the counters inside it.
  const contours = (d) => d.match(/M[^M]*/g).map((part) => {
    const p = document.createElementNS(NS, 'path')
    p.setAttribute('d', part)
    svg.appendChild(p)
    const b = p.getBBox()
    p.remove()
    return { d: part, x: b.x, x2: b.x + b.width }
  })
  const glyphs = (d) => {
    const all = contours(d).sort((a, b) => a.x - b.x)
    const out = []
    for (const c of all) {
      const host = out.find((g) => c.x >= g.x - 1 && c.x2 <= g.x2 + 1)
      if (host) host.d += c.d
      else out.push({ ...c })
    }
    return out
  }
  // Moves an absolute path (M, L, H, V, Q, C, Z) across by dx.
  const shift = (d, dx) => d.replace(/([MLHVQCZ])([^MLHVQCZ]*)/g, (m, cmd, args) => {
    const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : []
    const out = cmd === 'V' ? n : cmd === 'H' ? n.map((x) => x + dx) : n.map((v, i) => (i % 2 === 0 ? v + dx : v))
    return cmd + out.map((v) => Math.round(v * 1000) / 1000).join(' ')
  })
  const wordPath = (label) => svg.querySelector(`g[aria-label="${label}"] > path`)
  const heading = wordPath('FOREST FIRE HAZARD RATING')
  const headingGlyphs = glyphs(heading.getAttribute('d'))
  if (headingGlyphs.length !== 'FORESTFIREHAZARDRATING'.length) throw new Error(`ranger station: the heading has ${headingGlyphs.length} glyphs`)
  const N = headingGlyphs[20]
  const gap = N.x - headingGlyphs[19].x2
  const I = glyphs(wordPath('HIGH').getAttribute('d'))[1]
  const L = glyphs(wordPath('LOW').getAttribute('d'))[0]
  let x = 0
  const nil = [N, I, L].map((g) => { const d = shift(g.d, x - g.x); x += g.x2 - g.x + gap; return d }).join('')

  // The rating board and its heading.
  const [board, inner] = svg.querySelectorAll(':scope > rect')
  set(board, { fill: palette.board, stroke: palette.boardEdge })
  set(inner, { stroke: palette.line })
  heading.parentNode.setAttribute('fill', palette.heading)

  // The classes: each box takes its class's colour, and its word, centred.
  const levels = [...svg.querySelectorAll('[data-level]')]
  if (levels.length !== labels.length) throw new Error('ranger station: the boards have different numbers of classes')
  const sources = Object.fromEntries(levels.map((g) => { const p = g.querySelector('g[aria-label] > path'); return [g.querySelector('g[aria-label]').getAttribute('aria-label'), { d: p.getAttribute('d'), transform: p.getAttribute('transform') }] }))
  levels.forEach((g, i) => {
    const { id: level, label, color } = labels[i]
    const rect = g.querySelector('rect')
    set(rect, { fill: color, stroke: palette.board })
    set(g, { 'data-level': level, 'aria-label': label })
    const word = g.querySelector('g[aria-label]')
    set(word, { 'aria-label': label, fill: palette.label })
    const path = word.querySelector('path')
    const from = sources[label] ?? { d: nil, transform: sources.LOW.transform }
    const [, , baseline, sx, sy] = /translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+) ([-\d.]+)\)/.exec(from.transform).map(Number)
    path.setAttribute('d', from.d)
    path.removeAttribute('transform')
    const b = path.getBBox()
    const room = Number(rect.getAttribute('width')) - 14
    const kx = Math.min(sx, room / b.width)
    const cx = Number(rect.getAttribute('x')) + Number(rect.getAttribute('width')) / 2
    path.setAttribute('transform', `translate(${Math.round((cx - (b.x + b.width / 2) * kx) * 1000) / 1000} ${baseline}) scale(${kx} ${sy})`)
  })

  // The station board, its frame, the oval and the raised letters with their shadow.
  const station = svg.querySelector('[data-role="station-panel"]')
  const [ground, white, rule, white2] = station.querySelectorAll(':scope > rect')
  set(ground, { fill: palette.station, stroke: palette.stationEdge })
  set(white, { stroke: palette.stationLine })
  set(rule, { stroke: palette.rule })
  set(white2, { stroke: palette.stationLine })
  const oval = station.querySelector('svg')
  oval.setAttribute('color', palette.emblem)
  oval.setAttribute('data-role', 'reconstructed-emblem')
  for (const el of oval.querySelectorAll('[fill]:not([fill="none"]), [stroke]')) {
    if (el.getAttribute('fill') && el.getAttribute('fill') !== 'none') el.setAttribute('fill', palette.emblem)
    if (el.getAttribute('stroke')) el.setAttribute('stroke', palette.emblem)
  }
  for (const g of station.querySelectorAll('g[data-lettering]')) g.setAttribute('fill', g.closest('[aria-hidden]') ? palette.shadow : palette.lettering)
  svg.setAttribute('data-variant', 'archival-five-class')

  // The pointer, at the documented class, in the orange of the BC Archives photograph.
  const pointer = document.importNode(parse(pieces.pointerSvg), true)
  const indicator = pointer.querySelector('[data-role="indicator"]')
  indicator.setAttribute('transform', indicator.getAttribute('transform').replace(/translate\([-\d.]+ /, `translate(${centres[reference]} `))
  indicator.setAttribute('aria-label', `Indicator at ${labels[reference].id}`)
  set(indicator.querySelector('path'), { fill: palette.pointer, stroke: 'none' })
  pointer.setAttribute('data-variant', 'archival-five-class')

  // The photograph, each board's rectangle mapped onto the same board's in Deer Lake's frame.
  const image = await new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = photo.src })
  const canvas = document.createElement('canvas')
  canvas.width = photo.size[0]
  canvas.height = photo.size[1]
  const ctx = canvas.getContext('2d')
  const [fw, fh] = photo.fromSize
  const sxImg = image.width / fw
  const syImg = image.height / fh
  const kOut = canvas.width / photo.toSize[0]
  for (const { from: [ax, ay, aw, ah], to: [bx, by, bw, bh] } of photo.boards) {
    ctx.drawImage(image, ax * sxImg, ay * syImg, aw * sxImg, ah * syImg, bx * kOut, by * kOut, bw * kOut, bh * kOut)
  }
  const serial = (el) => new XMLSerializer().serializeToString(el)
  return { staticSvg: serial(svg), pointerSvg: serial(pointer), viewBox: pieces.viewBox, overlay: canvas.toDataURL('image/webp', 0.86) }
}

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent('<!doctype html><html><body style="margin:0"></body></html>')
const records = {}
// The merged board's entry: the BC Archives one, on Deer Lake's frame, with both photographs' story.
const MERGED_ENTRY = {
  'archival-five-class': (entry, from) => ({
    ...entry,
    viewBox: from.viewBox,
    summary: 'Five colour boxes, NIL to EXTREME, and a downward orange pointer above a separate ranger-station board. The same board is photographed at Deer Lake in the 1960s, there with LOW, MODERATE, AVERAGE, HIGH and EXTREME.',
    limitations: [
      'The original photograph date and station location remain unresolved. The 2023 newsletter date is not the sign date.',
      'The drawing is the Deer Lake board’s (VPL 41758, 1960s): its box positions, lettering, raised RANGER STATION and frame. The BC Archives photograph is oblique and its boxes unequal, MODERATE widest; here they keep Deer Lake’s widths.',
      'The colours are the BC Archives photograph’s, read from an oblique reproduction: photographic shades, not paint specifications. Deer Lake’s photograph is greyscale.',
      'NIL is put together from the Deer Lake board’s own lettering (its N, I and L); the board’s typeface is not identified.',
      'The oval reuses the existing PofBC interpretation of a small 1960 Forest Service sign emblem. Its fine tree forms and micro-lettering are approximate; it is not an original insignia master.'
    ]
  })
}
const MERGED_OVERLAY_NOTE = 'The BC Archives photograph (I-19233), registered to its own reconstruction and then moved board by board onto this drawing’s frame. Its boxes are unequal and this drawing’s are Deer Lake’s, so the class boundaries do not coincide.'

for (const original of CATALOGUE) {
  if (original.id === 'fire-day-1938' || MERGED_INTO[original.id]) continue
  const mergedFrom = Object.entries(MERGED_INTO).find(([, into]) => into === original.id)?.[0]
  const fromEntry = mergedFrom && CATALOGUE.find(({ id }) => id === mergedFrom)
  const entry = mergedFrom ? MERGED_ENTRY[original.id](original, fromEntry) : original
  const config = CONFIG_BY_ID[entry.id]
  const spec = installationSpec(config, entry)
  if (entry.labels[spec.reference]?.id !== entry.defaultLevel) throw new Error(`${entry.id}: the drawing's rating is not the catalogue's`)
  const viewBox = String(entry.viewBox).split(/[\s,]+/).map(Number)
  const markers = entry.labels.map(({ id: at }, i) => ({ at, transform: markerTransform(spec, i), shown: i === spec.reference }))
  let pieces = ART[entry.id]
  let overlay = OVERLAYS[entry.id]?.sourceData
  if (mergedFrom) {
    const derived = await page.evaluate(rangerStation, {
      pieces: ART[mergedFrom],
      labels: entry.labels,
      palette: RANGER_STATION,
      reference: spec.reference,
      centres: config.centres,
      photo: { src: overlay, boards: RANGER_STATION.boards, fromSize: String(original.viewBox).split(/[\s,]+/).map(Number).slice(2), toSize: viewBox.slice(2), size: [400, 300] }
    })
    pieces = { ...derived }
    overlay = derived.overlay
    await page.setContent('<!doctype html><html><body style="margin:0"></body></html>')
  }
  const { markup, parts, ban, keep } = await page.evaluate(compose, {
    id: entry.id,
    title: `${entry.title}: a reconstruction from the B.C. Fire Danger 3D collection${mergedFrom ? ', on the Deer Lake board’s drawing' : ''}`,
    viewBox,
    picks: PICKS[entry.id],
    pieces,
    markers,
    banOnFace: BAN_ON_FACE.has(entry.id),
    adaptations: ADAPTATIONS[entry.id] ?? []
  })
  for (const banned of ['image', 'text', 'script', 'foreignObject', 'use']) {
    if (new RegExp(`<${banned}\\b`).test(markup)) throw new Error(`${entry.id}: has a <${banned}>`)
  }
  mkdirSync(out, { recursive: true })
  writeFileSync(resolve(out, `${entry.id}.svg`), `${markup}\n`)
  if (ban) writeFileSync(resolve(out, `${entry.id}.ban.svg`), `${ban}\n`)
  if (overlay) {
    const [, type, base64] = /^data:image\/(\w+);base64,(.*)$/.exec(overlay)
    if (type !== 'webp') throw new Error(`${entry.id}: the overlay is ${type}`)
    writeFileSync(resolve(out, `${entry.id}.reference.webp`), Buffer.from(base64, 'base64'))
  }
  records[entry.id] = { ...record(entry), ...(mergedFrom ? { overlayNote: MERGED_OVERLAY_NOTE, alsoSeen: (({ title, dateLabel, issuer, sourceUrl, labels }) => ({ title, dateLabel, issuer, sourceUrl, labels }))(record(fromEntry)) } : {}), viewBox, keep, parts }
  console.log(`${entry.id}: ${Math.round(markup.length / 1024)} KB, parts ${Object.keys(parts).join(', ')}; grounds ${keep.join(', ')}`)
}
await browser.close()
writeFileSync(resolve(out, 'records.json'), `${JSON.stringify(records, null, 1)}\n`)
