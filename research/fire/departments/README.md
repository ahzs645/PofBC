# Fire departments of British Columbia

Research behind the **Fire Departments** view (`?view=fire-departments`). The
[catalogue](CATALOGUE.md) lists every department, its operator, its halls and whether an emblem
is held.

## The roster

The Province publishes fire halls, not departments. `halls.json` holds every fire hall in GeoBC's
[First Responders](https://catalogue.data.gov.bc.ca/dataset/first-responders) layer
(`WHSE_IMAGERY_AND_BASE_MAPS.GSR_FIRST_RESPONDERS_SVW`, filtered to
`RESPONDER_GROUP_TYPE = 'FIRE'`), retrieved on 20 December 2026. The records were last updated on
9 November 2026. The file records the WFS request and the SHA-256 of the response. Each hall's point
was placed in its regional district and municipality using the Province's legally defined
administrative boundaries.

`roster.json` groups the halls into departments by the name the Province gives each hall. Halls
whose names differ only by a hall or station suffix count as one department. Research then corrects the
grouping in `overrides.json`:

- `partOf` folds a roster row into the department it belongs to. It needs a quoted reason and a
  source. Coldstream's Lavington hall, Creston's Canyon-Lister and Wynndel-Lakeview halls, Hudson's Hope's
  Beryl Prairie hall and the merged Bella Coola Valley department are folded this way.
  `keepLogos` keeps a folded hall's own emblem (Lavington).
- `region` places the two departments whose halls lie outside every regional district (Northern
  Rockies Fire Rescue and Tla'amin).
- `name`, `status`, `statusNote`, `operator`, `logoStatus`, `website`, `leads`, `notes` and
  `links` correct the research where needed.

## Coverage

All 379 departments were researched on 20 December 2026. 190 have the department's own emblem
(205 files). 72 show only their operator's logo, 88 had none on first-party pages, 28 sites
refused automated requests, and one emblem is only on a third-party site. 16 departments the
Province lists could not be confirmed and are marked `unverified`.

## Identity research

`identity-2026-12-20/` holds one file per batch of regional districts. Each department records
its official name, its operator and the page that shows it, its status, and an emblem status:

| Emblem status | Meaning |
| --- | --- |
| `collected` | The department's own emblem is held from a first-party source. |
| `operator-logo-only` | The department's pages show only the operator's logo (a municipality's or regional district's). |
| `not-found` | No emblem was found on first-party pages; the notes say what was checked. |
| `third-party-only` | The emblem appears only on social media, news or collector sites, which are not used. The lead gives the address. |
| `blocked` | The site refused automated requests (several regional district sites sit behind a bot challenge). |
| `not-checked` | Not yet researched. |

Rules for every emblem file:

- **First-party only.** Files come from the department's or operator's own site, or a document
  they published. Files from Facebook, Wikimedia, news media, patch collectors, stock sites or union locals are never used.
  A union local's or firefighters' association's badge belongs to a different organization.
- **Byte-exact.** A file is kept as its publisher served it, with its SHA-256 and retrieval date.
- **Lifted, not rendered.** When the emblem only appears inside a PDF or a larger image, the
  embedded image is lifted with `pdfimages`, and a soft mask is composited where the PDF has one.
  The image is cropped to the emblem only when it holds more than the emblem. The record keeps the
  `derivation` and the source document's hash, plus the page when the source is a PDF. Where the PDF draws the emblem as vector
  paths (Burnaby, Charlie Lake, Colwood, District of North Vancouver, Esquimalt, Fort St. John,
  Kamloops and Victoria), the paths are converted with `pdftocairo -svg` and kept as drawn, and the
  rest of the page is removed. With Galiano's published SVG, these nine are the files marked vector.
  Richmond's SVG wraps a PNG, so it counts as raster artwork.
- **No adoption dates.** The date shown is when the file was seen on its source, a sighting. Years
  on a crest ("Est. 1904") or in an upload path are notes, not adoption records.

## Open leads

The **Emblem** filter on the directory lists the departments without one. The main gaps:

- 28 departments are `blocked`. The Columbia Shuswap Regional District's site refused every
  automated request, which accounts for 15 of its departments. The others are Vancouver,
  Kelowna, Squamish, Pemberton, White Rock, Sparwood, YVR, New Denver, Cortes Island, three
  Kootenay Boundary departments and Lower Nicola. A person with a browser can check each one.
- Many rural departments run by regional districts publish only the district's logo.
- Several department crests appear only inside composite graphics or posters; the leads give
  each address. Grand Forks' crest is held from the department's own Community Connect page,
  which a vendor hosts and the City's main menu links to.
- Rows the Province lists that research could not confirm as departments stay listed with status
  `unverified`, for example South Hazelton, Rivershore and Mica Creek.

## Reconstructions

Each of the 205 published files has an editable reconstruction from the
[BC fire emblems package](../../../artwork/bc-fire-emblems/README.md). The catalogue matches
the filename stem to a key in `public/fire-departments/emblem-specs.json`. The nested
`reconstruction` holds the SVG path, checksum and theme previews. The publisher, evidence,
dates and vector classification belong to the original alone. The redraws do not increase
the count of collected emblems or source vectors. Fine detail and lettering can differ.

## Rebuilding

    npm run build:fire-departments   # previews, then src/fire/departmentData.js, catalogue.json, CATALOGUE.md
    npm run check:fire-departments   # previews and data current, unit tests, every page renders

`scripts/build_collected_display.py --fire` uses Playwright with Chromium to trim the nine
source vectors and the separate SVGs in `public/fire-departments/redraws/` and prepare
legible light and dark previews in `public/fire-departments/display/`. Set
`CHROMIUM_EXECUTABLE_PATH` to use a system browser. Downloads retain the original colours.
`scripts/build_directory_previews.py fire-departments` writes a WebP preview (at most 480 px on the long side) for each
raster emblem. `scripts/build-fire-departments.mjs` fails if a file's hash, preview, derivation or
source is missing. It also fails if a hall is assigned twice or not at all, or if a file in
`public/fire-departments/logos` is not used.
