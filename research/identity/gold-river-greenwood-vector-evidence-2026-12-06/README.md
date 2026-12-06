# Municipal wordmark source audit: Gold River and Greenwood

Checked 2026-12-06. This batch adds first-party source citations to existing PofBC gallery cards. It does not rehost any PDF, extracted artwork, or municipal emblem, replace a specimen, or establish any logo adoption date.

## Native vector: Village of Gold River

- [Map brochure, PDF page 1](https://goldriver.ca/wp-content/uploads/2022/03/brochure.pdf#page=1), upper-left green panel: the stacked gold wordmark, including the custom lettering and concentric tree-ring O, matches the design of the [website PNG](https://goldriver.ca/wp-content/uploads/2020/11/cropped-Gold-River-Logo-512px.png). Isolated logo bounds are approximately (390, 385, 1190, 780) pt, top-left origin. The region contains 22 filled path records (PyMuPDF drawing sequence 204–225); no image intersects it and no live text is present. The welcome line and green panel are not part of the mark.
- [Same brochure, PDF page 4](https://goldriver.ca/wp-content/uploads/2022/03/brochure.pdf#page=4), lower-right: the horizontal gold wordmark with the **Rooted in Nature** line is a distinct lockup. Bounds approximately (5550, 2840, 6650, 3180) pt. It has 36 filled path records in the logo region, no intersecting image, and no live text. Treat this separately from the stacked website mark.
- This is native artwork in a first-party publication, not a traced SVG or necessarily the original editable brand file. The 2022/03 URL path does not establish adoption.
- PDF SHA-256: `626fadca42c676bf2c08d87665f1b83f95289bb8923d396d017ca20ba82607ec`.

## Official raster source: City of Greenwood

[Branding Standards](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf), SHA-256 `2ab05fb4365d1e2876846f2a52a7e702248ef365a41f9da6114886f5a93efaf8`. Printed pages are two behind PDF page numbers.

| Specimen | PDF / printed page | Inspection result |
| --- | --- | --- |
| Primary Greenwood 1897 city logo | [5](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf#page=5) / 3 | Embedded 765 × 725 image, object 73; no paths in the main artwork. The same image is used in the lockup diagram on PDF p. 6. The existing 1,279 × 1,213 municipal website PNG is larger. |
| Accepted city-logo variations | [7](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf#page=7) / 5 | Two 365 × 346 raster images, objects 81 and 82, repeated on contrasting grounds. |
| Civic coat of arms | [13–15](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf#page=13) / 11–13 | Separate design; 914 × 791 raster (object 133) on identity page. Lockup on p. 14 uses separate raster objects for the arms and city name. |
| Fire department Maltese cross | [19–21](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf#page=19) / 17–19 | Separate departmental mark; 909 × 909 raster (object 164) on identity page. |
| Municipal flag | [25](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf#page=25) / 23 | Flag artwork is a 1,320 × 880 raster (object 194), not a vector source for either the flag or its central logo. |

This guide establishes authorized variants and distinct emblem uses as described by the city. It does not supply a native vector master for the logo. The 1897 text on the mark is not its adoption date.

## Additional municipal checks

These results apply only to the specified instances, not all publications by the issuer.

| Municipality and first-party PDF | Logo-area result | PDF SHA-256 |
| --- | --- | --- |
| [Nakusp 2024 annual report, p. 1](https://www.nakusp.com/sites/5/files/2025-06/2024%20Annual%20Report%20Final.pdf#page=1) | 162 × 126 image, object 29. This is the stacked cover treatment; not a vector match for the current horizontal website lockup. PofBC already documents other Nakusp vector treatments. | `b025233e43c128ae69ec6431c4223b27ad6ab792ebca838b1e2c6352020957b5` |
| [Valemount accessibility plan, pp. 1–2](https://valemount.ca/wp-content/uploads/2025/09/Accessibility-Plan_Final.pdf#page=1) | Footer mark is a repeated 234 × 68 image, object 9; surrounding PDF vectors are not the logo. | `7704908686774c5bacb785276ffd6ac758632303536145420d639a81457e8c47` |
| [Canal Flats investment guide, p. 1](https://www.canalflats.ca/wp-content/uploads/2022/08/Canal-Flats-Investment-Guide-Updated-Dec-2021.pdf#page=1) | Cover including the mark is one 1,500 × 1,922 bitmap, object 5; this does not rule out other village publications. | `e28f58529d4f417235aca956a2de075472ea372ba3941094d994c4e380f74ea4` |
| [Silverton water system annual report, p. 1](https://silverton.ca/vertical/sites/%7BDD24A4EB-90B6-444F-9805-E94D06A46B99%7D/uploads/VOS_Water_System_Annual_Report_2024.pdf#page=1) | Village crest-style landscape logo is a 252 × 212 bitmap, object 13. | `8b96030c3ccff739195e7719353238a4bfa41746e01141cd53e42645c53b11d3` |

For a repeat check, render the relevant crop, locate the image objects with `get_image_info(xrefs=True)`, and compare the mark bounds against `get_drawings()` and `get_bboxlog()`. A vector title, border, or map elsewhere on a page is not evidence that the logo is vector.
