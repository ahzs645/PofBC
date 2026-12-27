import earlier from './comparisonSources.json' with { type: 'json' }

// This drawing was supplied with its own reference. The archived web GIF
// remains a public version, but its different lettering changes the fit.
export const studyImages = {
  'greater-trail-screenshot': {
    versionLabel: 'Supplied screenshot',
    url: new URL('../../research/identity/greater-trail-chc-vector-2026-11-22/source/Reference-Supplied-Screenshot.png', import.meta.url).href,
  },
}

// Several collections predate the raster reconstruction register. Their
// drawings can be the design ID itself, or a version of an image. Always
// identify the pair by file ID and keep provenance and version order intact.
export function comparisonFor(entry, selected = entry.asset) {
  // A separate impression may have its own scale and rotation. Its
  // comparison uses the same drawing as the primary published image.
  if (selected.comparisonDrawing) {
    const drawing = entry.versions.find(item => item.id === selected.comparisonDrawing)
    if (drawing) return {
      drawing, original: selected, reverse: selected.darkBackground,
      frame: selected.comparisonFrame, frameId: selected.id,
    }
  }
  const pairs = []
  for (const drawing of entry.versions ?? []) {
    const known = earlier[drawing.id]
    const registered = drawing.evidenceType === 'raster-reconstruction'
    const native = drawing.isVector && !drawing.reconstruction && drawing.comparedWith
    if (!native && !registered && known?.entry !== entry.id) continue
    const sourceId = registered ? drawing.derivedFrom : native || known.source
    const original = studyImages[known?.reference] ?? entry.versions.find(item => item.id === sourceId)
    if (!original) continue
    pairs.push({
      drawing, original, note: known?.note,
      frameId: registered ? entry.id : drawing.id,
      reverse: registered || native ? drawing.darkBackground : known.dark,
      frame: native ? drawing.comparisonFrame : undefined,
    })
  }
  return pairs.find(pair => pair.drawing.id === selected.id || pair.original.id === selected.id) ?? pairs[0]
}
