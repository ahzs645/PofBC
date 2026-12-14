// What a poster can export, described for ExportDialog.

const DPI = [50, 100, 150, 200, 300]
const round = (value) => Math.round(value / 100) * 100

/**
 * The poster itself, at its own page size. `meta` is its catalogue card; `tag` names a change made
 * on the stage (a swapped logo, say), which goes into the label and the file name.
 */
export const posterTarget = ({ meta, getSvg, printPdf, tag, noun = 'poster', changed = 'with the swapped logo' }) => {
  const { page } = meta
  const size = `${+page.w.toFixed(2)} × ${+page.h.toFixed(2)} in`
  const widths = [...new Set(DPI.map((dpi) => round(page.w * dpi)))]
  // What the file holds follows what the drawing is made of (the card's `made`), not which poster it is.
  const photo = meta.made === 'mixed' || meta.made === 'photographic'
  return {
    id: 'poster',
    label: tag ? `The ${noun}, ${changed}` : `The ${noun}`,
    getSvg,
    printPdf,
    inches: page,
    dpiBase: page.w,
    widths,
    backgrounds: meta.background
      ? [{ name: 'Its own paper', value: meta.background }]
      : [{ name: 'Transparent', value: null }, { name: 'White', value: '#ffffff' }],
    largeNote: { from: 4800, text: `Large canvases can fail in Safari. Chrome and Firefox handle ${widths.at(-1)} px (300 dpi at ${size}).` },
    vectorNote: (format) => {
      if (format === 'pdf' && printPdf) return `Print PDF · ${size}`
      const drawing = photo ? 'Vector artwork with embedded photographs.' : 'Vector artwork with outlined lettering.'
      return format === 'pdf' ? `${size}, no bleed or crop marks. ${drawing}` : drawing
    },
    fileName: (spec, width) => `${meta.id}${tag ? `-${tag}` : ''}${width ? `-${width}` : ''}.${spec.ext}`
  }
}
