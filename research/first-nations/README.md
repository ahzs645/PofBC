# First Nations in British Columbia

Research behind the **First Nations** view (`?view=first-nations`). The [catalogue](CATALOGUE.md)
lists every record and whether a logo is held.

## Where the facts live

Names, other names, languages, websites, band numbers, treaties and acknowledgement wording are kept
once, in the registry in [bcdatamapper](https://github.com/ahzs645/bcdatamapper/tree/main/datascrapers/manual).
[PGMaps](https://pgmaps.ahmadjalil.com/dev/acknowledgement) reads the same file. `registry/` is a copy,
pinned in `pin.json` to one commit; **never edit it here**: the build and the tests refuse a changed copy.
Only the logos are PofBC's own, filed under the registry's permanent ids.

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

## Artwork review on 27 December 2026

All 210 records were checked. The [catalogue](CATALOGUE.md) preserves the 178 published files available here for 165 governments. Eighteen source vectors open directly. For each of the other 160 files, the record opens on a preliminary vector study with the original, a 50% overlay, a comparison note and separate downloads. The two SVG files that embed bitmaps are in this latter group. The view keeps the light or dark ground specified by the publisher.

The [study inventory](reconstructions.json) records source and drawing digests. The review filter covers 97 drawings across 94 records. It calls attention to such details as small lettering, crests on a narrow header, and features blurred by a small source. Every reconstruction remains unofficial. Ask the Nation before using it.

Haida Nation, Kitsumkalum, Lyackson and Tobacco Plains each have a second layout that uses a component from another source in the same record. Follow the links under each drawing in either direction. Each exported SVG contains its own paths. A shared group names its source and carries that source’s SHA-256. The build checks the reference, publisher record and embedded group. The [PGMaps index](../../public/first-nations/logos.json) still points to the published files.

A follow-up review found additional material for 19 governments and more variants for others. [Open leads](open-leads-2026-12-27.md) separates those 19 from the 26 still needing a first-party example. The wider review had 322 source files, including 144 additions that are absent from this branch. The catalogue only counts available originals. Some of the drawing instructions retain measurements for these further variants.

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
npm install --prefix artwork/reconstruction
PROOF_DIR=./proofs node artwork/reconstruction/build-nations.mjs haida-nation-logo haida-nation-logo-2
npm run build:first-nations
npm run check:first-nations
```

The proof shows the original, a 50% overlay and the standalone drawing. Compare lettering, counters, ground, silhouette and the number of small features at full resolution. A lower colour difference cannot establish the shape of a missing feature. Keep uncertain details marked for review. Rebuild every use of a changed source together.

The portable fitter in [curves.mjs](../../artwork/reconstruction/curves.mjs) walks each mask and fits line and quadratic segments. The source review used a separate JavaScript image reader. A local rebuild uses Sharp and Resvg, so small changes in antialiasing, colour conversion or SVG bounds can change paths and digests. Inspect the resulting files before committing them. Local rebuilds also generate optional WebP thumbnails. Set `POFBC_FITTER=potrace` with Potrace 1.16 available to compare the tracing methods.
