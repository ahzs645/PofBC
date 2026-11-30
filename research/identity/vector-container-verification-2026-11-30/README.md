# Vector container verification: FPCC, FESBC, and historical bcIMC

Checked 2026-11-30. This supplements the dated [vector-readiness queue](../vector-readiness-2026-11-28/queue.md), without changing its historical snapshot.

## Three existing EPS holdings verified as native artwork

A file extension, EPS preview, or scalable PDF page is not enough. Each EPS below was rendered through Ghostscript in safer mode to an inspection PDF (not a replacement master); a PyMuPDF object check found paths, zero painted images, and no live text. The original EPS bytes from the publishers match the corresponding PofBC SHA-256 records. No artwork files were added.

| Mark | Verified publisher source and exact member | Drawing records in inspection PDF | SHA-256 of original EPS |
| --- | --- | ---: | --- |
| First Peoples’ Cultural Council, full-colour horizontal print lockup | [Official EPS](https://fpcc.ca/wp-content/uploads/2020/05/FPCC_Logo-Horizontal.eps) | 34 | `663cd890db1a0b8cf58baf8b0282ba1ff01c68173ea207ac9a387b2739934456` |
| Forest Enhancement Society of BC, full-colour horizontal | [2026 official ZIP](https://fesbc.ca/wp-content/uploads/2026/01/FESBC-Logos-2026.zip), `FESBC Logos/Horizontal/FESBC_Horizontal_FullColour_RGB.eps` | 46 | `3f9628b1764041ca678a4209f87f5b1e0cadc7bd81420f1035be5b7781b18eeb` |
| Forest Enhancement Society of BC, full-colour vertical | [2026 official ZIP](https://fesbc.ca/wp-content/uploads/2026/01/FESBC-Logos-2026.zip), `FESBC Logos/Vertical/FESBC_Vertical_FullColour_RGB.eps` | 45 | `a2fed55f08ebb9d69140caf92bb76a56b753cb1aed09c78b928c6e3f3f41409f` |

- **FPCC.** The EPS includes a TIFF preview, which is separate from the artwork painted by its PostScript stream. The [official standalone logo PDF](https://fpcc.ca/wp-content/uploads/2020/05/FPCC_Logo-Horizontal.pdf) also contains 34 drawing records, no image, and no live text. The binarized rendered silhouettes match at 99.99% intersection over union after cropping to ink and normalizing to 800 pixels wide. This verifies the print lockup, not the differently proportioned website SVG. See [publisher logo use and links](https://fpcc.ca/logos-guidelines/).
- **FESBC.** [Graphic Standards Manual, PDF p. 8](https://fesbc.ca/wp-content/uploads/2026/01/FESBC-Graphic-Standards-Manual-January-2026.pdf#page=8) contains both orientations, respectively 46 and 45 drawing records in regions `[70, 423, 310, 509]` and `[106, 536, 235, 665]` (PDF points from upper left). There are no images on this page or [p. 12, the colour options](https://fesbc.ca/wp-content/uploads/2026/01/FESBC-Graphic-Standards-Manual-January-2026.pdf#page=12). The separate full-colour CMYK masters also yielded 46 and 45 drawing records with no images or live text; they are not the exact RGB archive members held by the gallery. The publisher identifies these originals in its [media kit](https://fesbc.ca/fesbc-media-kit/).

## Historical bcIMC: both publisher covers are hybrid, not all vector

- [2015/16 Corporate Annual Report, cover](https://www.bci.ca/wp-content/uploads/2018/01/2015-2016-Corporate-Annual-Report.pdf#page=1) and [2016 Responsible Investing report, cover](https://www.bci.ca/wp-content/uploads/2018/01/2016-RI-Annual-Report-1.pdf#page=1) use the globe-above-initials mark, with the tagline laid out separately as live text left of the logo. Each mark region contains 125 drawing records but also three tiny painted images within the globe, including a gradient and highlights. Image sizes are 16 × 13, 16 × 10, and 20 × 21 (corporate) or 20 × 20 (Responsible Investing). This is much more than a flat bitmap, but extracting the paths alone would lose artwork. Neither is a pure-vector match to the queued globe or the April 2015 tagline specimen.
- Inspection regions: corporate logo `[498, 30, 579, 89]`; Responsible Investing logo `[485, 701, 567, 758]`. Separate tagline regions `[272, 31, 488, 83]` and `[239, 710, 472, 756]`. SHA-256 of the original PDFs: corporate `11aaee2056637f6e4921c67b6b5244a10a41795126e5eb76219c30ce880af612`; Responsible Investing `e4961cfd46881c40f8e795171b4e986f32fa2776a05afcdfd98e668b29264e63`.
