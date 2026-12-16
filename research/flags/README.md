# Flags of British Columbia

The Flags collection brings together documented flags, their best held artwork,
and reusable vector pieces. Open it at [`?view=flags`](https://projects.ahmadjalil.com/PofBC/?view=flags)
and open an individual flag to see its variants, sources and related artwork.
The first collection snapshot was prepared on **6 December 2026**.

## Coverage and artwork

| Collection measure | Count | Meaning |
| --- | ---: | --- |
| Collections | 95 | Ten groups have multiple designs. Each design retains its own link. |
| Flag records | 106 | Distinct designs after reviewed source matches. |
| Complete SVG drawings | 106 | One source vector, 27 community vectors and 78 labelled reconstructions. |
| Flags with a raster comparison | 86 | These entries retain scans, drawings or photographs alongside the SVG. |
| Reusable SVG pieces | 20 | Separately catalogued symbols, heraldic artwork and isolated charges. |
| Flag records linked to pieces | 13 | Records with relevant held artwork to support further work. |

The current catalogue retains 31 previous SVGs and adds 75 reconstructions.
The artwork selector on the flag page switches between a drawing and its
reference. A saved raster filter finds flags with an archived image.
White fields belong to the
flag design. The gallery adds no paper surround.

Artwork format and flag evidence are separate fields.

- **Source vector** retains native geometry from a publisher's own artwork.
  The complete example here is the Franco-Columbian Pride flag, converted from
  the federation's flag-only PDF with its original PDF retained.
- **Community vector** is a published contributor rendition with its author,
  source and terms. The 27 drawings include Commons artwork and existing
  holdings; they are not described as official manufacturing masters.
- **Reconstructed vector** identifies a new composition or interpretation. The
  original three drawings cover the Simon Fraser University banner and two
  BC Ferries house flags. The [additional 75 drawings](../../artwork/flags)
  are built from independent geometry, typeset outlines and documented vector
  elements. They include estimated colours, small charges and lettering.
- **Raster reference** preserves a source illustration or photograph. Each source
  remains available with its own authorship, file hash and reuse terms.

Official records, documented depictions, reported use and proposals also retain
their own evidence labels. A contributor's SVG can illustrate an officially
granted flag without becoming an official source file. Credits, source links,
reuse statements and available hashes stay with each file, including inside
downloads. Collection inclusion does not change those terms.

## Travel InfoCentre, BC150 and reconstruction pieces

The supplied Mr. PG photograph shows the **Travel InfoCentre** identity on the
building and the flag. The matching official mark is retained from the
government's 2002 *Trade-marks Journal*: it is a native **649 × 234 raster**, not
vector artwork. The existing **Spirit of BC waving provincial flag** SVG is a
verified useful motif. The reconstructed flag uses separately drawn lettering and
folded bands from the journal example. The photograph does not resolve the
exact colourway, dimensions or placement. See the [tourism research](tourism.md)
for the original PDF page, extraction method and limits on dating the photograph.

The **BC150** flag likewise has a photographed reference and a matching native
anniversary-mark component. Its held mark has blue lettering, whereas the
photographed flag has light lettering on blue. The reconstructed flag reverses
the lettering to white and estimates the blue field and placement. The components tab also keeps
flag-shaped logos distinct from evidence that a physical flag was flown.

The **SFU banner** demonstrates a documented reconstruction using existing
geometry. Three books, a strawberry flower and an antique crown are isolated
from the university's native heraldic artwork. Their paths, fills, outlines,
internal transforms and paint order are preserved. The flat field, border and
charge placement are composed against the official flag illustration. The
result is explicitly a reconstruction; its measured layout is not a recovered
manufacturing specification. The original raster remains available alongside
the [composition manifest](sfu-source-composition.json) and
[source comparison](sfu-source-comparison.png).

## Records, sources and reviewed matches

The input sets contain 119 accession records: 76 from existing holdings, 38
imported records and five tourism or commemorative records. The public
catalogue joins **seven reviewed vector/official pairs** and **six successive
register confirmations**, producing 106 flag records. Raw accessions remain in
their source files.

| File | Purpose |
| --- | --- |
| [`src/flags/data/existing.json`](../../src/flags/data/existing.json) | Existing CHA flag illustrations, held complete vectors and reconstructions. Generated from existing artwork and research. |
| [`src/flags/data/imported.json`](../../src/flags/data/imported.json) | Imported complete flag drawings and raster references. |
| [`src/flags/data/tourism.json`](../../src/flags/data/tourism.json) | Travel InfoCentre, BC150, 1971 centennial and Olympic-era Spirit of BC records. |
| [`src/flags/data/components.json`](../../src/flags/data/components.json) | The separate reusable-piece catalogue. Generated alongside existing records. |
| [`src/flags/data/rebuilt.json`](../../src/flags/data/rebuilt.json) | Generated reconstruction hashes, reference hashes, methods and element credits. |
| [`src/flags/data/matches.json`](../../src/flags/data/matches.json) | Explicit reviewed primary/alternate pairs and their reasons. |
| [`public/flags/catalogue.json`](../../public/flags/catalogue.json) | Generated merged catalogue, provenance and complete component register. |
| [`src/flags/assets.js`](../../src/flags/assets.js) | Generated asset imports; existing artwork is reused without duplicate copies. |

Matches require the same design, not merely a matching municipality name or
heraldic project number. The [vector comparison sheet](vector-match-comparison.png)
contains eight candidates: seven accepted pairs and the **rejected Lions Bay
pair**. The village's lion/gull/waves flag and the heraldic mountain-and-two-lions
banner remain distinct records. The six register confirmations have separate
[review evidence](same-design-registers.json), including source-event dates and
image comparisons. Distinct Abbotsford designs and Fernie's civic and ceremonial
flags also remain separate.

A reviewed match retains the primary stable ID, makes the alternate ID a working
alias, keeps source records and dates, and retains the original illustration as
a reference. A verified complete SVG becomes preferred artwork when the primary
record held only a raster. Neither the source event nor the original evidence is
discarded by this choice.

### Dates describe their evidence

Use **Granted**, **Confirmed**, **Registered**, **Published**, **First raised** or
**Seen** according to what the source actually establishes. Heraldic grants,
later confirmations, publication dates, upload dates and photographed sightings
do not establish adoption. An **Adopted** claim requires a cited record that
explicitly records adoption on an exact day, following the root
[`AGENTS.md`](../../AGENTS.md) date discipline. Preserve an unresolved year or
range as a qualified date note; do not infer an adoption date from it.

## Adding or improving a flag

1. Establish the flag and the particular design with a primary record or a
   clearly attributed depiction. Record the organization, historical treatment,
   evidence level, source URL and page or object locator. Look for a matching
   existing flag and component before introducing another accession.
2. Prefer verified native source geometry. Check the actual symbol, lettering,
   layout and colourway against the flag reference. Inspect SVGs for embedded
   raster content and active or external content. Preserve original files and
   record any conversion or removal of unused content with input/output hashes.
3. If a complete vector is unavailable, retain the best documented raster.
   Record useful native pieces separately with their own provenance. List the
   missing elements in the flag's reconstruction notes. A completed reconstruction
   needs a reference, a reproducible method and an explicit reconstruction label.
4. Update the relevant accession data and receipts. For generated existing
   records or pieces, edit `scripts/build-existing-flags.py`; for the SFU native
   charge extraction, edit `scripts/build-reconstructed-flags.py`. Add source
   evidence to the corresponding research note rather than hand-editing generated
   output alone.
5. Propose a match only after comparing complete designs and their source
   records. Add the primary and alternate IDs and the specific reason to
   `src/flags/data/matches.json`. Keep a comparison or equivalent documented
   basis. Similar names, shared charges and successive grants are not sufficient
   on their own.
6. Rebuild the generated files, run the checks below, and review the resulting
   card, detail, references, component links and downloads in the interface.
   Preserve source colours; improve contrast with the preview background.

Further acquisition notes are in [existing artwork](existing-artwork.md),
[imported sources](IMPORTED.md) and [tourism](tourism.md). Their JSON receipts
record source URLs, credits, terms, retained file hashes and conversion methods.

## Rebuild and validate

Run these commands from the repository root. Python checks use the standard
library and the retained files; they do not refetch source websites.

```bash
# Rebuild source-derived artwork and records in dependency order.
python3 scripts/build-reconstructed-flags.py
python3 scripts/build-existing-flags.py
# Optional when editing the 75 drawings. See artwork/flags/README.md for dependencies.
python3 artwork/flags/flags.py
npm run build:flags

# Check the frozen source imports and all generated output without rewriting it.
python3 scripts/import-flag-sources.py --check
python3 scripts/build-reconstructed-flags.py --check
python3 scripts/build-existing-flags.py --check
npm run check:flags
```

`npm run check:flags` verifies generated assets and catalogue output, runs the
flag catalogue and URL-state unit tests, renders the collection and detail
routes through Vite SSR under `/PofBC/`, and exercises the actual JSON and ZIP
export functions. The download check verifies artwork bytes, attribution,
selected records, component bundles and failure handling. It mocks the local
HTTP/file-save boundary, so it does not test a browser's save dialog.

The [Flags CI workflow](../../.github/workflows/flags.yml) runs the three Python
checks and `npm run check:flags` on a scoped checkout. It fetches only the pinned
`vendor/json-url` submodule required by `npm ci`; it does not deploy the site.
The checks require Node 22 and Python 3.12 in CI. A missing imported source can
be recovered deliberately with `python3 scripts/import-flag-sources.py --restore-missing`;
see [recovery details](IMPORTED.md#verification-and-recovery) for the hash gate and
conversion requirements.

## Browsing and shared artwork

The reviewed groups in `src/flags/relationships.js` list their cover first. Filtering
runs before grouping, so searching for Pride opens the matching design with the
community flag still accessible. The cover does not assert a date of use.
Only the source-matching process combines records.

Eighty-six designs link to logo collections. Links to individual marks indicate
a more specific match. Quesnel and the two Spirit of BC designs reuse pin paths.
Prince Rupert borrows its arch and lettering from two city SVGs. Its fire department
patch shares the municipal subject and keeps its own lettering. Rebuild
`src/flags/backlinks.json` with `npm run build:flags` after changing the links.
The bindings in `src/pins/objectLinks.js` connect photographed objects in both directions.

Browser checks on the production build covered desktop and mobile layouts, variant
navigation, search history, cross-collection links and downloaded ZIP contents.

## Downloads and stable links

Each flag offers an individual drawing and the original reference when available.
The gallery offers a ZIP of the selected designs with attribution and a JSON catalogue.
The static `flags/catalogue.json` includes all 20 reusable pieces. Existing bookmarks
to [source artwork](https://projects.ahmadjalil.com/PofBC/?view=flags&flag-tab=pieces)
still open the component index and its separate ZIP.

Links use `?view=flags&flag=<id>` for a flag and
`?view=flags&flag-component=<id>` for a piece. For example, the
[SFU banner](https://projects.ahmadjalil.com/PofBC/?view=flags&flag=cha-1393-flag-2)
and its [native strawberry flower](https://projects.ahmadjalil.com/PofBC/?view=flags&flag-component=piece-sfu-strawberry-flower)
have separate detail pages. The URL stores category and text filters and continues
to accept older format filters. Reviewed alternate IDs continue to resolve to the retained
record.
