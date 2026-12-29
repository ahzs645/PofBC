# Road sign artwork and evidence

The web app needs only the committed drawings, scores and maps. Its index uses the 13 catalogue sections in
`vendor/sheetmetalsigns` at the revision pinned by this repository. The drawings are illustrations for reference.
The owner authorised inclusion of ministry artwork in this project. No font files were extracted from a ministry PDF.

## Rebuild the standard catalogue

Run from the repository root with the submodules checked out. Use the project Node version, Chromium, curl, Poppler
and the libpotrace shared library. The original run used Chromium 154, Poppler 26.05, PyMuPDF 1.26.6, NumPy 2.3.5 and
OpenCV 5.1.0. Rendering and antialiasing can differ between versions. The separate browser installation below can be
skipped when `CHROMIUM` is set to the path to an installed Chromium.

```sh
npm ci
npm ci --prefix vendor/sheetmetalsigns
vendor/sheetmetalsigns/node_modules/.bin/playwright install chromium
python3 -m venv .venv-roads
.venv-roads/bin/python -m pip install pymupdf numpy opencv-python-headless
node scripts/road-signs/library.mjs
.venv-roads/bin/python scripts/road-signs/faces.py
.venv-roads/bin/python scripts/road-signs/pedestrian.py
.venv-roads/bin/python scripts/road-signs/supplement.py
node scripts/road-signs/audit.mjs
node --test src/road-signs/*.test.js
```

The default cache is `vendor/sheetmetalsigns/.cache/roads`. Set `ROAD_CACHE` to use another directory.
Keep all thirteen PDFs in the same cache. Each is fetched from its catalogue URL and checked against
`source-checksums.json`. A changed edition needs new page registration. Clear the relevant cached page
PNGs and section audits when replacing a PDF. PDF page numbers are one-based. Pixel boxes are
`[left, top, width, height]` from the upper left at 200 dpi.

- `faces.py` uses the submodule’s reference boxes for 1,295 existing drawings. It preserves 65 vector faces
  and traces 1,230 scans. Paths are stored in tenths of a source pixel. The renderer retains the library’s
  blank and fits changed fields into measured clearances. The printed examples preserve outlined variable text.
  `fine-lines.json` records the examples selected for a double-resolution fit after comparing both methods,
  with a lighter threshold for thin outlines. A few illustrations need explicit ink assignments.
- `pedestrian.py` locates 38 additional native faces by the path of the outer panel. The printed size code
  can cover multiple arrow variants. `pedestrian-boxes.json` records the resulting crops.
- `supplement.json` in the artwork directory records the additional 544 faces from the remaining sections,
  including size variants, aliases, directions and named examples. Four roundabout panels use the transcribed
  PDF paths in `native.json`. The remaining panels use colour separation and Potrace. Seven adjacent diamond
  drawings have their outside corners masked. Three diagonal service overlays use the four tab corners to
  rectify the reference before tracing and measuring. Five warning plates have drawing annotations removed
  only from the reconstruction. Measurements omit nominal dimensions the catalogue leaves to suit the wording.
- `loadArtwork.js` lazy-loads each section. The detail page and exported files share the same renderer.
  The on-screen difference map and user selection are separate from the drawing.

## What overlap measures

Both renderings use the same window without a position or scale optimisation. The most common
bucket in RGB space (32 units per channel) gives a representative ground colour. A pixel is foreground when its sum of
absolute channel differences from the ground exceeds 150. It counts as shared when both are foreground and the
colour distance between them is below 190. The score is shared pixels divided by the union of foreground pixels.
The metric follows the submodule’s road overlay script. It tests fidelity to the very sources used for tracing.
It cannot establish the typeface identity, real-world appearance, or engineering accuracy of the result.

Every current catalogue drawing has a full score. The 1,295 previous drawings also have a baseline on the identical
crop. An absent earlier value means there was no previous drawing. Individual mark windows enclose the library
geometry with 8% of the shorter dimension as padding, including nested signs. Simple shapes that make up one symbol
are measured together. The extra pedestrian windows are registered by hand. Scores include nearby ink within
the box. The viewer can measure any other area directly from the four-colour map. In the map, dark blue is shared
ink, red is source only, blue is drawing only, and violet is ink in both images with differing colours.

## Street names and historical signs

The material in `research/road-signs` records the archive sources, crop coordinates and street audit.
Street overlaps are binary foreground comparisons at equal height on a centred 1,400-pixel canvas.
The separate letters measure aligns matching connected components by translation. Photographs can contain
mounts, shadows and perspective errors. Eight published ministry samples use traced lettering for the original
words. Custom wording uses the library fonts. For six designs the image evidence was insufficient for a score.
The historical Stawamus River example in Street names is dated by its manual.

The timeline uses the site’s shared HistoryTimeline. It distinguishes approval and withdrawal from a sighting
in a publication. Subject comparisons are explicit because codes were reused. The 1927 drawings reconstruct
measured outlines and approximate the paint names. No pixel ratio is claimed for those eleven drawings.
The 1938 and 1950 figures use monochrome scan comparisons. The 2000 examples use native vectors and a
separate MuPDF and resvg comparison. The temporary Games panels use the images in Schedule 5. The retired
plates are traced from small field-guide images and measured by foreground mask. These scores are specific
to those sources. Keep them separate from the current catalogue statistics.

## Offline review

Run the following in order for an offline copy with the registered window, SVG, opacity slider, difference
map, CSV files and research links. Use an empty destination so earlier reference crops cannot be reused.

```sh
node scripts/road-signs/crops.mjs /path/to/review
node scripts/road-signs/export.mjs /path/to/review
```

Open `index.html` with its sibling directories intact. Scores in the CSVs are fractions between zero and one.
Area coordinates are fractions of the full image width and height. To repeat a measurement, multiply by the
map dimensions, round the left and top down and round the right and bottom up. The right and bottom edges
are exclusive. Keep the full precision in `areas.csv` to include the same pixels. The review list uses 80% as a convenient
screening threshold, with no implication of official approval. The source links need an internet connection.

The self-contained `timeline.html` embeds the historical signs and linked current drawings. It can travel on its own.
