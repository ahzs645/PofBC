# Monogram reconstruction

The mark was rebuilt as three independent solid bands using straight stems and a small number of cubic Bézier segments: the long left stem and lower outer arc; the right stem and upper arc; and the central c.

## Refinement

1. Initial approximate concentric geometry: silhouette IoU 91.39%.
2. Adjusted stem widths, arc extrema, counter openings, and end angles: IoU 95.68%.
3. Refined the lower outer arc, upper counter, and lower c terminal: IoU 96.21%.

The native SVG was independently rendered with Inkscape; details are in `symbol-metrics.json`. All positions use the 504 × 280 source-image coordinate system. Three separate filled paths; no raster image, tracing algorithm, fonts, clipping, filters, or strokes.

The figures compare a denoised silhouette, obtained by Gaussian smoothing at sigma 0.8 px and thresholding ink coverage at 0.275. Halftone dots and isolated scanning dust are not intended features. The final 95th-percentile boundary discrepancy is 1 px at the source size, within the visibly irregular source edge. The gray (#777777) is a scan-matched presentation value, not an authenticated original ink color. Monochrome production artwork can simply recolor all paths black.

`symbol-path-data.json` provides ready-to-insert SVG d strings; `symbol-paths.json` preserves explicit Bézier commands. The script documents all three stages. The red/cyan comparisons show red = source silhouette only, cyan = vector only, dark = overlap.
