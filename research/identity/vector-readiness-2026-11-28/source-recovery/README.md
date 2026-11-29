# Source vector recovery and reproduction

This batch contains four recovered source-vector files and two separately
identified ASI component reconstructions. The two PDF extraction scripts were
rerun independently with explicit `--source` and `--out` arguments. Both
reproduced the catalogued SVG files **byte for byte**.

`verification.json` records the reproduction hashes, runtime versions and a
structural inspection of all six new SVGs. All six have zero embedded images,
zero live text, zero external resources, and no unresolved internal references.
Their lettering is outlined, so displaying them does not depend on an installed
font. This inspection does not turn a reconstruction into publisher artwork.

## Recovered artwork

| Artwork | Source and method | Result |
| --- | --- | --- |
| BCCDC Foundation for Public Health dotted signature | [2018-19 Annual Report PDF](https://pacificpublichealth.ca/wp-content/uploads/2023/11/BCCDCF_Annual-Report_2018-19.pdf), page 20; copy the original clipped logo group from MuPDF's SVG conversion | 44 painted native paths plus one clipping-path definition; grey serif lettering and blue/green dots retained |
| Pacific Public Health Foundation colour signature | [Publisher SVG](https://pacificpublichealth.ca/wp-content/uploads/2023/11/pacific-phf-logo.svg) | Byte-identical original website file; 31 paths |
| Pacific Public Health Foundation white signature | [Publisher SVG](https://pacificpublichealth.ca/wp-content/uploads/2023/11/pacific-phf-white.svg) | Byte-identical original website file; 31 paths |
| 4VI four-wave reverse signature | [Archived 2022-2023 Impact Report PDF](https://web.archive.org/web/20230428121000id_/https://forvi.ca/wp-content/uploads/2023/04/4VI-2023-ImpactReport.pdf), page 38; preserve the seven logo paths and omit the unrelated dark page background | Seven painted native paths plus a clipping-path definition; original white lettering and wave colours retained |

There is no tracing, redrawing, font replacement or inferred recolouring in
these four source recoveries. The Foundation and 4VI SVGs are extractions from
published reports, not separately supplied corporate master files. The 4VI
reverse colourway remains distinct from the earlier full-colour raster.

The two ASI SVGs are different: they reconstruct missing layouts by placing
unchanged native symbol and glyph components. Their small-raster placement and
sampled colours remain reconstruction choices. The detailed build, initial and
final overlays, and limitations are documented in
`artwork/reconstructions/vector-readiness-2026-11-28/asi/README.md`.

## Source files and hashes

The original PDFs are not included in this repository package. Retrieve them
from the URLs in `../acquisitions.json` and verify their SHA-256 values. The
scripts reject PDFs with different hashes so a changed source cannot silently
produce unrelated artwork.

| Local source name used for reproduction | SHA-256 |
| --- | --- |
| `bccdcf-2018-19.pdf` | `9ed195e0b6a2eabcdb843cc442f17c2a2badd9627aaa4bf9462e744f6e957a65` |
| `4vi-impact-2023-archived-full.pdf` | `ab16eecd39e5d06de306bf997e9a18b6952248a7b0801db86f84a8f66263e8d1` |

The live 4VI report URL now redirects to the organization's website. The
specified Internet Archive capture supplies the checked, complete 38-page PDF.
`additional-source-checks.json` records both the unsuccessful live URL and the
successful archived recovery, as well as other checked sources that contain
only raster logos.

## Reproduce the PDF extractions

Run from the repository root. Python, PyMuPDF and Pillow are required. Exact
byte reproduction was verified with Python 3.12.14, PyMuPDF 1.26.6, MuPDF 1.26.11
and Pillow 13.0.0. Another converter version may serialize equivalent paths
differently; inspect the geometry and render if a hash changes.

```sh
python research/identity/vector-readiness-2026-11-28/source-recovery/extract_foundation.py \
  --source /path/to/bccdcf-2018-19.pdf \
  --out /tmp/pofbc-source-check/foundation

python research/identity/vector-readiness-2026-11-28/source-recovery/extract_4vi.py \
  --source /path/to/4vi-impact-2023-archived-full.pdf \
  --out /tmp/pofbc-source-check/4vi
```

Each output directory receives the SVG, a source crop, the rendered SVG,
overlay and difference images, and its QA JSON. The scripts do not edit the
gallery registrations.

| Output SVG | Expected SHA-256 |
| --- | --- |
| `bccdc-foundation-2019-native.svg` | `9ffcce9d018a7f2c46300a6e3665306311281a170a2b11ea709f84d1b6529dc2` |
| `4vi-2023-native-reverse.svg` | `864243c38a5d3c6ddd52eabb7bd13fb931ab01473040919ed6b1bb27e2cdd05b` |

The independent run reproduced the original image comparisons exactly:

- Foundation: ink-mask overlap **99.9962%** at 288 dpi.
- 4VI: ink-mask overlap **99.99495%** at 576 dpi, with the report background
  restored only for comparison.

The regenerated overlays were inspected visually. Dots, lettering, wave
geometry and crops align with their publication references. These near-total
overlap measurements describe the renders; the stronger provenance evidence
is that the published path objects were retained. Small antialiasing
differences mean the Foundation comparison is not pixel-identical.

## Identity and date evidence

The BCCDC Foundation and Pacific Public Health Foundation are successive
names/branding periods of **one charity**, kept separate from the BC Centre for
Disease Control health-service identity. The Foundation's
[2024 audited financial statements](https://pacificpublichealth.ca/wp-content/uploads/2024/11/PPHF_Audited-Financial-Statements_2024.pdf#page=10),
Note 1, printed page 7 / PDF page 10, record incorporation on **13 February
2004**, identify the former legal name as BCCDC Foundation for Population and
Public Health, and describe partnership with BCCDC and other stakeholders.

The dotted signature is documented in the 2019 report. That dates a specimen;
it does not establish when the dotted identity was adopted. A 2017 workshop
report also shows an earlier raster specimen, recorded in the additional
source checks, without establishing adoption.

The Foundation
[announced its new name and refreshed brand on 8 January 2024](https://pacificpublichealth.ca/whats-new/introducing-pacific-public-health-foundation-formally-bccdc-foundation-for-public-health/).
The official SVGs' `/2023/11/` upload path is not an adoption record and is not
used to date the design. No separate early "CDC Foundation" logo lineage was
established in this research; the unrelated United States CDC Foundation must
not be substituted.

The 4VI report/capture dates its reverse signature to a documented 2023
specimen. This extraction does not establish its original adoption date or
make the newer 4VI Group, 4TVI, 4EVER or 4GOOD signatures interchangeable with it.
