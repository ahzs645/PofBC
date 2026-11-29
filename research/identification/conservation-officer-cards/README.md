# Conservation Officer identification-card studies

Four supplied crops are preserved byte for byte under `public/identification/references/`.
They are the sole evidence for these particular card layouts. The holder labels below
are transcriptions of their inscriptions, not identifications from the portraits.
The original document, issue dates, actual dimensions, reverse sides and construction
materials have not been established from these crops.

| Study | Supplied file | Reference pixels | Paper-insert crop, x/y/w/h | Working size |
| --- | --- | --- | --- | --- |
| R.K. Leighton, No. 34 | page-4-selection-2.png | 675 × 491 | 26 / 27 / 608 / 425 | 90 × 62.911184 mm |
| R.W. Sinclair, No. 108 | page-7-selection-3.png | 416 × 264 | 0 / 0 / 416 / 264 | 90 × 57.115385 mm |
| J.N. Lenfesty, No. 1317 | page-11-selection-5.png | 589 × 379 | 18 / 14 / 556 / 351 | 90 × 56.816547 mm |
| W.H. Fowkes, No. 39 | page-12-selection-6(1).png | 607 × 342 | 0 / 0 / 607 / 342 | 90 × 50.708402 mm |

**All physical sizes are unmeasured working assumptions.** A common 90 mm width makes
the models useful to inspect while preserving each observed aspect ratio. It does not
assert a historic card format or force these cards into the modern ID-1 ratio.
The flat reconstruction is the paper insert. The pouch is modeled separately.

## Delivered files and reusable fields

Each `public/identification/<id>/` folder has:

- `front.svg`: vector static text and artwork, with editable name, number and role text.
  The used open fonts are embedded, and each dynamic node has `data-field-id` metadata.
- `outlined.svg`: the same layout with every text field converted to vector paths.
- `blank.svg`: printed vector layout without personal name, card number, portrait or
  signature drawings. The printed appointment wording remains available.
- `original.template-printer.zip`: a version-1 portable package with the front SVG,
  correctly positioned fields, sample data, relevant fonts and licences, provenance
  notes and laminate presentation settings. No reference scan or invented reverse is
  included. ZIP timestamps and entry ordering are fixed for reproducible builds.
- `portrait.png`, where applicable: a separately retained crop of the supplied photograph.

The **Leighton outlined card is wholly vector**: no images and no font dependencies.
The other three filled cards are **mixed media**, because they preserve photographs.
Their printed layout, coats of arms and authored signature approximations are vector;
the photographs are not represented as vector artwork. All four blank layouts are
vector. No automatic image tracing is used.

The node IDs `pofbc-field-name`, `pofbc-field-number` and `pofbc-field-role` are intentionally
prefixed: the printer's sanitizer removes bare `name` and `role` IDs as DOM clobbering
names. Logical field keys remain `name`, `number` and `role`. The named groups
`portrait` and `signatures` can be hidden independently. Static text is grouped and
outlined; changing its wording requires replacing its outlines or rebuilding the
authored text specification.

## Coat-of-arms sources

Leighton, Sinclair and Lenfesty reuse the path coordinates from
`artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg`.
That file is an existing PofBC **manual reconstruction** of an engraving in the 1960
Provincial Museum report, printed in 1961. It is not an authenticated printer's master.
Its own source and interpretive limits remain in the held SVG and the earlier
`research/identity/recreation-conservation-2026-11-21/notes/Supporting_Coat_of_Arms.md`.

The card impressions are related but have not been proved to use that identical
engraving. The source path coordinates are reused unchanged and uniformly scaled;
we do not stretch the supporters or rearrange heraldic elements to improve a score.
At card size, the original very fine strokes nearly disappeared. A uniform **+0.9
native-unit width increment on existing nonzero strokes** is applied in the source's
230 × 205 frame. At Leighton's scale this adds about 0.38 reference pixel to total
stroke width. This represents a chosen optical print treatment, not a measured
physical ink spread. Original source geometry is preserved in the repository.

Fowkes uses the existing source-derived enclosed provincial mark in
`src/assets/markup.js`, extracted by PofBC's existing mark pipeline. Its silhouette
fits this scan much more closely than the earlier full-achievement engraving. Fine
differences in the small printed impression remain visible in the comparison.

## Typography and handwriting

TeX Gyre Heros and Termes, Courier Prime and the held UnifrakturMaguntia font provide
legitimate editable glyph geometry. Font licences are included. Exact historical
typeface identities remain unverified.

Leighton's blackletter heading needed more than a font substitution. Its individual
glyph positions and ink boxes are reconstructed from the reference; UnifrakturMaguntia
glyphs are fitted individually, and the capital I is separately constructed from
simple authored geometry. The other letters remain recognizable open-font shapes,
not traced pixels. The smaller Sinclair heading reuses that fitted study at its own
size. UnifrakturCook was tested and rejected as a whole-word substitute; its source
and licence are retained with acquisition provenance.

Leighton's issuer, certification and four statutory lines use separately measured word
bounds. Only positions and dimensions come from the scan's ink projections; the glyph
contours come from fonts. The other cards retain more provisional typography. Their
regional diagnostics make the remaining differences visible rather than suggesting
that every layout has the fidelity of the refined Leighton wording.

The blue and dark signatures use manually authored cubic strokes, grouped separately
from printed artwork. They approximate visible writing trajectories. They are not
recovered signature masters, and handwriting is excluded from the comparison scores.
Leighton's director signature was revisited after the first proof to correct its
initial sweeps, lower loops and final rising stroke. The paper's stains, wear, ink
breakup and laminate reflections are not baked into the clean vector artwork.

## What is actually known about the laminate

Leighton and Lenfesty show visibly rounded transparent margins outside the paper.
Sinclair's and Fowkes's cropped edges do not resolve the same construction as clearly.
The 3D model therefore uses editable presentation defaults, including film thickness,
edge margin, gloss, opacity and tint; those values are not measurements of the objects.

Lenfesty's black arms and tiny two-line government caption cross the boundary between
the photograph and the pale right panel. This supports modeling an independently
applied overprint, but a frontal scan cannot distinguish ink on laminate, ink applied
across the assembled card, a transparent decal, or another construction.

`lenfesty/laminate.svg` is consequently labelled a **separate-layer hypothesis**.
The arms are absent from `lenfesty/front.svg`; compositing the optional film produces
the proposed assembled view. The source portrait crop already carries the left part
of the overprint. A separately named, flat ochre rectangle conceals that ink on the
plain background when modeling the separate layer, preventing doubled arms. This is
an interpreted background patch, not a recovered clean photograph; no facial pixels
are reconstructed. The original reference is always available unchanged for review.

## Fixed-registration overlay review

Every pass uses the same crop coordinates listed above. The SVG is rendered at exactly
the insert's reference-pixel width and height. There is no candidate-dependent
alignment, perspective warp, local deformation or resizing to the candidate ink.

Each `review/<id>/` folder contains the registered source, rendered reconstruction,
50% overlay, cyan/magenta printed-ink overlay, three-up comparison, and `metrics.json`.
Ink overlays use cyan for reference-only pixels, magenta for reconstruction-only pixels
and dark violet for coincidence. `comparison.png` is ordered **reference · reconstruction
· printed-ink overlay**.

Metrics are limited to declared rectangles around printed wording and the arms. Paper
texture and portraits are excluded. Known signature/overprint occlusions are masked;
Leighton's final short statutory line has its own narrow mask so the blue director
signature beside it cannot inflate the comparison. The JSON records all region and
exclusion coordinates. Dark print uses a mean RGB threshold of 126.

Two different diagnostics are reported: strict binary ink intersection-over-union and
symmetric F1 with a one-pixel positional tolerance. Neither is an overall fidelity or
authenticity percentage. Font differences, source blur, ink pressure and thresholding
all affect the numbers. A filled silhouette can even obtain a deceptively high overlap
with a tiny dark engraving; visual review is essential.

Saved pass 01 preserves the first generated outlines and proofs. Pass 02 preserves the
repaired knockout geometry and revised type before the final stroke-weight/word-spacing
pass. The final review and `review-summary.json` retain measured improvements and the
regional limits. Initial proof images intentionally retain the faults found during
review rather than being replaced by improved images carrying an earlier label.

## Rebuild and checks

```sh
python3 scripts/build-identification.py
python3 scripts/build-identification.py --proof
node --test src/identification/assets.test.js
```

The builder uses only held files and performs no network requests. It requires
Python 3, fontTools and Pillow; `--proof` also requires Inkscape, NumPy and SciPy.
Node is used to read the existing generated provincial-mark module.

The asset checks verify retained reference hashes and registration, actual vector
content for Leighton, exact reused arms path coordinates, clean blank variants,
separate Lenfesty film, package source IDs, portrait sample data, held fonts/licences,
and the absence of invented reverse sides or packaged reference scans. The host and
printer browser checks cover actual import, editable values, export and rendering.

## Source locators

- Supplied card scans: original names and SHA-256 values are retained in
  `src/identification/catalogue.js` and `public/identification/catalogue.json`.
- Museum engraving source cited by the reused reconstruction:
  <https://rbcm.ca/wp-content/uploads/2025/07/annual_report_1960.pdf#page=1>.
- Supporting scan identified in the earlier research:
  <https://archive.org/details/report1960brit>.
- Additional font acquisitions, exact repository paths and Git blob SHAs:
  `public/identification/fonts/upstream/provenance.json`.

None of these sources establishes the issue date or exact physical dimensions of the
four supplied identification cards.
