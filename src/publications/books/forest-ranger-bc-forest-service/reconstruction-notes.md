# The Forest Ranger: vector cover, typography revision 2

Revised 6 December 2026 from the user-supplied front-cover photograph.

## Result

The first reconstruction used fitted Besley and URW Bookman substitute outlines. The user correctly identified that the letterforms were still wrong. This revision replaces all 48 printed letters with cover-specific vector geometry derived from the photograph. The paper gradient, bark paths, cover proportions and photographic registration are unchanged.

The selected drawing contains 31 distinct glyph masters: nine main-title masters for 12 instances, 19 caption masters for 33 instances, and three separately drawn small T/h/e masters. The exact historical typeface remains unverified. These are editable cover-specific paths, not an installable font or an original publisher's vector master.

## Why v1 was off

| Feature | Rejected v1 | Revision 2 |
|---|---|---|
| Main R | A thick outward flick at the end of the leg | Narrow returning curl with a near-vertical upturned terminal |
| Main G | Rounded right-hand bowl without the distinct spur | Separate crossbar, upright and lower-right spur |
| E/F/T | Heavy square transitions and different arm endings | Source-specific curved brackets and thinner horizontal slabs |
| N/A | Insufficient contrast between upright, diagonal and fine strokes | Recovered source proportions and stroke contrast |
| Caption e/o | Vertically flattened bowls and counters | Fuller round forms and open counters |
| Caption r/t | Different shoulder, terminal, head and foot | Reconstructed forms based on the photographed specimens |
| Small The | Substitute T brackets, h shoulder and e aperture | Explicit custom curves and straight serif edges |

Optimizing character widths and placements could not correct those structural differences. A high whole-word overlap can hide a conspicuously incorrect R terminal because the shared stem area dominates the score.

## How the revision was made

1. Retained the previous perspective registration: the photographed cover is mapped to a 560 x 875 proportional canvas. No original physical measurement is inferred.
2. Estimated local paper and ink colours to recover soft foreground coverage. The earlier hard colour cutoff lost parts of the faded `in the` lettering and encouraged a flattened e.
3. Separated headline letters by connected ink, rather than rectangular vertical slices. The R's lower-left serif extends left of its neighbouring O's rightmost point; the N and G also overlap in horizontal bounds. This correction restores their complete extremities and removes stray fragments.
4. Aligned repeated specimens into shared masters. All three main Rs share a design; both main Es share another. Caption repetitions include five i specimens, four e specimens, three r/t specimens, and two h/s/o specimens.
5. Fitted vector curves, regularized straight serif/stem runs, and retained genuine counters. Paper padding prevents crop boundaries from flattening round extrema.
6. Replaced the O's traced facets with four smooth cubic quarters on each of its two contours. Cleaned the G bowl and crossbar using source landmarks. The small T/h/e were explicitly drawn after inspecting the photographed contour evidence.
7. Rendered the revised SVG, compared native-size and enlarged samples, and corrected issues in a second visual review. The detached fragments found in an intermediate title draft are absent from the selected cover.
8. Exported the final vector PDF and inspected its rendering, then recomputed every line against a common mask and renderer for v1 and v2.

## Comparable overlap analysis

| Lettering | V1 ink overlap | V2 ink overlap | V1 mean edge error | V2 mean edge error |
|---|---:|---:|---:|---:|
| The | 88.0% | 90.6% | 0.29 px | 0.21 px |
| FOREST | 86.7% | 96.9% | 0.60 px | 0.13 px |
| RANGER | 85.4% | 96.5% | 0.68 px | 0.16 px |
| in the | 64.6% | 92.1% | 0.75 px | 0.16 px |
| British Columbia | 79.1% | 95.1% | 0.50 px | 0.10 px |
| Forest Service | 75.1% | 93.0% | 0.55 px | 0.14 px |

Ink overlap is intersection divided by union of foreground ink pixels. Both vector versions are rendered at four times reference resolution, then downsampled identically. Edge error is the symmetric mean distance between binary boundaries in reference-image pixels. The full data, including precision, recall, 95th-percentile edge distance and all 12 title glyphs, is in `reconstruction/typography-v2/overlap-metrics.json`.

The weakest revised headline glyph is the first R in RANGER, at approximately 94.2% overlap. The shared R master deliberately favors coherent letter construction over copying each printed variation. Every measured headline glyph improves over its v1 counterpart.

These are same-source reconstruction diagnostics. The photograph being measured also supplied the reconstruction evidence. Scores do not prove font identity or recover information below the photograph's resolution. Blur, ink spread, paper curvature, lighting and threshold choice limit precision. Clean geometric curves may have a slightly lower overlap than an unfiltered trace while being better artwork.

The earlier version's published overlap numbers used different RGB masks. Both versions have been recalculated here; use this table for a valid comparison.

## Typeface research

The title's narrow returning R curl and bracketed slab construction make classic Clarendon the strongest visual direction among the inspected specimens. This is an inference, not an exact identification of the printer's foundry or cut. The Linotype family offers different weights whose counter shapes are not interchangeable. Original Monotype specimens also demonstrate variation within the broader Clarendon family.

The lower text remains less certain. URW Bookman maps to the ITC Bookman branch in Artifex's own font configuration. Its failure in v1 does not rule out an older Bookman design; Microsoft's Bookman Old Style history points to earlier Lanston Monotype and ATF models. The selected drawing avoids asserting an unsupported font name by using the observed source letterforms.

Sources inspected for type design, accessed 6 December 2026:

- [Linotype Clarendon family and official specimen images](https://www.myfonts.com/collections/clarendon-font-linotype).
- [Science Museum Group: Monotype New Clarendon Bold, series 618](https://collection.sciencemuseumgroup.org.uk/documents/aa110126545). The specimen's catalogue date is not a date for this brochure.
- [Artifex: URW Bookman font mapping](https://github.com/ArtifexSoftware/urw-base35-fonts/blob/master/fontconfig/urw-bookman.conf).
- [Microsoft: Bookman Old Style history](https://learn.microsoft.com/en-us/typography/font-list/bookman-old-style).

No commercial font binaries or specimen artwork are embedded in the final cover.

## Deliverables and scope

- `front.svg`: complete cover as editable vector paths and a gradient.
- `front.pdf`: single-page vector export, containing no raster images and no font resources.
- `front.png`: 1120 x 1750 preview of the selected SVG.
- `comparison.png`: rectified photograph, v1 and v2 at a common cover scale.
- `lettering-comparison.png`: all six lines in source/v1/v2 columns.
- `typography-detail.png`: enlarged R/G/E/e/r/t diagnostic comparisons.
- `ink-overlap.png`: ink-only overlays; dark is shared ink, magenta is source-only, cyan is vector-only.
- `overlay.png`: 50:50 full-cover photographic/vector blend for registration review.
- `reconstruction-review.pdf`: three-page illustrated review.
- `source.jpg` and `front-reference.png`: unchanged source photograph and its registered crop.

The SVG has 55 path elements: seven bark-tone paths and 48 lettering paths. It has no image nodes and no live text nodes. The cover PDF has one page, no embedded images and no fonts. The review PDF intentionally includes photographic comparison images.

Only the supplied front cover is documented. No original back, interior, folds or binding has been invented. Publication date, edition, printer, original typeface, original inks and physical trim size remain unknown. The 420 x 656.25 point PDF page is the exporter mapping of the 560 x 875 coordinate canvas, not a verified historical print size. A production print layout would need an agreed trim size and bleed.

## Reproduce or edit

`reconstruction/text-outlines.xml` is the selected six-group lettering fragment. Master paths and placements are stored in the JSON files under `reconstruction/typography-v2/`. Editing those paths edits the actual letter designs; editing only width/height would repeat the v1 problem.

Run from the book folder:

```sh
python reconstruction/typography-v2/build_lettering.py
python reconstruction/build.py
python reconstruction/review.py
python reconstruction/make_report.py
```

The master assembler uses Python's standard library. The cover build uses Pillow, NumPy, SciPy, system libpotrace and Inkscape. The review uses Pillow, NumPy, SciPy, Inkscape, ReportLab and DejaVu Sans for report labels. No font is required by the cover SVG or PDF. Review intermediate renders are created under `reconstruction/review-tmp/` and need not be published.

The archived `typography-v2/v1-text-outlines.xml` exists only to reproduce the comparison. Rejected substitute-font fitting scripts have been removed from the selected artwork package.
