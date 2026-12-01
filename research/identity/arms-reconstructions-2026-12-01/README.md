# Province of British Columbia arms: hatched line reconstruction, 1 December 2026

One supplied vector redraw of the Province's arms as the full pre-1987 achievement: the 1906 shield
with the lion crest, the stag and ram, and the motto scroll, with no dogwood compartment. It is
catalogued in the Coats of Arms view as no. 37 in section 08, "Vector reconstructions", of
`research/identity/arms-variants-2026-11-14/catalogue.json`, beside the four reconstructions in
`research/identity/arms-reconstructions-2026-11-27/`.

| Catalogue entry | File | Follows | Supplied as |
| --- | --- | --- | --- |
| `reconstruction-hatched-line` | `reference/reconstruction-hatched-line.svg` (SHA-256 `3176f0ca…7671159d`) | No dated specimen in the catalogue | `coat-of-arms-historical-ribbon-package.zip` ("historical right ribbon variant"): 429 paths, outlined motto; no images, live text or external references |

## What the reconstruction follows

- **Main reference: a generated picture.** `hatched-line/reference/supplied-reference.jpg`
  (2048 × 1835) is the picture the curves were authored against. The package's own notes record it
  as `Gemini_Generated_Image_ot3o9mot3o9mot3o.jpeg`: an AI-generated illustration in the style of the
  mid-century printed arms, not a scan of a printing. It dates nothing and is not evidence of how the
  arms were drawn.
- **Scroll tail and hoof:** guided by `historical-coat-of-arms.webp` and its detail crop
  `ribbon-and-hoof-detail.webp`, a printing captioned BRITISH COLUMBIA whose publication is not
  recorded. `alternate-historical-arms.webp` is a second, coarser printing, also unidentified.
- **Flag hatching:** guided by `flag-hatching-reference.webp`.
- **Crown at the centre of the flag:** the three cutouts of the crown in no. 35,
  `reconstruction-monochrome-line.svg` (SHA-256 `e99ce07b…c2bd5ed2`), reused with identical curves;
  see `hatched-line/rebuild/flag-crown-provenance.json`.

No claim is made that the drawing is a facsimile of any historical print.

## What is kept here

- `hatched-line/README-package.md`: the package README (changes in this variant, checks, rebuild).
- `hatched-line/reference/`: the generated main reference and the historical crops above.
- `hatched-line/rebuild/`: the Python builders and the standalone component SVGs (shield, crowns,
  lion crest, stag, ram, scrolls, Union Flag). The package says to run, from its own directory,
  `python source/ram/build_ram.py`, `python source/crest/build_crest.py` and
  `python source/assemble.py detail-variant` (Inkscape required); here `source/` is `rebuild/`.
- `hatched-line/review/`: the final validation reports (path counts, no embedded images or text, PDF
  with no raster objects) and the before/after comparison of the last detail pass.

Not kept: the outlined SVG, PDF and PNG exports (exports of the SVG), the archived earlier versions,
the fitting analyses, and the rejected lion-eye experiment.
