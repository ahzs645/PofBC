# The Coat of Arms of British Columbia, part by part

Three story-mode pieces in the Posters view's *Provincial symbols* series, one per design:
`coat-of-arms-1895` (the Beanlands arms), `coat-of-arms-1906` (the granted shield under the
ungranted crest and supporters, 1906 to 1987) and `coat-of-arms` (the complete arms since 1987).
The 1987 piece is described first; the two earlier ones are at the end.

The story-mode piece at `?view=posters&poster=coat-of-arms`: the 1987 achievement read callout by
callout as the Legislative Assembly's fact sheet for students reads it. Prepared 29 November 2026.

## Sources

- **Text**: Legislative Assembly of British Columbia, Parliamentary Education Office, *The Coat of
  Arms of British Columbia*, fact sheet, June 2025 (English page; a French page follows).
  <https://www.leg.bc.ca/sites/default/files/images/pdf/peo/The-Coat-of-Arms-Fact-Sheet-English.pdf>.
  Its painting is a raster (595 x 677 px with a soft mask on the English page), so it is shown as a
  figure (`src/posters/coat-of-arms/fact-sheet.webp`, page 1 at 110 dpi) and not drawn from.
- **Blazon, grant dates and the register's own reading of the symbols**: Canadian Heraldic
  Authority, Public Register, Vol. II, p. 3 (project 1406), as held in
  `research/identity/arms-acquisition-2026-11-16/holders.json`.
- **Drawing**: `research/identity/arms-acquisition-2026-11-16/assets/provincial/bc-1987-leonid2.svg`
  (SHA-256 `a7ab4811…`), Wikimedia Commons *Coat of arms of British Columbia.svg* by Leonid 2,
  corrected by Andrew Yong and optimized by HapHaxion, CC BY-SA 3.0. The site copy is shared under
  the same licence and says so in its `<desc>`.

## What was done to the drawing

`source/split_layers.py` writes `src/posters/coat-of-arms/coat-of-arms.svg`:

- Every shape is kept, in painting order, with its fill and fill rule. Transforms are baked in and
  the coordinates scaled from the 201.79 x 225.78 viewBox to 715 x 800; arcs become cubics.
- Each subpath is assigned to one part (lion, crown, collar, helmet, mantling, chief, sun, waves,
  shield frame, elk, ram, motto, garland) by position and colour. A subpath inside another subpath
  of the same shape (a hole) stays with it, and a black outline goes with the part holding most of
  the coloured area inside it. Five shapes the rules misread are named by painting order
  (`ELEMENT_PARTS`), which is why the script refuses any other source file.
- A shape that spans parts becomes one path per part. The rendering is unchanged: 11 of 360,000
  pixels differ at 600 px, all anti-aliasing.
- The file hides a signature, LEONID 2015, under the shield's silver. It is kept, moved up to sit
  directly beneath the silver field (which covers it whole), and grouped with it, so dimming the
  field in the spotlight dims the pair together and the signature never shows through.

Rebuild:

```
python3 -I artwork/posters/coat-of-arms/source/split_layers.py \
  research/identity/arms-acquisition-2026-11-16/assets/provincial/bc-1987-leonid2.svg \
  src/posters/coat-of-arms/coat-of-arms.svg
```

It needs `svgelements`. The thumbnail (`coat-of-arms.thumb.webp`) is the site copy at 450 px.

## Not established

- The drawing is a community rendering, not the Province's artwork; it differs in detail from the
  fact sheet's painting.
- The register's blazon does not describe the helmet or the mantling; their readings are the fact
  sheet's.
- The English fact sheet spells the motto's first word "spendor"; the panel notes it.

## The earlier designs

`source/prepare_eras.py` copies two catalogued reconstructions from
`research/identity/arms-variants-2026-11-14/reference/` (section 08 of that catalogue) into
`src/posters/coat-of-arms/`, prefixing every id and reference (`b95-`, `a06-`). Nothing is redrawn;
both render identically to their sources.

| Piece | Drawing | Follows |
| --- | --- | --- |
| `coat-of-arms-1895` | `reconstruction-beanlands-colour.svg` | No. 5, the undated Beanlands line drawing on the B.C. government's history page; colours from a supplied picture of unrecorded source |
| `coat-of-arms-1906` | `reconstruction-colour-ornate.svg` | No. 17, the undated government history illustration; palette the reconstruction's own |

Both were drawn in named layers, so the parts use the reconstructions' own groups. The 1895 copy
also names its shield's white ground (`b95-shield-ground`) and retitles the drawing without an em
dash. The other redraws of these designs (the Commons 1895 drawing by Fenn-O-maniC, the 1935
engraving, the line version and the 1960 Museum drawing) stay in the Coats of Arms view.

History is from the B.C. government's *British Columbia's Coat of Arms* page and the Legislative
Assembly's *B.C. Coat of Arms* page (read 29 November 2026): Canon Arthur Beanlands' design adopted
19 July 1895; the 1897 attempt to register it and the College of Arms' objections; the Royal Warrant
of Edward VII of 31 March 1906 granting the shield and motto only; and the 15 October 1987 grant.

Rebuild: `python3 -I artwork/posters/coat-of-arms/source/prepare_eras.py`. The thumbnails are the
copies rendered at 450 px.
