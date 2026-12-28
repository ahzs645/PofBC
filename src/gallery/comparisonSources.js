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
  // The badge is a separate catalogue record. Use its full SVG, framed
  // in original page coordinates, to compare the isolated centre at 1:1.
  if (selected?.badgeDetail) {
    const { specimen, file, frame, crop, paper, note } = selected.badgeDetail
    return {
      drawing: selected, original: { id: specimen, file, versionLabel: 'Published fire badge' },
      frameId: selected.id, frame, crop, paper, note,
    }
  }
  // A separate impression may have its own scale and rotation. Its
  // comparison uses the same drawing as the primary published image.
  if (selected?.comparisonDrawing) {
    const drawing = entry.versions.find(item => item.id === selected.comparisonDrawing)
    if (drawing) return {
      drawing, original: selected, reverse: selected.darkBackground,
      frame: selected.comparisonFrame, frameId: selected.id, crop: selected.comparisonCrop,
    }
  }
  if (!selected) return undefined
  for (const drawing of entry.versions ?? []) {
    const known = earlier[drawing.id]
    const registered = drawing.evidenceType === 'raster-reconstruction'
    const native = drawing.isVector && !drawing.reconstruction && drawing.comparedWith
    if (!native && !registered && known?.entry !== entry.id) continue
    // The same scan may have a later vector match as well as a study.
    // Keep its drawing reachable from both sides of the original pair.
    if (native && selected.id === native && entry.versions.some(v =>
      v.evidenceType === 'raster-reconstruction' && v.derivedFrom === native)) continue
    const sourceId = registered ? drawing.derivedFrom : native || known.source
    const original = studyImages[known?.reference] ?? entry.versions.find(item => item.id === sourceId)
    if (!original) continue
    // Colourways and alternate impressions can have unrelated crops.
    // Never show another version’s comparison as the selected file’s.
    if (drawing.id !== selected.id && original.id !== selected.id) continue
    return {
      drawing, original, note: known?.note,
      frameId: registered ? entry.id : drawing.id,
      reverse: registered || native ? drawing.darkBackground : known.dark,
      frame: native ? drawing.comparisonFrame : undefined,
    }
  }
  return undefined
}
