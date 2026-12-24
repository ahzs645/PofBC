# B.C. Electric — vector reconstruction

Reconstructed from the supplied 604 × 613 pixel screenshot on 29 November 2026.

## Files

| File | Purpose |
| --- | --- |
| `BC-Electric-recreated.svg` | Full composition with light paper, blue stripe, black bird and oval, and custom outlined lettering. Named layers keep the major elements separate. |
| `BC-Electric-transparent.svg` | Tightly framed black emblem with true transparent openings and lettering. No paper or stripe. It uses a compound path, with no raster mask. |
| `BC-Electric-recreated.png` | 2416 × 2452 pixel preview of the full composition. |
| `BC-Electric-transparent.png` | 1748 × 2000 pixel preview with alpha transparency. |
| `BC-Electric-overlap-check.png` | Comparison sheet with the screenshot, reconstruction, 50% overlay, bird differences and enlarged lettering differences. |
| `BC-Electric-overlay-50pct.png` | Direct 50/50 overlay at the screenshot's original dimensions. |
| `BC-Electric-difference.png` | Direct comparison of the thresholded dark emblem: dark indicates agreement, magenta source-only, cyan reconstruction-only. |
| `BC-Electric-overlap-metrics.json` | Final measurements, thresholds, regions, earlier passes and limitations. |
| `BC-Electric-file-validation.json` | Vector-content and transparency checks. |
| `source/BC-Electric-reference-sRGB.png` | Supplied reference converted through its embedded colour profile into sRGB for comparison. |
| `source/BC-Electric-lettering-editable.svg` | Thirteen individually editable letter and punctuation paths in the original image coordinates. |
| `source/BC-Electric-lettering-knockout.svg` | Clean Boolean union of the lettering for a transparent knockout. |
| `source/geometry.py` | Manually constructed bird, oval, blue-band and internal-detail geometry. |
| `source/rebuild_vectors.py` | Small reproducible builder for the two delivered SVGs. Requires Python and lxml; uses no external fonts or image tracing. |

## Reconstruction approach

The bird and oval were constructed as cubic Bézier curves and intentional internal shapes. The separate crown uprights, both light wing slivers, the beak hooks and notch, eye ring, cheek marks, U-shaped face ribbon and neck incision were treated as distinct features. The oval's asymmetry and the blue stripe's slight slope were retained.

The script was constructed as letter shapes, with no substituted font. Its existing control points were refined numerically against the reference, followed by visual inspection and explicit cleanup of the joins. Boolean union makes the final lettering safe to use as a knockout. Microscopic loops produced during fitting/union were removed. The separate editable character source is supplied so future changes can be made letter by letter.

The final artwork contains only vector shapes. It has no embedded raster image, no live font requirement, no filter and no bitmap mask. A raster preview is a separate convenience file; the SVG remains scalable.

## Iterative checks and corrections

The artwork was kept in the source's coordinate system throughout; no final scale or alignment adjustment was used to inflate the comparison.

1. The first silhouette pass was compared to the source using a 50% overlay and a coloured difference view.
2. The oval's upper contour and lower-left curve were adjusted to match the specimen's uneven shape. Bird detail refinements corrected the facial ribbon, neck dot and pale beak strip.
3. A separate visual review identified the beak ribbon's arch and the pupil's position as the remaining meaningful offsets. The ribbon was raised and its tip shortened; the pupil was shifted slightly upward and right.
4. Lettering was checked separately. Candidates with tiny unintended gaps at the E/l/e joins were rejected even when they produced a slightly higher overlap score.
5. The final transparent compound path was rendered and compared against the layered full composition. Their dark silhouettes agree at over 99.99% at 4× rendering scale; the tiny remaining difference is at antialiased boundaries.

### Final comparison

| Region | Silhouette overlap (IoU) | Mean boundary difference | 95th-percentile boundary difference |
| --- | ---: | ---: | ---: |
| Bird and its internal details | 95.5% | 0.52 px | 1.41 px |
| Oval exterior | 99.3% | 0.53 px | 1.41 px |
| Lettering | 94.8% | 0.26 px | 1.00 px |
| Whole dark emblem | 97.3% | 0.51 px | 1.41 px |

The bird's silhouette overlap improved from 93.8% to 95.5%, and the oval exterior from 98.0% to 99.3%, over the recorded geometry passes.

IoU means the area shared by the source and reconstructed masks divided by their combined area. Boundary distances are symmetric Euclidean distances measured at the original screenshot scale. The SVG was rendered at 4× and downsampled with Lanczos before comparison.

For the dark mask, the maximum sRGB channel must be below 128; isolated components smaller than 3 pixels are removed and pinholes up to 3 pixels are filled. The separate lettering measurement uses mean sRGB above 135 in x125:469/y390:458, with no morphology. This separate threshold measures the light lettering independently of the much larger black oval. Exact masks and coordinates are recorded in the metrics file.

## Colours and uncertainty

| Element | Approximate sRGB colour |
| --- | --- |
| Black | `#000000` |
| Blue stripe | `#0164AB` |
| Light paper / lettering | `#FFFFE2` |

These are approximations sampled from the supplied image after colour-profile conversion. They are not verified historical ink or brand specifications. The background represents the scanned paper's appearance.

The source is a small, softened printed image with vertical scan marks and surface texture. The reconstruction removes those defects while preserving visible design geometry. The small lower E/l/e joins remain a little fuller and smoother than the screenshot. Fine brush-edge irregularities and a few subpixel contours cannot be established definitively from this reference.

This is a reconstruction of the supplied specimen, not a recovered original master. The original typeface and date of this particular rendition have not been independently verified.

## Editing and reuse

Open either SVG in a vector editor. The full composition has named layers for paper, stripe, silhouette, bird details and lettering. Individual colour values can be edited directly. For a new background, use the transparent version: its light areas are actual openings, so the new background will show through.

For character-level changes, open `source/BC-Electric-lettering-editable.svg`; its coordinates match the full composition. The visible artwork uses the cleaned union in `source/BC-Electric-lettering-knockout.svg`.

To rebuild the SVGs, run `python source/rebuild_vectors.py` from the extracted package. The script writes both SVGs beside this README.
