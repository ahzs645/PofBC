// The construction (construction.js) of a pin known from the collector's photographs, worked out
// from its catalogue entry (public/pins/catalogue.json): the object it is, its size, the outline it
// is cut to and the fitting on its back. Where a reverse photograph shows how the back is made that
// is what is built, and the evidence says so; the rest take the usual back of their kind.

import { DIE_CUT, enamelPin, recessedButton } from './construction.js'
import { facePalette } from './pinRelief.js'

// What the reverse photographs show beyond the wire's place, which the catalogue's profile holds.
const BACKS = {
  fun: { backColor: '#626c78' },
  'fall-love': { backColor: '#8d97a3' },
  parks: { fittingStyle: 'spring-wire' },
  gap: { ports: 0.05 },
  coquihalla: { x: 0.067 },
  'bc-full': { post: { x: 0, y: 0.13 }, clutch: false },
  'bc-initials': { post: { x: 0, y: 0.13 }, clutch: false },
  'bc-high': { post: { x: 0, y: 0.16 } },
  'games-opening': { post: { x: 0, y: 0.29 }, cartouche: true },
  'games-closing': { post: { x: 0, y: 0.29 }, cartouche: true }
}
// Ink on flat metal under clear epoxy: the photograph shows no plated line between its colours.
const PRINTED_METAL = ['spirit']
const BRASS = '#cfa656'

/** The fill of the drawing's own ground, which carries over the edge of the pin. */
export const groundOf = (svg) => /data-part="Field"[^>]*>\s*<path[^>]*fill="(#[0-9a-f]{6})"/i.exec(svg)?.[1] ?? '#f7f2e4'

/** Say what a size rests on: the catalogue's own words for how it was arrived at. */
const sizeStatus = ({ scale }) => (scale === 'Illustrative width' ? 'illustrative' : 'estimated')

const MATERIALS = {
  Button: 'Printed paper under clear film, rolled over a pressed tin shell.',
  square: 'Printed film folded over a stiff square insert.',
  Brooch: 'A thin plastic plate, printed on both sides.',
  Plastic: 'Moulded cream plastic with the flag and lettering printed on its raised face.',
  Enamel: 'A struck, plated blank with coloured enamel between its raised metal lines.',
  printed: 'A flat metal blank with a printed picture under clear epoxy.'
}

function evidenceOf (item, material) {
  const frames = item.views.map(({ ref }) => ref[0])
  const seen = item.back
  return [
    MATERIALS[material],
    frames.length ? `The front is drawn from photograph ${frames.join(' and ')}.` : 'The front is drawn from the 1989 display photographs.',
    seen
      ? `The back follows photograph ${item.backRef[0]}, which shows ${BACK_WORDS[item.id] ?? 'the safety pin’s place and slope'}. The depth and wire thickness are estimates.`
      : `No photograph shows the back. The ${item.profile.wire ? 'safety pin' : 'post and clutch'} is the usual one for this kind of pin.`,
    `Size: ${item.scale.toLowerCase()}.`
  ]
}
const BACK_WORDS = {
  parks: 'one spring wire crossing the flat tin from rim to rim',
  gap: 'a short safety pin between two round openings',
  fun: 'dark, oxidized tin and a safety pin sloping down to the right',
  'fall-love': 'dark, oxidized tin and a safety pin rising to the right',
  stanley: 'the folded green edges, the dark insert, its hanging hole and the safety pin',
  quesnel: 'the maker’s imprint and a bar pin on clear tape',
  williston: 'the maker’s imprint and a bar pin on clear tape',
  mackenzie: 'the maker’s imprint and a bar pin on clear tape',
  'bc-full': 'the round moulded stamp and a bare steel post in a moulded boss',
  'bc-initials': 'the round moulded stamp and a bare steel post in a moulded boss',
  'bc-high': 'a butterfly clutch above centre',
  'games-opening': 'a butterfly clutch above a stamped frame',
  'games-closing': 'a butterfly clutch above a stamped frame'
}

const noteOf = (item) => item.back
  ? 'The face and the back both follow the collector’s photographs. Depths and wire sizes are estimates.'
  : 'The face follows the collector’s photograph. Nobody has photographed this back, so it shows the usual one.'

/**
 * @param {object} item  A photographed pin's catalogue entry.
 * @param {string} svg   Its drawing.
 * @returns {object} a recipe that constructionProblems passes.
 */
export function photoConstruction (item, svg) {
  const { id, kind, profile, size } = item
  const { post, clutch, cartouche, x, ...made } = BACKS[id] ?? {}
  const wire = profile.wire && { ...profile.wire, ...(x && { x }) }
  const fittingStatus = item.back ? 'seen' : 'generic'
  const background = groundOf(svg)
  const file = `pins/svg/${id}.svg`
  const face = { svg: file, background, view: { w: item.w, h: item.h } }
  const said = (material) => ({ fittingStatus, evidence: evidenceOf(item, material), note: noteOf(item) })

  if (kind === 'Button' && profile.circular) {
    return recessedButton({ diameterMm: size, diameterStatus: sizeStatus(item), wire, ...made, ...said('Button'), face })
  }
  // The catalogue's width is the outline's, which can be narrower than the drawing it is in.
  const cut = {
    widthMm: size * item.w / profile.box[2],
    sizeStatus: sizeStatus(item),
    face: { ...face, outline: { d: profile.cut, x: 0, y: 0 } }
  }
  if (kind === 'Enamel' || kind === 'Badge') {
    const printed = PRINTED_METAL.includes(id)
    const palette = facePalette(svg)
    const metals = printed ? [] : palette.metals
    // Above centre, as on every post that was photographed, so the pin hangs the right way up. A
    // shallow pin keeps the clutch from standing out past its edge.
    const usual = { x: 0, y: Math.max(0, Math.min(0.16, 0.5 - 5 / profile.height)) }
    return enamelPin({
      ...cut, ...said(printed ? 'printed' : 'Enamel'), thicknessMm: 1.35, enamel: printed ? 'printed' : 'soft',
      post: post ?? usual, ...(cartouche && { cartouche }), plating: BRASS, fittingColor: BRASS,
      face: { ...cut.face, metal: metals[0] ?? BRASS, palette: { ...palette, metals, struck: printed ? [] : palette.struck } }
    })
  }
  const [cutKind, material, thicknessMm] = {
    Plastic: [DIE_CUT[0], 'Plastic', 1.95], Brooch: [DIE_CUT[1], 'Brooch', 1.65], Button: [DIE_CUT[2], 'square', 2.5]
  }[kind]
  return {
    kind: cutKind, ...cut, thicknessMm, ...said(material),
    ...(wire ? { wire } : { post: post ?? { x: 0, y: 0.13 }, clutch: clutch ?? true })
  }
}
