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

## Gallery follow-up

The source review above describes the first commit. This follow-up puts the confirmed first-party specimens into the gallery, keeps the existing design URLs, and exposes a separately labelled raster-guided reconstruction.

| Gallery subject | Gallery treatment |
| --- | --- |
| Midway | Dark agenda SVG and white-lettering reconstruction are separate versions; the exact white issuer PNG and dark Accessibility Framework bitmap are retained. The source’s hills and streams keep their path geometry and inks. The opaque white in the publisher’s PNG is `#FFFFFF`; only the 18 charcoal lettering fills were changed in the reconstruction. At 1,334 × 460 in Chromium, the compact SVG and unoptimized extraction rendered pixel-identically and the recolour had an identical alpha channel. The reconditioned files are not the issuer’s white artwork. |
| Telkwa | Seven original paths in each of black (2014 RDBN profile, p. 18) and white (2022 visitor guide, cover); no retyped motto. The black source version leads, with the exact white source version available on dark. The 1952 incorporating instrument is linked separately from logo sightings. |
| Osoyoos | The 2008 report’s 1,800 × 531 embedded print raster is selectable, separate from today’s website PNG. Neither is marked vector. |
| BC Infrastructure Benefits | Added the positive 53-path report version of the wide “Building Opportunity Here” signature. Not a replacement for the stacked white artwork. |
| Habitat Conservation Trust Fund | Added the March 1995 Fund emblem as a native vector in a separate historical collection. The Foundation is a source-linked register record, not a rename of that Fund logo. |
| Passenger Transportation Board | Added the issuer’s native current colour lockup from the 2023 strategic plan and the separate 2014/15 passenger wordmark. |
| BC Farm Industry Review Board | Added the publisher’s horizontal PNG; the stacked annual-report bitmap is linked separately. |
| Municipal Finance Authority | Added the current ribbon PNG and the distinct 2010 script vector. The current ribbon is not a recolouring of the script. |

Invermere’s current lockup and the New Westminster archive variants are linked on the designs rather than given an unverified hosted variant. Earlier BCCAT, PCTIA, WCAT, Health Quality BC, Merit Commissioner and BC Progress Board findings are searchable through the collection register as source leads, with no restricted archival artwork copied. The existing Metchosin colour reconstruction and municipal/tourism additions from #144, #146 and #153 are already on the PR’s base and are not duplicated.
