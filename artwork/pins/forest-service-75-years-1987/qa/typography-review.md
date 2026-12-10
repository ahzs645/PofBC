# Final assembled typography review

This review uses the updated selected central ribbon run. It supersedes the preliminary native-weight ribbon comparisons and the earlier nominal-font SVG scores. The measurements below correspond to the final assembled SVG.

## Verdict

The assembled slogan and quotation marks are visually well aligned to the supplied clean guide. No further slogan or quote correction is recommended. The central ribbon phrase needed a wider advance and a slightly smaller cap height because the outward weight stroke contributes to its total ink height. The following selected treatment has been verified in the final reconstruction:

```json
{
  "text": "75 YEARS",
  "id": "fs75-anniversary",
  "centre_angle": -0.4,
  "cap_height": 32.5,
  "advance_width": 222.0,
  "tracking": 0.0,
  "cy_offset": -1.0,
  "weight_radius_em": 0.015
}
```

The `cy_offset` applies only to this text run; it does not move the ribbon geometry or other text. No further parameter search is needed.

## Actual assembled geometry: fixed-position overlap

All scores in this section compare artwork at the same fixed 2048×2048 clean-guide coordinate frame. Candidate groups receive no independent translation, scaling, or rotation during scoring. Dark-green guide lettering is isolated with the documented mask and connected components; white ribbon glyphs are isolated from the guide's band. The raster guide is synthetic layout guidance, not historical font evidence.

| Group | Previous vector IoU | Final refined IoU |
|---|---:|---:|
| Managing For | 0.1339046978 | 0.7621298130 |
| The Future | 0.1757907589 | 0.7543123426 |
| Opening quote | 0.0000000000 | 0.8725552050 |
| Closing quote | 0.1825452017 | 0.8703160639 |
| 75 YEARS | 0.0000000000 | 0.7428978622 |
| 1912 | 0.0000000000 | 0.4319880419 |
| 1987 | 0.0000000000 | 0.5149510116 |

The old ribbon text has near-zero/zero overlap because its position was substantially above the clean guide's ribbon. These scores measure both layout and outline shape; they should not be described as a font-identification score or a global artwork-fidelity score.

The first assembled refinement before the final small central correction scored **0.5193824467** for `75 YEARS`. The selected central run raises that to **0.7428978622**. Its guide ink box is `(491,1101)–(900,1219)`; the selected run is `(492,1098)–(907,1219)` in 2048-pixel coordinates. The residual is predominantly local glyph-outline difference.

The slogan's first and second line ink centroids are within approximately **1.4 SVG units** of their respective guide centroids. Quotation-mark boxes match the guide to approximately one raster pixel.

Data: `final-fixed-position-group-scores.json`.

Proofs:

- `typography-fixed-overlay.png`: teal guide-only, magenta vector-only, dark overlap.
- `typography-comparison.png`: previous / guide / selected refined, plus central-ribbon detail.

## Ribbon shape only: exact previous/current SVG paths and strokes

The following glyphs were extracted from the actual `75 YEARS` paths in the previous and final SVG. Their known ellipse-tangent rotation was removed, then each glyph was fitted to a common ink box. Each reference glyph was derotated over the same bounded range used in candidate selection. This removes whole-word placement, advance width and overall glyph aspect ratio from the test; it measures the remaining letter-shape correspondence.

The previous treatment includes its actual **0.7 SVG-unit stroke**. The refined treatment includes the actual **32.5 cap height, 222 advance fit and 0.015 em stroke radius**; its resulting SVG stroke width is **1.3908701854**. Thus the following table is consistent with the final chosen treatment, not the earlier 34.5-cap trial or an independently optimized photo weight.

| Actual SVG treatment | Clean guide, 7 glyphs | Registered original photo, 5 glyphs |
|---|---:|---:|
| Bookman (previous) | 0.6831794574 | 0.6291136136 |
| Lilita (refined) | 0.8506256947 | 0.7983288395 |

The guide uses isolated `75YEARS`; only `YEARS` can be isolated reliably in the registered photograph. Compare candidates within each column; do not compare the two columns as identical experiments. Photo texture, glare and dome distortion remain.

Use `ribbon-font-comparison.png` as the final lettering comparison. The earlier `ribbon-guide-photo-proof.png` is a native-weight candidate-selection panel and should not be presented as the final treatment.

Data: `final-actual-path-glyph-scores.json`. The fixed-crop comparison has its own reproducible builder, `build-comparison.py`; isolated-glyph results are recorded here as an analysis snapshot.

## Relation to earlier slogan-family scores

The P052-vs-Nimbus score table in the typography analysis selected the closest font family using independently fitted glyph boxes and a shared best-added-slant per reference (12.5° for the guide, 9° for the photograph). Those tests support the family choice; they do not measure the final assembled layout. The fixed-position slogan and quote scores above measure the actual final geometry.

The shared emblem geometry is outside these typography tests and remains unchanged.
