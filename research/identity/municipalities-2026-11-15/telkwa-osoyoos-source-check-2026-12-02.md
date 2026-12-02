# Telkwa and Osoyoos: primary artwork check

This source-only follow-up does not overlap the Midway, Metchosin, McBride and Oak Bay specimens in [PR #144](https://github.com/ahzs645/PofBC/pull/144). Five Osoyoos annual reports and 15 Telkwa publications linked from the two municipal indexes were downloaded and screened, along with two additional PDFs. Some links did not yield inspectable files. Neither municipality's current vector gap is closed by this check.

## Telkwa

Design ID: `source-recovered-municipal-telkwa-website-logo`.

- The [current village home page](https://www.telkwa.ca/) references a transformed 265 × 87 website image, which is the specimen in the gallery. Its [untransformed original](https://static.wixstatic.com/media/a93d86_fbbe19489c134acea990da06ed2b7993~mv2.png) is an **1823 × 584 transparent PNG** (SHA-256 `8276e48bf75162161aa7933ba089ca8ed314041a1c4be45e901f4967a76770af`). The media identifier is identical. The wordmark and river curves align after allowing for the site crop: at a 40% opacity cutoff, the fitted opaque masks overlap by 97.8% intersection over union. It has 6.9 times the gallery specimen's width, not an upscale performed for this project.
- The [2022 annual report cover](https://www.telkwa.ca/_files/ugd/a93d86_9296b2c7fc514708855d29e2f8f7bc42.pdf#page=1) also documents a white outlined/reversed treatment, as a 1038 × 338 embedded bitmap. The [zoning bylaw cover](https://www.telkwa.ca/_files/ugd/a93d86_d021b96e16f74b83b84cd2296b7b7809.pdf#page=1) places the dark logo as a 911 × 292 bitmap. The dates describe publications, not first use.
- The [strategic priority status report](https://www.telkwa.ca/_files/ugd/a93d86_1d8e3657b18240978e0b8356029d0e8e.pdf#page=1) contains vector table elements but no matching logo on its first page. A [2025 letter in a council packet](https://www.100milehouse.com/sites/default/files/2025-05/2025_May_6_Agenda_PKG_Public_0.pdf#page=93) is raster, not an outline source.

## Osoyoos

Design ID: `source-recovered-municipal-osoyoos-website-logo`.

- The [current Town header PNG](https://www.osoyoos.ca/sites/5/files/osoyoos_logo--x2.png) remains byte-for-byte the gallery specimen (608 × 177). The [2025 annual report back cover](https://www.osoyoos.ca/sites/5/files/2026-06/2025%20DRAFT%20Annual%20Report%20Compressed.pdf#page=62) embeds the colour signature as a 554 × 179 bitmap; the [2021 annual report back cover](https://www.osoyoos.ca/sites/5/files/2023-05/FINAL%20%202021%20Annual%20Report.pdf#page=68) has a wider 777 × 250 placed bitmap. Neither is a vector, and placement dimensions alone do not establish an improvement over the held transparent header.
- The [January 2022 exposure control plan cover](https://www.osoyoos.ca/sites/osoyoos.ca/files/2022-04/2022%2001%2018%20update%20version%20Osoyoos%20-%20Covid%20Exposure%20Control%20Plan%202.0.pdf#page=1) uses a separate dark-background treatment with the last letters in white, embedded at 504 × 158. It is a published colour variant, not a replacement for the primary lockup.
- [CIPO official-mark record 0920347](https://ised-isde.canada.ca/cipo/trademark-search/0920347?lang=eng) gives filing April 21, 2010, and advertisement December 22, 2010. It records the colour claim, but the online 750 × 255 specimen is greyscale raster. The filing/advertisement dates are not an adoption date or an artwork reuse licence.

No artwork was rehosted. The higher-resolution Telkwa original is linked, not copied into the gallery.

## Lettering comparison and additional source checks

- **Telkwa:** The [2020 emergency-plan packet, PDF p. 27](https://telkwa.civicweb.net/document/6641/#page=27) embeds a 381 × 122 monochrome raster with no drawing records on its page. It does not replace the larger website original. A [published Friz Quadrata display specimen, PDF p. 11](https://static1.squarespace.com/static/5161024be4b080e511750768/t/62ae6cb7b127d67e4745bd09/1655598282603/Furioso-senior-project-fleishman-ocr.pdf#page=11) is a close lettering lead: independent fits of the e and a silhouettes to the original were about 92% intersection over union; T was substantially lower. These are approximate scores from a scanned type specimen, not confirmation of the original face or weight. The modified k and river strokes need separate treatment.
- **Osoyoos:** The [actual December 22, 2010 Trade-marks Journal, PDF p. 394](https://www.ic.gc.ca/opic-cipo/tmj/fra/22Dec2010.pdf?edition=12-22&year=2010#page=394) has a 750 × 255 grayscale JPEG in official-mark notice 920,347; its descriptive text is separate. The mark matches the database specimen visually; decoded pixel hashes differ. The linked [2016 visitor guide](https://destinationosoyoos.com/wp-content/uploads/2016OsoyoosVisitorGuide.pdf#page=30) returned HTTP 429 from both hostnames and was not classified. Poppins Light was the closest of the checked fonts on the isolated plain s and o in the publisher PNG, a two-glyph comparison only (about 88% mean mask overlap). It is not a font identification or evidence for the tagline or interlocking oo.

No fonts or type outlines were added to this repository.

## Osoyoos stacked arrangement and engineering title blocks

- Both the [June 29, 2009](https://osoyoos.civicweb.net/document/1399/#page=1) and [January 31, 2025](https://osoyoos.civicweb.net/document/146235/#page=1) consolidations of Bylaw 1232 show an alternate stacked colour arrangement: a yellow O ring, grey SO on the next row, grey Y and S framing the interlocking blue OO on the bottom row, and the separate green line “Osoyoos • Canada’s warmest welcome.” The 407 × 269 images are placed JPEGs, with no separate logo paths or live lettering. The two image hashes differ. This is not just a resize or line break of the current horizontal signature: the case, colours and tagline arrangement also differ. The 2007 bylaw adoption date does not date its cover artwork; June 2009 and January 2025 are the dates printed on the observed updates.
- The [direct June 2023 drawings, W-6, PDF p. 59](https://www.osoyoos.ca/sites/5/files/2023-06/CURRENT%20PDF%20SET%20JUNE%202023.pdf#page=59) use a 312 × 87 logo image. The [CivicWeb sheets, R-10, PDF p. 161](https://osoyoos.civicweb.net/document/63658/#page=161) use a 378 × 122 image. The [September 2025 amendment package](https://www.osoyoos.ca/sites/osoyoos.ca/files/2025-10/2025%2009%2009%20Bylaw%20No.%201100.02.pdf#page=65) repeats the exact W-6 image; its [R-10 sheet, PDF p. 100](https://www.osoyoos.ca/sites/osoyoos.ca/files/2025-10/2025%2009%2009%20Bylaw%20No.%201100.02.pdf#page=100) has a 473 × 152 image. None has separate glyphs or paths in the bounded logo crop despite the surrounding vector CAD linework.

Keep the stacked design as a distinct published variant. It is a source reference, not an original vector or a verified font reconstruction.
