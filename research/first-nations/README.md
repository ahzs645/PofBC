# First Nations in British Columbia

Research behind the **First Nations** view (`?view=first-nations`). The [catalogue](CATALOGUE.md)
lists every record and whether a logo is held.

## Where the facts live

Names, other names, languages, websites, band numbers, treaties and acknowledgement wording are kept
once, in the registry in [bcdatamapper](https://github.com/ahzs645/bcdatamapper/tree/main/datascrapers/manual).
[PGMaps](https://pgmaps.ahmadjalil.com/dev/acknowledgement) reads the same file. `registry/` is a copy,
pinned in `pin.json` to one commit; **never edit it here**: the build and the tests refuse a changed copy.
PofBC files each Nation’s published artwork under the registry’s permanent ID. The artwork belongs to the Nation.

To correct a Nation's name, website, language or wording, change it in bcdatamapper, merge, then run

    npm run sync:first-nations              # latest main, then rebuilds; add -- <ref> for another commit

It prints what was added, changed and removed. A First Nation new to the registry needs an entry in
`identity-2026-12-25.json`, even if no logo was found.

## The list

The view lists the 210 registry entries with a `government`:

- the 208 First Nations the Province lists, six of them with offices outside British Columbia
  (Carcross/Tagish, Champagne and Aishihik, Liard, Ross River and Teslin Tlingit in Yukon; Acho Dene
  Koe in the Northwest Territories);
- the Haida Nation and the Nisg̱a'a Nation, whose national governments speak for communities also
  listed here (`partOf`).

`registry/federal-first-nations.json` holds the listed name and tribal councils of the 207 First Nations
in Indigenous Services Canada's
[First Nations Location](https://open.canada.ca/data/en/dataset/b6567c5c-8339-4055-99fa-63f92114d9e4)
data (updated 14 April 2026, Open Government Licence – Canada). Daylu Dena Council is not in it.

The Province's First Nation Community Locations and Treaty Lands layers are published as **Access
Only**, so their rows are not copied here. They were used to check the list and the treaty dates.
The view does not map Nations: an office or reserve is a point, not a territory.

The effective dates of the modern treaties are Nisg̱a'a (11 May 2000), Tsawwassen (3 April 2009),
Maa-nulth (1 April 2011, five Nations) and Tla'amin (5 April 2016).

## The logos

`identity-2026-12-25.json` records what was found on each Nation's site on 25 December 2026.

| Status | Records | Meaning |
| --- | ---: | --- |
| `collected` | 165 | A logo is held from the Nation's own site. |
| `site-blocked` | 17 | The site answered with a bot check or a refusal. |
| `no-site` | 17 | No working website was found. |
| `not-found` | 7 | The site shows no logo of the Nation's own. |
| `file-blocked` | 3 | The site shows a logo but refused the file. |
| `unreachable` | 1 | The site's certificate could not be verified. |

Rules for every file:

- **First-party only.** Files come from the Nation's own site, or the host that site loads its images
  from. Tahltan's come from the Tahltan Central Government. No other site was used.
- **Byte-exact.** A file is kept as it was served, with its address, SHA-256 and date.
- **As published.** `ground` says whether the file was drawn for a light or a dark ground, and the
  view gives it that ground in both themes. Published files remain intact alongside separate PofBC studies.
- **No interpretation.** The records say where a logo was published. What a crest means, and who may
  use it, is for the Nation to say.
- **No adoption dates.** The date is when the file was seen, not when the logo was adopted.
- **No way round a refusal.** A site that refuses automated requests is recorded as such and left alone.
  A few sites showed a bot check on a first request and answered a later plain request normally; their
  files are held.

Each logo belongs to the Nation that published it. If a Nation asks for its logo to be changed or
removed, delete the file, change the record's status and rebuild.

## Artwork review on 27 and 28 December 2026

The [review list](../identity/arms-review-2026-12-27/review.md#first-nations) opens the published file beside each flagged study. The [shared artwork index](../identity/arms-review-2026-12-27/shared.md#first-nations) connects each drawing to the versions that supplied its parts.

The [catalogue](CATALOGUE.md) covers all 210 records. After the [follow-up search](artwork-2026-12-27.json), it holds 322 published files from 184 Nations. The [open leads](open-leads-2026-12-27.md) describe the remaining 26. The table above records the earlier search on 25 December.

The directory opens 58 source vectors directly. Seventeen smaller images point to larger published versions. The remaining 247 files have separate, unofficial SVG studies, including studies of SVG files containing bitmaps. The original file and its credit remain available. Each drawing opens with a 50% comparison on its intended ground. The [PGMaps index](../../public/first-nations/logos.json) continues to use the published files.

The [study inventory](reconstructions.json) records source, preview and drawing digests. The review filter identifies 98 drawings across 81 Nations where lettering, shading or other details still need care. The [ImageGen studies](../identity/arms-review-2026-12-27/imagegen/) show why the published originals govern fine details. Ask the Nation before using its artwork.

Seventy drawings reuse components from another version published by the same Nation. For example, the Spuzzum horizontal arrangement combines its separate emblem and wordmark. Follow the links in either direction. The standalone SVG includes the shared paths, their source IDs and checksums. The build checks the references against the Nation’s own files.

## Rebuilding

    npm run build:first-nations   # previews, data, catalogue
    npm run check:first-nations   # previews and data current, unit tests, every page renders

`public/first-nations/logos.json` gives each Nation's main logo by id, for PGMaps.

`scripts/build-first-nations.mjs` fails if the registry copy was edited, if a hash, preview or source is missing, if a First Nation in
the federal listing has no record, if an SVG carries a script, or if a file in
`public/first-nations/logos` is not used.

### Redrawing and proofing a source

The website reads the reviewed SVGs directly. Rebuilding the catalogue does not retrace them. For a new study, install the root dependencies and the separate drawing tools, then run the fitter on a source filename without its extension. For example use the following from the repository root.

```sh
npm ci
npm ci --prefix artwork/reconstruction
POFBC_FITTER=potrace PROOF_DIR=/tmp/pofbc-proofs node artwork/reconstruction/build-nations.mjs haida-nation-logo haida-nation-logo-2
npm run build:first-nations
npm run check:first-nations
```

The proof shows the original, a 50% overlay and the standalone drawing. Compare lettering, counters, ground, silhouette and the number of small features at full resolution. A lower colour difference cannot establish the shape of a missing feature. Keep uncertain details marked for review. Rebuild every use of a changed source together.

The reviewed SVGs use Sharp, Resvg and Potrace 1.16. Install Potrace on the command path or set `POTRACE` to its location. The portable fitter in [curves.mjs](../../artwork/reconstruction/curves.mjs) walks each mask and fits line and quadratic segments. Select it with `POFBC_FITTER=curves` for comparison. Changes in the fitter, antialiasing, colour conversion or SVG bounds can change paths and digests. Inspect the resulting files and WebP thumbnails before committing them.
