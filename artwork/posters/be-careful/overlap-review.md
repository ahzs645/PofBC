# Be Careful overlap review

The reference is the monochrome Be Careful illustration on page 5 of the 1960
Forest Service Protection Bulletin. The previous and adjusted vectors were
rendered in the bulletin colourway on the existing 1330 × 980 canvas. Both
were compared with the same aligned reference image used by the Posters
viewer. [1960 Forest Service Protection Bulletin, p. 5](https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21448#page=5)

![Difference maps for the previous and adjusted vectors, including magnified views of the service signature](overlap-review.webp)

| Region | Previous overlap | Adjusted overlap |
|---|---:|---:|
| Whole ink area | 97.16% | 99.23% |
| Outer silhouette | 98.62% | 99.52% |
| Large B | 96.69% | 99.02% |
| Large C and inset lettering | 93.49% | 99.01% |
| Small E | 89.64% | 98.17% |
| PREVENT FOREST FIRES | 91.27% | 98.30% |
| BC Forest Service signature | 78.78% | 95.16% |

Whole-ink mismatches fell from **19,217 to 5,160 pixels**, a 73% reduction.
The 95th-percentile nearest-edge distance, measured in both directions,
fell from 2 to 1 pixel for the whole design.

The mismatch guided adjustments to the conifer and flame contours, the lower
edge, the bowls of the B, the C’s curve, and the shapes and placement of the
remaining letters. Small coordinate changes were made to the existing Bézier
paths, keeping the letter counters and editable layers. The green region was
cut again against the revised silhouette so the colour edition follows the
same outline.

Overlap is intersection over union. Ink was classified at mean RGB below 180
on a white background. The silhouette measure fills the letter openings and
the lettering measures compare the white shapes within tight regions. At
thresholds of 165, 180 and 195, whole-ink overlap ranged from 97.07–97.17%
before the edits and 99.21–99.23% afterward. These measurements describe
agreement with the scan. The red, green, cream and paper colours are still
approximations from the supplied colour example.
