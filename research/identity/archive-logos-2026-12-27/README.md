# Logos found in the Legislative Library's archive — 27 December 2026

Two searches of the Legislative Library's digital collections looked for bodies whose logo the
gallery did not hold, and for source vectors of logos it held only as images or redraws. This
package adds **24 source vectors and 13 images**: first artwork for eight bodies, and better
artwork or closer dates for others.

Dates are sightings, with one exception, the Pension Corporation. Each file's report, page and
checksum are in [source-register.json](source-register.json) or, for bodies that already had a
collection, in `src/gallery/archiveLogos20261227.json`.

## Bodies new to the gallery

| Body | Held | Seen |
| --- | --- | --- |
| Forensic Psychiatric Services Commission | Vectors: with tagline (grey and teal, pale blue, white), without tagline | 2001/02–2004/05 |
| Vancouver Convention Centre Expansion Project | Vectors: full colour, grey | December 2004, 2004/05 |
| Rapid Transit Project 2000 | Vector in white; black and grey image | May 1999, May 2001 |
| shíshálh Nation Government District | Images: the minutes' heading, the bird alone | 19 December 2024 |
| B.C. Community Financial Services Corporation | Image: Four Corners Community Savings, its trading name | 9 August 2001 |
| Legal Services Commission | Images: red, black | 1976/77, 1977/78 |
| Motor Carrier Commission | Images: seal; a 2001 report cover | 1993/94, 1999/2000, 2001 |
| BC Hog Marketing Commission | Image: BC Pork | 1 June 2019 |

- **shíshálh Nation Government District.** The bird is Indigenous artwork. It is not traced, redrawn
  or recoloured, it is shown on a light plate, and it is kept apart from the Nation's own logo.
- **Rapid Transit Project 2000.** The M Line mark on its 2004/05 report belongs to the line it built,
  so it is in the Millennium Line's collection.
- **Motor Carrier Commission.** The 2001 cover puts the Province's mark over the commission's name.
  It is listed as an application. Nothing says it replaced the seal.
- **BC Hog Marketing Commission.** BC Pork is labelled as the industry's brand. The commission's own
  logo is still wanted.

## Better artwork for logos already held

| Body | Change |
| --- | --- |
| WorkSafeBC | Vectors of the province and worker: colour 1999, white 1997, stacked 1998 and 2001. The hands of 1968, from a 112 × 34 pixel image, not redrawn |
| BC Transit | The striped flag, vector, 1999/2000: a drawing the gallery did not have |
| BCLC | The sun and waves in colour, vector, 31 March 2008 |
| ICBC | The square badge in the heavier sans, vector, 1999; also seen in 1998 |
| Royal BC Museum | The red and yellow square, and the figures and leaf with the name on one line, 2002/03 |
| Centre for Curriculum, Transfer and Technology | Vector, 2001/02, opens before the redraw |
| Habitat Conservation Trust Foundation | Vectors of both layouts, 2022 and 2023, open before the redraws |
| Provincial Capital Commission | Vector in blue, 2011/12, opens before the grey image and its redraw; the dome in colour, 2011 |
| PreparedBC | Vectors in blue and green, March 2024, beside the site's generated version |
| BC Pension Corporation | Vector in black, Summer 2000 |

**Pension Corporation, adopted 1 April 2000.** *Pensioner News*, Summer 2000: "the board of directors
selected the new logo, effective April 1, 2000." It is the only record here that gives a decision
and an exact day.

## Dates

- **WorkSafe wordmark: the sources disagree.** It is on the cover of the 1996 annual report. The
  board's 2017 annual report (PDF page 52) says the name WorkSafe began in 1998. Both are recorded.
- **The hands.** The 2017 report says they were new in 1968, a reported year. The earliest dated use
  is a January 1969 calendar, photographed in *Statistics 2017*.
- **BC Housing's houses** are on the 1994/95 report's cover; the gallery had them from 2010.
- **Human Rights Tribunal.** The 2021/22 report says the logo came into use in August 2021. It gives
  no day, so it is a note and not an adoption.
- **West Coast Express** is also seen on 24 February 1995.

## Files

| File | Contents |
| --- | --- |
| [extract.py](extract.py) → [extraction.json](extraction.json) | Page regions, taken as native paths; image crops; PDF checksums |
| [compare.mjs](compare.mjs), [compare.py](compare.py) → [comparison.json](comparison.json) | Each SVG drawn over a render of its page |
| [write_register.py](write_register.py) | Writes the register and the gallery package |

No SVG contains an image or live text, and nothing is traced. The Convention Centre project's
gradients were converted from the PDF's shadings to SVG gradients. Drawn over its page, each vector
overlaps the page's own mark by at least 96%, except `wcb-2001-stacked-black` (63%): it is printed
over a photograph, which the measure counts as ink. It was compared by eye.

Display copies are made by `scripts/build_collected_display.py`, with the per-logo settings in
`scripts/collected-display-overrides.json`. Downloads of the source artwork keep the reports' colours.

## Not added

- **Financial Institutions Commission** (2012, 2014) and **Emergency and Health Services Commission**
  (2011/12): signatures of mixed artwork, outside this package's list.
- **Open Learning Agency:** the site has no record of the body to attach it to.
- **ICBC RoadSense** lockup (1995–97 volume), a program's lockup, and **BC Transit** flags of 2005
  (grey) and 2007: seen and not added.
- **WorldHost,** May 2009: changes no date shown.
- **WorkSafeBC's 2017 row of past logos** opens with a drawing of arms dated 1917. It looks like the
  Province's 1987 grant, so it was not taken as evidence for 1917.

## Leads

- A larger copy of the 1968 hands.
- PreparedBC's version with "BC" in gold.
- Colour or vector artwork for Four Corners, the Motor Carrier Commission's seal and the Legal
  Services Commission's wordmark.
- Exact days for the WorkSafe wordmark, BC Housing's houses and the Royal BC Museum's figures and leaf.
