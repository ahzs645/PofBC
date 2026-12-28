# Publications

Books, handbooks and reports at `?view=publications`. Each publication is one folder in `books/`. The site finds the folders automatically, so adding a book never touches the code.

## Browsing

The shelf opens by series, ordered by volume number. Short rows show the covers. The museum
handbook row mixes illustrated fronts with spines. A handbook held in several printings is one
book on the shelf, in the grid and in its series list (`worksOf` in `catalogue.js`). A colour cover
stands for it before a microfilmed one, then the printing with the most sides on record. Each
printing keeps its own record, address and artwork code, and is chosen from the book.
Use the book icon on a row to turn just that row, or the switch at the top to change all rows.
Drag, swipe or use the arrow keys to browse. Select a publication to see its summary, inspect
the cover or open the record and 3D model. Select it again, or press **Full screen**, to fill the
window with the 3D model. Clicking the model on a record page does the same. Escape returns focus
to the selected book.

Search for `HB05`, `No. 5` or `Handbook 5` to see all the copies of one number. Enter an
artwork code such as `HB05B` or a full export filename to locate one printing. A search can
also include names, title words and dates. The Series and Artwork filters narrow the list
to a single series, to recorded spines, to books with back covers or to gaps in the evidence.
Search for `HB` in Grid and choose **Every printing** to see them all. Select Fronts, Spines, Backs, Full covers or Margins.
A link such as `?view=publications&q=HB07&part=binding&printings=all` opens a comparison. Download the visible
handbooks as a ZIP of individual drawings, assembled covers and a source catalogue.
`?view=publications&q=HB07&part=margins&printings=all` compares the positions of the three headings.
**Show margins** in the front viewer compares the drawing with the source on a common frame.
**View spine** turns the recorded edge horizontally for reading. **Enlarge front** and
**Enlarge back** open the same viewer. Use +, − and 0 to zoom or fit. Downloads keep the
orientation of the file. Vector artwork also has a PNG download at 2,400 px on its long side.

The shelf widens slim volumes and varies the height of books with unknown dimensions. The short
titles, symbols and paper tones on generated spines are navigation aids. The original surface
files, record measurements and evidence labels remain available in the detailed view.

## Adding a book

1. Make a folder `books/<id>/`. The id is the book's address (`?view=publications&publication=<id>`), so use lowercase words joined by hyphens and don't change it later. For an edition or an annual issue, put the year in the id: `annual-report-1981-82`.
2. Put the artwork in the folder: `front.svg` / `front.webp` / `front.jpg`, and the same for `spine` and `back`, or one flattened `wrap` (back, spine, front, left to right).
   When the covers are separate SVGs and the book also has a `wrap`, rebuild it from them with `python3 scripts/build-publication-wrap.py src/publications/books/<id>` rather than editing it by hand.
3. Write `book.json` (fields below). Only `title`, `size` and one entry in `sources` are required. A book with no artwork yet still shows, with a lettered cover and spine that are marked as generated.
4. If any artwork is a photograph or scan, run `npm run build:publication-thumbs`. It makes the small copies the index and the shelf load instead of the full scans.
5. Run `node --test src/publications/catalogue.test.js` and `NODE_ENV=production node scripts/check-publications-render.mjs` to check the records, grid, viewer and exports.

## book.json

```jsonc
{
  "title": "Wilderness Survival",
  "subtitle": "…",                       // optional
  "authors": ["…", "…"],                // optional, in credited order
  "edition": "Second printing",          // optional; shown beside the title
  "kind": "Handbook",                    // what it is: Handbook, Annual report, Guide, Map…
  "binding": "paperback",                // paperback | hardcover | stapled | spiral | ring-binder | folded | unknown
  "when": "c. 1976",                     // the date as you would write it
  "year": 1976,                          // for sorting and the decade filter; read from "when" if left out
  "dateNote": "…",                       // how the date is known (a sighting is not a publication date)
  "pageCount": 152,
  "series": { "id": "forests-annual-report", "title": "Annual Report of the Forest Service", "number": 1981 },
  "issuers": [
    { "name": "British Columbia Forest Service", "relationship": "published-by",
      "node": "department-of-forests-1975",          // optional: the body in the Government view
      "evidence": "Named on the back cover" }
  ],
  "distribution": "…",
  "blurb": "One or two sentences for the card and the page.",
  "stock": "#E2D7BC",                   // cover card colour, for edges and inside covers
  "pages": "#EFE7D3",                   // page-edge colour
  "size": { "width": 108, "height": 188, "thickness": 9, "unit": "mm", "measure": "measured", "note": "…" },
  "surfaces": {
    "front": { "file": "front.jpg", "evidence": "scan", "crop": { "x": 40, "y": 32, "w": 1210, "h": 2100 }, "note": "…" },
    "spine": { "file": "spine.svg", "evidence": "reconstruction", "orientation": "horizontal" },
    "back":  { "file": "back.webp", "evidence": "photograph" }
  },
  "wrap": { "file": "wrap.jpg", "evidence": "scan", "crop": { "x": 0, "y": 0, "w": 3000, "h": 2100 } },
  "notes": ["…"],
  "sources": [{ "label": "Where it was found", "href": "https://…" }],
  "related": [{ "label": "Forest Service logos", "to": { "view": "internal", "internal": "forests" } }],
  "unlisted": false                      // true: opens from its address only, not shown in the index
}
```

- **relationship**: `published-by`, `printed-by`, `commissioned-by`, `supported-by` or `about`. A book about BC Hydro belongs here as much as one published by it.
- **size**: in `mm` when it has been measured or estimated (`measure`: `measured` or `estimated`). Measured books stand at their true heights on the shelf. If only the shape is known, use `"unit": "proportional", "measure": "proportional"` and any numbers in the right ratio, such as the artwork's own.
- **evidence**: `photograph`, `scan`, `reconstruction`, `inferred`, `generated` or `missing`. The page shows it next to each cover, so a reconstruction is never passed off as a scan.
- **crop**: in the image's own pixels. Use it to cut a cover out of a photograph without editing the file. The thumbnail script warns if the cut shape is more than 3% off `size`.
- **orientation**: `horizontal` for a spine drawn or photographed lying down. It is turned to read top to bottom on the book.
- On a recorded spine set at most one of `printed`, `handwritten` or `plain` to `true`.
  Use `plain` for artwork with no visible print. A surface can have its own `stock` colour in six-digit hex.
  Omit an unknown side unless supplying an explicitly inferred drawing. An inferred face uses
  `spine-inferred.svg` or `back-inferred.svg` with `evidence` set to `inferred` and a note explaining
  the assumptions. Where possible give the documented comparison as `modelCode`.
  Reserve `printed` and `handwritten` for observed lettering.
- `artworkCode` identifies one copy across the museum artwork, proofs and catalogue.
  Assign the next unused letter for its number, for example `HB03E` after `HB03D`.
  Keep the code if the date changes or an earlier printing comes to light.

## Source artwork and reconstructions

Keep a photographed or scanned source as the surface's primary `file`. A reconstruction can be
offered as a separate `variants` entry. The publication page lets the reader select the version;
the 3D view, cover preview, evidence label, note and downloads all follow that choice. The index
and shelf continue to show the primary source. Each variant describes its own crop, orientation
and evidence; it does not inherit those fields from the primary photograph.

```json
{
  "front": {
    "file": "front-reference.png",
    "label": "Source photograph (rectified)",
    "evidence": "photograph",
    "downloads": [{ "file": "source.jpg", "label": "Download the original photograph" }],
    "variants": [{
      "id": "reconstruction",
      "label": "Vector reconstruction",
      "file": "front.svg",
      "evidence": "reconstruction",
      "note": "Reconstructed from the photograph; not a publisher's vector master.",
      "downloads": [{ "file": "front.pdf", "label": "Download the vector PDF" }]
    }]
  }
}
```

Variant ids are unique lowercase words joined by hyphens; `default` is reserved for the primary
artwork. A variant's `file` must be a browser image (SVG, PNG, WebP or JPEG), while supporting
`downloads` may also be PDF or Markdown. All files go beside `book.json`. The catalogue tests
check their existence, verify that SVGs contain no embedded bitmaps, and compare the proportions
of each cover variant. The thumbnail script creates a separate `<surface>.<variant-id>.thumb.webp`
for each raster alternative, applying that version's crop.

If only a front cover is known, leave the other surfaces absent. Use `binding: "unknown"` and
proportional size with an explicit display-thickness note. Do not infer an inside, back, edition,
publication date or physical trim size from the display model.

## Series: what the members share

A numbered series or a run of annual reports keeps what its members share in one file,
`series/<id>.json`, so it is written once rather than in every book:

```jsonc
{
  "title": "British Columbia Provincial Museum Handbooks",
  "blurb": "…",
  "defaults": {                       // any book field but title, subtitle, edition, series, wrap, unlisted
    "kind": "Handbook", "binding": "paperback",
    "issuers": [ … ], "size": { … },
    "notes": [ … ], "sources": [ … ], "related": [ … ]
  }
}
```

A member names it with `"series": { "id": "bc-provincial-museum-handbooks", "number": 7 }` and gives
only what is its own. Its own fields win. Its `notes`, `sources` and `related` are added to the
series' (its own first). Two printings of one number are told apart by `edition`.

## Artwork kept elsewhere

Artwork the repository already holds for another view is named by its path from the repository
root, not copied: `"file": "/artwork/recreation-conservation/handbook_templates/03_HB07_Barnacles.svg"`.
Only the folders in `SHARED_ARTWORK` (catalogue.js) are served, and assets.js globs the same
folders; add a folder to both. The test checks every such file exists and holds no bitmap.

## What is here

- **Provincial Museum handbooks** cover Nos. 1–45 of `bc-provincial-museum-handbooks`.
  The 88 entries include different printings and designs. Eighteen spines and six backs have a
  photographic or scanned reference. Inferred drawings complete the remaining sides.
  The earlier 24 branding panels remain available on their records.
  See the [series inventory and review](../../research/publications/museum-handbooks.md).
- **Department of Recreation and Conservation annual reports, 1970–1973**
  (`recreation-conservation-annual-report-*`): front and back covers from the Royal BC Museum's
  public scans. The package's reconstructed cover blocks and back-cover stacks stay in
  `artwork/recreation-conservation/`.
- **The Forest Ranger in the British Columbia Forest Service**
  (`forest-ranger-bc-forest-service`): user-supplied front-cover photograph and a separately
  selectable vector reconstruction, with SVG/PDF downloads and overlay review. The photographed
  edition, publication date, binding and original dimensions remain unknown.

Photographs taken by booksellers or other people stay out of the repository unless their use is cleared. The repository is public.

## Exporting the museum handbooks

Run `node scripts/export-handbooks.mjs tmp/handbooks` from the project root with the dependencies
installed. Use a new destination for each release. The script copies the primary SVGs to `artwork/`,
renders complete PNGs to `complete/` and drops just the outer paper path for `transparent/`.
Plain faces only have a complete export. The `bindings/` directory has editable SVGs
and PNGs of the complete outside covers in back, spine, front order. The longer side of
each PNG is 2,400 pixels. The generated `catalogue.json` ties each surface to
its record ID, evidence and sources. Keep using the record IDs in links.

## How it fits together

- `catalogue.js`: the vocabulary and every rule for reading a record. Pure, so the tests read the folders exactly as the site does.
- `records.js` and `assets.js`: find the folders and their files with Vite.
- `PublicationsView.jsx`: the index (covers or shelves; search, filters, sort, shelving) and each book's page.
- `Shelf.jsx` and `SpineLabel.jsx` handle row navigation, orientation and generated spine labels.
- `Artwork.jsx` handles zoom and downloads. `CoverGrid.jsx` compares surfaces. `CoverMargins.jsx` displays measured guides.
- `handbook.js` joins the three drawings for the viewer, ZIP and offline export. `handbookArchive.js` builds a ZIP on demand.
- `CssBook.jsx`: the CSS 3D book on the shelf, the flat card cover, and the fallback where WebGL is off.
- `Lectern.jsx`: a book taken down from the shelf, in place: it comes forward to its cover, the cover
  opens on a lettered title page (marked generated until the inside is scanned), it turns over, and
  steps along its shelf. On every screen the summary sits below its own row. Its address is `?view=publications&open=<id>`, replaced in place.
- `FullBook.jsx` fills the window with the 3D book. `Printings.jsx` switches between a book's printings, there and on the shelf.
- `BookStage.jsx`, `bookScene.js` and `bookModel.js`: the WebGL book. three.js loads only when a book is opened.
