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
| [Nakusp 2024 annual report, p. 1](https://www.nakusp.com/sites/5/files/2025-06/2024%20Annual%20Report%20Final.pdf#page=1) | Correction, 2026-12-21: the stacked cover logo is native vector artwork, not the 162 × 126 image (object 29), which is the underlying shadow. Removing object 29 leaves both coloured shapes and all 18 outlined letters intact (20 logo paths, approximately x211–406, y92–247 pt from the top left). The cover uses a brighter teal and green than the already catalogued `recovered-nakusp-stacked-colour-2023` variant. This is a dated print variant for `municipality-nakusp`, not a vector match for the current horizontal website lockup (`source-recovered-municipal-nakusp-website-logo`), a brand guide, or evidence of adoption date. No artwork republished. | `b025233e43c128ae69ec6431c4223b27ad6ab792ebca838b1e2c6352020957b5` |
| [Valemount accessibility plan, pp. 1–2](https://valemount.ca/wp-content/uploads/2025/09/Accessibility-Plan_Final.pdf#page=1) | Footer mark is a repeated 234 × 68 image, object 9; surrounding PDF vectors are not the logo. | `7704908686774c5bacb785276ffd6ac758632303536145420d639a81457e8c47` |
| [Canal Flats investment guide, p. 1](https://www.canalflats.ca/wp-content/uploads/2022/08/Canal-Flats-Investment-Guide-Updated-Dec-2021.pdf#page=1) | Cover including the mark is one 1,500 × 1,922 bitmap, object 5; this does not rule out other village publications. | `e28f58529d4f417235aca956a2de075472ea372ba3941094d994c4e380f74ea4` |
| [Silverton water system annual report, p. 1](https://silverton.ca/vertical/sites/%7BDD24A4EB-90B6-444F-9805-E94D06A46B99%7D/uploads/VOS_Water_System_Annual_Report_2024.pdf#page=1) | Village crest-style landscape logo is a 252 × 212 bitmap, object 13. | `8b96030c3ccff739195e7719353238a4bfa41746e01141cd53e42645c53b11d3` |

For a repeat check, render the relevant crop, locate the image objects with `get_image_info(xrefs=True)`, and compare the mark bounds against `get_drawings()` and `get_bboxlog()`. A vector title, border, or map elsewhere on a page is not evidence that the logo is vector.

## Second pass: new inspections and stronger date evidence

**Peachland, alternate signature in native PDF vectors.** The [2024 annual report cover](https://www.peachland.ca/media/file/2024-annual-reportpdf#page=1) contains the oval **Peachland on the Lake** artwork. Earlier sweeps logged this URL but could not inspect the PDF (HTTP 503). It is a different lockup from the gallery’s newer [Canada’s Kindest Community website PNG](https://www.peachland.ca/sites/default/files/Canada%27s%20Kindest%20Community-1.png); the latter is not solved by this find. The report reads cleanly and has native paths plus type 2/3 PDF shadings clipped to the logo, not a photograph baked into the mark. Verification: remove the sole page image invocation (`/Im0 Do`, the 1,277 × 719 landscape photo), render bbox (218, 644, 394, 757) pt at 3×, and compare exact pixel bytes to the untouched PDF (identical). The PDF's shading masks have no image XObjects. Do not treat MuPDF's synthetic image records for the shadings as PDF bitmaps. PDF SHA-256 `4574969b6d96dd8dc7a6d19b3af06e808563da3207d35b41dfaf974eacd9d34a`. The separate [2026 community handbook](https://www.peachland.ca/media/file/2026-peachland-community-handbook-webpdf#page=28) repeats the oval in raster (p. 1 object 4769, 392 × 272; p. 28 object 251, 405 × 281). Do not imply the oval was retired solely because a later website lockup exists.

**Dates.** Gold River's [August 17, 2020 council minutes in the September 8 packet, PDF p. 4](https://goldriver.ca/wp-content/uploads/2020/09/20200908-Regular-Agenda.pdf#page=4) record awarding the branding proposal to ROAM Media. The [January 18, 2021 EDC report, PDF p. 33](https://goldriver.ca/wp-content/uploads/2021/01/20210118-Regular-Agenda.pdf#page=33) reports council approval and use by that date; the exact approval motion was not located. This is additional dated evidence, not a new inference from the upload path. Greenwood’s [branding guide, PDF p. 3](https://media-002-ca.cdn.govstack.com/greenwoodcity-013-ca/media/5qoinuth/cog-branding-standard_mastercopy.pdf#page=3) reports council approval and implementation June 10, 2024; the contemporaneous minutes were not independently found.

**Ashcroft, already held.** PofBC already holds the municipality’s original [website SVG](https://ashcroftbc.ca/wp-content/uploads/2025/02/25-Ashcroft-Logo-RGB-COLOUR1.svg) with paths and gradients and no image element. The [August 7, 2024 meeting minutes, PDF p. 14](https://ashcroftbc.ca/wp-content/uploads/2024/12/Regular-Meeting-Agenda-August-26-2024.pdf#page=14) record adoption of the amended logo and *Heart of the True Desert* tagline (S-2024-02). The [2024 report cover](https://ashcroftbc.ca/wp-content/uploads/2025/06/2024-Annual-Report.pdf#page=1) uses native lettering and shapes but an image inside the shadow soft mask; it is a separate mixed treatment, not a new pure-vector gap closure. [October 1 packet, PDF p. 19](https://ashcroftbc.ca/wp-content/uploads/2024/12/Regular-Meeting-Agenda-October-1-2024.pdf#page=19) has the letterhead logo as a 335 × 188 raster, object 613.

| Additional PDF inspected | Result for the mark at that location |
| --- | --- |
| [Armstrong 2025 annual report, cover](https://armstrong.civicweb.net/document/195921#page=1) | Arms and city lettering are one 889 × 264 image, object 9186. |
| [Coldstream active transportation plan, cover](https://www.coldstream.ca/sites/default/files/2025-09/2025-05-02%20-%20Coldstream_Final_ATNP.pdf#page=1) | Shield and wording are one 682 × 213 image, object 4010. |
| [Lake Country 2024 annual report, cover](https://www.lakecountry.bc.ca/media/file/2024-annual-report#page=1) | Logo is a 746 × 359 image, object 345. |
| [Salmo 2025 annual report, cover](https://salmo.ca/wp-content/uploads/2026/05/Annual-Report-2025-v1.2.pdf#page=1) | Roundel area uses embedded images, objects 16 and 18. |
| [Summerland annual-report notice, p. 1](https://www.summerland.ca/docs/default-source/your-city-hall/council-meetings/public-notices/2025/notice-of-annual-report.pdf#page=1) | White header logo is a 261 × 106 image, object 11. |
| [Wells 2020 SOFI, cover](https://www.wells.ca/download_file/view/586/375#page=1) | Logo is part of a full-page 1,275 × 1,650 scan, object 12. |
| [Gibsons strategic plan, p. 22](https://gibsons.ca/wp-content/uploads/2023/08/Copy-of-2023-2027-Strategic-Plan-Pages.pdf#page=22) | Earlier download log exceeded its size limit; now inspected. Round mark is a 353 × 353 image, object 1018. |
| [Spallumcheen building bylaw, cover](https://spallumcheen.civicweb.net/document/34973/#page=1) | Logo is a 163 × 97 image, object 2778. The separate annual report endpoint returned a block page and was not counted. |
| [Fort St. James council packet, PDF p. 71](https://www.fortstjames.ca/sites/default/files/2025-08/2025-15-Agenda.pdf#page=71) | Letterhead signature is an 1,185 × 252 image, object 1156. |
| [Hazelton housing needs report, cover](https://hazelton.ca/?mdocs-file=2624#page=1) | Logo is inside a raster strip, not a separate vector. |
