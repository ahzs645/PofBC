import drawings from '../gallery/rasterReconstructions.json' with { type: 'json' }

// A print and its drawing have identical dimensions. Use the gallery asset for
// both the card and the dialog, and the uncropped files for the comparison.
export function fittedPrint(id, scan) {
  const drawing = drawings[id]
  const vector = {
    sourceId: scan.sourceId, sourcePage: scan.sourcePage, sourceUrl: scan.sourceUrl,
    sourceLocator: scan.sourceLocator, width: scan.width, height: scan.height, alt: scan.alt,
    label: 'Print reconstruction', caption: drawing.fidelityNote, downloadLabel: 'reconstructed SVG',
    file: drawing.file, displayId: 'redrawn-' + id, evidenceType: 'vector-reconstruction',
    reconstruction: true, sha256: drawing.sha256,
  }
  return {
    artworkNote: 'Reconstruction and original print', compareSpecimens: true,
    images: [vector, scan], comparison: { label: 'Compare the drawing with the print' },
  }
}
