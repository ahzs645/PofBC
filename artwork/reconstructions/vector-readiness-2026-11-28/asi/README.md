# ASI: two layouts rebuilt from native components

This package reconstructs two raster-only layouts of the Advanced Systems
Institute of BC logo. It reuses the institute’s own square-and-triangles symbol
and original ASI letter outlines already recovered from its March 2000 Exchange
registration form. It does not trace the rasters, substitute a font or invent
new letter contours.

The results are **reconstructions**, not recovered publisher masters. The
native component paths are exact, but component placement, scale and the
magenta are reconstructed from the small published images. The published
raster should remain the default version. `proposed-assets.json` supplies two
additional selectable versions for the existing design IDs.

## Files

- `public/identity-collected/advanced-systems-institute-of-bc/letterhead-reconstructed.svg`
- `public/identity-collected/advanced-systems-institute-of-bc/press-square-reconstructed.svg`
- `build.py`: reproducible assembly and comparison; no tracing routines.
- `construction.json`: final component positions and uniform scales.
- `validation.json`: source hashes, metrics and structural checks.
- `review/*-comparison.png`: published raster, initial layout, refined layout
  and registered colour-aware overlay.
- `review/*-initial.svg`: retained initial component placement, before refinement.

## Sources and exact scope

The shared native component file is
`public/identity-collected/advanced-systems-institute-of-bc/exchange-square-2000.svg`,
SHA-256 `3de328f1e8068e691939a022c8b21601fc9c7c13b9d4c8dbfdd2fa8606d7df04`.
It contains eight filled paths lifted from the
[ASI Exchange registration form, March 2000](https://web.archive.org/web/20000302125223id_/http://www.asi.bc.ca/asi/exchange/2000Reg.pdf),
page 1, presenter panel to the right of the event banner. The source is held as
`exchange-registration-2000.pdf` beside the SVG. Four grey paths and the black
square structure form the emblem; the remaining three paths are A, S and I.

| Reconstructed layout | Published reference | Date evidence |
| --- | --- | --- |
| Square emblem over small, widely spaced ASI initials | [Germination Family of Funds program guide](https://web.archive.org/web/20030721000541id_/http://asi.bc.ca/pdfs/PDF__ATIF_Guidelines.pdf), page 1, original 77 × 104 image, PDF object 37; held as `letterhead-colour.png` | PDF creation in December 2000; archive capture in July 2003. Neither is an adoption record. |
| Magenta ASI initials to the left of the square emblem | [ASI Exchange news release, 14 January 2003](https://web.archive.org/web/20030717142211id_/http://asi.bc.ca/news/press_releases/ASI_Jan1403_Exchange.pdf), page 1 masthead, original 100 × 43 image, PDF object 20; held as `press-square.png` | Dated publication; not an adoption record. |

## Construction and iterative review

1. Reuse all eight native path `d` strings verbatim.
2. Position the emblem and the three individual initials by measured layout.
   Every component uses uniform scaling, preserving the native proportions.
   The three initials share a scale and baseline; only their horizontal
   positions vary to reproduce the spacing.
3. Sample magenta from the published raster’s coloured pixels. The program
   guide uses `#ad4273`; the news release uses `#a60f5e`. These values reproduce
   these particular rasters and are not asserted to be ASI’s specified inks.
4. Render at four times source resolution and reduce with Lanczos sampling.
5. Register the fixed components numerically. The square and the initials are
   fitted separately. The emblem objective also checks magenta coverage so the
   solid black square cannot conceal the interior triangle detail.
6. Inspect the side-by-side comparisons and overlays, preserve the initial
   layouts, and record the final metrics.

### Before and after

These percentages are intersection-over-union of ink at the **original
reference resolution**, using a minimum RGB-channel threshold of 180. They
measure correspondence to these pixels, not accuracy against a lost master.
Separate magenta masks use channel differences to inspect the triangle
detail. Compression and antialiasing affect the scores, especially the
approximately twelve-pixel letterhead initials.

| Layout and measured area | Initial layout | Refined layout |
| --- | ---: | ---: |
| Letterhead — all ink | 94.23% | 97.90% |
| Letterhead — symbol silhouette | 94.48% | 98.07% |
| Letterhead — lettering | 90.18% | 95.06% |
| Letterhead — magenta symbol detail | 83.80% | 91.94% |
| Press masthead — all ink | 88.69% | 98.18% |
| Press masthead — symbol silhouette | 93.23% | 100.00% |
| Press masthead — lettering | 79.40% | 94.14% |
| Press masthead — magenta symbol detail | 75.29% | 94.89% |

The 100% press-symbol silhouette score does **not** mean a perfect historical
reproduction. It means the outer ink mask matches at 100 × 43 pixels; the
separately measured coloured detail is 94.89%. The sources do not support
claims about exact subpixel placement or an authoritative magenta specification.

Structural checks verify eight source paths unchanged, zero embedded images
and zero live text in each SVG. No font family needs to be guessed: the actual
published ASI glyph outlines are used.

## Rebuild

From the repository root, using Python with PyMuPDF, Pillow, NumPy and SciPy:

```sh
python artwork/reconstructions/vector-readiness-2026-11-28/asi/build.py
```

This uses the recorded `construction.json`. To repeat the registration from
the retained initial layout:

```sh
python artwork/reconstructions/vector-readiness-2026-11-28/asi/build.py --fit
```

The vector files, previews, comparisons, validation and proposed integration
records are regenerated together. The script does not edit gallery source
registrations or replace the published rasters.

## Other ASI layouts

The stepped-name design needs separate serif-italic and condensed lettering
assessment. The full-name three-figure masthead includes small text and a
shadow treatment absent from the held native newsletter logo. The anniversary
design has its own numeral construction and caption. Those are separate
reconstruction tasks; this batch does not count them as resolved.
