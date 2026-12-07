# Imported flag artwork

This accession adds **38 flag records: 25 native SVGs and 13 raster references**.
The assets are local to the repository; the live collection does not depend on
third-party hotlinked images. `src/flags/data/imported.json` is the catalogue and
`research/flags/imported-sources.json` preserves source URLs, Commons revision IDs,
upload timestamps, authors, source license statements, digests and verification
receipts. Source upload dates are never treated as adoption dates.

## Source distinctions

- Commons SVGs are published contributor renditions, labelled `published-vector`.
  They are not presented as official manufacturing masters. Where an exact
  Canadian Heraldic Authority design is held, `heraldryId` and an optional
  `matchesArtworkId` allow the collection to prefer the vector while preserving
  the official raster and its source.
- The **Franco-Columbian Pride flag** is `source-vector`: the federation's own
  [graphic resources](https://www.ffcb.ca/ressources/ressources-graphiques/) link to
  the [original flag-only PDF](https://www.ffcb.ca/wp-content/uploads/2025/01/drapeau-final-CB-Franco-fiertes.pdf).
  It contains 116 native path drawings and no raster images. PyMuPDF converted the
  original page geometry to SVG; an explicit white rectangle preserves the PDF
  page's white flag field. A 1200 × 720 comparison between the PDF (MuPDF) and SVG
  (resvg) measured mean absolute RGB differences of 0.164, 0.144 and 0.229 on the
  0–255 scale. The original PDF is also retained beside the SVG.
- Raster fallback includes regional, municipal and commemorative designs plus a
  photograph of Powell River's physical flag. The two source JPEGs are delivered
  as lossless WebP without cropping, resizing or recolouring. Other raster files
  retain their original bytes.
- Fernie and Lions Bay SVGs contained unused bitmap reference images. Fernie's
  reference was hidden with `display:none`; Lions Bay's reference was wholly
  outside the viewport. Only those image elements were removed. The original and
  cleaned SVGs rendered pixel-identically at 1200 pixels wide. All visible native
  vector contours were retained. These two files are explicitly documented as
  normalized source renditions rather than unchanged downloads.

Every accepted SVG has native geometry, no embedded images, no scripts, no
external rendering references and no live text. File-level license statements
are kept with their authors and source pages. They describe the collected artwork,
not an assertion that an organization endorses PofBC or that its symbols are
unrestricted for all downstream uses.

## Historical and variant care

The colony's blue ensign, governor's historical flag and Vancouver Island
representative flag remain marked as reported designs. The colony record states
that the historical use still needs archival confirmation. Salt Spring Island is
identified as a community flag. Harrison Hot Springs' raster includes its
1949–2009 anniversary ribbon and is named as that variant.

Lions Bay’s lion, gull and waves flag is documented in the village’s [15 January 2021 newsletter](https://www.lionsbay.ca/sites/2/files/docs/news/210115_village_update.pdf), PDF page 5, with the Victor Miles design history, a flag illustration and raising photographs. It is separate from CHA project 1202’s square heraldic mountain-and-two-lions banner and has no `heraldryId` association. The newsletter records the first raising on 14 January 1996; that event is not recorded as adoption.

All 13 retained imported raster subjects were reviewed against the existing official flag catalogue. Victoria’s civic flag remains separate from Victoria Police; Surrey and Delta civic flags remain separate from their police flags; Langley City remains separate from the Township of Langley. Duplicate Commons raster candidates for Langford, Mission and Fernie’s gold ceremonial flag were excluded because the official references were already held.

The hypothetical 1906–1960 BC blue ensign and an inadequately substantiated
1906–1922 red ensign were not imported. The Commons Haida SVG was held because its
white-on-red rendition has not been matched to the black-on-red primary flag
history. The government logo named “Spirit of BC flag” is handled as a reusable
artwork component, not independent evidence of a flown flag.

## Verification and recovery

```bash
python3 scripts/import-flag-sources.py --check
```

This verifies the exact catalogue/receipt set, artifact hashes, passive vector
structure and retained primary PDF. It makes no network requests.

```bash
python3 scripts/import-flag-sources.py --restore-missing
```

This fetches only missing files from recorded source URLs, verifies the original
source hash, repeats the documented conversion where needed, and requires the
accepted output hash before installation. Changed upstream content or changed
converter serialization is held for deliberate review. It never replaces an
existing artifact automatically.
