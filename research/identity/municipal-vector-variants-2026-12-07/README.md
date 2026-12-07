# Municipal identity vector follow-up · December 7, 2026

Six additional source-native specimens: the historical Houston district emblem, the Alberni-Clayoquot Regional District formal emblem and four issuer-defined colourways of the Peace River Regional District horizontal signature. This is **three organizations**, not six new primary identities. No artwork is rehosted, marked as cleared for redistribution, or substituted for a gallery default.

| Subject | Specimen | Official source (physical PDF page) | Logo crop (x0,y0,x1,y1 in PDF points from top left) | Native drawing records / path items |
|---|---|---|---|---|
| `municipality-houston` | “Room to Grow” fish-and-trees district emblem, full colour | [RDBN, Houston and Surrounding Area Profile, p. 31](https://www.rdbn.bc.ca/application/files/7715/4526/1394/RDBN_Houston_WEB.pdf#page=31) | `(28,685,128,766)` | 108 / 1,332 |
| `regional-district-alberni-clayoquot` | Formal emblem with the district name around the landscape icon | [ACRD Brand Standards, p. 8 (printed p. 6)](https://www.acrd.bc.ca/dms/documents/governance/administration/communications/acrd_branding.pdf#page=8) | `(58,239,298,442)` | 73 / 884 |
| `regional-district-peace-river` | Horizontal semi-reverse, full-colour symbol and white type | [PRRD Brand Standards Guide, p. 8](https://www.prrd.bc.ca/media/xjxnblnf/0103_prrd_brandstandardsguide.pdf#page=8) | `(70,234,372,307)` | 41 / 660 |
| Same | Horizontal one-colour blue | [PRRD Brand Standards Guide, p. 8](https://www.prrd.bc.ca/media/xjxnblnf/0103_prrd_brandstandardsguide.pdf#page=8) | `(70,359,372,428)` | 41 / 638 |
| Same | Horizontal one-colour reverse | [PRRD Brand Standards Guide, p. 8](https://www.prrd.bc.ca/media/xjxnblnf/0103_prrd_brandstandardsguide.pdf#page=8) | `(70,482,372,552)` | 81 / 1,272 |
| Same | Horizontal black | [PRRD Brand Standards Guide, p. 8](https://www.prrd.bc.ca/media/xjxnblnf/0103_prrd_brandstandardsguide.pdf#page=8) | `(70,608,372,678)` | 41 / 638 |

I checked rendered crops against the stated specimens and inspected the PDF drawing, text and image records for the same rectangles. All six contain outlined artwork and lettering, with no overlapping bitmap and no selectable text inside the logo crop. Counts are drawing records and their items contained in the crop, not a promise of identical element counts after SVG export. The PRRD blue swatches and ACRD grey backing are presentation backgrounds, not logo art. Preserve vector clips/knockouts if exporting the reverse PRRD artwork; do not recolour the primary SVG by guesswork.

### What changes in the queue

- **Houston:** the 2015 PDF is a historical sighting (the PDF metadata dates it to March 2015), not an adoption date. It is not a replacement for `source-recovered-municipal-houston-website-logo`, which is the “Naturally Amazing” angler wordmark. The angler logo in the [district's strategic priorities update, cover](https://houston.civicweb.net/document/144356/SR_Strategic%20Priorities%20Update_A4.pdf?handle=053638283AAA436EA64AC5D341D706A5#page=1) is an 856 × 576 bitmap. Two district agenda attachments [125673](https://houston.civicweb.net/document/125673/#page=1) and [125549](https://houston.civicweb.net/document/125549/#page=1) also use a bitmap where the header logo sits (360 × 241). The current Houston vector remains open.
- **Alberni-Clayoquot:** the formal emblem is an issuer-listed alternate, not its Emergency Program logo or a special-event mark. PofBC already has the horizontal and stacked primary signatures (`rd-alberni-clayoquot-horizontal`, `rd-alberni-clayoquot-stacked`); neither was counted. The same guide identifies **Futura Medium** for the logotype on [physical p. 7](https://www.acrd.bc.ca/dms/documents/governance/administration/communications/acrd_branding.pdf#page=7) and advises using approved files instead of recreating the logo.
- **Peace River Regional District:** the four variants tie to `rd-peace-river-horizontal`. The primary full-colour art, condensed signature and circular symbol from p. 7 are already held, so none of those are counted. The guide shows official colourways, not separate dates of adoption.
- **Still open:** Comox's [2025 regional joint-engagement deck, cover](https://hdp-ca-prod-app-comoxvalley-engage-files.s3.ca-central-1.amazonaws.com/9517/5441/6197/2025-07-02-Joint-Engagement-Presentation.pdf#page=1) uses raster partner logos; the [Silverton 2025 staff report](https://silverton.civicweb.net/document/10674/#page=1) uses a 188 × 136 bitmap; [Nakusp's 2024 annual report cover](https://www.nakusp.com/sites/5/files/2025-06/2024%20Annual%20Report%20Final.pdf#page=1) places the logo as a 162 × 126 bitmap. Metro Vancouver's corporate and Regional Parks examples were screened but not counted because the matching vectors are already held.

### File fingerprints

SHA-256, checked December 7, 2026:

- Houston and Surrounding Area Profile: `6fb3c3971d3f45aa9d447a7342eac693496ef4ad77b0ec6b47306894d8b0549f`
- ACRD Brand Standards: `617ff70ad93cb94306b4bfcc37d416e5e9c53e4eaa111374a201e75b3fe68dd2`
- PRRD Brand Standards Guide: `aa487c1807c3dc4289cabde13b2f7aa52ee8045308b6b0cedf57f1310e318533`
