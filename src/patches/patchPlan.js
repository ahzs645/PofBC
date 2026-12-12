import { DEFAULT_PAD_MM, DEFAULT_PARAMS, loadSvg, rasterize } from 'patcher'
import { chaikinClosed, resampleClosed, simplifyClosed, traceOutlines } from '../../vendor/patcher/src/digitize/regions.ts'
import { border as borderPath } from '../../vendor/patcher/src/digitize/stitches.ts'
import { stitchDrawing, stitchSettings, replaceEdges } from './patchRendering.js'

// Chaikin smoothing takes a fraction of each segment. After simplification a
// whole straight edge can be one segment, which would round off several cm of
// a name tape. Resample before smoothing so the rounding radius stays local.
export function patchEdges(raster, settings) {
  const { data, width, height } = raster
  const { pxPerMm: ppm, minRegionMm2, border, borderWidthMm } = settings
  const labels = new Uint8Array(width * height)
  for (let i = 0; i < labels.length; i++) labels[i] = data[i * 4 + 3] < 128 ? 255 : 0
  const outlines = traceOutlines(labels, width, height, 20 * minRegionMm2 * ppm * ppm)
  const overlock = border === 'merrow'
  const inner = borderWidthMm * (overlock ? 0.8 : 1)
  const outer = overlock ? borderWidthMm * 0.25 : 0.1
  return outlines.map((raw) => {
    const edge = resampleClosed(simplifyClosed(raw, 0.7), 0.52 * ppm)
    const shape = chaikinClosed(edge, 2).map((v) => v / ppm)
    const rail = resampleClosed(shape, overlock ? 0.48 : 0.38)
    // traceBoundary keeps the interior to the right in screen coordinates.
    return { outline: Float32Array.from(shape), points: Float32Array.from(borderPath(rail, -1, inner, outer)) }
  })
}

export async function planPatch(digitizer, patch, svg, width, border, profile, type) {
  const settings = stitchSettings(patch, width, border, profile, type)
  if (profile === 'classic') return { ...await digitizer.digitize(svg, settings), settings, profile, type, id: patch.id }
  const drawing = loadSvg(stitchDrawing(svg, profile))
  try {
    const raster = await rasterize(drawing, settings.widthMm, settings.pxPerMm, DEFAULT_PAD_MM)
    // The worker takes ownership of the raster buffers.
    const shapes = patchEdges(raster, settings)
    const result = await digitizer.digitizeRaster(raster, { ...DEFAULT_PARAMS, ...settings })
    return { ...replaceEdges(result, shapes), settings, profile, type, id: patch.id }
  } finally {
    URL.revokeObjectURL(drawing.url)
  }
}
