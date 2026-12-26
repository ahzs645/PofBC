// How a pin is put together, for its 3D view: a recipe that sits beside the pin's parts (see
// novelty/pins.js) and says what kind of object it is and which of its dimensions are known. Data
// only, so the shelf, the viewer and offline exports can all use the same recipe.
//
// A printed button's recipe:
//   kind            'printed-button'
//   shape           'round' (the default) or 'oval'
//   diameterMm      the size the model is built at: a round button's diameter, an oval's height
//   aspect          an oval's width over its height, 0.5 to 2 (an oval only)
//   diameterStatus  'measured' or 'illustrative'
//   dome            the face's rise as a fraction of the diameter (an oval's height), 0 (flat) to 0.15
//   finish          'printed' (matte ink, the default) or 'celluloid' (a glossy clear face)
//   edge            'rolled'
//   back            'tin-back'
//   backStyle       'plain' (the default) or 'recessed-well' (round buttons only)
//   fitting         'safety-pin'
//   backColor       optional hex colour for the back's metal (tin by default)
//   fittingStyle    'coil' (the default), or on a recessed-well back 'stamped-wire' or 'brooch-pin';
//                   'wire-pin' (a safety pin) and 'spring-wire' (one wire from rim to rim) are laid
//                   out by `wire`
//   wire            { span, offset, angle, x? }: the pin arm's length and its centre's height as shares
//                   of the diameter, and its rise from left to right seen from behind, in degrees
//   ports           optional radius of two round openings the pin passes through, a share of the diameter
//   fittingColor    optional hex colour for the metal fitting (steel by default)
//   edgeText        optional { text, at, cap, color }: a maker's line on the wrapped edge (edgeText.js)
//   fittingStatus   'seen' or 'generic'
//   face            { svg, background, view?, rim? }: the drawing printed on the face, the face's
//                   ground colour, which the rolled edge carries round to the back, and for an oval
//                   the drawing's size as { w, h } and its drawn rim as { cx, cy, rx, ry }, both in
//                   the drawing's units (a round face fills its square drawing)
//   evidence        short strings: what the recipe rests on
//   note            optional: the one line shown under the 3D view, in place of the usual one
//
// An enamel pin's recipe (enamelPin.js builds it): a die-struck metal blank cut to the drawing's
// outline, its metal lines standing above coloured enamel, with a post and clutch behind.
//   kind            'enamel-pin'
//   widthMm         the size the model is built at, across the drawing's width
//   sizeStatus      'measured' or 'illustrative'
//   thicknessMm     the blank's thickness, 0.6 to 3
//   enamel          'soft' (the enamel sits below the metal lines), 'hard' (polished flush) or
//                   'printed' (ink on flat metal under clear epoxy, with no lines at all)
//   sculpted        true for a pin modelled in the round: each part a struck line encloses swells
//   post            optional { x, y }: where the post stands, as shares of the width and height from
//                   the centre, seen from the front; at the centre of area where it is not known
//   plating         optional hex colour for the back and edge, where they differ from the lines
//   backing         how the back is made, layer by layer: its pattern, the boxes that clear it, the
//                   text and the fitting (src/backs/backOptions.js); plain with a clutch if left out
//   fittingColor    optional hex colour for the fitting
//   fittingStatus   'seen' or 'generic'
//   face            { svg, background, metal, view, outline }: the drawing on the face; the metal's
//                   colour as the drawing paints it (the pixels of that colour are the raised metal);
//                   the drawing's size as { w, h }; and its outline as { d, x, y }, an SVG path in
//                   the drawing's units offset by (x, y), which the blank is cut to
//                   and optionally `palette` ({ metals, struck, enamels }, from pinRelief.js) for a
//                   drawing that paints its metal in several colours
//   evidence, note  as for a printed button
//
// The other pieces cut to a drawing's outline (dieCutPin.js builds them) are plastic, or card under
// folded film, with a printed picture and no metal in the face:
//   kind            'moulded-pin' (a plastic plaque with a steel spike moulded into it),
//                   'printed-brooch' (a flat plastic plate with a bar pin under clear tape) or
//                   'folded-button' (a square of printed film folded over a stiff insert)
//   widthMm, sizeStatus, thicknessMm, evidence, note   as for an enamel pin
//   face            as an enamel pin's, without `metal`
//   wire            as a printed button's, on a brooch or folded button; shares of the width, height
//   post, clutch    a moulded pin's post, and false where its photograph shows the bare spike

import { backingProblems } from '../backs/backOptions.js'

export const DIE_CUT = ['moulded-pin', 'printed-brooch', 'folded-button']
export const KINDS = ['printed-button', 'enamel-pin', ...DIE_CUT]
export const ENAMELS = ['soft', 'hard', 'printed']
export const THICKNESS_RANGE = [0.6, 4]
const HEX = /^#[0-9a-f]{6}$/i
export const SHAPES = ['round', 'oval']
export const FINISHES = ['printed', 'celluloid']
export const BACK_STYLES = ['plain', 'recessed-well']
export const FITTING_STYLES = ['coil', 'stamped-wire', 'brooch-pin', 'wire-pin', 'spring-wire']
export const SIZE_STATUSES = ['measured', 'estimated', 'illustrative']
/** Where a safety pin sits when no photograph shows the back: as on most of the ones that do. */
export const USUAL_WIRE = { span: 0.51, offset: 0.14, angle: 0 }
export const DOME_MAX = 0.15
export const ASPECT_MAX = 2

// Shared construction defaults are illustrative. A record supplies its artwork, evidence,
// and any departures supported by the specimen. Never infer a measured size or seen back.
const printedButton = (shape, { diameterMm = 57, diameterStatus = 'illustrative', dome = 0.012, ...details }) => ({
  kind: 'printed-button', shape, diameterMm, diameterStatus, dome,
  edge: 'rolled', back: 'tin-back', fitting: 'safety-pin', fittingStatus: 'generic',
  ...details
})

// The reverses photographed for this collection are all recessed tins with a safety pin above
// centre, so that is what stands in for one nobody has photographed.
export const roundButton = (details) => printedButton('round', {
  backStyle: 'recessed-well', fittingStyle: 'wire-pin', wire: USUAL_WIRE, ...details
})

// A low crown gives glossy prints a curved reflection. The rim and the hardware
// have their own dimensions in buttonProfile, independent of the printed face.
const glossyFace = { dome: 0.025, finish: 'celluloid' }

export const recessedButton = (details) => roundButton({ ...glossyFace, ...details })

export const ovalButton = (details) => {
  const { rx, ry } = details.face.rim
  return printedButton('oval', {
    ...glossyFace, fittingStyle: 'wire-pin', wire: USUAL_WIRE, ...details, aspect: rx / ry
  })
}

export const enamelPin = ({ widthMm = 25.4, sizeStatus = 'illustrative', thicknessMm = 1.0, enamel = 'soft', ...details }) => ({
  kind: 'enamel-pin', widthMm, sizeStatus, thicknessMm, enamel,
  fittingStatus: 'generic',
  ...details
})

/** The SVG bounds used for the shelf, full-object chapters and drawing export. */
export const faceView = ({ face }) => ({ x: 0, y: 0, ...(face.view ?? { w: 1000, h: 1000 }) })

const FORMATS = { 'enamel-pin': 'Enamel pin', 'moulded-pin': 'Moulded plaque', 'printed-brooch': 'Brooch', 'folded-button': 'Square button' }
export const formatOf = ({ kind, shape }) => FORMATS[kind] ?? (shape === 'oval' ? 'Oval button' : 'Round button')

/** @returns {string[]} what is wrong with a recipe; empty when it is sound. */
export function constructionProblems (recipe) {
  const problems = []
  if (!recipe || typeof recipe !== 'object') return ['no recipe']
  if (!KINDS.includes(recipe.kind)) problems.push(`unknown kind ${recipe.kind}`)
  if (recipe.kind === 'enamel-pin') return [...problems, ...enamelPinProblems(recipe)]
  if (DIE_CUT.includes(recipe.kind)) return [...problems, ...dieCutProblems(recipe)]
  if (!SHAPES.includes(recipe.shape ?? 'round')) problems.push(`unknown shape ${recipe.shape}`)
  if (!(recipe.diameterMm > 0 && recipe.diameterMm < 200)) problems.push('diameterMm out of range')
  if (recipe.shape === 'oval') {
    if (!(recipe.aspect >= 1 / ASPECT_MAX && recipe.aspect <= ASPECT_MAX && recipe.aspect !== 1)) problems.push('aspect out of range')
    const { rim, view } = recipe.face ?? {}
    if (!(view?.w > 0 && view?.h > 0)) problems.push('face view')
    if (!rim || !['cx', 'cy', 'rx', 'ry'].every((key) => rim[key] > 0)) problems.push('face rim')
    else if (view && (rim.cx + rim.rx > view.w + 1e-9 || rim.cy + rim.ry > view.h + 1e-9 || rim.cx < rim.rx || rim.cy < rim.ry)) problems.push('face rim outside the drawing')
    else if (Math.abs(rim.rx / rim.ry - recipe.aspect) > 0.01) problems.push('aspect is not the drawn rim\'s')
  } else if (recipe.aspect !== undefined) problems.push('aspect on a round button')
  if (!FINISHES.includes(recipe.finish ?? 'printed')) problems.push(`unknown finish ${recipe.finish}`)
  if (!SIZE_STATUSES.includes(recipe.diameterStatus)) problems.push('diameterStatus')
  if (!(recipe.dome >= 0 && recipe.dome <= DOME_MAX)) problems.push('dome out of range')
  if (recipe.edge !== 'rolled') problems.push('edge')
  if (recipe.back !== 'tin-back') problems.push('back')
  if (!BACK_STYLES.includes(recipe.backStyle ?? 'plain')) problems.push(`unknown backStyle ${recipe.backStyle}`)
  if (recipe.backStyle === 'recessed-well' && recipe.shape === 'oval') problems.push('recessed-well back requires a round button')
  if (recipe.fitting !== 'safety-pin') problems.push('fitting')
  if (!FITTING_STYLES.includes(recipe.fittingStyle ?? 'coil')) problems.push(`unknown fittingStyle ${recipe.fittingStyle}`)
  if (recipe.fittingStyle === 'stamped-wire' && recipe.backStyle !== 'recessed-well') problems.push('stamped-wire fitting requires a recessed-well back')
  if (recipe.fittingStyle === 'brooch-pin' && recipe.backStyle !== 'recessed-well') problems.push('brooch-pin fitting requires a recessed-well back')
  if (WIRED.includes(recipe.fittingStyle)) problems.push(...wireProblems(recipe.wire))
  if (recipe.ports !== undefined && !(recipe.ports > 0 && recipe.ports < 0.15 && recipe.backStyle === 'recessed-well')) problems.push('ports')
  if (recipe.edgeText !== undefined && !(recipe.shape !== 'oval' && recipe.edgeText.text?.trim() && Math.abs(recipe.edgeText.at ?? 0) <= 180)) problems.push('edgeText')
  if (recipe.backColor !== undefined && !HEX.test(recipe.backColor)) problems.push('backColor')
  if (recipe.fittingColor !== undefined && !HEX.test(recipe.fittingColor)) problems.push('fittingColor')
  if (!['seen', 'generic'].includes(recipe.fittingStatus)) problems.push('fittingStatus')
  if (!recipe.face?.svg || !/^#[0-9a-f]{6}$/i.test(recipe.face.background ?? '')) problems.push('face')
  if (!Array.isArray(recipe.evidence) || !recipe.evidence.length || recipe.evidence.some((line) => typeof line !== 'string' || !line.trim())) problems.push('evidence')
  if (recipe.note !== undefined && (typeof recipe.note !== 'string' || !recipe.note.trim())) problems.push('note')
  return problems
}

const WIRED = ['wire-pin', 'spring-wire']
const wireProblems = (wire) => wire && wire.span > 0.1 && wire.span < 1 && Math.abs(wire.offset) < 0.5 && Math.abs(wire.angle) <= 90 ? [] : ['wire']
const postProblems = (post) => post === undefined || (Math.abs(post.x) < 0.5 && Math.abs(post.y) < 0.5) ? [] : ['post']

/** What every piece cut to its drawing's outline has: a size, a thickness and that outline. */
function cutProblems (recipe) {
  const problems = []
  if (!(recipe.widthMm > 0 && recipe.widthMm < 200)) problems.push('widthMm out of range')
  if (!SIZE_STATUSES.includes(recipe.sizeStatus)) problems.push('sizeStatus')
  if (!(recipe.thicknessMm >= THICKNESS_RANGE[0] && recipe.thicknessMm <= THICKNESS_RANGE[1])) problems.push('thicknessMm out of range')
  problems.push(...postProblems(recipe.post))
  return problems
}

function outlineProblems ({ view, outline } = {}) {
  const problems = []
  if (!(view?.w > 0 && view?.h > 0)) problems.push('face view')
  if (!/^M[\d\s.,MLHVCSQTAZmlhvcsqtaz-]+$/.test(outline?.d ?? '') || !Number.isFinite(outline?.x) || !Number.isFinite(outline?.y)) problems.push('face outline')
  return problems
}

function noteProblems ({ evidence, note }) {
  const problems = []
  if (!Array.isArray(evidence) || !evidence.length || evidence.some((line) => typeof line !== 'string' || !line.trim())) problems.push('evidence')
  if (note !== undefined && (typeof note !== 'string' || !note.trim())) problems.push('note')
  return problems
}

function dieCutProblems (recipe) {
  const problems = cutProblems(recipe)
  if (recipe.kind !== 'moulded-pin') problems.push(...wireProblems(recipe.wire))
  if (!['seen', 'generic'].includes(recipe.fittingStatus)) problems.push('fittingStatus')
  if (!recipe.face?.svg || !HEX.test(recipe.face.background ?? '')) problems.push('face')
  return [...problems, ...outlineProblems(recipe.face), ...noteProblems(recipe)]
}

function enamelPinProblems (recipe) {
  const problems = cutProblems(recipe)
  if (!ENAMELS.includes(recipe.enamel)) problems.push(`unknown enamel ${recipe.enamel}`)
  problems.push(...backingProblems(recipe.backing))
  if (recipe.fittingColor !== undefined && !HEX.test(recipe.fittingColor)) problems.push('fittingColor')
  if (!['seen', 'generic'].includes(recipe.fittingStatus)) problems.push('fittingStatus')
  const { svg, background, metal, palette } = recipe.face ?? {}
  if (!svg || !HEX.test(background ?? '') || !HEX.test(metal ?? '')) problems.push('face')
  if (palette && !palette.metals?.length && recipe.enamel !== 'printed') problems.push('face palette')
  return [...problems, ...outlineProblems(recipe.face), ...noteProblems(recipe)]
}

const inchWords = (mm) => {
  const eighths = Math.round((mm / 25.4) * 8)
  const whole = Math.floor(eighths / 8)
  const fraction = { 0: '', 1: '⅛', 2: '¼', 3: '⅜', 4: '½', 5: '⅝', 6: '¾', 7: '⅞' }[eighths % 8]
  return `${whole || ''}${fraction || (whole ? '' : '0')}`
}

const sizeLead = (status) => (status === 'measured' ? '' : 'About ')

/** An enamel pin's height, in whole millimetres, from its width and its drawing's proportions. */
export const heightMm = ({ widthMm, face }) => Math.round(widthMm * (face.view.h / face.view.w))

/** An oval's width in whole millimetres; a round button's diameter. */
export const widthMm = ({ shape, diameterMm, aspect }) => (shape === 'oval' ? Math.round(diameterMm * aspect) : diameterMm)

/**
 * A recipe's size, worded for the page: "About 38 mm (1½ in)", or for an oval or an
 * enamel pin, width by height: "About 70 × 42 mm (2¾ × 1⅝ in)". Only a measured size is given flat.
 */
export const diameterWords = (recipe) => {
  if (recipe.widthMm) {
    const width = Math.round(recipe.widthMm)
    const height = heightMm(recipe)
    const lead = sizeLead(recipe.sizeStatus)
    return `${lead}${width} × ${height} mm (${inchWords(width)} × ${inchWords(height)} in)`
  }
  const { diameterMm, diameterStatus } = recipe
  const lead = sizeLead(diameterStatus)
  if (recipe.shape === 'oval') {
    const width = widthMm(recipe)
    return `${lead}${width} × ${diameterMm} mm (${inchWords(width)} × ${inchWords(diameterMm)} in)`
  }
  return `${lead}${diameterMm} mm (${inchWords(diameterMm)} in)`
}
