// The fire-danger sign installations: how each sign stands and how its marker moves, for the 3D view
// (installation.js) and for the drawing's marker positions (scripts/build-fire-danger-signs.mjs).
// Data and arithmetic only, no three.js, so it can be tested without a browser.
//
// From the B.C. Fire Danger 3D collection (artwork/signs/fire-danger/package-src/installations.js
// and mechanics.js). Coordinates are the drawing's own units; lengths in the scene are metres.
// Only Migration Design's panel size is documented (48 × 36 in); every other width, clearance,
// post and thickness is a model assumption fitted to the photographs' proportions
// (artwork/signs/fire-danger/MECHANICAL_EVIDENCE.md).
//
// Three installations are closer to their photographs than in the collection: Kamloops' posts are
// heavy dark-brown timbers rising past the face to a site-name board (its lettering is cropped and
// not drawn), Smokey's are dark posts with a low rail between them near the ground, and
// Lantzville's roof is pale sheet roofing on timber rafters, not a dark board.
//
// A spec:
//   width        the face's width in metres (sets the scale: metres per drawing unit)
//   clearance    the face's lower edge above the ground, metres
//   material     'painted timber', 'sign sheet', 'aluminum' or 'timber / sign sheet'
//   posts        'timber', 'white-timber', 'dark-timber', 'brown-timber', 'round-timber',
//                'round-steel', 'steel', 'perforated-steel'
//   postX        each post's centre, across the drawing
//   postTopY     where the posts stop, down the drawing (unset: above the top)
//   postWidthSvg a post's width in drawing units
//   panels       [x, y, w, h] for each board, in the drawing
//   mechanism    'notice', 'reposition', 'bolted', 'pivot' or 'slider'
//   centres      the marker's centre at each rating, across the drawing (not for a pivot)
//   mountY       the marker's mounting height, down the drawing
//   pivot        a dial's axle, [x, y]
//   reference    the rating the drawing shows, an index into the labels
//   railY        a slider's guide, down the drawing
//   banRect, banType  a separate ban or closure panel: 'insert', 'bolted' or 'chains'
//   frameTop     a crossbar over the posts, { y, height } in the drawing
//   roof         'sheet': a gable of pale sheet roofing on timber rafters over the posts
//   nameBoard    a site-name board between the posts above the face, [x, y, w, h]; its lettering
//                is not legible in the photograph and is not drawn
//   groundRail   a low rail between the posts, its height above the ground in metres
//   water        Lantzville's water-restriction marker: { centres, mountY, reference }

export const CONFIGS = [
  { id: 'fire-day-1938', short: 'Fire-day notice', width: 0.76, clearance: 0.88, material: 'painted timber', posts: 'timber', postX: [55, 495], panels: [[0, 0, 550, 424]], mechanism: 'notice', reference: 0 },
  { id: 'deer-lake-1960s', short: 'Deer Lake', width: 1.55, clearance: 0.72, material: 'painted timber', posts: 'white-timber', postX: [50, 930], postTopY: 248, postWidthSvg: 58, panels: [[145, 3, 710, 240], [20, 248, 960, 472]], mechanism: 'reposition', centres: [220, 361.5, 513, 651, 782], mountY: 98, reference: 4 },
  { id: 'surrey-1962', short: 'Surrey Hall 13', width: 1.55, clearance: 0.74, material: 'painted timber', posts: 'timber', postX: [20, 975], postTopY: 282, postWidthSvg: 24, panels: [[150, 60, 710, 216], [20, 282, 960, 405]], mechanism: 'reposition', centres: [232, 365, 498, 636, 776], mountY: 156, reference: 1 },
  { id: 'queen-charlotte-2008', short: 'Queen Charlotte', width: 1.6, clearance: 0.66, material: 'timber / sign sheet', posts: 'round-timber', postX: [40, 988], postTopY: 0, postWidthSvg: 80, panels: [[90, 50, 850, 210], [48, 293, 904, 346], [85, 260, 860, 30]], mechanism: 'reposition', centres: [200, 406, 612, 818], mountY: 212, reference: 0 },
  { id: 'lantzville-2010', short: 'Lantzville', width: 1.2, clearance: 0.38, material: 'sign sheet', posts: 'timber', postX: [-35, 1035], roof: 'sheet', panels: [[10, 10, 980, 880]], mechanism: 'reposition', centres: [144, 373, 610, 849], mountY: 218, reference: 3, banRect: [20, 300, 960, 230], banType: 'insert', water: { centres: [121, 368.5, 627, 885], mountY: 858, reference: 2 } },
  { id: 'metro-vancouver-2016', short: 'Metro Vancouver', width: 1.3, clearance: 1.12, material: 'sign sheet', posts: 'round-steel', postX: [35, 955], postWidthSvg: 23, postTopY: -87, panels: [[0, 0, 1000, 500]], mechanism: 'reposition', centres: [100, 300, 500, 700, 900], mountY: 396, reference: 2 },
  { id: 'bcfs-flame', short: 'Flame header', width: 1.25, clearance: 0.82, material: 'sign sheet', posts: 'dark-timber', postX: [-53, 1176], postTopY: -118, postWidthSvg: 48, frameTop: { y: -94, height: 48 }, panels: [[0, 0, 1100, 560], [0, 600, 1100, 275]], mechanism: 'reposition', centres: [167.5, 430, 689, 942.5], mountY: 790, reference: 1 },
  { id: 'bcfs-smokey', short: 'Smokey header', width: 1.25, clearance: 0.27, material: 'sign sheet', posts: 'brown-timber', postX: [25, 1040], postWidthSvg: 36, groundRail: 0.05, panels: [[0, 0, 1100, 830]], mechanism: 'reposition', centres: [143, 399.5, 666, 936.5], mountY: 768, reference: 1 },
  { id: 'lake-cowichan-2019', short: 'Lake Cowichan', width: 1.6, clearance: 1.04, material: 'sign sheet', posts: 'steel', postX: [120, 1480], panels: [[0, 0, 1600, 800]], mechanism: 'reposition', centres: [215, 508, 804, 1103, 1391], mountY: 714, reference: 1, concept: true },
  { id: 'migration-2022', short: 'Port Renfrew', width: 1.2192, clearance: 1.05, material: 'aluminum', posts: 'timber', postX: [80, 880], frontFixings: true, panels: [[0, 0, 960, 720]], mechanism: 'bolted', centres: [106.25, 353.31587, 601.12623, 849.78597], mountY: 637.33846, reference: 3, banRect: [-475, 757, 1910, 238], banType: 'bolted', dimensionsDocumented: true, drill: 0.00635 },
  { id: 'firesmart-dial-2022', short: 'FireSmart dial', width: 1.15, clearance: 0.37, material: 'sign sheet', posts: 'white-timber', postX: [450], postTopY: 220, postWidthSvg: 77, markerFastener: 'rear', panels: [[0, 0, 900, 600]], mechanism: 'pivot', pivot: [449, 520], reference: 0, concept: true },
  { id: 'kamloops-2023', short: 'Kamloops', width: 1.25, clearance: 0.52, material: 'sign sheet', posts: 'brown-timber', postX: [-59, 1136], postWidthSvg: 85, postTopY: -200, nameBoard: [-16, -168, 1109, 150], panels: [[0, 0, 1100, 620]], mechanism: 'slider', centres: [156, 415, 677, 944], mountY: 586, reference: 2, railY: 601 },
  { id: 'golden-ears-2024', short: 'Golden Ears', width: 1.5, clearance: 1.16, material: 'sign sheet', posts: 'white-timber', postX: [100, 1100], panels: [[0, 0, 1200, 430]], mechanism: 'reposition', centres: [150.875, 451.125, 751.375, 1051.625], mountY: 265, reference: 3, banRect: [110, 485, 980, 263], banType: 'chains' },
  { id: 'vernon-2025', short: 'Vernon dial', width: 1.25, clearance: 1.0, material: 'sign sheet', posts: 'perforated-steel', postX: [254, 716], postWidthSvg: 24, postTopY: 20, panelRadiusSvg: 17, panels: [[5, 5, 990, 650]], mechanism: 'pivot', pivot: [498, 528], reference: 1 },
  { id: 'archival-five-class', short: 'Ranger station', width: 1.75, clearance: 0.68, material: 'painted timber', posts: 'white-timber', postX: [0, 1107], postTopY: 265, postWidthSvg: 60, panels: [[165, 20, 770, 250], [20, 265, 1060, 535]], mechanism: 'reposition', centres: [235, 372, 540, 703, 846.5], mountY: 118, reference: 3 }
]

export const MECHANISMS = {
  notice: 'Whole notice on a removable carrier',
  reposition: 'Lift, reposition and reseat the marker',
  bolted: 'Bolt, nylon nut, washer and removable pointer',
  pivot: 'Central axle with a rotating pointer',
  slider: 'Captive carriage in a horizontal guide'
}

const DOCUMENTED = 'Main panel: documented 48 × 36 in (1.2192 × 0.9144 m). Other construction dimensions are model assumptions.'
const ASSUMED = 'Installation scale, material thickness and hidden hardware are model assumptions; visible proportions are fitted to the source photographs.'

/**
 * A config completed for building: its drawing's size and scale, the marker's fastening, and the
 * board's thickness. `entry` is the sign's catalogue record (labels, viewBox).
 */
export function installationSpec (config, entry) {
  const [, , svgWidth, svgHeight] = String(entry.viewBox).split(/[\s,]+/).map(Number)
  const markerFastener = config.markerFastener ?? (config.mechanism === 'reposition' || config.mechanism === 'slider' ? 'rear' : 'front')
  const thickness = config.material === 'painted timber' ? 0.025 : config.id === 'queen-charlotte-2008' ? 0.024 : 0.003
  return {
    frontFixings: false,
    ...config,
    labels: entry.labels,
    markerFastener,
    svgWidth,
    svgHeight,
    scale: config.width / svgWidth,
    mechanismLabel: MECHANISMS[config.mechanism],
    thickness,
    scaleNote: config.dimensionsDocumented ? DOCUMENTED : ASSUMED
  }
}

export const CONFIG_BY_ID = Object.fromEntries(CONFIGS.map((config) => [config.id, config]))

// ── Mechanics ───────────────────────────────────────────────────────────────────────────────────

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, Number.isFinite(x) ? x : a))
export const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t) }
export const lerp = (a, b, t) => a + (b - a) * t

/** The marker's centre at a rating position `q` (0 to the last rating, fractions between). */
export function positionAt (centres, q) {
  q = clamp(q, 0, centres.length - 1)
  const i = Math.min(centres.length - 2, Math.floor(q))
  return centres.length === 1 ? centres[0] : lerp(centres[i], centres[i + 1], q - i)
}

/** A dial pointer's angle at a rating position, radians from the +x axis, y up. */
export const angleAt = (q) => ((157.5 - 45 * clamp(q, 0, 3)) * Math.PI) / 180

/**
 * The marker's pose a fraction `t` of the way from one rating to another: released, lifted clear
 * of its seat, moved, reseated and secured; a captive dial or slider is unclamped and turned or
 * slid without lifting. The lift keeps a seated plate from crossing a projecting fastener.
 * @returns {{ q: number, release: number, lift: number, phase: string }}
 */
export function transitionPose (kind, from, to, t) {
  t = clamp(t)
  if (kind === 'pivot' || kind === 'slider') {
    if (t < 0.18) return { q: from, release: ease(t / 0.18), lift: 0, phase: 'Releasing clamp' }
    if (t < 0.82) return { q: lerp(from, to, ease((t - 0.18) / 0.64)), release: 1, lift: 0, phase: kind === 'pivot' ? 'Turning on axle' : 'Sliding in guide' }
    return { q: to, release: 1 - ease((t - 0.82) / 0.18), lift: 0, phase: t === 1 ? 'Secured' : 'Securing clamp' }
  }
  if (t < 0.18) return { q: from, release: ease(t / 0.18), lift: 0, phase: kind === 'bolted' ? 'Loosening nut' : 'Releasing marker' }
  if (t < 0.34) return { q: from, release: 1, lift: ease((t - 0.18) / 0.16), phase: 'Lifting clear' }
  if (t < 0.7) return { q: lerp(from, to, ease((t - 0.34) / 0.36)), release: 1, lift: 1, phase: 'Repositioning' }
  if (t < 0.85) return { q: to, release: 1, lift: 1 - ease((t - 0.7) / 0.15), phase: 'Reseating marker' }
  return { q: to, release: 1 - ease((t - 0.85) / 0.15), lift: 0, phase: t === 1 ? 'Secured' : kind === 'bolted' ? 'Tightening nut' : 'Securing marker' }
}

/**
 * The SVG transform that moves the drawn marker (drawn at the reference rating) to rating `q`:
 * along its row, or round the dial's axle. The drawing's y runs down, so a turn the 3D view makes
 * anticlockwise is clockwise here.
 */
export function markerTransform (spec, q) {
  if (spec.mechanism === 'pivot') {
    const degrees = -((angleAt(q) - angleAt(spec.reference)) * 180) / Math.PI
    const [x, y] = spec.pivot
    return Math.abs(degrees) < 1e-9 ? '' : `rotate(${round(degrees)} ${x} ${y})`
  }
  const dx = positionAt(spec.centres, q) - spec.centres[spec.reference]
  return Math.abs(dx) < 1e-9 ? '' : `translate(${round(dx)} 0)`
}

const round = (n) => Math.round(n * 1000) / 1000
