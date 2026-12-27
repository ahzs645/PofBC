// The pins redrawn from archived photographs. Each is one record (public/pins/archive/<id>.json,
// written by `npm run build:pin-archive` from artwork/pins/archive/pins) and one drawing beside it.
// The record names the object, its colours and how its back is made; this works out the construction
// (construction.js) and the parts every pin's viewer reads, in the same words for all of them.

import { placesForPin, withPlaceLinks } from '../places/municipalities.js'
import { backingWords } from '../backs/backOptions.js'
import { DIE_CUT, diameterWords, enamelPin, faceView, ovalButton, recessedButton, USUAL_WIRE } from './construction.js'

const DISC = (w) => `M${w / 2} 0A${w / 2} ${w / 2} 0 1 0 ${w / 2} ${w}A${w / 2} ${w / 2} 0 1 0 ${w / 2} 0Z`

/** What a record's `kind` is called on the shelf. */
export const ARCHIVE_KINDS = {
  round: 'Round button', oval: 'Oval button', square: 'Square button',
  enamel: 'Enamel pin', plaque: 'Moulded plaque', brooch: 'Brooch'
}
const MADE_OF = {
  round: 'Printed paper under clear film, rolled over a pressed tin shell',
  oval: 'Printed paper under clear film, rolled over a pressed tin shell',
  square: 'Printed film folded over a stiff insert',
  plaque: 'Moulded plastic with a printed face',
  brooch: 'A thin printed plate with a bar pin behind'
}
const ENAMEL_WORDS = {
  soft: 'Soft enamel, sunk between raised metal lines',
  hard: 'Hard enamel, polished level with its metal lines',
  printed: 'Printed metal under a clear coat'
}
const METAL_WORDS = { gold: 'gold-tone', brass: 'brass', silver: 'silver-tone', copper: 'copper', black: 'black' }
export const materialWords = ({ kind, enamel, metal, sculpted }) =>
  sculpted ? `Modelled in relief, ${METAL_WORDS[metal]}` : kind === 'enamel' ? `${ENAMEL_WORDS[enamel]}, ${METAL_WORDS[metal]}` : MADE_OF[kind]

const BACK_NOTE = {
  true: 'The back is modelled on photographs of a real example.',
  false: 'The back is the usual one for a pin of this kind.'
}

/** @returns {object} a recipe that constructionProblems passes. */
export function archiveConstruction (record) {
  const { id, kind, view, mm, sizeFrom, ground, backSeen, post, wire, clutch, backColor, ports, edgeText, backing, palette, plating, fittingColor } = record
  const status = sizeFrom === 'ruler' ? 'estimated' : 'illustrative'
  const said = {
    fittingStatus: backSeen ? 'seen' : 'generic',
    evidence: [`${materialWords(record)}.`, BACK_NOTE[Boolean(backSeen)]], note: BACK_NOTE[Boolean(backSeen)]
  }
  const face = { svg: `pins/archive/${id}.svg`, background: ground, view }
  const given = (values) => Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined))
  if (kind === 'round') return recessedButton({ diameterMm: mm, diameterStatus: status, ...given({ wire, backColor, ports, edgeText }), ...said, face })
  if (kind === 'oval') {
    const rim = { cx: view.w / 2, cy: view.h / 2, rx: view.w / 2, ry: view.h / 2 }
    return ovalButton({ diameterMm: Math.round(10 * mm * view.h / view.w) / 10, diameterStatus: status, ...given({ wire, backColor }), ...said, face: { ...face, rim } })
  }
  const cut = { widthMm: mm, sizeStatus: status, face: { ...face, outline: { d: record.cut ?? DISC(view.w), x: 0, y: 0, ...(record.openings && { openings: record.openings }) } }, ...said }
  if (kind === 'enamel') {
    const height = mm * view.h / view.w
    return enamelPin({
      ...cut, thicknessMm: record.sculpted ? 2.2 : 1.35, enamel: record.enamel, ...given({ sculpted: record.sculpted }),
      // Above centre, so the pin hangs the right way up, and never so high that the clutch shows.
      post: post ?? { x: 0, y: Math.max(0, Math.min(0.16, 0.5 - 5 / height)) },
      ...given({ backing }), plating, fittingColor: fittingColor ?? plating,
      face: { ...cut.face, metal: palette.metals[0] ?? plating, palette }
    })
  }
  const [made, thicknessMm] = { plaque: [DIE_CUT[0], 1.95], brooch: [DIE_CUT[1], 1.65], square: [DIE_CUT[2], 2.5] }[kind]
  return {
    kind: made, ...cut, thicknessMm,
    ...(kind === 'plaque' ? { post: post ?? { x: 0, y: 0.13 }, clutch: clutch ?? true } : { wire: wire ?? USUAL_WIRE })
  }
}

const backStory = (record, construction) => {
  if (record.backStory) return record.backStory
  if (record.kind === 'enamel') {
    const words = backingWords(construction)
    return `Turn it over for ${/^[aeiou]/.test(words) ? 'an' : 'a'} ${words}.`.replace(/for an? (plain|smooth|two|pebbled|stippled|hammered|brushed|ribbed|woven|dotted|waffle)/, 'for $1')
  }
  return { round: 'Behind the picture is a recessed tin back with a safety pin across it.',
    oval: 'Behind the picture is a tin back with a safety pin across it.',
    square: 'The printed film folds round a stiff insert, with a safety pin across the back.',
    plaque: 'The plaque is held by a post and clutch behind.',
    brooch: 'A bar pin across the back holds it on.' }[record.kind]
}

/** The viewer's module for one archive pin, in the same shape as every other pin's. */
export function archivePinModule (record, svg) {
  const construction = archiveConstruction(record)
  const box = faceView(construction)
  const links = withPlaceLinks(record.links, placesForPin.archive(record))
  const format = ARCHIVE_KINDS[record.kind]
  const parts = {
    overview: {
      label: `Whole ${format.toLowerCase()}`, pad: 0.05, box,
      panel: {
        eyebrow: `${record.place} · ${format}`, heading: record.title, lede: record.about[0],
        blocks: [
          ...record.about.slice(1),
          { facts: [
            ...(record.when ? [['Date', record.when]] : []),
            ...(record.maker ? [['Maker', record.maker]] : []),
            ['Made of', materialWords(record)],
            ['Size', diameterWords(construction)]
          ] },
          ...(links.length ? [{ h: 'Related' }, { links }] : [])
        ]
      },
      story: [record.about[0]]
    }
  }
  for (const { key, label, words, box: at } of record.details) {
    parts[key] = { label, box: at, pad: 0.12, layer: `#${key}`, camera: 'front', panel: { eyebrow: 'The front', heading: label, lede: words }, story: [words] }
  }
  const back = backStory(record, construction)
  parts.back = {
    label: 'Back and fastening', box, pad: 0.05, camera: 'back', storyCamera: 'back',
    panel: { eyebrow: 'The reverse', heading: 'Back and fastening', lede: back, blocks: [{ note: BACK_NOTE[Boolean(record.backSeen)] }] },
    story: [back]
  }
  return {
    id: record.id, svgRaw: svg, construction, parts, order: Object.keys(parts),
    // Small lettering lies over larger shapes, so the smaller parts take a tap first.
    regions: record.details.map(({ key, box: b }) => ({ key, area: b.w * b.h })).sort((a, b) => b.area - a.area).map(({ key }) => key),
    spotlight: { keep: ['pa-ground'] }, defaultView: 'model'
  }
}
