# British Columbia Systems Corporation - Vector Reconstruction

Prepared for Ahmad Jalil, 28 November 2026.

## Start here

- `svg/bc-systems.svg`: clean logo with scan-matched gray symbol and black wordmark.
- `svg/bc-systems-black.svg`: same geometry in solid black.
- `svg/bc-systems-corporate-name.svg`: separate, level corporate-name line.
- `svg/bc-systems-symbol.svg` and `svg/bc-systems-symbol-black.svg`: isolated monogram.
- `svg/bc-systems-wordmark.svg`: isolated systems lettering.
- `pdf/`: native vector PDF versions of every production SVG.
- `png/`: high-resolution transparent PNG versions.
- `BC_Systems_Reconstruction_Report.pdf`: illustrated method, iterations, overlays and limits.
- `overlap-inspector.html`: self-contained crossfade/overlay viewer. Open it in a browser; no network is needed.
- `comparison/`: original-coordinate SVGs, annotated PNG comparisons, and numerical results.
- `construction/`: geometric scripts, parameters, exact saved iteration path data and supporting notes.
- `references/`: untouched copies of the two supplied screenshots, with simple portable filenames.

## What was reconstructed

The main logo contains three separately editable monogram paths and seven letter paths. The monogram uses 19 cubic curve segments. The word uses five unique glyph designs, and its three s letters have identical construction and size in the polished master. The full corporate name contains 33 letters built from 16 reusable glyph designs. All production SVG and artwork PDF files are genuine vectors: no embedded raster, no live text and no required fonts.

The symbol was built from straight stems and smooth cubic bands. Lettering was built from deliberate glyph skeletons and curve controls, then compared with the supplied images. There was no automated bitmap contour tracing. Numerical fitting adjusted design parameters and registration; it did not create a path vertex for each source-image edge.

## Iterations and verification

Symbol: three geometry passes, 91.39% -> 95.68% -> 96.21% silhouette IoU. Independent Inkscape rendering of the exported SVG measured 96.07%, with a 0.324 source-pixel mean symmetric boundary discrepancy.

Main lettering: five passes, 82.56% -> 85.14% -> 91.71% -> 92.69% -> 91.96% silhouette IoU, using the same final region of interest. The final pass normalized the repeated s letters, shortened the y foot and removed a small reversal in the lower e aperture. That deliberate optical cleanup slightly reduces agreement with irregular scan edges. The native exported SVG measures 91.90%.

Combined final logo, native exported SVG: 94.00% IoU, 96.91% Dice, mean boundary discrepancy 0.438 source pixels; 95th percentile 1.414 pixels.

Corporate name: six actual iterations, 60.29% -> 80.61% registered IoU. Mean symmetric boundary discrepancy improved from 0.487 to 0.303 source pixels. The level master measures 77.12% IoU / 0.357 source pixels using translation only. A separate registered comparison copy allows the single common baseline drift visible in the scan: about 1.47 pixels per 1,000 pixels. The name's thin strokes and ~24-pixel cap height make IoU sensitive to subpixel positioning. Registered native SVG render verification measured 80.28% IoU.

Metrics are comparisons to these screenshots, not a guarantee of historical accuracy. For the logo, a gently denoised silhouette suppresses halftone dots and isolated page artifacts. The corporate-name comparison uses a grayscale threshold. Exact definitions and results are in `comparison/metrics.json`. Cyan/magenta overlays show disagreement, while dark regions show agreement.

## Typeface observations

The systems lettering is upright and resembles a Helvetica / Swiss 721 Black Extended style. It was custom rebuilt, not substituted with an unverified font. The corporate-name line is consistent with the Eurostile Extended / Microgramma Medium Extended design family. Exact original font identification remains unconfirmed.

Candidate references (accessed 28 November 2026 in the user's time zone):

- Swiss 721 Black Extended, Bitstream / MyFonts: https://www.myfonts.com/products/black-extended-swiss-721-rounded-433512/
- Neue Helvetica Pro 93 Extended Black, Linotype / MyFonts: https://www.myfonts.com/products/pro-93-black-extended-189171-neue-helvetica-368667
- Eurostile Extended, URW / Adobe Fonts: https://fonts.adobe.com/fonts/eurostile-extended
- Microgramma Medium Extended, URW / T.26: https://www.t26.com/fonts/9493-Microgramma

These links establish available comparison typefaces, not documentary proof of the historical logo's font. No commercial font file is included or required.

## Color and layout

The symbol is #777777 in the scan-tone presentation. This reflects approximately 119/255 mean gray within the source bands, not an authenticated historical ink specification. The solid-black alternative uses the same vector geometry.

The supplied logo and corporate-name images are independent crops. Their original relative size, placement and spacing are not established, so they remain separate production assets. No invented combined historical lockup is presented.

## Reusing the construction

The final SVGs are the portable editing masters and can be opened directly in vector editors. The saved iteration JSON files preserve exact prior path geometry. Construction scripts preserve the geometric approach; they require Python scientific packages and Inkscape, and the descriptor script uses Pycairo and Python 3.12 or later. The scripts are supporting recipes, while the final SVGs and saved path data are the authoritative deliverables. To re-export finished artwork with no scientific dependencies beyond Inkscape, run `python3 reexport.py`.
