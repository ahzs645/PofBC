// A design starts with the atlas drawing, after Patcher has resolved its shared
// parts. The photograph stays outside the editable SVG throughout.
import { badgeReferences } from './badgeReferences.js'
import { setCaption } from './outlinedCaption.js'

const families = {
  'forest-constable-crown-roundel': ['Crown roundel', 'Fit the three inscriptions to concentric ellipses. Compare the crown arches and the dots along its band.'],
  'lands-department-tree-oval-badge': ['Lands Department oval', 'Check the central pine against the break between FOR and EST. The trunk passes behind SERVICE.'],
  'forest-service-landscape-oval-badge': ['Landscape oval', 'Align the double oval first, then check the pine, mountain peaks and water against the inner rim.'],
  'forest-fire-prevention-shield': ['Fire prevention shield', 'Compare the flared shoulders and lower point before fitting the inner oval and its lettering.'],
  'junior-warden-leather-shield': ['Leather shield', 'Check the maple leaf and the arc of each inscription. Flat colours stand in for the leather embossing.'],
  'park-ranger-numbered-badge': ['Numbered Ranger shield', 'Compare the shoulders and lower point, the arms, the wording and the number plate. A display stand can hide parts of the lower edge.'],
  'parks-cap-scroll-badge': ['Parks cap badge', 'Compare the rolled ends and lower ribbon. Check the centre motif and the precise wording on the scroll.']
}

// Patcher splits a template into families when the centre or material changes.
export const badgeFamilies = {
  'forest-constable': 'forest-constable-crown-roundel',
  'lands-metal-oval': 'lands-department-tree-oval-badge',
  'tree-metal-oval': 'forest-service-landscape-oval-badge',
  'forest-fire-officer-metal': 'forest-fire-prevention-shield',
  'junior-warden': 'junior-warden-leather-shield',
  'ranger-metal-early': 'park-ranger-numbered-badge',
  'ranger-metal-green-inset': 'park-ranger-numbered-badge',
  'ranger-metal-green-full': 'park-ranger-numbered-badge',
  'parks-cap-simple': 'parks-cap-scroll-badge',
  'parks-cap-full': 'parks-cap-scroll-badge',
  'parks-cap-dogwood': 'parks-cap-scroll-badge'
}

export const templateNames = Object.fromEntries(Object.entries(families).map(([key, [name]]) => [key, name]))

// Visible differences to check against each particular photograph.
const observations = {
  S01: 'The leather edge is irregular. Check the full stop after ASSN. and the spacing around the small leaf.',
  S02: 'The crown looks quite flat in the drawing. A close-up of the band would clarify the jewels and engraving.',
  S07: 'The photograph is dark around the roots. Check the gaps between the tree, FOR and EST before extending the branches.',
  S21: 'The stand cuts across the lower rim. The photograph shows heavier branches and less regular water lines.',
  S51: 'The photograph is tilted. Check the width of the inner oval and the clearance below PREVENTION OFFICER.',
  S11: 'On 174 the stand overlaps the lower corners. Use 229 and 120 to check the shared outline.',
  S12: 'The badge marked 229 looks gold in S22 and silver in S12. Compare both before deciding on a metal colour.',
  S13: 'The photograph shows a rounded inset with a darker rim. The ribbon ends curl more sharply than the drawing suggests.',
  S14: 'The green inset on 672 has its own rim. Check the number tab below the lower scroll against the photograph.',
  S15: 'The flower is simplified. Check each petal and the curved PARKS BRANCH ribbon against a closer photograph.',
  S17: 'The number plate on 266 appears dark against the field. Check the contrast before reusing the silver palette.',
  S18: 'The four digits of 1229 extend across a narrow tab. The photographed arms show several tones that the drawing flattens.',
  S19: 'The centre looks metallic in the photograph. Check the dark field and the curvature of the lower PARKS ribbon.',
  S20: 'The number 120 is dark on a recessed plate. Check the small gap between PARK RANGER and the plate.'
}

const elements = (root, tag) => Array.from(root.getElementsByTagName(tag))
const paints = ['fill', 'stroke', 'stop-color', 'color']
const isPaint = (value) => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)
const round = (n) => Number(n.toFixed(4))
const isSerial = (run, meta) => run.text === String(meta.variantParameters.serial)
const controls = { frame: 'Frame', motif: 'Emblem', lettering: 'Lettering', number: 'Number plate' }

// Classify top-level drawing operations without changing their paint order.
function layerOf(node) {
  if (node.localName === 'defs') return null
  if (node.getAttribute('data-component') === 'serial-plaque' || /^\d+$/.test(node.getAttribute('data-caption'))) return 'number'
  if (node.hasAttribute('data-caption') || node.getAttribute('data-component') === 'embossed-outlined-caption') return 'lettering'
  if (node.getAttribute('data-role') === 'border' || Array.from(node.childNodes).find((child) => child.nodeType === 1)?.getAttribute('data-role') === 'border') return 'frame'
  return 'motif'
}

export function readBadge(svg, patch) {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  const meta = JSON.parse(elements(doc, 'metadata')[0].textContent)
  const template = elements(doc, 'g').find((node) => node.hasAttribute('data-template'))
  if (!template || meta.occurrenceId !== patch.id || meta.templateId !== template.getAttribute('data-template')) {
    throw new Error('The drawing and its atlas record disagree.')
  }
  const [family, check] = families[meta.templateId] || [meta.templateId, 'Check the silhouette, central motif and lettering.']
  const layers = Array.from(template.childNodes).filter((node) => node.nodeType === 1).map(layerOf)
  const inks = new Set()
  const activePaints = new Set([...svg.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1]))
  for (const node of elements(template, '*')) for (const key of paints) {
    const value = node.getAttribute(key)
    if (key === 'stop-color' && !activePaints.has(node.parentNode.getAttribute('id'))) continue
    if (isPaint(value)) inks.add(value)
  }
  return {
    references: badgeReferences(patch, meta),
    svg, doc, meta, patch, family, check, observation: observations[meta.sourceId], inks: [...inks],
    layers: Object.entries(controls).filter(([key]) => layers.includes(key)),
    runs: meta.captionRuns.map((run) => ({ ...run, serial: isSerial(run, meta) }))
  }
}

export const layerDefaults = { scale: 100, x: 0, y: 0 }
export const layerControls = { scale: ['Size', 50, 150], x: ['Across', -35, 35], y: ['Vertical', -35, 35] }

export const emptyDesign = () => ({ captions: {}, colours: {}, hidden: [], layout: {}, evidence: '' })

export function designSettings(model, input) {
  if (!input || typeof input !== 'object' || !Array.isArray(input.hidden)) throw new Error('Choose a badge recipe with design settings.')
  const edits = emptyDesign()
  if (input.evidence != null) {
    if (typeof input.evidence !== 'string' || input.evidence.length > 600) throw new Error('Check the study source and notes.')
    edits.evidence = input.evidence
  }
  for (const [index, run] of model.runs.entries()) {
    const value = input.captions?.[index]
    if (value == null || value === run.text) continue
    if (typeof value !== 'string' || !(run.serial ? /^\d{0,4}$/ : /^[A-Z0-9 .'&()/,-]{0,32}$/).test(value)) {
      throw new Error('Check the lettering in the design file.')
    }
    edits.captions[index] = value
  }
  for (const ink of model.inks) {
    const replacement = input.colours?.[ink]
    if (replacement != null && !isPaint(replacement)) throw new Error('Invalid colour in the recipe.')
    if (replacement && ink !== replacement) edits.colours[ink] = replacement
  }
  for (const [key] of model.layers) {
    const position = input.layout?.[key]
    if (!position) continue
    const normalized = {}
    for (const [property, [, min, max]] of Object.entries(layerControls)) {
      const value = position[property] ?? layerDefaults[property]
      if (!Number.isInteger(value) || value < min || value > max) throw new Error('Check the layer position and size.')
      normalized[property] = value
    }
    if (normalized.scale !== 100 || normalized.x || normalized.y) edits.layout[key] = normalized
  }
  edits.hidden = model.layers.map(([key]) => key).filter((key) => input.hidden?.includes(key))
  if (edits.hidden.length === model.layers.length) throw new Error('Keep at least one layer visible.')
  return edits
}

export function badgeRecipe(model, edits, faces) {
  const { patch, meta } = model
  const settings = designSettings(model, edits)
  return {
    schema: 'pofbc-badge/1', specimen: patch.id, basisSha256: patch.sha256,
    reference: patch.sourceUrl, referenceSha256: meta.sourceSha256, crop: meta.bbox,
    sightings: model.references.map(({ id, sourceUrl, sha256, crop }) => crop ? { id, sourceUrl, sha256, crop } : { id, sourceUrl }),
    template: meta.templateId, master: meta.masterId, components: meta.sharedComponents,
    parameters: meta.variantParameters, method: meta.method, limitations: patch.limitations,
    originalCaptions: meta.captionRuns, edits: settings,
    replacementType: Object.keys(settings.captions).length ? (faces.standIn ? 'TeX Gyre Heros Bold' : 'Helvetica Bold') : undefined
  }
}

export function restoreDesign(model, recipe, faces) {
  if (recipe?.schema !== 'pofbc-badge/1' || recipe.specimen !== model.patch.id || recipe.basisSha256 !== model.patch.sha256 ||
    recipe.referenceSha256 !== model.meta.sourceSha256 || recipe.template !== model.meta.templateId) {
    throw new Error('Choose the matching badge and version before loading this recipe.')
  }
  const edits = designSettings(model, recipe.edits)
  if (faces && recipe.replacementType && recipe.replacementType !== badgeRecipe(model, edits, faces).replacementType) {
    throw new Error('This recipe uses ' + recipe.replacementType + '. Open it in a build with that typeface to preserve the lettering.')
  }
  return edits
}

// Lay all parts of a layer out around the same centre in template units.
// Prepend each transform to keep the relief, clipping and original paint order.
function positionLayer(node, meta, position) {
  const { translate, scale } = meta.placementTransform
  const [l, t, r, b] = meta.bbox
  const cx = ((r - l) / 2 - translate[0]) / scale
  const cy = ((b - t) / 2 - translate[1]) / scale
  const factor = position.scale / 100
  const x = cx * (1 - factor) + position.x / 100 * (r - l) / scale
  const y = cy * (1 - factor) + position.y / 100 * (b - t) / scale
  const before = node.getAttribute('transform') || ''
  node.setAttribute('transform', `translate(${round(x)} ${round(y)}) scale(${factor}) ${before}`.trim())
}

export function buildBadge(model, input, faces) {
  const edits = designSettings(model, input)
  const changed = Object.keys(edits.captions).length || Object.keys(edits.colours).length ||
    Object.keys(edits.layout).length || edits.hidden.length || edits.evidence
  if (!changed) return model.svg
  const doc = model.doc.cloneNode(true)
  const template = elements(doc, 'g').find((node) => node.hasAttribute('data-template'))
  for (const node of Array.from(template.childNodes)) {
    if (node.nodeType !== 1) continue
    const layer = layerOf(node)
    if (edits.hidden.includes(layer)) template.removeChild(node)
    else if (layer) {
      node.setAttribute('data-layer', layer)
      if (edits.layout[layer]) positionLayer(node, model.meta, edits.layout[layer])
    }
  }
  // Both a raised inscription and its offset shadow carry the same data-caption.
  for (const group of elements(template, 'g')) {
    if (!group.hasAttribute('data-caption')) continue
    const index = model.runs.findIndex((run) => run.text === group.getAttribute('data-caption'))
    if (index in edits.captions) setCaption(group, model.runs[index], edits.captions[index], faces.bold)
  }
  for (const node of elements(template, '*')) for (const key of paints) {
    const ink = node.getAttribute(key)
    if (isPaint(ink) && edits.colours[ink]) node.setAttribute(key, edits.colours[ink])
  }
  elements(doc, 'title')[0].textContent = 'Design study based on ' + model.patch.label
  elements(doc, 'desc')[0].textContent = 'Edited reconstruction. Changes are recorded in the embedded recipe. ' + model.patch.limitations
  const recipe = badgeRecipe(model, edits, faces)
  elements(doc, 'metadata')[0].textContent = JSON.stringify(recipe)
  return new XMLSerializer().serializeToString(doc)
}
