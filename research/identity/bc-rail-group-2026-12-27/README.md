# BC Rail and the BCR Group's logos — 27 December 2026

The gallery held no BC Rail logo of its own: only the dogwood, the 2024 stepped wordmark and a 1990
photograph of locomotives. This package adds **10 designs**, nine of them for the British Columbia
Railway Company's collection and one, BCR Properties, for a collection of its own. All ten are
native vector paths from the company's annual reports. It also adds colour evidence and further
versions of designs already held, and corrects the dates of the Pacific Great Eastern reprints.

## Designs

Years are the reports they appear in: sightings, not adoptions. No council or board decision, guide
or announcement adopting any of these designs was found.

| Design | Default file | Other files | Reports |
| --- | --- | --- | --- |
| BC Rail | Blue, 2001 | White 1996, grey 1997, red and blue (below) | 1996, 1997, 2000, 2001 |
| BCR Group of Companies | Blue, 2001 | Black 1997, white 1996, website image 2003 | 1996, 1997, 1999–2001 |
| BCRC initials | Blue, 2002 | | 2002 |
| BCRC with the company's name | Blue, 2003 | | 2003 |
| British Columbia Railway, three lines | White, 1996 | Grey 1997 | 1996, 1997 |
| BCR Marine | Blue, 2001 | White 2000 | 2000, 2001 |
| BCR Ventures | White, 1996 | Grey 1997 | 1996, 1997 |
| WesTel | White, 1996 | Grey 1997 | 1996, 1997 |
| Vancouver Wharves | White, 1996 | Grey 1997 | 1996, 1997 |
| BCR Properties | White, 1996 | Grey 1997 | 1996, 1997 |

Added to designs already held: the stepped wordmark in white from the 2004 report's cover (beside
the 2024 letterhead), and the dogwood lockup in colour from the 30 May 1984 offering memorandum (a
scan). *Canadian Rail* 248, September 1972, pictures the same lockup on a wood-chip car.

BCR Marine, BCR Ventures, WesTel and Vancouver Wharves have no record in the atlas. Their marks sit
in the railway company's collection as "Group company" and are never listed as its own logo.

## Files

| File | Contents |
| --- | --- |
| [source-register.json](source-register.json) | Every file, with its report, page, colours, checksum and limits. Read by `scripts/build-collected-marks.mjs` |
| [extract.py](extract.py) → [extraction.json](extraction.json) | Page regions, taken with `scripts/pdf_vector_region.py`; PDF checksums |
| [compare.mjs](compare.mjs), [compare.py](compare.py) → [comparison.json](comparison.json) | Each SVG drawn over a render of its page |
| [crop_images.py](crop_images.py) | The bitmap crops and the red-and-blue version |
| [write_register.py](write_register.py) | Writes the register from the two JSON files |

The reports are the Legislative Library's copies; each handle and bitstream is in the register.
No SVG contains an image or live text. Drawn over its page, each overlaps the page's own mark by at
least 90%, and by far less when mirrored or turned over, so none was stored flipped. The lowest
figures are the smallest marks, a few points high. The 2000 report draws its foot row twice; the
hidden first set is left out.

Display copies are made by `scripts/build_collected_display.py`. White and pale grey logos are darkened
on the light page, and blue and black ones lightened on the dark page, with the `"all"` setting in
`scripts/collected-display-overrides.json`: the automatic test left most of them unreadable. The
downloads of the source artwork keep the reports' own colours.

## Red and blue

The locomotives' colours, BC in red and RAIL and the rule in blue, are documented in the company's
own print, but only as bitmaps:

- Request for Proposals, 2003 (Legislative Library handle 302672, PDF page 2): 136 × 28 pixels, in
  `#e23231` and `#353c91`.
- Three Year Service Plan 2003–2005, 18 February 2003, cover: larger, but with 16 colours.

`bc-rail-2003-red-blue.svg` is the 2001 report's paths, unchanged, in the two inks of the request for
proposals. It is not a file BC Rail published. **A publisher's vector in both colours is still
sought**, and the collection says so; both bitmaps are held beside it. The 21 July 1990 photograph
remains the earliest dated use held.

## Dates of the Pacific Great Eastern reprints

*The Cariboo* 3 (January 1991) reprints heralds of 1929–1956, and the gallery had dated them by the
magazine. Each was checked against its page (PDF pages 5–8) and now carries `useDate`, the use the
article states, with January 1991 kept in `dateNote` as the reprint's date. Where the article states
no date (the unshaded diamond, and the dogwood masthead) `useDate` is null. The values are in
[the railway history register](../railway-history-2026-11-12/source-register.json) and
[the railway vectors' register](../railway-marks-vector-2026-11-16/proposed-assets.json).

## Looked at without a red-and-blue vector

Annual report 1998 (274329); service plans 2002 and 2003 (297801, 297800); 307499, 307117, 298365
and 301249. Trade Publications searches for "BC Rail" and "British Columbia Railway" found no
advertisement with the logo. The library lists no BC Rail annual report before 1996.

## Leads

- 302398 is a PowerPoint file and was not opened, nor were 300253, 274327, 274331, 277285 and 277291.
- bcrail.com captures: the Internet Archive was offline on the day.
- BC Rail's *Coupler*, September–October or November–December 1986, is reported to have an article
  on the logo. It could date the design.
- Wikimedia Commons' `BC_Rail_logo.svg` comes from Brands of the World, not from BC Rail. Its colours
  equal the request for proposals', but its shapes overlap the 2001 vector by only 94%. Not used.
- The 2005–2009 annual reports, for the stepped wordmark between 2004 and 2024.
