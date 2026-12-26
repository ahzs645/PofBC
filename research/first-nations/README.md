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
  view gives it that ground in both themes. No logo is recoloured, redrawn or trimmed.
- **No interpretation.** The records say where a logo was published. What a crest means, and who may
  use it, is for the Nation to say.
- **No adoption dates.** The date is when the file was seen, not when the logo was adopted.
- **No way round a refusal.** A site that refuses automated requests is recorded as such and left alone.
  A few sites showed a bot check on a first request and answered a later plain request normally; their
  files are held.

Each logo belongs to the Nation that published it. If a Nation asks for its logo to be changed or
removed, delete the file, change the record's status and rebuild.

## Rebuilding

    npm run build:first-nations   # previews, data, catalogue
    npm run check:first-nations   # previews and data current, unit tests, every page renders

`public/first-nations/logos.json` gives each Nation's main logo by id, for PGMaps.

`scripts/build-first-nations.mjs` fails if the registry copy was edited, if a hash, preview or source is missing, if a First Nation in
the federal listing has no record, if an SVG carries a script, or if a file in
`public/first-nations/logos` is not used.
