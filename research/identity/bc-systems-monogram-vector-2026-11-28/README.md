# BC Systems: bc monogram and systems (28 November 2026)

A supplied vector package (`~/Downloads/BC_Systems_Vector_Package`) reconstructs British Columbia
Systems Corporation's lower-case **bc** monogram with the word **systems**. This is the design that
followed the 1983 italic BCSC wordmark (`bc-systems-vector-2026-11-12`). It was fitted to the
gallery as design `bcsc-monogram-1987`, with the black version `bcsc-monogram-black`.
`package-README.md` is the package's own account. `Manifest.json` lists the checksums of
the delivered files.

This is a **reconstruction**, not original artwork. No original vector master has been found.

## Where the package's screenshots come from

The package was built from two unattributed screenshots: the logo and the line BRITISH COLUMBIA
SYSTEMS CORPORATION. Both match the masthead of the corporation's newsletter:

- *Products & services news*, Vol. 2 No. 11, November 1987. Legislative Library of British
  Columbia, https://digitalcollections.llbc.leg.bc.ca/handle/123456789/210868 (file
  `v2_no11_1987_nov.pdf`, masthead on PDF page 2, after the Library's cover sheet).

All 42 issues held by the Library were downloaded through the DSpace author facet
`British Columbia Systems Corporation`. Each screenshot was cross-correlated with every issue's
first page at 258 dpi, then at fine scales. November 1987 scored highest for both. The logo scored 0.90 normalized
correlation, against at most 0.84 for any other issue. The name line scored 0.91, against 0.83 for
February 1987, the next best. November 1987 also reproduces the logo screenshot's stray specks. The cut-out
`public/identity-collected/bc-systems-corporation/bcsc-monogram-1987-newsletter-masthead.png`
comes from the issue's native 300 ppi bilevel scan (crop x 200–2430, y 150–500).

## Sightings

| Date | Where | Treatment |
| --- | --- | --- |
| 1986 | Annual report 1985/86, cover (Internet Archive `micro_IA40243213_0569`, PDF p. 1; publication data "Rev. June 1986") | Solid black, this layout |
| Feb 1987 – Nov 1989 | *Products & services news* masthead, Vol. 2 No. 3 (handle 210870) through Vol. 4 No. 5 (handle 210875) | Grey tint bands, black word |

The black version's download (`bcsc-monogram-1986-annual-report-cover.png`) is cut from the 1985/86
cover, rendered at the scan's native 400 ppi (crop x 800–2180, y 1060–1640).

Neither is a record of the design's adoption, so the gallery shows it as "Seen 1986–1989".

## Related layouts and later marks (not fitted)

- **systems with CORPORATION beneath.** The same monogram with a small CORPORATION under the word
  appears on the annual report covers of 1986/87 (`micro_IA40243214_0103`) and 1987/88
  (`micro_IA40243217_1300`), and on the January 1987 newsletter, Vol. 2 No. 2 (handle 210891). This
  is a different layout. No vector is held.
- **Earlier.** The 1983/84 (`micro_IA40243512_2126`) and 1984/85 (`micro_IA40243514_1468`) reports
  still carry the BCSC wordmark.
- **Later.** The 1988/89 report (`micro_IA40243220_2166`) has a pixel-square BC SYSTEMS CORPORATION
  signature. The 1990/91 report (`micro_IA40242803_2009`) has a boxed emblem. From May 1990 the
  newsletter's masthead is new. The 1992/93 business plan and the 1997 strategic plan emboss a further
  swirl design. None of these is in the gallery yet.

## Files fitted

| Gallery file | From the package |
| --- | --- |
| `bcsc-monogram-1987.svg` | `svg/bc-systems.svg` (grey #777777 bands, black word) |
| `bcsc-monogram-black.svg` | `svg/bc-systems-black.svg` |
| `bcsc-monogram-symbol.svg` (download) | `svg/bc-systems-symbol.svg` |
| `bcsc-corporate-name-1987.svg` (download) | `svg/bc-systems-corporate-name.svg` |

Each SVG holds filled paths only: no image, text or outside reference (`review/structural-checks.json`).
The package's PDFs, PNGs, overlap inspector and report were left out of the repository. The
iteration overlays were left out too. The final path data and construction scripts are kept under
`construction/`. `review/` holds the metrics and the two comparison sheets, converted to WebP.

Display copies were built with `scripts/build_collected_display.py`. Both versions need
`"dark": "all"` in `scripts/collected-display-overrides.json`: without it, the facing test left
the black lettering black on the dark page.
