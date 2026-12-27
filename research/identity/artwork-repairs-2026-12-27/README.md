# Artwork repairs, 27 December 2026

About thirty gallery logos were cut off, missing parts or drawn unlike their sources. Each was looked at beside its source and repaired with the first of these that worked: the publication's own vector paths, a redraw checked against the image, or the complete published image on its own.

## Files

- `recipes.json`: how each traced redraw is made (source image, crop, colours), with its measured fit. `overlap` is the shared ink over all ink, 1 being exact. Run `python3 scripts/redraw_from_raster.py [id …]`.
- `sd92-lettering.svgfrag`: the lettering kept from the earlier School District 92 redraw.
- `sd50-emblem.svg`: the School District 50 emblem traced from the district's large logo, before it is fitted to the small image.
- `scripts/build_artwork_repairs.py PDF_DIR`: the logos taken from publications. `--compose` rebuilds the School District 50 and 92 marks.
- `scripts/extract_wine_grape_council_logo.py GUIDE.pdf`: both BC Wine Grape Council logos.

`PDF_DIR` holds the cited publications under these names. Their addresses are in each logo's own record.

| File | Publication | Logos |
| --- | --- | --- |
| `vin.pdf` | Vancouver Island North Tourism brand guidelines, p. 12 | `vancouver-island-north-tourism-lockup-2023` |
| `northern-guide-2012.pdf` | Northern BC Travel Guide 2012, p. 46 | `vanderhoof-riverside-2012` |
| `northern-guide-2013.pdf` | Northern BC Travel Guide 2013, p. 68 | `riverboat-days-2013` |
| `northern-guide-2014.pdf` | Northern BC Travel Guide 2014, p. 55 | `smithers-im-there-2014` |
| `northern-guide-2015.pdf` | Northern BC Travel Guide 2015, p. 31 | `alaska-highway-house-blue-2015` |
| `metro.pdf` | Metro Vancouver brand book, p. 22 | `rd-metro-vancouver-metro-2009` |
| `ccrd.pdf` | Central Coast Regional District strategic plan 2010, p. 1 | `rd-central-coast-mountains-2010` |

## Drawn by geometry

`sd72-two-people-emblem-2009` uses the figures' outlines from the district's own older vector emblem, filled white. The frame's edges and corners were fitted to the 2009 image's transparency (root-mean-square difference 0.03 of full cover).

## Images that replaced a false black ground

`ybl-stacked-2024.png` and `four-panel-advertising.png` were taken out of their PDFs again with their own transparency masks.

## Redraws withdrawn

| Design | Why | Shown now |
| --- | --- | --- |
| `bcwgc-bottle-and-map`, `bcwgc-bottle-and-map-stacked` | The Council's logo usage guide holds the real vectors | The guide's vectors |
| `bcwgc-grape-crest-2017` | Painted detail in a 200 × 200 image; the redraw simplified it | The published image |
| `alaska-highway-house-blue-2015` | The redraw was cropped, and the guide's 133 × 308 image is too small to trace its lettering | The whole signature from the guide |
| `bce-thunderbird-initials-guide-1957` | The emblem is 57 × 75 pixels, and the redraw set BCE in another typeface | The 57 × 75 crop of the emblem, with the guide cover as a download |

## Looked at and left alone

- Nicola Valley Institute of Technology 2012 and the Provincial Capital Commission 2014 image: the images end where the publishers' own files do.
- Central Vancouver Island Health Region 1999: the cited page prints the peaks solid black.
- Expo 86: the drawing is complete as published on Wikimedia Commons, but holds only the 86. Its label now says so.
- South Cariboo: its record says the shared-tree drawing was an authorised assumption, and that a closer drawing is held. Changing it needs a decision.
