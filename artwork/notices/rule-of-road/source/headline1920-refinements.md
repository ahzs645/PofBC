# 1920 headline refinement

Final component: `headline-1920.svg` (same content as `headline-1920-v4.svg`).

The final component is transparent and uses the original full-page viewBox `0 0 1438 1473`. It contains 13 path glyphs, with no bitmap, live text, external font, or background rectangle. Both large Rs share the same underlying hand-authored design. The small O uses an optical-size variant of the large O, with a stronger left bowl and a slightly smaller counter; the scan shows that difference.

## Actual refinement passes

| Version | RULE IoU | OF THE IoU | ROAD IoU | Whole headline IoU |
| --- | ---: | ---: | ---: | ---: |
| v1, parent initial design | 87.86% | 75.48% | 88.39% | 87.00% |
| v2 | 92.51% | 86.34% | 90.44% | 90.96% |
| v3 | 93.62% | 86.22% | 91.47% | 91.92% |
| v4, final | 93.62% | 87.29% | 91.47% | 92.01% |

The metric remains the parent's original review method: source pixels below grayscale 160, Gaussian sigma 0.6, then threshold 0.3 to reduce printed dropout; vector alpha above 127. It measures source-registered headline mask overlap, not historical font identity or whole-notice quality. No contours were extracted or used to generate paths.

- **v2:** Corrected the small words' measured positions, cap heights, and widths; widened the R bowl and stem; corrected the U right stem; shortened the E middle arm and corrected its vertical stem; adjusted A counter alignment; corrected overall L/O/D dimensions.
- **v3:** Increased the L stem to the observed weight and straightened its right foot terminal; corrected the A's distinctive angled cap, lower left stroke, counter, and serif widths. Small T/H changes were tested but were slightly worse.
- **v4:** Retained the earlier small T/H designs, and added the optical-size O variant. This was visually checked against `title-review-v4.png`.

The edge irregularity, tiny gaps, and ink spread in the source are intentionally omitted. The custom glyphs reconstruct the printed design, but do not establish an exact foundry/typeface identification.

`build_headline-v1.py` and the parent's v1 SVG are untouched. Subsequent build scripts, SVGs, metrics, and contact sheets are saved by version. `build_headline.py` and `glyph-design.json` contain the final construction.
