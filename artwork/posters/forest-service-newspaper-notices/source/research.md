# Forest Service newspaper notices: source and lettering research

Research date: 2026-12-01. This is an intermediate research note for PofBC PR #129. No adoption date is established by either newspaper sighting.

## Verified exact primary sources

Both supplied screenshots match advertisements in **The Summerland Review** preserved by **Summerland Museum and Archives**. The surrounding newspaper content also matches: the Paul Bunyan clipping has the Penticton school building-plan article at its right; Hold That Match! sits below the Bank of Montreal advertisement.

| Advertisement | Verified issue date | Printed page | Page in August monthly PDF | Verification |
| --- | --- | --- | --- | --- |
| PAUL BUNYAN / Should Have Written This | Thursday, 8 August 1946 | SIX (6) | 12 | Full-page image and header visually checked; exact advertisement wording and neighboring content match. |
| Hold That Match! | Thursday, 22 August 1946 | SEVEN (7) | 27 | Full-page image and header visually checked; exact advertisement wording and neighboring content match. |

- [Museum newspaper archive landing page](https://www.summerlandmuseum.org/past-summerland-review-issues).
- [August 1946 monthly PDF, Paul Bunyan at PDF page 12](https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf#page=12).
- [Same PDF, Hold That Match! at PDF page 27](https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf#page=27).
- [UBC Irving K. Barber Learning Centre's digitization project report](https://ikblc.ubc.ca/news/digitization-of-summerland-review-1946-1967-project-complete/).

The museum credits the Irving K. Barber Learning Centre's British Columbia History Digitization Program, the BC Regional Digitized Heritage team and permission from Black Press Media for the digitization. Its archive page notes that no Summerland Review was published between November 1929 and May 1946. That background does not date the advertisement designs' creation or adoption.

Use **Published 8 August 1946** / **Published 22 August 1946**, or a repository sighting field. Do not put either date in an `adoption` field. The evidence also does not establish first-ever publication, designer, printer's block maker or original metal typeface names.

## Saved source evidence

Full monthly PDF (12,396,261 bytes), intermediate only:

`/workspace/scratch/5cea59e59f96/summerland-review-1946-08.pdf`

Package references directory:

`/workspace/scratch/5cea59e59f96/PofBC/artwork/posters/forest-service-newspaper-notices/references/`

| File | Dimensions | Method |
| --- | --- | --- |
| `paul-bunyan-summerland-1946-source.png` | 2367 × 4059 | Native-scale 300-dpi composition of PDF page 12, cropped to the entire advertisement. |
| `hold-that-match-summerland-1946-source.png` | 2262 × 4096 | Native-scale 300-dpi composition of PDF page 27, cropped to the entire advertisement including its bottom border, which the supplied screenshot cuts off. |
| `paul-bunyan-summerland-1946-page-header.png` | 4562 × 171 | Source date and printed page-number header. |
| `hold-that-match-summerland-1946-page-header.png` | 4562 × 171 | Source date and printed page-number header. |
| `paul-bunyan-crest-embedded-original.png` | 362 × 280 | Exact lossless extraction of the embedded crest raster, without the caption. |
| `hold-that-match-crest-embedded-original.png` | 354 × 272 | Exact lossless extraction of the embedded crest raster, without the caption. |
| `paul-bunyan-crest-and-caption.png` | 404 × 393 | Crop from the native-scale composed source. |
| `hold-that-match-crest-and-caption.png` | 400 × 370 | Crop from the native-scale composed source. |
| `newspaper-source-crops.json` | — | PDF page/crop coordinates, output sizes and composition method. |

The PDF pages are segmented raster scans: page 12 has 13 overlaid image pieces and page 27 has 8. The 1-bit base rasters are 4916 × 6991 and 4886 × 7077 respectively, at approximately 300 dpi; headline and crest segments overlay the bases. Using the base image alone can omit these replacement segments. The full advertisement crops compose all pieces at their native 300-dpi scale using PyMuPDF in grayscale. They are not upscaled photographs and contain no retouching or geometric correction. The one-pixel page-dimension rounding during rendering is documented in the JSON.

The Paul border is skewed in the scan, so its rectangular source crop includes a narrow sliver of the neighboring article at right. Approximate border centerline corners within each crop, in TL/TR/BR/BL order, are:

- Paul: `(29,32)`, `(2217,27)`, `(2342,4022)`, `(156,4029)`.
- Hold: `(18,12)`, `(2207,28)`, `(2252,4080)`, `(60,4068)`.

These are visual/layout reference points, not asserted original artwork dimensions.

## Crest and caption

The scan resolves the historical British Columbia full arms: stag/elk and ram supporters, Union Flag above the sun in the shield, royal crest, and motto scroll. The motto is **SPLENDOR SINE OCCASU**, with SINE in the central lower fold. It is not the British royal arms.

The small two-line caption is read as:

```text
THE GOVERNMENT OF
THE PROVINCE OF BRITISH COLUMBIA
```

The second caption line has considerable ink fill and dropout in both impressions, particularly at its left. Treat restored individual letter shapes as reconstruction. Both advertisements appear to use the same underlying arms composition, with different printing/scan loss; exact identity of the engraving or printing block has not been established.

The repository holds `artwork/notices/rule-of-road/components/coat-of-arms-held-original.svg`, whose own metadata identifies it as an independent manual reconstruction of the **1960 Provincial Museum report engraving, printed in 1961**, with fine anatomy interpreted. Its source metadata cites [Royal BC Museum's 1960 annual report](https://rbcm.ca/wp-content/uploads/2025/07/annual_report_1960.pdf#page=1). That held file is not a verified surviving 1946 vector or a proven exact match for these advertisement blocks. It can only be used with its reconstruction/different-specimen limitation retained.

## Typography: evidence and practical choices

The table below records the initial research leads. The current controlled font comparison and selected Nimbus Roman body/C059 drop capitals are documented in [`font-refinement.md`](font-refinement.md); the address retains the fitted Old Standard treatment.

No original metal typeface identity has been verified. Classification below is visual analysis of the source, not a historical attribution.

| Role | Source appearance | Practical reconstruction position |
| --- | --- | --- |
| PAUL BUNYAN and Hold That Match! | Heavy condensed sans serif; compact counters and narrow lower-case forms in Hold. | Custom letter paths can reproduce the limited required alphabet. Anton is a useful modern comparison, but should not be called the 1946 original. |
| Should Have Written This; Paul PREVENT FOREST FIRES; Department of Lands and Forests | Strongly condensed, heavy serif with bracketed/rounded joins. | Cheltenham Bold Extra Condensed is a comparison lead; no exact match is established. Do not identify this simply as Onyx or Bodoni from its condensed silhouette. |
| Body text and service line | Oldstyle serif, bold-looking in the ink-heavy scan; drop capitals H and D begin the two notices. | Libre Caslon Text already held in the repository is a plausible openly licensed reconstruction basis, with width, weight and spacing compared against the source. It remains a substitute. |
| Hold PREVENT FOREST FIRES | Italic uppercase; PREVENT FOREST is widely letter-spaced, while FIRES is more tightly set. | Preserve the source's differentiated spacing. |
| Footer location | Small condensed serif capitals separated by a small center dot. | Recreate with licensed serif outlines/custom spacing; do not add extra symbols. |

Primary font references:

- **Anton**, Vernon Adams / Anton Project Authors: [official source repository](https://github.com/googlefonts/AntonFont), [Google Fonts metadata](https://github.com/google/fonts/blob/main/ofl/anton/METADATA.pb), [official design description](https://github.com/google/fonts/blob/main/ofl/anton/DESCRIPTION.en_us.html), [SIL OFL 1.1 license](https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt). The description says it reworks a traditional advertising sans serif and adjusts forms for modern web rendering. That is not proof of which source typeface was used here.
- **Libre Caslon Text**, Impallari and later Libre Caslon Text Project Authors: [original designer repository](https://github.com/impallari/Libre-Caslon-Text), [variable-font development repository matching the held font's credit](https://github.com/thundernixon/Libre-Caslon), [Google Fonts OFL source directory](https://github.com/google/fonts/tree/main/ofl/librecaslontext). The held repository license is `artwork/notices/rule-of-road/fonts/librecaslontext-OFL.txt` and credits the 2018 project. Preserve its exact notice when bundling.
- **Cheltenham Bold Extra Condensed**, comparison only: [current publisher's product page](https://www.myfonts.com/products/bold-extra-condensed-cheltenham-434913), [family page](https://www.myfonts.com/collections/cheltenham-font-bitstream/), [Monotype's manual containing an ATF circa-1923 Cheltenham family specimen](https://cms.myfonts.com/sites/default/files/2022-09/Manual%20Typeface%20Families_0.pdf). This is a commercial digital font, not an OFL asset; no font binary was acquired or added. The listing itself is not evidence that this exact advertisement used Cheltenham.

## Transcription: PAUL BUNYAN

Line breaks below preserve the source layout. The large H is a two-line drop capital. Three **five-point stars**, rather than six-arm asterisks, appear between the last body paragraph and the service name.

```text
PAUL BUNYAN
Should Have Written This

HAD Paul Bunyan, the legendary figure of wood-
    lore, written this he would have used unrestrained
language in asking the people of British Columbia to
guard against forest fires.

    Forest fires are not only dangerous and costly, but
they deprive great areas of future yields of timber
—timber which gives employment to thousands of
workers, makes vast markets for British Columbia
products, and supplies lumber for housing in these
critical shortage days.

PREVENT FOREST FIRES

    It is not enough that each individual give immediate
warning when discovering fire in forest lands. Each
person should ensure that precautions are observed
when making a camp fire, lighting a match, or smoking
a cigarette.

                 ★     ★     ★

British Columbia Forest Service
Department of Lands and Forests
PARLIAMENT BUILDINGS  ·  VICTORIA, B.C.
```

The quotation is transcribed from the user's supplied image, checked against the matching source scan. The headline is all capitals, but the service line is title case. The decorative border consists of closely spaced short bars turned at the edges, with angled corner joins.

## Transcription: Hold That Match!

The large D is a two-line drop capital. Preserve the printed commas after “extinguished” and after “business”; do not silently copy-edit the historical text. One solid circular bullet appears above the service name.

```text
Hold That Match!

DON’T throw away a lighted match, when
    you’re in a forest area. One single match
improperly extinguished, can mean the loss of
thousands of dollars worth of valuable timber.

    Timber is one of British Columbia’s biggest
industries. Directly, or indirectly, it’s your business
too—your business, and duty, to prevent forest
fires. Forest fires not only cause material damage—
human lives, too, are many times threatened and
taken.

    Forest areas are patrolled by watchful Forest
Rangers, but their efforts are worthless if your
carelessness runs rampant. It doesn’t take much
to start a timber stand blazing. One spark alone
can do it. So be careful with that match.

P R E V E N T  F O R E S T  FIRES

                       ●

BRITISH COLUMBIA FOREST SERVICE
Department of Lands and Forests
PARLIAMENT BUILDINGS  ·  VICTORIA, B.C.
```

The quotation is transcribed from the user's supplied image, checked against the matching source scan. The service line here is uppercase. The complete source confirms a thin rectangular ruled border and resolves its missing bottom edge.

## Remaining uncertainties

- Exact original font names, type supplier, compositor and advertising designer are unverified.
- The top arms engraving has not been matched to a held authenticated source vector; any re-created geometry must remain labelled a reconstruction.
- No first-use or formal design adoption date has been found. The two exact newspaper publication dates above are reliable sightings only.
- Small caption letter details and fine engraving hatch marks are degraded; supplying clean shapes there is editorial reconstruction rather than recovery of missing pixel evidence.
