# Forest Service 75 years button, 1912–1987

This is a **modern reconstruction**, not an authenticated publisher master. The supplied front photograph shows **1912**, **75 YEARS**, **1987**, and **“Managing For / The Future”**. These inscriptions support the anniversary description; they do not establish an exact issue date, production quantity, dimensions, or adoption date for the logo.

The refined drawing is `src/pins/forest-service/forest-service-75-years-1987.svg`. The drawing and 3D print share the same artwork. Its background is a reusable SVG pattern built from one master tree.

## References and layout

- `reference-front.webp` and `reference-back.webp` are the supplied photographs of the actual button. Glare, perspective, print texture and the seller watermark are retained as evidence.
- `reference-clean-guide.webp` is the subsequently supplied 2048 × 2048 clean/generated image. It is the provisional layout target for the refined lettering, ribbon, trees and palette. A modern guide does not authenticate historical typography or production geometry.

The clean guide places the oval and ribbon lower than the photographed specimen. Both are available through **Clean guide / Pin photograph** and **Reconstruction / Reference / Overlay**, with opacity control. Selecting a comparison while viewing the 3D object returns to Drawing.

The photograph is approximately normalized to the rim: sixteen manually selected outer-rim points were fitted to an ellipse and mapped to the fixed 1000 × 1000 drawing frame. The rim fit has a 3.59-source-pixel RMS residual. This is one affine normalization, not exact planar rectification of a domed object. Dome distortion, glare, perspective and print texture remain. The same registration is used for every before/after candidate.

See [registration parameters](qa/registration.json), [rim landmarks](qa/photo-rim-registration.webp), [whole-face overlays](qa/reference-overlays.webp), and [local checks](qa/detail-overlays.png). The previous vector is retained as `qa/before.svg`.

## Shared Forest Service emblem

All **22 existing path geometries** inside `tbt-forest-service` in `src/pins/forest-service/three-billionth-tree-1993.svg` are reused. Its source metadata identifies the requested [Departmental Logos → Forests → Forest Service](https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service) recipe, monochrome treatment, outlined Kabel Black lettering and Forest Oval engine revision `44ec88fc53cd2e4eb45e1f15ab094a98582a0fc2`.

The builder changes placement, identifiers and paint while preserving every source `d` string. SHA-256 of the 22 ordered path strings joined by newlines:

`fc5912f7a7d1c57fed0e901375689548d5f720cdb2830aade7cefe40a0e310a8`

The shared logo has heavier lettering, diamond separators and a different landscape from the supplied references. Those differences remain visible in the overlays. The shared vector is itself a documented reconstruction.

## Reusable forest pattern

`tree-pattern.json` is the editable parameter source. `tree_pattern.py` generates one master conifer path, ten horizontal SVG patterns, two shared uses per tile, finite painted row rectangles and the lower solid field.

Ten row patterns retain the changing tree sizes and vertical gaps. A uniform two-dimensional tile would lose that arrangement. The tree path is defined once; changing its trunk-width ratio updates every tree.

All patterns use `patternUnits="userSpaceOnUse"`. Row placement and reference images use the same drawing coordinates. The circular clip contains the trees without moving the overlay.

Measurements use the clean guide's 2048-pixel coordinates, mapped to the 1000-unit SVG:

| Control | Value | Meaning |
| --- | ---: | --- |
| Horizontal pitch | 207.5 | Neighbouring tree centres, in source pixels |
| Global phase | −4 | Horizontal source-pixel offset |
| Alternating row phase | 0 / 0.5 | Fraction of horizontal pitch |
| Trunk width | 0.128 | Fraction of crown width |
| Solid field starts | 1487 | Source y; 726.074 SVG units |
| Tree colour | `#A2BFA3` | Sampled from the clean guide |

Each row controls its top, crown width, crown height and trunk height. Two repeats share a 415-source-pixel tile to avoid fractional-tile rounding in the production 2048-pixel resvg texture. This remains shared geometry. Slight irregularities in individual guide trees are regularized.

The standalone [tree pattern](tree-pattern.svg) is reusable separately from the logo and lettering. A parameter hash in the full SVG detects stale output after JSON edits. SVG export retains the patterns and excludes comparison images.

## Refined typography and ribbon

The previous drawing used Nimbus Roman Bold Italic for the slogan and URW Bookman Demi for the anniversary. Overlays exposed differences in the `a`, `g`, capitals, quotes, weight and ribbon geometry.

| Element | Refined treatment | Reason |
| --- | --- | --- |
| Slogan | P052 Bold with fitted mechanical oblique | Roman-style letter construction fits the references better than true italic candidates |
| Capitals and spacing | Enlarged, lowered capitals; separate line fitting; tight tracking | Fits the larger M, F and T and compact arrangement |
| Quotes | Outlined P052 curly quotation glyphs | Replaces constructed parallelograms |
| Anniversary | Lilita One with 0.015-em-radius matching stroke | Heavy rounded sans shapes fit better than Bookman's slab serifs |
| Ribbon | Two date panels, two folded returns and one centre band | Recreates raised ends and overlapping folds with transparent gaps |

P052 is URW's Palatino-compatible family. The comparison supports a Palatino-style bold construction, not an exact historical font identification. Lilita One is a modern substitute: its upstream copyright is 2011, so it cannot have been the 1987 printing font. All final lettering is outlined, with no live text or external font dependencies.

The slogan has an overall −8° rotation and separately fitted slants/cap proportions in `typography.py`. The central **75 YEARS** run uses a 32.5-unit nominal cap height, 222-unit advance, −0.4° centre angle and −1-unit y offset on the shared elliptical baseline. The dates retain smaller cap/advance settings. Glyphs are scaled before tangent rotation.

`ribbon_geometry.py` records constructed curves and landmarks. There is no automatic bitmap tracing.

### Overlap metrics and their limits

[Fixed-crop metrics](qa/fixed-crop-metrics.json) compare 2048-pixel renders in the same frame. Intersection-over-union (IoU) is overlapping mask area divided by the area occupied by either mask. These are local diagnostics, not font-identification confidence or whole-pin accuracy percentages.

| Fixed clean-guide crop | Previous | Refined | Scope |
| --- | ---: | ---: | --- |
| Upper-right trees | 0.3102 | 0.9618 | Unobscured tree masks; per-image palettes avoid rewarding colour changes |
| Ribbon and folds | 0.1619 | 0.5504 | All dark ink in crop, including the intentionally different lower shared oval |
| Slogan and quotes | 0.1601 | 0.7599 | All dark ink in crop, including adjacent ink at its edges |

[Typography review](qa/typography-review.md) separates isolated glyph shape comparisons from actual assembled placement. Shape tests fit each glyph to its ink box and remove its arc angle, so their higher scores must not be reported as artwork fidelity. For actual previous/refined central ribbon paths and strokes, shape-only mean IoU changes from 0.6832 to 0.8506 against the clean guide and 0.6291 to 0.7983 against the photograph. The guide samples 75YEARS; the photograph samples the five reliably isolated YEARS glyphs.

Fixed-position clean-guide overlap is 0.7621 for Managing For, 0.7543 for The Future and 0.7429 for the refined central anniversary phrase. The original photograph supports glyph-shape comparison, but glare, texture and dome distortion prevent a clean ground-truth mask.

### Palette and font sources

The palette is cream `#F3F5ED`, dark green `#1D4727` and pale green `#A2BFA3`, sampled from the clean guide. These are reconstruction colours, not verified historical ink specifications.

- P052 Bold is read from [URW Base35](https://github.com/ArtifexSoftware/urw-base35-fonts); [upstream family alias](https://github.com/ArtifexSoftware/urw-base35-fonts/blob/master/fontconfig/urw-p052.conf). No P052 font program is redistributed here.
- [Lilita One](https://github.com/google/fonts/tree/main/ofl/lilitaone) is included under `fonts/` with its SIL Open Font License and font log; [upstream project](https://github.com/googlefonts/lilitaone).
- P052-Bold.otf SHA-256: `ba6503baaf0f9e4e40a69cc4c0e57049fbde313fe183aba8fe823208337a94af`.
- LilitaOne-Regular.ttf SHA-256: `f5b641c45c69d772ee4eda687bc9fda411d5cad6b0b45371491da4580cbc8d59`.

## Object and 3D model

The front is a glossy printed round button with a rolled edge. The reverse shows a broad silver metal shoulder, recessed centre and brass-coloured safety pin below centre. The wrap edge appears to read **P.J. NOVELTY CO. LTD.**; punctuation and spacing are faint. The seller watermark is part of the reference photo, not the reconstructed print.

`forest-service-75-years-1987-domed.glb` comes from the production printed-button and GLB pipeline. It has the refined texture, glossy celluloid face, rolled rim, recessed back and lower brass-coloured brooch fitting. The maker inscription is documented but not reproduced on the wrap.

The model embeds a 2048 × 2048 PNG rendered from the SVG, with 12 meshes and four materials. Its approximately 57 × 57 × 9.69 mm overall dimensions are illustrative; neither reference provides a physical scale. The SVG remains the editable master. The updated GLB validates with zero errors and zero warnings; informational notices are retained in the [validator report](qa/gltf-validation.json).

## Rebuilding

From the repository root:

```bash
python3 artwork/pins/forest-service-75-years-1987/build.py
python3 artwork/pins/forest-service-75-years-1987/tree_pattern.py artwork/pins/forest-service-75-years-1987/tree-pattern.svg
python3 artwork/pins/forest-service-75-years-1987/qa/register-references.py
python3 artwork/pins/forest-service-75-years-1987/qa/build-comparison.py
node artwork/pins/forest-service-75-years-1987/export-glb.mjs
```

The drawing builder requires fontTools and defaults to `/usr/share/fonts/opentype/urw-base35/P052-Bold.otf` plus included Lilita One. Override `--slogan-font` or `--ribbon-font` for another installation. Registration needs Pillow, NumPy and SciPy; comparison uses Pillow, NumPy and resvg. GLB export uses the optional Node canvas adapter `@napi-rs/canvas`.

## Validation and viewer limits

The refinement passed 40 focused tests covering the catalogue, construction, shared oval, brooch fitting, recessed back, tree definitions/parameter hash and legacy/named reference resolution. A production build of the actual Pins view passed (726 modules). The actual SVG export function was checked with both sources: reference images and hotspots are removed, pattern definitions remain, and export does not mutate the live comparison layer.

Forest row rectangles also cover their transparent gaps for hit testing. Foreground targets come later in the established body → trees → emblem → anniversary → slogan order. This preserves their priority structurally; it was not a live pointer test.

Live browser interaction and deployment of this refinement are not verified by these checks. The previous pin addition's site build succeeded, but its GitHub Pages publication timed out. A review branch or rendered proof is not evidence of a successful live release.
