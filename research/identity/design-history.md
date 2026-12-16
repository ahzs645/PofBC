# BC Hydro and provincial design history

The Hydro comparison opens at `?view=gallery&logos=bc-hydro`. Provincial examples are in
Departmental Logos at `?view=internal&internal=bc-mark`. The stamp is in Events at
`?view=events&event=bc-centennial-1971` and both Expo pins are at `?view=events&event=expo-86&section=pins`.
The [image register](design-history.tsv)
records the SHA-256 digest and origin of each of the 53 reading copies in
[`public/design-history/`](../../public/design-history/). Sources checked 15 December 2026.

## The H

- [Canada Modern, TM76](https://canadamodern.org/bc-hydro-tm76/) credits Jim Rimmer and dates
  the symbol to 1961. Its catalogue interprets the H as water and electricity. Its background
  paragraph also says the authority was formed that year. For the organization we use
  [BC Hydro’s own account](https://www.bchydro.com/toolbar/about/who_we_are/history.html),
  which dates its creation to 1962 and the Power Smart program to 1989.
- [Logopedia, BC Hydro](https://logos.fandom.com/wiki/BC_Hydro) cites TM76 for 1961.
  The [20 October 2025 snapshot](https://web.archive.org/web/20251020065215/https://logos.fandom.com/wiki/BC_Hydro)
  includes a bus, an alternate colour, a route-map detail and two print samples. The route-map
  filename suggests 1963. The print captions give 1989 and 1993. Their underlying publications
  have not been identified. The 1990 changeover is an estimate.
- The reconstructed *Graphic Standards Manual* in Visual guides, H02–H04, gives June 1983,
  identifies Times Roman and describes the fixed spacing of each signature. The gallery uses
  TeX Gyre Termes. The 1961 date on the symbol does not date the lettering, applications or
  the five undated screenshots used for the reconstruction.
- Logopedia puts the round mark in 2016. The
  [BC Hydro header stylesheet](https://web.archive.org/web/20151121065008cs_/https://www.bchydro.com/etc/designs/BCHydro/clientlibs/BCHHeader.css?v=2)
  points to [the actual PNG captured 21 November 2015](https://web.archive.org/web/20151121164104im_/https://www.bchydro.com/content/dam/BCHydro/images/logos/bchydro-logo-tag.png).
  The image shows the circular H and “Power smart”. This establishes a latest possible date for
  that web usage. The launch date and the retirement of the previous mark remain open.
  The existing `bc-hydro-2016` identifiers stay in place for compatibility. The gallery vectors
  still come from the [February 2020 guidelines](../../artwork/hydro/brand-guidelines-2020-logo.pdf).

## The Province

The 1977 *General Manual*, G05–G06 in Visual guides, explains the adaptation of the arms and
the frame. The [27 September 1982 provincial guideline](https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/b75b0006-a27b-4976-a4c3-f2a0492c019a/content#page=2)
permitted the flag on new material and shows both layouts on page 7.
[Dean McGee](https://www.crwflags.com/fotw/flags/ca-bc.html) estimates the flag became
the main government logo around 1983 and describes the continuing use of the crest.

The [September 2003](https://web.archive.org/web/20030921075212/http://www.gov.bc.ca/bvprd/bc/home.do)
and [June 2005](https://web.archive.org/web/20050601235705/http://www.gov.bc.ca/bvprd/bc/home.do)
homepages refer to the same file and even use the same alt text. The actual GIFs show
[arms on 21 October 2003](https://web.archive.org/web/20031021164128im_/http://www.gov.bc.ca/bcgov/images/logo_bcgov.gif)
and [mountains on 4 June 2005](https://web.archive.org/web/20050604053502im_/http://www.gov.bc.ca/bcgov/images/logo_bcgov.gif).
The comparison uses the image capture dates. A slogan-free web version existed during the
[2005–11 campaign](https://thetyee.ca/Mediacheck/2011/10/04/BC-Best-Place-On-Earth/).
[Global News](https://globalnews.ca/news/163800/) reports the slogan’s removal in 2011.
That change does not date the flat sun.

[British Columbia/Other](https://logos.fandom.com/wiki/British_Columbia/Other),
[archived 17 May 2026](https://web.archive.org/web/20260517184607/https://logos.fandom.com/wiki/British_Columbia/Other),
lists 41 variants. The comparison keeps its five English, four French, four bilingual, sixteen
support and twelve international examples together as variants. The 2011 heading does not
establish individual adoption dates.

The [Province’s catalogue](https://www2.gov.bc.ca/gov/content/governments/services-for-government/policies-procedures/bc-visual-identity/download-marks)
confirms the categories. All sixteen support PNGs are the matching members of the public
[English package](https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/web-content-development-guides/corporate-identity-assets/visid-files/supportedby_english.zip?forcedownload=true)
and [French package](https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/web-content-development-guides/corporate-identity-assets/visid-files/supportedby_french.zip?forcedownload=true).
The other 25 provincial images and five Hydro references are the public Logopedia image
service’s WebP responses, saved with their actual file type. None is treated as a vector master.

## Related objects and credits

The Canada Modern archive supplies the image for TM76 and the photographs of the
[1971 stamp, CM347](https://canadamodern.org/centenary-of-bc-entry-confederation-cm347/),
[Expo button, CM165](https://canadamodern.org/expo-86-badge-cm165/) and
[lapel pin, CM351](https://canadamodern.org/expo-86-lapel-pin-cm351/).
Designer names follow the catalogue credit fields. Canada Modern dates the Expo design to
1980, the objects from 1982 and the exhibition to 1986. The postal and exhibition designs
are related objects outside the provincial government timeline.

## Three vector reconstructions

The [object drawings](../../public/design-history/objects/) are new interpretations of those
photographs. Regenerate them with `node scripts/build-design-objects.mjs`. The tests check
that the drawings reproduce from source, contain no raster or live text, and match the sizes
in the catalogue. The archive photographs stay separate from the drawings.

| Catalogue | Size, width × height | Reconstruction |
| --- | --- | --- |
| CM347 | 41 × 25 mm | Single stamp. The B uses two groups of rounded stripes and the C uses five nested bands. The paper has a regular perforated edge. |
| CM165 | 75 mm diameter | The three rings and diagonal are fitted to the print. Two arcs of lettering and the small TM marks follow the photograph. The gold colour and rolled edge are estimates. |
| CM351 | 11 × 14 mm | The longer side is upright. The metal letters, enamel openings and outer contour follow the front photograph. The drawing and the model use the same outline. |

The [existing Expo artwork](../../public/identity-collected/expo-86-corporation/) includes
the stacked logo and the ring symbol. Neither file depicts these complete objects. The
button has its own circular inscription and the small enamel pin has wider, joined numerals.
No original die drawing, button artwork or stamp printing plate was identified. The stamp
and button use outlined [TeX Gyre Heros Bold](../../src/fonts/stand-in/FONT-NOTICE.txt).
The original type and ink specifications are unconfirmed.

The [Expo series](../../src/pins/expo-86/pins.js) uses the catalogue dimensions.
Canada Modern shows only the fronts. The backs, post, wire, thickness and surface relief
are illustrative. To compare a drawing to its photograph, open **Drawing** and **About**,
then choose **Overlay**. The alignment uses the outside bounds of the object and leaves
lighting and perspective intact.

The [offline edition](design-history/BC-design-history.html) contains the 53 images,
three drawings and the comparison controls. Save the HTML and open it in a browser.
The links to the interactive models and sources require internet access.
The [six-page PDF](design-history/BC-design-history.pdf) puts the objects together on
page 3. [Selected marks](design-history/BC-design-comparison.png) and
[the three objects](design-history/BC-objects.png) are also available as quick previews.

These copies document design history. Rights remain with the respective owners and permission
to reproduce the material has not been established. The Province requires approval for third-party
use of its marks. The downloads contain the reconstructed artwork. They convey no permission to use the original designs.
