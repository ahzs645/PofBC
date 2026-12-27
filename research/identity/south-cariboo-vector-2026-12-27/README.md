# South Cariboo Community Health Council, second redraw, 27 December 2026

A closer vector reconstruction of the council's green two-tree logo. It replaces the redraw of
[22 November](../south-cariboo-vector-2026-11-22/README.md) under the same gallery ID,
`south-cariboo-chc-rebuilt`. The original artwork has still not been found, so this stays labelled a
reconstruction and the 1999 Health Plan image stays selectable beside it as the published image.
The history, dates, sources and typeface search in the November package still stand.

![Before, source and after, with each drawing's outline over the source](comparison.png)

## Why it was redrawn

The November version drew one tree and used it twice, the pale one at five-sixths size. The source
does not support that. Its pale tree shares the general shape of the left boughs, but its trunk and
right side are solid and it carries on behind the lettering: it shows inside the upper C, above and
below the H's crossbar and right through the lower C.

## What the source shows, and how it was drawn

The one source is the 315 × 141 image from the Health Plan
(`south-cariboo-community-health-council-1999-health-plan.png`).

- **Both trees** were drawn again. Points were placed by eye over the image enlarged 14 to 26 times
  under a grid of its own pixels, then corrected by laying the outline back over it. `trees.txt` holds
  every point, shape by shape; `draw.py` only joins them with a smooth curve. Nothing was traced
  automatically.
- **The lettering** keeps the November outlines, after ITC Souvenir Demi. Each letter was compared with
  the source by measured fit. The S, C, H and b were 6 to 7% too narrow, the u and m 3 to 4%, and the
  dots of the i's half a pixel too high and too tall. Those are corrected, the same way for every copy of a
  letter, and some letters moved sideways by up to 0.4 of a pixel. The line positions were already right.
- **The greens**, `#417A3A` and `#9BBC95`, are exactly the image's solid areas and are unchanged.

## Measured against the source

`measure.py` draws each version at the source's size. Overlap is the share of inked pixels the two
have in common; colour error is the mean RGB distance and includes the JPEG's own noise.

| Part | Overlap before | Overlap after | Colour error before | Colour error after |
| --- | ---: | ---: | ---: | ---: |
| Dark tree | 89.0% | 94.8% | 18.2 | 11.8 |
| Pale tree | 51.5% | 96.4% | 53.8 | 10.2 |
| Lettering | 93.3% | 94.7% | 9.6 | 8.5 |
| Whole logo | 79.3% | 94.5% | 19.4 | 9.3 |

The November package measured different areas, so its own figures differ from the "before" column.

## What stays uncertain

- Brush detail finer than one source pixel is interpreted, and so is the sharpness of the tips. The
  smallest flecks may be brush marks or JPEG noise; only those that stand clear of the noise are drawn.
- The edge of the pale tree directly behind the letters cannot be seen. It is joined up between the
  pieces that show.
- The typeface, designer, adoption date and print colours are still not known.

## Files

- `trees.txt`: the points of both trees.
- `draw.py`: writes the published SVG, a flat SVG with one path for each colour, the two trees alone, and the PDF.
- `measure.py`: the figures above and `comparison.png`.
- `proposed-assets.json`: the record `scripts/build-collected-marks.mjs` reads (VECTOR_SEARCHES).

The November files that were published are kept unchanged in that package.
