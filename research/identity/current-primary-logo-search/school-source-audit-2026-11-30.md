# Current school-district source audit, 2026-11-30

This records source findings, not artwork additions or permission to reuse. The current gallery and files on main remain unchanged.

## SD33 · Chilliwack

Stable mark: [school-district-33-logo-current](https://projects.ahmadjalil.com/PofBC/?view=gallery&logos=collected-school-district-33&mark=school-district-33-logo-current). The district site's [235 × 91 reversed PNG](https://www.sd33.bc.ca/sites/sd33.bc.ca/files/inline-images/sd33Logo.png) and the deployed `education/school-districts/logos/sd033.png` match the main catalogue SHA-256 `df8b6ce9e20d9f6ebf6bebc8cff64934e429345d451296c94db6d17991327f49`.

The district's [international-student fee document, page 1](https://isp.sd33.bc.ca/wp-content/uploads/2023/09/publication.pdf#page=1), contains two materially clearer placements of the orange-disc, two-line district signature:

| Placement | PDF image / mask | Native pixels | Painted bounds | Lettering |
| --- | --- | --- | --- | --- |
| Centre above the photograph | 20 / 21 | 789 × 316 | 773 × 300 | Dark |
| Lower right | 39 / 40 | 482 × 193 | 474 × 185 | White with the light disc outline; same reverse treatment as the masthead |

The placements were visualized alongside the official PNG, inspected as image objects, and compared using the soft masks. After trimming transparent pixels, Lanczos resampling to 235 × 91 and thresholding at alpha >127, silhouette intersection-over-union is 99.03% for the dark-letter placement and 96.10% for the white-letter placement. This checks layout, not RGB equality. The dark-letter variant is not an exact replacement for the reversed site file. The larger mountain/wave artwork at the upper right is an international program mark, not the district signature. These are rasters, not source vectors; the vector gap remains. Fee PDF SHA-256: `2a6368716b9cfa8cf9f564b04b4da649c2a30d7945d1b104d99f05a8ce63eef5`.

## SD70 · Pacific Rim

Stable mark: [school-district-70-logo-current](https://projects.ahmadjalil.com/PofBC/?view=gallery&logos=collected-school-district-70&mark=school-district-70-logo-current). The [publisher website SVG](https://sb45storage.blob.core.windows.net/pub/themes/Sd70/images/logo.svg) and the deployed `education/school-districts/logos/sd070.svg` match the main catalogue SHA-256 `2f3d46dce797f493ab53ae42b4da6075603b6c9cd827ddb34f45e2d9decb0a21`. The SVG paints the scenery with one embedded 585 × 299 PNG and no paths.

- [October 28, 2025 board packet, pp. 1, 4](https://media.sd70.bc.ca/media/Default/medialib/2025-10-28-public-board-meeting-agenda.60dacb10877.pdf#page=1): raster signatures, 343 × 150 object 157 and 292 × 128 object 201. The latter is also embedded as object 199 in the [2023–28 draft strategic-plan text, p. 1](https://media.sd70.bc.ca/media/Default/medialib/draft-language-content-sd70-pacific-rim-strategic-plan-2023-2028.263f176023.pdf#page=1); the circle and SD70 Pacific Rim lettering are a different lockup from the scenery-only website file.
- [Signing Authority administrative procedure, p. 1](https://media.sd70.bc.ca/media/Default/medialib/signing-authority-ap.b12e559683.pdf#page=1): 242 × 164 image object 143 with alpha mask; a circular district treatment, not vector scenery.
- [2024 Enhancing Student Learning report, p. 1](https://media.sd70.bc.ca/media/Default/medialib/enhancing-student-learning-report-2024-pacific-rim-school-district-section-b.cc9bab8881.pdf#page=1) and [April 2024 facilities plan, p. 1](https://media.sd70.bc.ca/media/Default/medialib/sd70-pacific-rim-lrfp-april-2024.4c6fd68166.pdf#page=1): cover logo placements are raster; no candidate source vector for the masthead was identified.

No extracted assets are committed. A bigger embedded bitmap, a PDF cover with vector text, or an SVG wrapper does not close a source-vector gap.
