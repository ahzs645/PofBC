# PHSA agencies' vector marks (29 November 2026)

This package adds four PHSA agencies' marks to the gallery as official vector files, shelved under PHSA. `build_register.py` writes `source-register.json`, computing each file's hash and checks from the file itself.

| Body | File | Source |
|---|---|---|
| BC Mental Health & Substance Use Services | `bcmhsus-2024.svg` | The agency's site SVG, copied byte for byte (`bcmhsus.ca/themes/custom/phsa_glider/logo.svg`) |
| Trans Care BC | `trans-care-bc-white.svg` | The program's site SVG, copied byte for byte (white, for dark grounds) |
| BC Transplant | `bc-transplant-phsa.svg` | Extracted from the PDF's own paths: *2025 Organ Donation and Transplant Highlights*, page 1 |
| BC Renal | `bc-renal-phsa.svg` | Extracted from the PDF's own paths: *Your First Few Months with the Kidney Care Clinic*, cover |

The PDF extractions used `scripts/pdf_vector_region.py` with the regions recorded in the register. Every file has no embedded images, no text elements and no external references.

## How the PHSA sites differ

- **Drupal sites serve SVG logos.** These are the newer sites on the PHSA platform: `sites/g/files/…` and `themes/custom/…`. They include bcmhsus.ca, bcchildrens.ca and transcarebc.ca.
- **SharePoint sites serve only a PNG header.** These are the older sites, with logos at `Style Library/Go/Modules/*BrandModule/styles/images/logo.png`. They include bccdc.ca, bcrenal.ca, transplant.bc.ca, perinatalservicesbc.ca, cardiacbc.ca, bcwomens.ca, bcehs.ca and bccancer.bc.ca. For these, the agency's own PDFs are the place to look, but many place the logo as an image.

## Not added

- **BC Children's:** already held as `source-recovered-bc-childrens-hospital-phsa`, with the PHSA endorsement. The unendorsed site lockup is a possible addition.
- **BCMHSUS's endorsed lockup:** the version with "An agency of the Provincial Health Services Authority" and the purple rule was seen only as images.
- **BCCDC, BCEHS, Cardiac Services BC, Perinatal Services BC and BC Women's:** only PNGs, or images placed in PDFs.
- **Provincial Laboratory Medicine Services and Health Emergency Management BC:** their sites did not answer.

The leads are listed in the register.
