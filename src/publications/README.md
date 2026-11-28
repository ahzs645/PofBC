# Publications

Books, handbooks and reports at `?view=publications`. Each publication is one folder in `books/`. The site finds the folders automatically, so adding a book never touches the code.

## Adding a book

1. Make a folder `books/<id>/`. The id is the book's address (`?view=publications&publication=<id>`), so use lowercase words joined by hyphens and don't change it later. For an edition or an annual issue, put the year in the id: `annual-report-1981-82`.
2. Put the artwork in the folder: `front.svg` / `front.webp` / `front.jpg`, and the same for `spine` and `back`, or one flattened `wrap` (back, spine, front, left to right).
3. Write `book.json` (fields below). Only `title`, `size` and one entry in `sources` are required. A book with no artwork yet still shows, with a lettered cover and spine that are marked as generated.
4. If any artwork is a photograph or scan, run `npm run build:publication-thumbs`. It makes the small copies the index and the shelf load instead of the full scans.
5. Run `node --test src/publications/catalogue.test.js`. It checks every book and says in words what to fix.

## book.json

```jsonc
{
  "title": "Wilderness Survival",
  "subtitle": "…",                       // optional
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
- **evidence**: `photograph`, `scan`, `reconstruction`, `generated` or `missing`. The page shows it next to each cover, so a reconstruction is never passed off as a scan.
- **crop**: in the image's own pixels. Use it to cut a cover out of a photograph without editing the file. The thumbnail script warns if the cut shape is more than 3% off `size`.
- **orientation**: `horizontal` for a spine drawn or photographed lying down. It is turned to read top to bottom on the book.

Photographs taken by booksellers or other people stay out of the repository unless their use is cleared. The repository is public.

## How it fits together

- `catalogue.js`: the vocabulary and every rule for reading a record. Pure, so the tests read the folders exactly as the site does.
- `records.js` and `assets.js`: find the folders and their files with Vite.
- `PublicationsView.jsx`: the index (covers or shelves; search, filters, sort, shelving) and each book's page.
- `CssBook.jsx`: the CSS 3D book on the shelf, the flat card cover, and the fallback where WebGL is off.
- `BookStage.jsx`, `bookScene.js` and `bookModel.js`: the WebGL book. three.js loads only when a book is opened.
