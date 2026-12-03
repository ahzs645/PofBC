# Midway and Invermere municipal logo sources — 2026-12-03

This is an evidence-only follow-up to the municipal logo review in [#144](https://github.com/ahzs645/PofBC/pull/144). It neither replaces gallery images nor republishes municipal artwork. Anniversary and promotional marks are outside this batch.

## Midway: original dark-lettered vector variant

**Gallery:** `collected-municipality-midway`, compare `source-recovered-municipal-midway-website-logo`. The current [Village website](https://midwaybc.ca/) still publishes the [white-lettered landscape PNG](https://midwaybc.ca/wp-content/uploads/2021/06/Midway-Landscape-Transparent-background-White-font-coloured-hills@3x.png), byte-for-byte the existing 841 × 332 gallery source (SHA-256 `6f65edd9b342fec203ca2db63c885f8080e1c2455d9b059ab0c9cc57f83ec1d0`).

The issuer published the same landscape signature with **dark lettering** in its [June 17, 2024 council agenda, p. 1](https://midwaybc.ca/wp-content/uploads/2024/06/15-Agenda-JUN-17-2024a.pdf#page=1) and [August 11, 2025 council agenda, p. 1](https://midwaybc.ca/wp-content/uploads/2025/08/16-Agenda-AUG-11-2025.pdf#page=1). The page headers use the same PDF Form XObject (`/Meta21`, object 21). Its decompressed stream is identical in both (SHA-256 `9c13c81593078967c22a58365c94e8b5b0e2372e38b2bb71f7fa8ec77f23d43a`). It is not a bitmap in a vector wrapper: the isolated mark has **3,485 drawing records, no bitmap and no live text**. The black glyphs are outlined curves; most drawing records describe the tessellated hill shading. This is native artwork from the published PDFs, not proof of the original design file or its font.

To reproduce: isolate the page content sequence calling `/Meta21 Do`, retaining its original transform and clip. Inspect the isolated page's drawing, image and text lists, then export as SVG without tracing. On light backgrounds the extracted artwork shows the same lettering, hill and wave arrangement as the website's reversed version. The thresholded alpha silhouettes had **96.08% intersection-over-union** after independent tight crops and resizing both to 800 × 310; this normalizes scale, padding and aspect and is not an exact match or a colour comparison. The reversed white artwork is still raster-only; the dark vector does not replace it. The 2024 annual report p. 2 instead embeds a 409 × 162 bitmap.

| Source | Full PDF SHA-256 |
| --- | --- |
| June 17, 2024 agenda | `abeb37d014958568935c1b003a902951f6588f97eb5d9ee24482c406bca0bf0b` |
| August 11, 2025 agenda | `8c72ae891b6ca2daf2ed39b6264fe751dc30fd9d8d1492e4f1a451e336a55fcb` |
| [2024 annual report](https://midwaybc.ca/wp-content/uploads/2025/06/2024-Annual-Report-Final-Merged-copy.pdf#page=2) | `3067f8271295caf749c83de1ed3e7283944d9af2b00199a19ffa6124976234cb` |

## Invermere: exact current website lockup still raster-only

**Gallery:** `collected-municipality-invermere`, `source-recovered-municipal-invermere-website-logo`. The current [District header](https://invermere.net/) uses the same [500 × 135 WebP](https://invermere.net/wp-content/uploads/2026/05/doi-logo-2026-5-blk.webp) already held (SHA-256 `2d39817081f0b9f0c39b3371a13c02ee2bad09420a1d1448e4e30c7636419036`). The [2026 budget cover](https://invermere.net/wp-content/uploads/2025/11/2026-doi-budget-booklet-final_web.pdf#page=1) has the round emblem as a 369 × 356 bitmap (object 27), separate from its designed cover title; this is not a vector of the header. A [2023 business licensing bylaw draft, p. 1](https://invermere.net/wp-content/uploads/2023/12/bylaw-1647-business-licencing-bylaw-1st-2nd-reading.pdf#page=1) shows an earlier distinct emblem as a 294 × 294 bitmap (object 1353). It documents use, not adoption or a grant. The [2025 report announcement](https://invermere.net/2026/2025-annual-report-now-available/) links to a CivicWeb preview; the direct document route returned a sign-in page in this check. No vector conclusion was drawn from that report.
