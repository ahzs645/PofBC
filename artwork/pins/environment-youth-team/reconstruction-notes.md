# BC E-Team pin artwork reconstruction

## Status and scope

These are modern vector reconstructions of the square BC E-TEAM lapel pin shown in the two supplied photographs. They are not a recovered government artwork master. The reconstruction retains the square gold frame, blue upper field, two green peaks, heavy BC lettering, condensed E-TEAM lettering, and the round separator shown between E and TEAM.

The photographic evidence and the printed logo in The Land Conservancy of British Columbia's Spring 2001 *Landmark*, page 14, support the design identification. The programme history is documented in the accompanying research. Neither the date of the pin's manufacture nor a logo adoption date is established by these photographs.

## Deliverables

| File stem | Use |
|---|---|
| `bc-e-team-flat` | Three-colour editable pin artwork; preferred source for the interactive pin model |
| `bc-e-team-monochrome` | Modern black-on-white adaptation with the same geometry |
| `bc-e-team-pin-vector` | Metallic-gradient and enamel-gradient illustration using the same geometry |

Each stem has an SVG, vector PDF, and transparent PNG. The PNGs are 1536 x 1536 pixels. `bc-e-team-artwork-preview.png` presents the flat and metallic versions side by side.

All SVG lettering is outlined. There are no external font dependencies, linked images, or embedded bitmaps. The flat and monochrome SVGs contain 12 paths each; the metallic version adds path highlights and vector gradients. The PDFs were exported using Inkscape and contain zero embedded image objects. The source generator is retained as `build_artwork.py`.

## Geometry and reconstruction method

1. The more frontal photograph (uploaded filename ending `9.12.13 PM.webp`) was rectified to a 1000-unit square using four manually selected corners of the metal face. This corrects the main perspective distortion while leaving source wear and reflections visible for comparison.
2. The frame, letter contours, counters, round dot, and mountain ridgeline were constructed deliberately with line, quadratic and cubic paths. No automatic bitmap tracing was used.
3. Magenta contours were overlaid on the rectified first photograph and reviewed. The second photograph was independently rectified and checked as corroboration. Its overall placement differs slightly because of camera angle, edge selection, rounded metal edges and highlights; the first photograph was retained as the principal geometry reference.
4. B counters were given small, deliberate corner rounding after inspection. The taller left peak remains in front of the lower part of the B. The valley and smaller right peak retain their asymmetric position.
5. The metallic treatment was checked separately. Highlights for the B and C were placed beneath the mountain so the hidden B baseline does not incorrectly reappear across the green peak. A common gold gradient is used across the metal areas so the intersecting B and mountain ridge remain continuous.

The original metal is worn, reflective and slightly irregular. The reconstruction deliberately regularizes the square frame, lettering baseline and local curves. It does not preserve scratches, reflections, casting pits, edge wear or lighting-dependent hues.

## Colour treatment

| Layer | Flat SVG colour | Interpretation |
|---|---|---|
| Metal frame, divider and lettering | `#D0B15D` | Flat proxy for gold-tone metal |
| Upper field | `#2D409D` | Approximate royal-blue enamel |
| Mountains and lower field | `#26A84C` | Approximate green enamel |

These are reconstruction choices, not verified Pantone, enamel or manufacturing specifications. The photographs differ substantially in brightness and apparent green saturation. The metallic SVG is an illustrative appearance variant; use the flat SVG when identifying solid material regions.

## Dimensions

The vector has a square `viewBox="0 0 1000 1000"`. A dealer listing describes the object as approximately 3/4 inch wide (19.05 mm). That is a useful nominal display scale, not a measured factory specification. The exact thickness, edge bevel, post location and manufacturing tolerances are not established by these front photographs.

## Stable layer identifiers for PofBC

- `ect-metal-body` contains `ect-outer-metal`.
- `ect-blue-enamel` is the upper enamel field.
- `ect-bc-letters` contains `ect-letter-b` and `ect-letter-c`.
- `ect-mountains` contains `ect-green-enamel` and `ect-mountain-divider`.
- `ect-eteam-letters` contains each individual letter and `ect-separator-dot`.

The mountain divider is an editable path with a 16-unit gold stroke. The body outline contains only move, horizontal, vertical, quadratic and close-path commands:

```svg
M9 0 H991 Q1000 0 1000 9 V991 Q1000 1000 991 1000 H9 Q0 1000 0 991 V9 Q0 0 9 0 Z
```

## Period artwork inspected

**The Land Conservancy of British Columbia, *Landmark*, Spring 2001, PDF page 14.** The BC E-TEAM mark appears in the thank-you panel. It is an inline **136 x 136 pixel, 1-bit raster image**, despite being inside an otherwise partly vector PDF. It therefore cannot honestly be described as a recovered original vector.

Source: https://conservancy.bc.ca/wp-content/uploads/2016/05/Landmark_2001_February.pdf

The extracted period raster is retained in `qa/bc-e-team-period-raster-2001.png`. It confirms the square mountain mark, the general BC proportions and the circular separator. Its monochrome print treatment and frame differ from the photographed metal pin. The new monochrome SVG is explicitly an adaptation of the pin reconstruction, not a facsimile of that raster.

**Ecoworks / Operation Creeksave, HRSEP 1999/2000 Final Report, PDF page 11, Appendix B.** The parent research review also confirmed the same square BC E-TEAM mark in the Environmental Youth Team education advertisement. The report covers April 1999 to March 31, 2000. This is an earlier period sighting of the mark, not an adoption record.

Source: https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/40860371.pdf

**Dealer listing for the matching physical pin.** The dealer's “1990s” dating and tentative identification are secondary evidence; those descriptions do not establish adoption or manufacturing dates.

Source: https://treasurevalleyantiques.com/collections/memorabilia/products/1990s-british-columbia-bc-e-team-environment-team-lapel-pin

## QA record

- Both photographic references were inspected.
- Rectified comparisons and magenta contour overlays are retained in `qa/`.
- SVG XML parsed successfully.
- No SVG `image` or `text` elements were found.
- All three PDFs were inspected for embedded images: none.
- PNG and PDF renderings were visually checked; SVG metallic gradients were exported with Inkscape because the initial PyMuPDF SVG conversion did not render those gradients correctly. The corrected Inkscape exports replace that initial conversion.
- The reconstruction is identified as such in every SVG title/description.

## Rebuilding the exports

The generator accepts an output directory and optional reference inputs; it contains no workspace-specific file paths. It requires Python with Pillow, NumPy and PyMuPDF, plus the Inkscape command-line executable.

```bash
python3 build_artwork.py --out-dir ./generated
```

For source-dependent comparison work, add `--reference-1`, `--reference-2` and/or `--period-pdf` with locally available input paths. The canonical SVG geometry does not depend on those inputs. A clean rebuild in another directory produced byte-identical SVG masters.
