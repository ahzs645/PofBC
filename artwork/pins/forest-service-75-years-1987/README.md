# Forest Service 75 years button, 1912–1987

This is a **modern reconstruction**, not an authenticated publisher master. The supplied front photograph shows **1912**, **75 YEARS**, **1987**, and **“Managing For / The Future”**. These inscriptions support the anniversary description; they do not establish an exact issue date, production quantity, dimensions, or adoption date for the logo.

The refined drawing is `src/pins/forest-service/forest-service-75-years-1987.svg`. The drawing and 3D print share the same artwork. Its background is a reusable SVG pattern built from one master tree.

## Editing the artwork

The pin’s **About** panel offers an [editable SVG](../../../public/pins/forest-service-75-years-1987-editable.svg). Install P052 Bold and Lilita One before opening it in a vector editor. The five named layers hold the paper, the forest, the oval, the ribbon and the slogan. The shared oval includes its own Kabel Black outlines. Editing those outlines requires no Kabel installation.

The two slogan lines are editable text objects, with quotation marks positioned separately. Each ribbon letter is live text rotated to the tangent of the band. Change the words in `typography.py` and `ribbon_geometry.py` and rebuild to lay out a different phrase. The print and model use the matching outlined SVG. Direct edits to a generated SVG will be replaced when the builder runs.

The right date panel and return reference the left shapes with SVG `use`. The ribbon and oval share the same axis and tilt. The forest rows reference one master conifer. Change the tree spacing in `tree-pattern.json`. The build reads the original 22 oval paths from the same source as the 1993 pin.

## References and layout

- `reference-front.webp` and `reference-back.webp` are the supplied photographs of the actual button. Glare, perspective, print texture and the seller watermark are retained as evidence.
- `reference-clean-guide.webp` is the subsequently supplied 2048 × 2048 clean/generated image. It supplies the three reconstruction colours. The specimen photograph sets the layout. A modern guide does not authenticate historical typography or production geometry.

The clean guide places the oval and ribbon lower than the photographed specimen. The comparison defaults to **Pin photograph**. Both are available through **Pin photograph / Clean guide** and **Reconstruction / Reference / Overlay**, with opacity control. Selecting a comparison while viewing the 3D object returns to Drawing.

The photograph is approximately normalized to the rim: sixteen manually selected outer-rim points were fitted to an ellipse and mapped to the fixed 1000 × 1000 drawing frame. The rim fit has a 3.59-source-pixel RMS residual. This is one affine normalization, not exact planar rectification of a domed object. Dome distortion, glare, perspective and print texture remain. The same registration is used for every before/after candidate.

See [registration parameters](qa/registration.json), [rim landmarks](qa/photo-rim-registration.webp) and [photograph and guide scores](qa/photo-overlap.json).

### Fixed-frame overlap

The comparison starts with the drawing at `1ec216b90`, which followed the modern guide. The lower edge of the ribbon was at y = 602. It is at 562 in the registered photograph and 561 in the revised drawing. The change also removes the guide’s dark outer line. That line became a broad solid stripe when the 3D model wrapped the print around its edge.

![Original button and two fixed-position ink comparisons](qa/photo-overlap.png)

| Area | Photo before | Photo revised | Guide before | Guide revised |
| --- | ---: | ---: | ---: | ---: |
| Ribbon ink | 0.1096 | 0.7452 | 0.7469 | 0.1411 |
| 75 YEARS | 0.0005 | 0.7723 | 0.7752 | 0.0001 |
| Both dates | 0.0819 | 0.6853 | 0.4992 | 0.0410 |
| Forest Service oval | 0.2159 | 0.6255 | 0.3160 | 0.2053 |
| Quoted slogan | 0.1733 | 0.7800 | 0.7422 | 0.1732 |
| Upper-right trees | 0.1415 | 0.7987 | 0.9463 | 0.1377 |

[The script](qa/photo-overlap.py) divides the intersection of two masks by their union (IoU). It renders each SVG part independently in the original 1000-unit artboard and compares it with the corresponding print in each fixed reference. It never moves a part during scoring. Dark green uses red below 112 and green exceeding red by more than 12. The light lettering is enclosed by the band after a two-pixel closing to bridge breaks in the photographed print. The tree comparison uses a clear patch at x 529–813, y 156–380. The photograph’s halftone, glare, watermark and residual distortion make these scores approximate. Small shifts affect thin letters strongly. A low score can reflect placement alone.

The earlier clean-guide trials remain in [the typography review](qa/typography-review.md), [whole-face overlays](qa/reference-overlays.webp) and [crop metrics](qa/fixed-crop-metrics.json). Those compare a different pair of drawings. `qa/before.svg` predates the guide-based version.

## Shared Forest Service emblem

All **22 existing path geometries** inside `tbt-forest-service` in `src/pins/forest-service/three-billionth-tree-1993.svg` are reused. Its source metadata identifies the requested [Departmental Logos → Forests → Forest Service](https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service) recipe, monochrome treatment, outlined Kabel Black lettering and Forest Oval engine revision `44ec88fc53cd2e4eb45e1f15ab094a98582a0fc2`.

The builder changes placement, identifiers and paint while preserving every source `d` string. SHA-256 of the 22 ordered path strings joined by newlines:

`fc5912f7a7d1c57fed0e901375689548d5f720cdb2830aade7cefe40a0e310a8`

The shared logo has heavier lettering, diamond separators and a different landscape from the supplied references. Those differences remain visible in the overlays. The shared vector is itself a documented reconstruction.

## Reusable forest pattern

`tree-pattern.json` is the editable parameter source. `tree_pattern.py` generates one master conifer path, ten horizontal SVG patterns, two shared uses per tile, finite painted row rectangles and the lower solid field.

Ten row patterns retain the changing tree sizes and vertical gaps. A uniform two-dimensional tile would lose that arrangement. The tree path is defined once; changing its trunk-width ratio updates every tree.

All patterns use `patternUnits="userSpaceOnUse"`. Row placement and reference images use the same drawing coordinates. The circular clip contains the trees without moving the overlay.

The shared tree centres are 100.5 units apart in the registered 1000-unit frame. The two-tree tile spans 201 units. Each row has its own phase, height and crown width. The trunk is 12.8% of crown width. The solid field starts at y = 688.

The standalone [tree pattern](tree-pattern.svg) is reusable separately from the logo and lettering. A parameter hash in the full SVG detects stale output after JSON edits. SVG export retains the patterns and excludes comparison images.

## Refined typography and ribbon

P052 Bold supplies the outlined slogan and quotes. Both lines have a −9.1° rotation with separately fitted slants and enlarged lowered capitals. See `typography.py`.

Both date panels share the same master. `ribbon_geometry.py` defines the two returns, centre strip and lettering. A −1.35° turn carries the oval, all five panels and their lettering together. Lilita One is a modern substitute. The dates use a 28.5-unit cap height and 79-unit advance. The central phrase has a 34-unit cap height, 228-unit advance and independent spacing corrections for the 75, YE, EA and AR pairs. The extra space at YE keeps those outlines separate. The paper-coloured stroke radius is 0.010 em. Both faces are approximations. The historical fonts are unknown.

### Palette and font sources

The palette is cream `#F3F5ED`, dark green `#1D4727` and pale green `#A2BFA3`, sampled from the clean guide. These are reconstruction colours, not verified historical ink specifications.

- P052 Bold is read from [URW Base35](https://github.com/ArtifexSoftware/urw-base35-fonts); [upstream family alias](https://github.com/ArtifexSoftware/urw-base35-fonts/blob/master/fontconfig/urw-p052.conf). No P052 font program is redistributed here.
- [Lilita One](https://github.com/google/fonts/tree/main/ofl/lilitaone) is included under `fonts/` with its SIL Open Font License and font log; [upstream project](https://github.com/googlefonts/lilitaone).
- P052-Bold.otf SHA-256: `ba6503baaf0f9e4e40a69cc4c0e57049fbde313fe183aba8fe823208337a94af`.
- LilitaOne-Regular.ttf SHA-256: `f5b641c45c69d772ee4eda687bc9fda411d5cad6b0b45371491da4580cbc8d59`.

## Object and 3D model

The front is a glossy printed round button with a rolled edge. The reverse shows a broad silver metal shoulder, recessed centre and brass-coloured safety pin below centre. The wrap edge appears to read **P.J. NOVELTY CO. LTD.**; punctuation and spacing are faint. The seller watermark is part of the reference photo, not the reconstructed print.

`forest-service-75-years-1987-domed.glb` comes from the production printed-button and GLB pipeline. It has the refined texture, glossy celluloid face, rolled rim, recessed back and lower brass-coloured brooch fitting. The maker inscription is documented but not reproduced on the wrap.

The model embeds a 2048 × 2048 PNG rendered from the SVG, with 12 meshes and four materials. Its approximately 57 × 57 × 4.845 mm overall dimensions are illustrative. The crown rises 1.425 mm above a 3.42 mm rim. Neither reference provides a measured side profile. The SVG remains the editable master. The updated GLB validates with zero errors and zero warnings; informational notices are retained in the [validator report](qa/gltf-validation.json).

## Rebuilding

From the repository root:

```bash
python3 artwork/pins/forest-service-75-years-1987/build.py
python3 artwork/pins/forest-service-75-years-1987/tree_pattern.py artwork/pins/forest-service-75-years-1987/tree-pattern.svg
python3 artwork/pins/forest-service-75-years-1987/qa/photo-overlap.py
node artwork/pins/forest-service-75-years-1987/export-glb.mjs
```

The drawing builder requires fontTools and defaults to `/usr/share/fonts/opentype/urw-base35/P052-Bold.otf` plus included Lilita One. Override `--slogan-font` or `--ribbon-font` for another installation. The overlap script uses the existing registered references with Pillow, NumPy, SciPy and resvg. It loads the earlier SVG from Git. If needed, pass a local copy of that version as the first argument. GLB export uses the optional Node canvas adapter `@napi-rs/canvas`.

## Viewer checks

With both fonts loaded, the live and outlined versions were compared at 2,000 pixels across. Dark-ink intersection over union exceeded 99% for both the ribbon area and the slogan area in Chromium and Inkscape. This measures agreement between the two exports, independent of the photograph.

The live comparison controls were checked at 390 and 1280 pixels. Both sources use the same drawing coordinate system. The SVG export omits the reference image and hotspots. The foreground targets follow the tree rows in the hit order so their labels and lettering remain selectable.
