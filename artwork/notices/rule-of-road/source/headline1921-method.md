# 1921 Rule of the Road — constructed headline

This component reconstructs the large `RULE / OF / THE / ROAD` setting from the supplied 1043 × 1176 scan. It contains 13 hand-authored path objects, with curves/stems/counters designed in the accompanying Python source. No pixel contour extraction, bitmap tracing, embedded raster, or font file is used for the delivered paths. The original printer's precise typeface remains unidentified.

## Files

- `headline-1921-flat.svg`: recommended for the clean final notice. Original full-page coordinate system; horizontal main baseline at y=424 (rounded U/O overshoot to y=425), small THE at y=425.5. Large letters retain measured widths and custom bowls/counters.
- `headline-1921-deskewed.svg`: exactly removes the agreed global slope while preserving individual measured placements, for source comparison. `clean_y = source_y + 0.021 × (x - 521)`.
- `headline-1921.svg`: source-positioned component, using common slope −0.021 within glyphs. This is the geometry evaluated in the registered overlap.
- `build_headline.py`: reusable glyph construction and optional review/metric generation. Run `python build_headline.py --revision 3 --source PATH_TO_SCAN` (Pillow, numpy, scipy, Inkscape).
- `headline-1921-review.png`: source, registered vector, flat vector, and color overlay.
- `metrics-v1.json`, `metrics-v2.json`, `metrics-v3.json`: actual measured comparisons.

All SVGs use `viewBox="0 0 1043 1176"`, transparent background, and fill `#111111`. Their `headline-1921` group can be imported directly into a matching notice canvas. For use on an off-white paper, no white rectangles need removing.

## Refinement performed

1. Constructed R bowls/legs, U bowl, L/E strokes, narrow O slit, A counter and D bowl from smooth geometry; small OF/THE were designed separately at their observed broader proportions.
2. Compared the first rendering with the source. Refined R counter/leg, U gap and A triangle. Strict overlap rose from 90.03% to 90.25%.
3. Inspected the glyph overlays and measured a few stem widths. Narrowed the U interior from 20 units to 13, strengthened the R lower leg and stem, adjusted small F/T/H strokes, and narrowed the D counter. Adopted the parent notice's common slope −0.021. Final strict intersection-over-union is **92.36%**; foreground F1 allowing a two-pixel tolerance is **99.53%**.

The figures measure only the registered headline regions at the supplied scan resolution, with source grayscale threshold 100 and rendered vector threshold 128. They are not typeface identity scores or whole-notice accuracy. The flat version deliberately corrects baseline variation and is not the version used for the strict overlay score.

## Remaining limits

The source has heavy inking, uneven edges and small distortions. The clean reconstruction omits those artifacts. Small F/E strokes and the exact shape of the R bowl/leg remain interpreted; both repeated Rs share the same designed glyph despite slightly different ink spread in the scan. Typeface suggestions from the separate font search should therefore remain candidate families, not an exact identification.
