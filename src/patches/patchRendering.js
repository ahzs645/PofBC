// The stored SVG remains the source of truth. Only the copy given to the
// digitizer gets lettering annotations. Patcher uses them to plan raised satin.
export function stitchDrawing(svg, profile) {
  if (profile === 'classic' || !svg.includes('data-caption=')) return svg
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  for (const group of Array.from(doc.getElementsByTagName('g'))) {
    if (group.hasAttribute('data-caption') && !group.hasAttribute('data-live-text')) {
      group.setAttribute('data-live-text', group.getAttribute('data-caption'))
    }
  }
  return new XMLSerializer().serializeToString(doc)
}

// Broad slab serifs and the heavy lettering on the Forest Ovals hold their
// shape better with flat fills. Narrow lettering benefits from satin columns.
const flatFamilies = new Set(['parks-ranger-tab', 'parks-scenic-large', 'parks-scenic-integrated-ranger', 'parks-hikers-triangle'])

// The framed crest's motto and the two counters in the JIBC monogram need
// finer thread and less expansion at the ends of each row.
export function fineThread(profile, id) {
  return profile === 'study' && (id === 'MC32-O01' || id === 'S56-O36')
}

export function stitchSettings(patch, width, border, profile, type = 'auto') {
  const widthMm = Number(width)
  if (profile === 'classic') return { widthMm, border }
  // The full 3 mm overlock covers the outline and lower strokes on narrow tabs.
  // A narrower edge also leaves room for the inner piping on the shields.
  const tab = patch.medium === 'Cloth rocker'
  const borderWidthMm = Math.min(tab ? 1.6 : 2.25, widthMm * (tab ? 0.017 : 0.024))
  const fine = fineThread(profile, patch.id)
  return {
    widthMm, border, borderWidthMm,
    pxPerMm: (widthMm <= 89 ? 10 : 8) + (fine ? 4 : 0),
    minRegionMm2: fine ? 0.1 : 0.23, pullCompMm: fine ? 0.02 : 0.12,
    fillSpacingMm: fine ? 0.29 : 0.38, satinSpacingMm: fine ? 0.225 : 0.29,
    maxColors: 14, colorTolerance: 25,
    raiseText: type === 'auto' ? !(patch.id.startsWith('FO-') || flatFamilies.has(patch.family)) : type === 'raised'
  }
}

// Use the same corrected rails for the visible thread and both machine files.
// Keep Patcher's plan when the number of isolated silhouettes disagrees.
export function replaceEdges(result, shapes) {
  const borders = result.blocks.filter((b) => b.kind === 'border')
  if (!shapes.length || shapes.length !== result.outlines.length || (borders.length && borders.length !== shapes.length)) return result
  let index = 0
  const blocks = result.blocks.map((block) => block.kind !== 'border' ? block : {
    ...block, points: shapes[index++].points, jumps: new Uint32Array([0])
  })
  const stitchCount = blocks.reduce((count, b) => count + b.points.length / 2, 0)
  return { ...result, blocks, stitchCount, outlines: shapes.map((s) => s.outline) }
}
