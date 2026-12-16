# Political party specimen reconstructions

The 66 artwork records for 35 designs now point to 61 distinct SVG files. There are 16 publisher vectors, four third-party vectors and 41 reconstructions. This pass adds 29 reconstructions and connects two more BC Greens JPEGs to existing matching EPS artwork. Several file records share a drawing. A party or historic label without a specimen still has no artwork.

[methods.json](methods.json) records the drawing method by specimen ID. Each ID corresponds to a file named `<id>-reconstruction.svg` in [the vector directory](../../../public/parties/vectors/). Edit these SVGs directly. Run `node scripts/build-parties.mjs` after updating the catalogue or methods, then `npm run check:parties`. The catalogue builder registers the drawings and retains the original file, source citation, rights and provenance.

## Comparing an edit

Open the relevant specimen at `?view=parties`. Switch between Original and Vector, then use Overlay at 2× or 4× to check the outline, baseline and negative spaces. Keep the original canvas proportions and margins, including the transparent area. Review white versions on a dark ground. Do not add paper, photographic backgrounds or an embedded bitmap to a drawing.

- For flat graphics, the original colour fields were separated and their boundaries fitted to paths. Curves, letterforms and small symbols were adjusted against the individual source. Historic newsprint retains some unevenness.
- The 2009 BC Liberal sun and 2013 horizontal logo retain original outlines from hybrid files. Gradients replace the raster fills. The 2013 stacked drawing reuses the horizontal paths with the printed arrangement.
- The small publisher line on the CCF advertisement and parts of the 1923 and 1924 Provincial Party specimens use fitted Liberation Sans or Liberation Serif outlines. The 1924 address is indistinct. Do not rely on the drawing for transcription.
- Acquisition and publication dates describe evidence of use. No new adoption date follows from making an SVG.

The [party and police review](../../identity/party-police-logos-2026-12-16/README.md) includes the illustrated catalogue and an offline gallery.
