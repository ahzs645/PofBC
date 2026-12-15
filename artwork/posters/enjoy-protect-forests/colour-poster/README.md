# Enjoy & Protect our Forests

## Colour poster

[Editable SVG](forest-poster.svg) · [Vector PDF](forest-poster.pdf) · [High-resolution PNG](forest-poster-4x.png) · [Overlap report](overlap-study.pdf) · [Complete package](Enjoy-Protect-our-Forests.zip)

[<img src="forest-poster.svg" width="374" alt="A green and blue evergreen puts a branch around a visitor in a yellow hat.">](forest-poster.svg)

The 747 × 950 viewBox follows the supplied scan. The 11 named layers keep the paper, two-part crown and trunk, face, clothes, embracing branch, portrait, flowers, badge, title, service name and imprint editable. The 23 headline letters and 28 capitals in the service name are individual outlines. The file uses 81 paths, 11 ellipses, two rectangles and one polygon.

[forest-illustration.svg](forest-illustration.svg) isolates the visitor, evergreen and flowers on a transparent canvas. The pale eye shapes remain opaque.

The [preview](forest-poster-preview.png) and the 2988 × 3800 PNG are exports of the reconstruction. The RGB PDF uses the SVG page size at 96 units per inch. The historical print size is unknown. Scale the page proportionally for printing. The vector files have no bleed, embedded bitmaps or font dependencies.

## Reconstruction decisions

The supplied image bears a BC Forest Discovery Centre credit. The artwork uses flat colours estimated visually from that image. The scan texture, wear, edge shadows and overlaid collection credit are omitted from the drawing. The tiny line under the badge appears to read **F.P.-21**. Layer 11 can be hidden or edited independently. The sheet, sign and photos have no verified chronology here.

The [linked PofBC sign](https://projects.ahmadjalil.com/PofBC/?view=posters&poster=enjoy-protect-forests) is itself a reconstruction. On 15 December 2026 its [served SVG](https://projects.ahmadjalil.com/PofBC/assets/enjoy-protect-forests-DzOZ7H1E.svg) matched the PofBC source file `src/posters/forest-service/enjoy-protect-forests.svg` byte for byte. The SHA-256 is recorded in `overlap.json`.

- **Reused** all 23 headline paths, fitting their scale and spacing individually. The sign's seven emblem shapes retain their geometry at a smaller scale, with paper-coloured islands and a darker evergreen.
- **Rebuilt** the split crown, olive trunk, eyes, smile, visitor, flowers, lighter service lettering and small imprint. The lower bough crosses the shirt on its own layer. Curves and primitive shapes describe the forms directly. No automatic tracing was used.

These are reconstructions of a historical design. This package makes no claim about ownership or rights in the design.

## Comparing the designs

Download [overlap-study.html](overlap-study.html) and open it in a browser. Drag the divider, choose Blend, or select Silhouettes for a difference map. Switch between matching the page edges, registering the crown and fitting the headline. The landmarks toggle shows the measured positions and the sign predictions. A local copy of the full scan can be selected for a visual comparison with the poster. The study works offline. The ZIP includes a one-page [overlap report](overlap-study.pdf).

| Comparison | Result |
| --- | ---: |
| Illustration silhouettes when matching the two page rectangles | 66.4% |
| Illustration silhouettes after a single affine fit to the crown | 92.8% |
| Crown silhouettes above row 475 after the same fit | 96.6% |
| Sign headline fitted as a single block against the individually fitted letters | 60.1% |

The paper poster and rounded sign share a composition. The sign's lettering and badge require separate placement. For example, mapping the sign with the crown alignment puts its badge centre at about (655, 883), versus (697, 895) on the scan.

**Scan landmarks.** The scan was available visually in chat. Its pixels were unavailable as a separate file. The coordinates in `landmarks.csv` are manual readings on the 747 × 950 reference grid and corresponding points from the 1122 × 1402 sign. The 19 crown points include the apex, nine tips, eight notches and the fork. Fitting them gives 3.6 px RMS error. The 14 illustration points held out of the fit have 6.3 px RMS error and 6.4 px median error. Five layout checks are kept separate. These estimates indicate related geometry, with uncertainty from the manual readings and the source reconstructions.

**Vector overlap.** The percentages are intersection over union of two vector renderings. Inkscape rendered both at 4× resolution, with opacity of 128/255 or higher counted as covered. The illustration includes the tree, visitor and flowers. The background, lettering and emblem are excluded. Silhouettes ignore interior colour changes and fine details. The score measures neither pixel accuracy against the scan nor the percentage of geometry reused.

To repeat the measurements with Python 3, NumPy, Pillow and Inkscape 1.4, run `python3 overlap.py` from this directory. It prints the data saved in `overlap.json`. It uses the sign in `reference/pofbc-sign.svg` in the ZIP or the source SVG in a PofBC checkout. A different file location can be supplied as the first argument. The script verifies the sign's checksum.
