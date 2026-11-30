# FIRE KILLS - B.C. Forest Service

## Reconstruction

An editable vector recreation of the artwork in the user-supplied photograph
`PDP05348.jpeg` (946 x 616 pixels). Prepared 29 November 2026.

The finished poster is cropped to the square artwork. The mounting board,
blue production notes and leaders, photographic scale, and colour swatches
are documentary material and are omitted from the finished poster.

## Colour assignments established from the reference

| Element | Colour | Reference evidence |
| --- | --- | --- |
| All three flame shapes | Red-orange, #B83E24 | Orange swatch marked FLAMES; leaders point into the flame regions. |
| BE CAREFUL | Green, #57982E | Green swatch marked LETTERS; horizontal leader ends immediately to the right of BE CAREFUL. |
| FIRE KILLS | Black, #000000 | Upper-left BLACK LETTERS note points to both headline lines. |
| B.C. Forest Service | Black, #000000 | Lower-left BLACK LETTERS note points to the small attribution. |
| Background and negative spaces | White, #FFFFFF | No colour callout indicates a coloured background. |

The orange and green are approximate sRGB samples of the photographed swatches,
not verified original ink specifications. The photograph has paper ageing and
lighting effects; no Pantone, historic ink formula, CMYK separation, production
date, or artist is claimed. White is a clean-paper interpretation.

## Construction and editability

- Three flame paths are authored with cubic Bezier geometry. The internal
  opening in the large flame is a compound-path cut-out.
- The nine FIRE KILLS glyphs are constructed individually. The headline uses
  solid black lettering, a white separation gap, and a thin outer black keyline.
- BE CAREFUL uses individually fitted outlined Nimbus Sans Bold glyphs, with
  a constructed diagonal-leg R. The attribution uses fitted outlined Nimbus
  Sans Regular glyphs with a small weight adjustment. The exact historical
  typeface has not been identified.
- All visible lettering is paths: opening the SVG does not require a font.
  Letter shapes are editable as nodes, not as live text.
- Named layers separate the background, flames, title, green slogan, and
  black attribution. Change each group's fill to recolour it.
- The SVG contains no embedded bitmap. The print PDF also contains no raster
  artwork. No automatic raster-to-vector tracing was used.
- The nominal page size is 300 x 300 mm. This is an export size, not an
  assertion of the original poster dimensions. Scale proportionally as needed.

## Comparison and corrections

The source and reconstruction were checked at the same square crop
(x193, y48, 520 x 520 pixels). After the first overlay, the upper flame tips,
left opening, large lower opening, underside, and lower-right curl were
adjusted. The title separation and small attribution weight were also refined.

Flame-only silhouette intersection-over-union improved from 97.09% to
98.42%. This is an area-overlap measurement at the
photograph's resolution, not a claim of complete design accuracy. It excludes
lettering and colours and is affected by threshold choice, the photographed
edges, and optical distortion. See `comparison-metrics.json` for the method.

`flame-difference.png` uses dark grey for matched area, pink for reference-only
area, and cyan for reconstruction-only area. Thin coloured edges show the
remaining differences. The supplied source is low resolution, so very small
letterform and curve details remain interpretive.

## Files

- `fire-kills-colour.svg`: primary layered vector artwork.
- `fire-kills-colour.pdf`: single-page vector print export, 300 mm square.
- `fire-kills-colour.png`: 2080 x 2080 pixel colour preview.
- `fire-kills-black-proof.svg` and `.png`: monochrome comparison version.
- `fire-kills-comparison.png`: reference, recreation, colour notes, and
  silhouette-difference comparison sheet.
- `flame-difference.png`: enlarged difference image.
- `palette.json`: colour values and assignments.
- `comparison-metrics.json`: measurement method and results.
- `source/`: reconstruction scripts and supplied reference photograph.

## Rebuilding

The finished SVG is standalone. Rebuilding is optional and requires Python,
FontTools, Inkscape, and Nimbus Sans OTF fonts in the standard URW font folder.
The packaging/comparison script also uses Pillow, NumPy, SciPy, lxml, and
PyMuPDF. The `source` folder preserves the working scripts with their original
relative layout documented in `source/README.md`.
