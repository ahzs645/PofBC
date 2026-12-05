# Smokey vector reconstruction

## Deliverables

- `smokey-reconstructed.svg`: master artwork, black vector ink on a transparent canvas, with 24 named top-level layers and 507 path elements, including nonrendering editable glyph guides.
- `smokey-reconstructed.pdf`: one US Letter page, entirely vector artwork, centered with half-inch top/bottom margins.
- `smokey-preview.png`: a 1366 × 2152 pixel white-paper preview rendered from the final SVG.
- `smokey-overlay.png`: final registered pixel-difference image.
- `smokey-detail-comparisons.png`: reference/reconstruction/difference views of six inspected detail areas.
- `smokey-overlay-review.html`: self-contained offline review with source, vector, tinted overlay, split comparison, difference, region selection and layer visibility controls.
- `overlay-measurements.json`: measured global and regional ink agreement, structure counts and PDF verification.

## What kind of reconstruction this is

This is a **hybrid reconstruction**. The hat outer contour, hat lettering, buckle and shovel were rebuilt as native paths with identifiable components. The shovel includes measured centerlines and variable-width profiles rather than a single filled silhouette. Individual letters were drawn without substituting a font. The buckle lettering is cut out of the black plate, so its negative spaces are genuinely transparent.

The very dense organic penwork (fur, plants, tree branches, cloth folds, feet and original signature) is preserved with source-fitted cubic Bézier contours. These are grouped by subject and inspected at enlarged scale. Their origin is source-derived vector fitting; they are not claimed to have been independently hand-drawn. An automatic contour baseline was used for comparison, not delivered as the reconstructed master.

The supplied reference is 683 × 1076 pixels. There is no higher-resolution original in this task. Tiny printed breaks and pixels cannot determine an unambiguous original curve. The final lettering and manufactured parts have smoother curves than the source; the irregular overall design and fine scene content are retained.

## Iterative corrections

1. **Baseline and organic detail:** rendered a full ink-fitting baseline and checked it against the source. Reduced curve smoothing to preserve narrow white channels, thin fur ends and foliage. Split artwork into semantic sections while preserving every source motif.
2. **Independent visual inspection:** checked raised fingers, eyes/highlights, nose, muzzle, mouth, fur, pockets, fly/crotch folds, rolled cuffs, toes, fir, saplings, stump, broad leaves, fallen wood and ground. No omitted major motif or visible seams between layer regions were found.
3. **Hat crown trial and revision:** a more extensive hand redraw made the pleat shapes too generic. Rejected that trial; preserved the original interior pleats and rebuilt only the smooth outer contour from a measured centerline.
4. **Lettering:** corrected the initially too regular hat letters, M width, O proportions, E/Y positions, K breaks and ruling alignment. Kept the unusual buckle second glyph instead of normalizing it to a conventional typeface. Subtracted the engraved letter shapes into transparent holes.
5. **Shovel, first integration:** checked blade perimeter, parallel hatch strokes, bolster, curved neck, gripping-hand overlap and shaft. The overlay exposed thin/displaced shaft strokes and insufficient neck-shadow weight.
6. **Shovel correction and final integration:** corrected pixel-center alignment and actual stroke widths; restored the true lengths of interrupted shaft grain and refined the neck shadow. The shaft regional exact-ink IoU improved from about 43.5% in the first reconstruction to over 92% after correction. Re-rendered the complete composition and checked final overlays.

7. **Final junction check:** closed a 2–3 pixel gap where the left shovel-neck contour meets the blade heel. Kept the already accepted lower curve unchanged and inspected a magnified before/after view.

Only confirmed isolated specks in otherwise empty paper margins were removed; small marks within the drawing were preserved. The final measurements below compare with the **unmodified** source, so those removed specks still count as differences.

## Final measured agreement

Measured by rendering the final SVG at 683 × 1076 pixels and classifying pixels darker than 128/255 as ink. No scaling, image registration warp or alignment adjustment was applied.

- Exact black-ink intersection over union: **90.78%**.
- Source ink with vector ink within one source pixel: **99.81%**.
- Vector ink with source ink within one source pixel: **99.93%**.
- Source ink with vector ink within two source pixels: **99.96%**.
- Symmetric mean ink distance: **0.0544 source pixels**.

These numbers describe rasterized ink agreement and proximity. They do not mean that the drawing is that percentage artistically accurate or that every curve is identical to an unavailable original vector.

| Region | Exact ink IoU | Source ink within 1 px | Vector ink within 1 px |
| --- | ---: | ---: | ---: |
| raised paw | 92.57% | 99.92% | 100.00% |
| hat face | 89.98% | 99.71% | 99.92% |
| fur torso | 92.11% | 99.93% | 99.99% |
| belt | 87.27% | 99.35% | 99.14% |
| trousers cuffs | 90.62% | 99.84% | 99.99% |
| shovel hand | 86.86% | 99.44% | 99.96% |
| shovel shaft | 92.62% | 99.87% | 99.98% |
| feet signature | 90.81% | 99.86% | 100.00% |
| vegetation | 92.55% | 99.96% | 100.00% |

In the difference images, dark gray is shared ink, red is source-only ink, teal is vector-only ink, and white is blank in both. Local manual reconstruction naturally has a lower exact-pixel agreement than source-fitted organic hatching.

## Vector and export checks

The master contains **no embedded images, no live font text, no scripts and no foreign objects**. All visible artwork is paths. Compound holes are transparent. All IDs are unique. The PDF has 1 page, 0 raster image objects and 0 font objects; it contains 501 vector drawing objects. The PDF was re-rendered for visual checking.

The review document embeds the source and difference images intentionally. That does not affect the all-vector master. Its JavaScript syntax and element references were checked. A browser executable was unavailable for an automated interactive browser run; the SVG and PDF were rendered and visually inspected with Inkscape/PyMuPDF.

## Editing and reproduction

Open the master SVG in a vector editor. Named layers cover the foreground, trees, fur/anatomy, hat, clothing, feet, signature and reconstructed details. Hat glyph paths remain individually identifiable. Buckle counterform guides are retained in `defs`; the visible black plate is a compound path after subtraction.

The `editing/` directory contains the separate manual subassemblies. The `rebuild/` directory contains the Python build and comparison helpers. Rebuilding requires Python with NumPy, SciPy, Pillow, svgpathtools, the Potrace shared library, and the Inkscape executable. From the package root, run:

```sh
python rebuild/build_reconstruction.py --version rebuilt --manual editing/manual-specs.json
```

The packaged recipe was unpacked into a fresh directory and run successfully; its raster render was pixel-identical to the final SVG render. Rebuilt interim files go to `build/`. The reference is included under `reference/` solely to keep the user's supplied source and this review recoverable. The signature is reproduced from that reference; no new provenance attribution is asserted.
