# British Columbia — Handle with care

This provincial environmental initiative appears in print from at least 21 March 1990 through
16 January 1996. Its launch and retirement dates remain unknown. The [official mark
record](https://ised-isde.canada.ca/cipo/trademark-search/904429) gives 19 July 1990 as
the filing date and 31 October 1990 as the advertisement date.

## Drawings and evidence

- [Stacked](bc-handle-with-care-stacked.svg) uses the composition of the [CIPO 0904429
  specimen](https://ised-isde.canada.ca/cipo/trademark-search/media/904429.png). The
  [April 1990 recycling report](https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=5941)
  shows clearer letterforms on its cover. A [13 June 1990 recruitment advertisement,
  p. A10](https://saltspringarchives.com/driftwood/1990/v31n24June13-1990A.pdf#page=10)
  shows the stacked mark alongside the separate Environment Youth Corps identity.
- [Horizontal](bc-handle-with-care-horizontal.svg) follows the lower-right footer of a
  [16 January 1996 Water Act order, PDF p. 22](https://j200.gov.bc.ca/pub/ams/Download.aspx?PosseObjectId=89088473#page=22).
  A [1 June 1992 letter, PDF p. 141](https://uplandcontracting.ca/wp-content/uploads/2022/08/2017_DOCP.pdf#page=141)
  shows a similar layout. The [21 March 1990 water advertisement, p. A13](https://saltspringarchives.com/driftwood/1990/v31n12Mar21-1990A.pdf#page=13)
  uses a larger symbol beside the wording. The relative sizes here are estimates from the stationery.

Both SVGs use the same hand-built [Bézier paths and letterforms](../../../src/gallery/handleWithCare.js).
The sun, ridges and water are separate paths. Each line groups individually positioned letters
with the repeated letters drawn from the same shapes. The narrow gaps and counters show through
to any background. Black follows the supplied one-bit specimen. There is no documented colour
specification or original production vector in the supplied material.

The 640 × 504 PNG in the supplied package matches the SHA-256 recorded in its catalogue entry,
`49ca432802842c791a9943590a1fd0f0635b6ede29116341dd9990a9cec4b632`.
The stacked SVG was compared in overlay with that specimen and the April cover. The cover
resolves details lost in the one-bit scan, particularly the serifs, spaces between letters and
the opening of the lowercase e.

## Lettering

The closest match is [ITC Caslon No. 224 Bold](https://www.myfonts.com/products/caslon-two-twe-four-bold-caslon-no-224-369401)
at roughly **80% of normal width**, with tight spacing. Look for the paired upright serifs on
the C, the sloping ascender tops, the angled end of the t crossbar and the drop terminal of
the a. This is a visual and dimensional identification. No production file or manual confirms
the typeface. The SVGs require no installed fonts.

To check proportions, the April cover was rendered at 360 dpi and the printed extents of
16 letters (`B C o s h u m b a r i t H e c w`) compared with Monotype specimens. Each face
got one horizontal and one vertical scale, the median ratios of the printed and specimen
dimensions. The table gives mean absolute errors at the cover’s 103-pixel capital height.
Small differences reflect print spread, anti-aliasing and the tight pairs.

| Candidate | Width error (px) | Height error (px) |
| --- | ---: | ---: |
| ITC Caslon No. 224 Std Bold | 1.12 | 0.52 |
| ITC Caslon No. 224 Std Medium | 1.97 | 1.12 |
| ITC Caslon No. 224 Std Book | 2.36 | 1.52 |
| Times New Roman Pro Condensed Bold | 2.86 | 1.55 |
| ITC Garamond Std Condensed Bold | 3.50 | 1.93 |
| ITC Cheltenham Pro Bold | 2.90 | 2.68 |

The width ratio for the leading candidate comes from the horizontal scale (0.907) divided
by the vertical scale (1.132). Other faces checked include Plantin Pro Condensed Bold,
ITC New Baskerville Pro Semi Bold, Times Pro Bold, ITC Garamond Std Bold and Condensed Book,
and ITC Cheltenham Pro Condensed Book.
