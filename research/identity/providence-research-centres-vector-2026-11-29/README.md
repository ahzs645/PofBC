# Provincial research centres at St. Paul's Hospital (29 November 2026)

This package adds two centres to the gallery: the BC Centre on Substance Use (BCCSU) and the BC
Centre for Excellence in HIV/AIDS (BC-CfE). Each has a colour signature and its published white
reverse, all as native vectors from the centres' own PDFs. `build_register.py` writes
`source-register.json`, computing each file's hash and checks from the file itself.

## Why they belong

The 28 November missing-organizations audit (`research/identity/missing-orgs-2026-11-28/`) rated
both "in scope" and unknown to the project. BCCSU had 563 Legislative Library items and BC-CfE 366.

Neither is a Crown body, and neither is its own body in the government graph:

- **BCCSU** is "an academic health science centre housed within Providence Health Care (PHC) and
  Providence Research and is also a University of British Columbia (UBC) Faculty of Medicine
  research centre", established in 2017 ([About](https://www.bccsu.ca/about/)). It wrote the 2017
  provincial guideline for opioid use disorder, published with the Ministry of Health. It hosts
  CRISM BC, the BC node of a national research initiative funded by the Canadian Institutes of
  Health Research (CIHR).
- **BC-CfE** was "established in 1992". "As a key provincial resource, the BC-CfE serves all BC
  health authorities", and its Drug Treatment Program is "the only source of government-funded
  antiretroviral therapy" for people living with HIV in BC ([About](https://bccfe.ca/about/)).

Both are therefore registered as wider institutions in the specialist health family, like the BC
Injury Research and Prevention Unit (`src/gallery/providenceResearchCentres.js`). Providence Health
Care itself is recorded in `src/government/publicAccountsBodies.js`; it has no gallery subject yet,
so the subjects' notes name it rather than link to it.

## The artwork

| Body | File | Source |
|---|---|---|
| BCCSU | `bccsu-signature-2016.svg` | *Peer SEP* research summary (November 2016), page 1, top left |
| BCCSU | `bccsu-signature-reverse-2017.svg` | *A guideline for the clinical management of opioid use disorder* (2017), cover; Legislative Library item 216346 |
| BC-CfE | `bccfe-signature-2024.svg` | Pharmacovigilance Initiative *Annual Report: 2024*, page 1, lower left |
| BC-CfE | `bccfe-signature-reverse-2026.svg` | Research report, 2026 Q1, page 1, top left |

All four were extracted with `scripts/pdf_vector_region.py`, using the regions recorded in the
register. Every file has no embedded images, no text elements and no external references.

- **Dark mode:** each white reverse is a version of its design and is set as its `darkVariant`
  (`src/gallery/groupedSpecimens.js`), so the dark gallery shows the published reverse.
- **Light page:** the reverses' copies there need `"light": "all"`, because their lettering is
  drawn glyph by glyph (`scripts/collected-display-overrides.json`).
- **Dates:** every date is a sighting. BCCSU's signature appears in November 2016, before the
  2017 start its About page gives.

## Not used

- **The centres' websites** serve only raster headers: `bccsu-logo-web.png`, and `cropped-bccfe-logo-web.png`, which is white for dark headers.
- **The 2023 OUD guideline update** draws BCCSU's white reverse twice, overlaid.
- **BC-CfE's Drug Treatment Program monthly reports**, from 2015 to 2023, carry the same signature in a grey head band. In May 2015 that band is a placed image.

The open questions are listed as leads in the register: the Province's record establishing BCCSU,
and the earliest use of BC-CfE's signature.
