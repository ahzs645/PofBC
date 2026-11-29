# Legislative Library report specimens (28 November 2026)

These logos come from Legislative Library PDFs. Most of the PDFs were supplied by the user, and the
rest were found in the same Library runs. Each was extracted with `scripts/pdf_vector_region.py`
unless marked raster. Full provenance (handle, bitstream, page, region, colours, checksum) is on each
record in `src/gallery/archivalReportArtwork.js`. The exceptions are the AGLG, recorded in
`../coverage-expansion-2026-11-15/assets-manifest.json`, and Leading Edge BC, recorded in
`src/gallery/documentSpecimens.js`. All dates are sightings in publications, not adoption records.

| Body | Added | Source run |
| --- | --- | --- |
| BC Pension Corporation | The first signature, `bcpc-2004-05-signature-green`, with the 2001/02 charcoal, 2002/03 navy, 2003/04 slate and 2005/06 white versions; 2006/07 white is a sighting. Also the short form without the province line. | Annual reports, handles 289939, 289958, 289952, 289945, 289940 and 289959 |
| BC Transmission Corporation | The 2008 lockup with "Building Connections With Aboriginal Peoples", in colour and white | Booklet BCTC 08-20, handle 51515 |
| Columbia Basin Trust | Full colour, now the default preview ahead of the white recognition-logo download | Columbia Basin Broadband Corporation Strategic Plan 2016, handle 213936. The subsidiary has no logo of its own there. |
| Information and Privacy Commissioner | The "i" emblem, horizontal from 2013/14 and stacked from 2015/16. The June 2015 strata guidelines are a raster sighting. | Annual reports, handles 280605 and 280591; guidelines, handle 218819 |
| BC Ferries (Crown corporation) | The corporation's own vector of the geometric dogwood lockup, in white, now leading that era ahead of the reconstructions | Annual report 2000/01, handle 274739 |
| BC Transit | The flag beside the name, the earliest dated sighting of the flag design (2001; it had been "by 2007–2008") | Performance Plan 2001–2004, handle 286254 |
| bcIMC (now BCI) | The globe-and-initials mark and its "Investing responsibly for results" lockup, raster only | Annual Report 2014/15, handle 291471; Responsible Investing Newsletter April 2015, handle 216851 |
| bcIMC, earlier design (added 29 Nov) | `bcimc-2003-boxed-initials`: the initials in two boxes with an offset shadow under a pale globe, with the full name. It is mixed artwork: vector paths with the PDF's own 18 × 18 px globe image. The 2005/06 report is a sighting. | Annual reports 2003/04 and 2005/06, handles 291466 and 291486 |
| Leading Edge BC | The black version of the framed mark; a 2006 sighting of the white cover wordmark | ICT cluster brochure, 2006, handle 316442 |
| Auditor General for Local Government | A new body (2012–2022): symbol, name and values line | CRD performance audit, December 2018, handle 223537 |

## Tier-A sweep

These bodies came from `../missing-orgs-2026-11-28/older-designs.csv`: active bodies whose
Library run is older than the gallery's earliest design. Each run was sampled across its years to
find where the logo changed.

| Body | Added | Notes |
| --- | --- | --- |
| Nechako-Kitamaat Development Fund | Stacked sun-and-nkdf design, seen 1999/2000–2016/17. Colour version of the held one-line layout, 2025/26. | Raster only in every report |
| Vancouver Coastal Health | Serif "Vancouver Coastal Health Authority" (April 2002, raster); lower-case mountain wordmark (February 2003); held design with "Promoting wellness. Ensuring care." (September 2003, seen to 2009) | Current newsletters, strategy and service plans |
| PavCo | Sightings only: 1999/2000 (vector, identical to the held white mark), 2005/06 and 2008/09 | No new design |
| BC Games Society | Torch-flag "BC GAMES / The Spirit Lives On" design (colour and greyscale) and its layout without the tagline; seen 2000/01–2011/12 | Raster only in all 17 reports checked |
| Columbia Power | Serif COLUMBIA POWER with tree M and wave W over a CORPORATION bar (2000/01, seen to 2011); "POSITIVE ENERGY" lockup (2014/15, raster) | The 2006–2011 copies draw the bar as an image |
| BC Arts Council | Three-line red layout (2000/01, 2001/02); "Supported by the Province" (2006/07, white); "An agency of the Province" (2009). The held signature is now seen in 2004/05. | |
| BC Securities Commission | Framed zigzag-and-mountains mark (2001/02); lockup with spaced-capitals name (2007/08); grey horizontal lockup (2012/13, seen 2015/16) | The InvestRight program mark beside them is not yet extracted |
| BC Utilities Commission | Seal with the provincial arms (1997 vector, a glyph of an embedded "LogoFont"); seen 1980–2007/08 | The 2023/24 report's name is vector but its dot map is an image |

Files the sweep kept only as evidence are not added. They are earlier or later copies of designs
already added, and mixed-media copies.

## Decisions

- **AGLG:** A file that cut the values line off the 2018 signature was not added. It was a crop of the
  published artwork, not a layout the office printed.
- **bcIMC:** All the sources found are raster or mixed: the 2014/15 report draws the globe as an image
  inside vector lettering. The best raster is shown until a pure-vector copy turns up.
  The 2003/04 and 2005/06 reports (checked 29 November) carry an earlier design, whose globe's sphere
  is likewise an image (18 × 18 and 12 × 12 px), so it is kept as an SVG that contains bitmap artwork.
  It was extracted with the new `keepImages` option of `scripts/pdf_vector_region.py`. Rendered with
  its images, the 2014/15 globe's masked highlights do not survive MuPDF's SVG, so that mark stays the
  1000 dpi rendering.
- **Display copies:** These PDFs draw letters one by one, so the automatic redraw left many marks
  half-recoloured. The overrides in `scripts/collected-display-overrides.json` use each body's own
  documented colourway where one exists: Pension white, BCTC white, E-Comm black. Otherwise they use
  `"all"`. The black Leading Edge frame sits on a light plate on the dark page.

## Open leads

- **bcIMC:** a pure-vector mark, in the run's reports not yet opened: 1999/2000–2002/03 (handles 291467, 291480, 291487, 291474), 2004/05 (291479) and 2006/07–2013/14 (291473 onward).
- **BC Pension Corporation:** the 2000/01 report (handle 289944), the run's earliest, not yet opened.
- **BC Transit:** the 2001 annual report (handle 272787).
- **AGLG:** its first reports, 2013–2014, and a government-graph node.
- **OIPC:** the span of the "i" emblem, from the 2008–2012 and 2016–2019 annual reports.
- **Leading Edge BC:** the 2006 "Wireless cluster" brochure (handle 316446).
