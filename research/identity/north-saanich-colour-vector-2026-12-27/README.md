# District of North Saanich — full-colour primary signature

- Checked: 2026-12-27
- Stable subject: `municipality-north-saanich`
- Existing design: `source-recovered-municipal-north-saanich-website-logo`
- Gallery: https://projects.ahmadjalil.com/PofBC/?view=gallery&logos=collected-municipality-north-saanich&mark=source-recovered-municipal-north-saanich-website-logo

## Current use

The district's homepage (https://www.northsaanich.ca/) links its full-colour landscape signature at https://www.northsaanich.ca/sites/default/files/DONS-logo.png (331 × 123 RGBA; SHA-256 `4a93ef450ed455acc318cf3bee9ed827e269b3adfde45c5dcd1567193782479b`). It has the layered grey, green and teal emblem, green “north” and teal “saanich” on two lines. The footer uses an associated white-wordmark treatment, with multicolour emblem retained: https://www.northsaanich.ca/sites/default/files/2026-06/footer-logo.png (960 × 356 RGBA; SHA-256 `3d6383951c1116f392dd44dead9f94842fef35bb126f1c794b47333e17531253`). The file-directory date is not an adoption date.

## Native source located

The first page of three 2026 district newsletters includes the actual coloured primary signature with original vector outlines, not merely a raster placed on a vector page. Issuer's [newsletter index](https://www.northsaanich.ca/news-community/newsletters).

| Source (physical page 1) | PDF SHA-256 | Observation |
| --- | --- | --- |
| [Winter 2026](https://www.northsaanich.ca/media/file/2026-02-connect-north-saanich-winter#page=1) | `e0b78ea35591179e9d5f10c99fcd670df3e4ef1d1be733d8a80de57d0d9ae67e` | 30 filled drawing objects; no bitmap or live text overlaps logo bounds. |
| [Summer 2026](https://www.northsaanich.ca/media/file/2026-06-connect-north-saanich-summer#page=1) | `29d9a6b9f4a4ff5764059b849a96c2952604062ba1b3cdc3c225374443881cd2` | Same 30 filled drawing objects; no bitmap; unrelated newsletter title's final digit overlaps the bounding rectangle, not the artwork. |
| [Fall 2026](https://www.northsaanich.ca/media/file/2026-10-connect-north-saanich-fall#page=1) | `e115749a7351b85337df971353311caa3895f73ee36048dea7af86038839118e` | Same 30 filled drawings; no overlap of images or text with logo rectangle. Best clean current source. |

Using PyMuPDF, page 1, fall drawing indices 6–35 (zero-based): 18 landscape drawings (one effectively degenerate) and 12 letter outlines; all filled paths. Union bounds in PDF points (top-left origin): x 443.714–594.000, y 17.877–70.356. The path region was rendered at 8× and visually compared with the homepage PNG. The same lettering, layout, landscape geometry and colour assignments are present (PDF print colours may differ from website sRGB). The independently normalized raster silhouette overlap for the fall crop versus website alpha mask was about 0.896 IoU, using a simple <235 RGB-min foreground threshold for the solid-colour PDF and >128 alpha for the PNG; that measures visual agreement, not identical masters. Summer crop contains unrelated title text, so it is not used for silhouette comparison. The 2022 strategic plan cover has a 653 × 232 embedded bitmap at the logo position, not this path evidence. [2022 plan](https://www.northsaanich.ca/media/file/2022-strategic-plan#page=1).

The earlier repo [vector-defaults review](../presentation-review/vector-defaults.md) notes an all-white report vector used in dark presentation, while the positive website mark remains multicolour. Keep the all-white variant distinct. The 2026 print specimens supply a native positive colour path source without colour guessing. Do not infer the design adoption date or claim the white-letter/multicolour footer treatment has an independently verified native master.

## Publication boundary

No general redistribution clearance for the issuer's artwork was established. The district's [2026 election information](https://www.northsaanich.ca/local-government/election-2026/information-candidates) describes a specific prohibition on displaying municipal branding on campaign signs; it is not a general licensing policy. This evidence change links public issuer files only; no image or SVG is copied, no gallery defaults or coverage counts change. A later authorized asset import should isolate the full-colour paths from the fall newsletter and verify local SVG rendering against the PDF before changing the light-theme default.
