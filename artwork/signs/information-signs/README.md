# Caution, warning and danger information signs

The three generic sign templates come from the design specification *Warning, Caution & Danger
Information Signs*. B.C. Government Communications and Public Engagement (GCPE) publishes it with
the corporate identity assets. The **Signs** view shows them as the *Government Communications and
Public Engagement* series (`?view=signs&sign=caution-sign`, `warning-sign`, `danger-sign`).

| Edition | File | Templates |
| --- | --- | --- |
| Version 4, March 2026 (default) | [`source/version-4-2026/warning-caution-danger_infosigns_v4.pdf`][v4], page 2. SHA-256 `110c22e0…25a`. | Three rasters, 1223–1224 px square at 418 ppi |
| Version 2, May 2024 | [`source/version-2-2024/warning-caution-danger_informationsigns.pdf`][v2], pages 2 and 3. Supplied copy, SHA-256 `2fa351af…d98`. | Three rasters, 959–962 px square at 220 ppi |

Neither PDF has vector artwork for the signs. Each template is one embedded RGB image. The
document's own text is set in Myriad Pro SemiCondensed. The rasters were extracted unchanged with
`pdfimages -png` and are kept as `source/<edition>/{caution,warning,danger}.png`.

## What changed between the editions

| | Version 2 (May 2024) | Version 4 (March 2026) |
| --- | --- | --- |
| Caution field | Caution (BCID) Yellow, CMYK 0/30/100/0, black text | Unchanged |
| Warning field | Warning Orange, CMYK 0/85/100/0, **white** text | Warning Orange, CMYK 0/65/100/0, **black** text |
| Danger field | Danger Red, CMYK 15/100/100/0, white text | Danger Red, CMYK 10/100/100/0, white text |
| Band, rules, mark | Rich Black, CMYK 30/30/30/100 | Unchanged |

Version 4 adds that these colour pairs meet the WCAG AA contrast standard. It also adds that highway
signs belong to the Ministry of Transportation's sign program. In both editions the warning field
has square bottom corners, while the caution and danger fields have rounded ones.

## The reconstruction

`build.py` redraws each raster as vectors in one shared frame: 1224 × 1222 units, the pixel grid of
the Version 4 caution raster. Each raster is mapped into that frame by its panel edges.

- **Panel.** The panel edges, the band's foot, the white gap and the field's foot are measured to a
  fraction of a pixel from anti-aliased coverage. Corner radii come from fitting a circle to the
  left edge's inset. The fills are the rasters' own RGB values, for example `#feb811` and `#0b0405`.
  The rules' edges come from their coverage profiles.
- **Lettering.** The sign lettering is Myriad Pro. Fitting both weights to each line showed
  sentence-case text in **Bold** and capitals, the email address and the telephone number in
  **Black**. Each line is shaped with HarfBuzz using the font's kerning. Its size comes from the
  line's ink height or ink width, whichever overlaps the raster better. Each word is then centred
  on its own measured ink and letter-spaced to that ink's width. The signal word is Black, spaced
  by 5–7 % of the type size. The drawings keep the fitted glyphs as outlines.
- **BC mark.** [`source/bc-mark-horizontal.svg`](source/bc-mark-horizontal.svg) is the `SvgBcLogo`
  component of [`@bcgov/design-system-react-components` 0.9.1][bcds] (Apache-2.0; tarball SHA-256
  `93c10f54…f624`, `dist/esm/index.js`), written out element by element. The signs draw its shapes
  unchanged in one colour, rich black with the white shape kept white, scaled and placed to the
  raster's mark. Overlaid on the raster it is the same drawing.
- **Editable files.** The `-editable.svg` files set each line as live text in Myriad Pro at the
  fitted size, centre and mean letter-spacing, for anyone making a sign from the template. They
  need Myriad Pro installed.

[`VALIDATION.json`](VALIDATION.json) records each fit: the line sizes, word tracking, and the
overlap (intersection over union of coverage) between the drawing and the raster. For Version 4
the lines score 0.76–0.94, the signal word 0.88–0.95 and the mark 0.84. The Version 2 rasters are
smaller, and the scores are lower at that resolution. The lowest-scoring lines are the
email-address line and the fine print. Their thin strokes and long words carry the most
anti-aliasing.

The Black weight here is Myriad Variable Concept's Black instance (`wght` 900, `wdth` 100), the only
Black on the build machine. Pass `--myriad-black` with a static Myriad Pro Black to use it
instead. The typeface is licensed, and no font file is committed.

```sh
uv run --with fonttools --with uharfbuzz --with pillow --with numpy --with freetype-py \
  artwork/signs/information-signs/build.py \
  --myriad-bold /path/to/MyriadPro-Bold.otf \
  --myriad-variable /path/to/MyriadVariableConcept-Roman.otf
```

It writes:

- `src/signs/information-signs/<sign>.svg`, the Version 4 drawing the site shows;
- `src/signs/information-signs/<sign>.reference.png`, the Version 4 raster for the viewer's comparison;
- `src/signs/information-signs/layout.json`, the part boxes and colours;
- `public/sign-reconstructions/information-signs/<sign>-{v4,v2}.svg` and `-editable.svg`;
- `VALIDATION.json`.

These are reconstructions, not the Province's masters, and do not imply any affiliation.

[v4]: https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/web-content-development-guides/corporate-identity-assets/visid-pdfs/warning-caution-danger_infosigns_v4.pdf
[v2]: https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/web-content-development-guides/corporate-identity-assets/visid-pdfs/warning-caution-danger_informationsigns.pdf
[bcds]: https://www.npmjs.com/package/@bcgov/design-system-react-components/v/0.9.1
