# Corporate name reconstruction

The supplied source is 1124 × 192 pixels. The letters occupy approximately x53–1040 and y106–132. The clean master contains 33 glyph outlines using 16 reusable letter designs. No text objects, raster images or font files are needed.

## Approach

The extended geometric sans lettering was rebuilt from manually defined monoline skeletons: straight stems, rounded rectangular bowls, cubic corner arcs and diagonal strokes. Widths, common weight, height, optical spacing and a small source-registration drift were fitted against the raster. This is geometric reconstruction, not bitmap contour tracing. Repeated glyphs share geometry.

Six stages are retained. The main changes after the first pass were: shared proportions and weight; optical spacing; a second shared-geometry pass; separate B/R bowl anatomy, tighter O corners and A terminal treatment; final spacing.

The master is level, with common cap/baseline construction. The source-fit comparison permits only a common baseline drift of approximately 1.47 source pixels over 1000 pixels. There are no letter-specific vertical shifts or irregular contours fitted to scan defects.

## Files

- `descriptor-tight.svg`: level production master, filled outline paths.
- `descriptor-source-coordinates.svg`: filled outlines placed in original source coordinates for comparison.
- `descriptor-normalized-source-coordinates.svg`: level production geometry positioned with translation only for direct comparison.
- `descriptor-tight-construction.svg`: optional editable centerline source.
- `descriptor-parameters.json` and `descriptor-paths.json`: geometric parameters and outlined paths.
- `descriptor-overlay.png`: source-fit overlap; cyan is source, magenta reconstruction, dark shared.
- `descriptor-overlay-normalized.png`: comparison using a level baseline and translation only.
- `descriptor-comparison.png`: readable source/master comparison.
- `iteration-01.json` … `iteration-06.json`: actual successive parameters and measurements.

## Match and limitations

At the final centerline-render stage the registered descriptor reached 80.61% intersection-over-union and 89.27% Dice, with a mean symmetric boundary difference of 0.30 source pixels. The level master compared with translation only reached 77.12% IoU and 87.08% Dice, with a boundary difference of 0.36 pixels. Native renderer sampling of the exported filled outlines produced 80.28% IoU. Metrics describe this particular low-resolution raster comparison, not historical authenticity or proof of an exact typeface.

The thin original strokes are roughly 2.7 source pixels wide, so a fractional-pixel displacement strongly changes overlap scores. Some residual differences are scan noise, local print irregularity and uneven baseline/height. They were not copied into the reusable geometry. The family is consistent with an extended square sans; exact typeface attribution remains unverified.

## Reproduction

Use system Python with pycairo, Pillow, NumPy and SciPy; run rebuild_descriptor.py and refine_glyphs.py. Inkscape converts the two construction SVGs using object-stroke-to-path, then finalize_descriptor.py strips inherited stroke attributes and prepares filled masters. No downloaded font is required.
