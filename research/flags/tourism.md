# Tourism and commemorative flags: first accessions

Research checked 6 December 2026. The five records are in
`src/flags/data/tourism.json`; retained source images are under
`public/flags/tourism/`. `tourism-assets.json` records the retained bytes and
SHA-256 hashes. Raster status means that a complete matching flag vector has
not been recovered in this pass; it does not mean one cannot exist elsewhere.

## Travel InfoCentre and Mr. PG

The supplied image shows the same Travel InfoCentre identity on the visitor
centre building and on the flag held by Mr. PG. The flag is seen from its
reverse side. Its date, photographer, print/postcard publisher and original
dimensions remain unknown. No year was assigned from the image file's upload
date, the screenshot's clock or the age of the statue.

The matching mark is reproduced in the Canadian *Trade-marks Journal*,
8 May 2002, Volume 49, Number 2480, printed page 72 (PDF page 75):

- [Original government PDF](https://publications.gc.ca/collections/Collection/RG42-2-49-2480.pdf#page=75).
- [CIPO mirror](https://www.ic.gc.ca/opic-cipo/tmj/eng/8mai2002.pdf?edition=05-08&year=2002#page=75).

The notice identifies official mark **903,709**, attributes it to the Province
of British Columbia, and cites an earlier public notice of **5 July 1989**.
The 2002 notice is a withdrawal notice. Neither date establishes when the
photographed flag was introduced or retired, and no conclusion about current
copyright or trademark rights is drawn from it.

### Source geometry and extraction

The mark itself is a **649 x 234 one-bit raster stencil**, PDF object 300,
compressed with CCITT. It is placed at `[95.56, 447.64, 251.32, 503.80]`
PDF points. Text and rules elsewhere on the page do not make the logo vector
artwork. The extraction retains the bitmap's native pixels, applying the
polarity and vertical orientation used when the PDF paints the mask. It does
not trace, redraw or enlarge the mark. The journal page was rendered and
visually checked against this extraction.

Files:

- `mr-pg-source.webp`: the supplied 706 x 1536 screenshot, byte-for-byte.
- `mr-pg-travel-infocentre-photo.webp`: a crop of `[0, 465, 706, 1072]`, removing
  the phone interface and framing around the photograph; pixels retained in a
  lossless WebP. No colour correction, enlargement or invented detail.
- `travel-infocentre-mark-raster.png`: the upright 649 x 234 source mark.
- `travel-infocentre-journal-p72.pdf`: a one-page excerpt preserving the source
  PDF's native page objects.

### Existing vector piece

The right-hand motif matches the project's **Spirit of BC waving provincial
flag** drawing at `artwork/flag/spirit-of-bc-flag.svg`, registered as reusable
piece `piece-spirit-of-bc-waving-flag`. Its twelve paths are a useful existing
component. The tourism layout extends three bands to the left and uses the
paper colour for the sun in this monochrome specimen. It still needs its own
lettering, layout and verified colours before a complete vector could be
claimed. This is a stylized provincial flag motif, **not a separate Canadian
maple-leaf emblem**.

[Alistair Fraser's historical account](https://www.fraser.cc/FlagsCan/Provinces/BC.html)
reports that the Ministry of Tourism adopted a flag bearing the Spirit of BC
logotype in 1986 for tourist information booths. That is useful secondary
context, but does not identify the exact introduction date of the photographed
Travel InfoCentre layout.

The original photograph's rights are unconfirmed; it is labelled a supplied
research reference, with no open-license claim. Its public source link points
to the retained project asset. No private Library IDs or chat URLs are included.

## BC150 anniversary flag

[FOTW's BC150 record](https://www.crwflags.com/fotw/flags/ca_bc150.html)
contains Dean McGee's photograph contributed on 3 November 2008, identified as
taken at Canada Place in Vancouver. The JPEG is retained without alteration.
The page's incorrect Confederation chronology is not imported into the data.

The existing file `public/identity-collected/bc-150-years/bc-150-years.svg`
holds the matching anniversary mark, recovered as **102 native filled paths**
from the back cover of the Ministry of Energy, Mines and Petroleum Resources'
2008 *Energy Efficient Buildings Strategy*:

- [Primary ministry PDF, page 28](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/electricity-alternative-energy/energy-efficiency/eebs-2008-web.pdf#page=28).
- Existing extraction evidence: `research/identity/bc-150-years/source-register.json`.

The vector and flag photograph were visually compared. The geometry is useful,
but the held logo uses blue lettering while the flag shows light lettering on
blue. Field proportions, margins and exact flag colour values remain open.
The SVG is offered as `piece-bc150-anniversary-mark`, not as a completed flag.

## British Columbia centennial, 1971

[FOTW's centennial record](https://www.crwflags.com/fotw/flags/ca_bc100.html)
attributes the small flag illustration to Dean McGee, contributed 17 November
2005. It shows a dogwood and three gold C forms on blue. The source is a later
illustration, not an original committee manufacturing drawing.

The [Langley Centennial Museum medal record](https://collections.tol.ca/museum/ViewRecord.aspx?record=19762d52-8242-43f6-ac99-bef5bae7be3d&template=Object)
for object 1998.011.016, dated 1971, independently describes the three-C and
dogwood emblem. That corroborates the emblem, not every detail of the flag.
[UNBC Archives](https://libguides.unbc.ca/archives/tourism/events) identifies
the 1971 event as the centennial of BC joining Confederation. No native flag
vector was recovered; generic dogwood artwork from another body was not
silently substituted.

## Olympic-era Spirit of BC flags

These are separate from the earlier government's waving-flag identity. They
use a multicoloured people motif with black serif lettering, with and without
a Community Committees subtitle.

- [FOTW flag record](https://www.crwflags.com/fotw/flags/ca_bc-sp.html): two
  illustrations by António Martins-Tuválkin, dated 6 July 2007. The record
  reports use of the Community Committees version in February 2005; the data
  describes that as a report, not an official adoption record.
- [Bruce Dewar, 2010 Legacies Now, Human Legacies presentation, October 2009](https://www.gcph.co.uk/assets/000/002/990/Bruce_Dewar_Presentation_1_Human_Legacies_October_2009_original.pdf?1710324661=#page=10):
  PDF page 10 shows a flying general Spirit of BC flag. A render of the source
  slide is retained as supporting evidence, with its rights unasserted.
- [2010 Legacies Now programme report](https://delta.civicweb.net/document/48289/#page=11):
  printed pages 18-19 / PDF page 11 contain programme descriptions and
  photographs of flags and banners, including Community Committees wording.
- [2007 provincial announcement](https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2007OTP0062-000612.htm)
  documents the community network. It is programme evidence, not a flag
  adoption notice.

Native-logo checks included the 2009 presentation, the programme report's
Spirit of BC spread, and the Maple Ridge/Pitt Meadows winter 2007 brochure,
[page 15](https://www.whonnock.ca/whonnock/PDFs/winter_brochure.pdf#page=15).
These inspected instances contain raster logos or photographs. A vector
master for this campaign identity has not been recovered. No generic font or
unrelated Spirit of BC government graphic has been substituted.

## Image credits and reuse

The four FOTW images are retained **byte-for-byte**. Their credits are present
in the data, together with the [FOTW contributor terms](https://www.crwflags.com/fotw/flags/disclaim.html):
attribution to author and site, unchanged images, noncommercial/nonpolitical
use and a maximum of 5% of the site's material. They are not relicensed under
the project's code license. Any downstream use must follow their original
terms. The 1958/1959 newspaper/Facebook images were not imported because their
third-party provenance was not sufficiently established in this pass.

No source image is treated as an official grant solely because it appears in
a flag collection. Raster references, native logo components, reconstructed
artwork and actual flag evidence retain distinct descriptions.
