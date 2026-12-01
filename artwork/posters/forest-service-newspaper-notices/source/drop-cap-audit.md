# Paul Bunyan drop-cap audit

Audited the frozen `34b7df7` production SVG against the matched Summerland Review advertisement of 8 August 1946, printed page 6. Production artwork was not changed.

## Finding

**The H is manually placed as a separate drop-cap glyph, and its placement is already consistent with the source.** It is part of `#pb-opening`, alongside the four opening text lines. This is appropriate for a fixed-layout vector reconstruction; it is not an automatic paragraph float.

In the layout, H has screenshot-coordinate x **105**, baseline **383**, width **28** and cap height **28**. The first body line starts with **AD** at x 134; the second starts with **lore,** at x 141.5; the third returns to the main margin at x 105.5 with **language**. The registration maps those coordinates to the 1000 × 1810 working page.

The current H does not collide with the body copy. Moving it to solve a font-width issue would weaken its existing alignment.

## Actual rendered clearances

Values below come from the outlined SVG as measured by Inkscape, independently of the builder's placement calculations. Coordinates are working SVG units.

| Relationship | Measured value |
| --- | ---: |
| H ink box, left / top / right / bottom | 139.776 / 605.509 / 187.164 / 653.145 |
| H right edge to AD left edge | 2.632 |
| H right edge to lore left edge | 14.065 |
| H top below AD top | 3.813 |
| H bottom to second-line baseline | 10.370 |
| H bottom to third-line first word | 28.074 |
| Third-line left relative to H left | −0.712 |
| Ink clearance between lines 1 and 2 | 11.281 |
| Ink clearance between lines 2 and 3 | 11.312 |
| Ink clearance between lines 3 and 4 | 10.402 |

The rectified archive scan's H ink box is approximately **[140, 605, 188, 653]**. Its lore starts around x **202**, leaving approximately **14** units beside H. These source values support retaining the current drop-cap position.

## AD is not a smaller cap size

Connected ink components were measured in the original 300 dpi composition, before rectification or downsampling. These are pixel bounds with an exclusive right/bottom edge; threshold 128 removes the white paper. The primary letter component was used so stray scan spots do not enlarge its bounds.

| Letter | Native bounds, x0/y0/x1/y1 | Width | Height |
| --- | --- | ---: | ---: |
| A in AD | 465 / 1354 / 504 / 1398 | 39 px | 44 px |
| D in AD | 507 / 1353 / 548 / 1398 | 41 px | 45 px |
| P in Paul | 580 / 1352 / 618 / 1397 | 38 px | 45 px |
| B in Bunyan | 754 / 1349 / 794 / 1394 | 40 px | 45 px |

The capitals are the same size. The small vertical drift is in the scanned line. A 45-pixel cap maps to about **20 working units**, or **11.78 pixels in the supplied screenshot**. Current AD is **21.80** units tall and P is **21.62** units tall. That suggests a modest general body-cap size difference, not a separate smaller AD span.

AD also illustrates the current font-width mismatch. Its rectified source width is approximately **37** units, while the current outlined word is **43.19** units wide. Paul begins at about **240** in the source and **247.51** in the current drawing. Font choice, cap-height calibration and word fitting should be considered before changing the drop cap itself.

## Focused regression check

Run:

```sh
python audit_drop_caps.py /path/to/paul-bunyan.svg --json result.json
```

The script reads the actual outlined SVG, assigns temporary marker IDs in a disposable copy and asks Inkscape for its rendered bounds. It does not import the artwork builder, the measured layout JSON or their font-metric calculations.

It verifies:

- H and all four opening lines remain children of the opening paragraph layer, with the expected transcription starts.
- H stays near the source-derived position.
- H clears AD and lore; its bottom remains above the second baseline and clear of the third line.
- The third line returns to the main margin.
- Adjacent text lines retain positive ink clearance.

The reference intervals are fixed from source inspection, with tolerance for damaged scan edges and clean reconstructed contours. They are not generated from the current implementation.

The current master passes. Two temporary negative cases were also exercised: moving H right by five units causes an actual collision and is rejected; detaching H from the opening layer is rejected. Results are in `drop-cap-before-clearances.json` and `drop-cap-negative-checks.json`.

## Review files

- `../review/paul-bunyan-opening-before-refinement.png`: native-source rectification, the outlined master at revision 34b7df7, and their colour overlay.
- `../references/paul-bunyan-opening-native-source.png`: unscaled 300 dpi archive crop.
- `drop-cap-before-clearances.json`: before-refinement geometry measured from the outlined master.
- `drop-cap-negative-checks.json`: deliberate collision and detached-layer cases rejected by the checker.

No adjusted-H proposal is included because the geometry supports preserving its existing placement. Re-run the focused test and browser opening-block comparison after the font refinement.

## Final refinement check

The measurements above document the **before** artwork at `34b7df7`. The refined artwork preserves the H ink box exactly and changes its letterform to the fitted C059 Bold substitute. Nimbus Roman Bold replaces the paragraph font; its smaller opening cap height and source-measured first-line word starts bring AD and Paul into better alignment with the scan. AD is ordinary capital text, not a separate small-cap font.

The final outlined SVG passes the same independent reference intervals. H clears AD by **1.725** working units and lore by **14.065** units. Its bottom remains **10.370** units above the second baseline. The three adjacent opening-line ink gaps are **13.376**, **13.104** and **12.497** units. See `drop-cap-validation.json` and `../review/paul-bunyan-opening-refinement.png` for the actual final measurements and the source/before/refined proof.

The related Hold That Match D was separately checked against intact outer serifs in the native scan. The native connected ink box is **[411, 1324, 514, 1431]** in exclusive pixel bounds; registered black-pixel extrema are **[182.904, 596.647, 227.835, 643.727]**. Its clean final vector box is **[182.667, 596.444, 228.000, 644.000]**. The narrowed D clears ON’T by **4.696** units and you’re by **10.640** units, with **9.151** units to the second baseline.

Run the separate D check with:

```sh
python audit_hold_drop_cap.py /path/to/hold-that-match.svg --json report.json
```

`hold-drop-cap-validation.json` records the actual bounds, grouping and line clearances. `hold-drop-cap-negative-checks.json` confirms that a deliberate collision and a detached D are rejected. `refinement-browser-validation.json` records the focused desktop/mobile viewer, source-overlay, export and embedded-font checks for the final artwork. The checks do not replace the preserved archival source or identify the original metal typeface.
