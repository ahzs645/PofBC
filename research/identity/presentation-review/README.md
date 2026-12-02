# PofBC presentation and logo review

[Gallery vector defaults and the 20 designs reviewed](vector-defaults.md)

Snapshot of checkout `7399fde1`. The counts and interface measurements below describe that revision. Current main includes an expanded catalogue, gallery search, category filters, and separate browsing modes.

The Logos page works well when someone recognizes a mark by sight. Finding a specific organization, comparing its designs, and choosing the best download take more work. The biggest improvement would be to let people search the shelf and open one entry per design, with its versions and source sightings together.

## Where to start

| Priority | Finding | Suggested change |
|---|---|---|
| 1 | Two Capital Health Region files from 2000 show vertically flipped lettering in the colour and greyscale embedded images. Both point directly at the recovered file for display. | Give each a vertically flipped preview. Check it against the report page, use it on the tile and detail page, and keep the original download with a short orientation note. |
| 2 | The gallery landing page rendered 76 collection cards, 341 buttons and zero input fields. At 390 pixels wide, the one-off marks heading began about 24,600 pixels down the page. Only two complete cards fit in the first 900 pixels. | Put an organization or program search above the grid, indexed by earlier names too. Add direct links to public bodies, provincial programs and the collecting inventory. Use a compact results list after someone types. Preserve the illustrated grid for browsing. |
| 3 | The collecting inventory repeats organizations already on the shelves. It also serves a distinct purpose by naming bodies with missing artwork. | Give the inventory its own linked view or disclosure with collected and still sought filters. Keep collection and government-history links on each row. |
| 4 | File counts mix editions, colourways, layouts and research evidence. A visitor cannot tell how many visibly different designs an organization used from its file count. | Start with a representative design. Show layout and colour choices beside it, and put dated sources and original downloads in a specimen list underneath. Retain each specimen’s direct link. |
| 5 | A collected mark detail renders the asset’s fidelity note under Artwork, and the shared About this mark section draws on that same note. Collection cards give prime space to generic “Mixed provenance” chips. | Explain the specific provenance alongside each download once. On the shelf, emphasize the organization, period and design count. In detail, distinguish published vector, archival raster, and reconstruction in the action labels. |

## Which apparent duplicates to group

All 181 registered body and program files passed their recorded SHA-256 check. Each hash was unique. The following are visual relationships that file hashing alone misses.

| Family | What the visitor sees | How to present it |
|---|---|---|
| Innovate BC | Two nearly identical teal-and-black wordmarks at 154 × 22 and 1067 × 152, plus a stacked version with the icon. | One horizontal design with the larger kit artwork first. Keep the small web file as a second source. Give the stacked lockup its own layout choice. |
| BC Development Corporation | A scan of the 1985 mark and a wider clipping showing the same mark with surrounding text. | Use the crop for the design tile and offer “View in the original clipping” on its detail page. |
| Vancouver/Richmond Health Board | Five specimens repeat the apple, name and tagline across colour and monochrome publications. The two colour images measure 237 × 63 and 1200 × 320. | Lead with the larger colour specimen. Offer colour and monochrome views and retain all five citations with dates. Verify lettering alignment before sharing a single redraw. |
| Interior Health | Blue and white horizontal artwork, a stacked version, the symbol alone, and a dated letterhead sit alongside a recovered horizontal vector. | Use the vector for the matching horizontal design. Give symbol, stacked and historical letterhead their own labels. |
| StrongerBC | Eight source vectors encode two lockups, colour versus solid, and positive versus reversed use. | Offer three controls within the relevant timeline entry. Map each combination to the corresponding source download. |
| Forest Service | An emblem can appear as an internal mark, on a poster and on an embroidered object. | Keep the objects browsable in their own collections. Extend the existing internal-logo-to-poster links so each object leads back to the design and its history. |

## Raster-to-vector work

The register contains 83 vector entries (77 SVG and six EPS), 97 ordinary raster images and one hybrid SVG containing bitmap artwork. The [catalogue worksheet](catalogue.csv) records all 181 files, pixel dimensions where applicable, source links, suggested treatment and related vectors held for the same owner. A related vector is a comparison lead. Check the wording, layout, period and colourway before reusing it.

Two standalone review drawings show what can be recovered from the available scans. The Petroleum symbol uses a compound Bézier path. The Transit symbol uses two polygons. Both preserve transparent backgrounds. At the source dimensions, the intersection divided by the union of dark pixels was 97.7% and 97.2% respectively, using a grayscale threshold of 128 on white. This checks silhouette agreement with the print. The original master geometry and inks remain unknown.

[Side-by-side comparison](comparison.png) · [BC Petroleum reconstruction](bc-petroleum-1992-reconstruction.svg) · [Urban Transit reconstruction](urban-transit-1980-reconstruction.svg)

For the next pass, the Fraser Valley rosette is a promising geometric emblem, though its 78 × 78 JPEG makes an independent source valuable for checking petal proportions. The 1979 green BCRIC brochure wordmark offers a stronger lettering reference than the small certificate heading. For Sunshine Coast, keep the photographic website banner as an intact source. For North Okanagan, the catalogue already holds a vector emblem and a hybrid lockup. Treat its lettering as a separate recovery problem.

## Beyond the Logos page

| Views | Presentation opportunity |
|---|---|
| Generator, Logos, Internal Logos | These are three routes into identity work. Add a Forests family result to logo search with links to the internal collection and relevant generator. The current Logos menu description names a few examples and omits the extensive health collections. |
| Posters, Signs | Organization and series labels provide context. On mobile, give the initial object selection a clear action and make the link back to the mark visible from object detail. |
| Patches, Badges, Licence Plates | Their search and organization or family controls offer a pattern the Logos shelf can reuse. Keep object counts qualified by type so a badge count cannot be mistaken for a count of distinct designs. |
| Visual Guides, Stationery | Connect a reconstructed stationery item to its specific manual page wherever the design is documented. This makes the specification accessible from the example. |
| Government, Health Maps, Salaries | Keep specialist controls in their own views. When linking to Logos, carry the selected organization and preserve historical names. Organization dates, boundary years and reporting periods have distinct meanings. |

## Coverage

Reviewed the PofBC checkout as the main site. Opened all 13 top-level views in Chromium at desktop and phone widths (1440 and 390 pixels), inspected the gallery layout and rendering code, checked every collected body/program asset against its registered hash, and compared raster thumbnails. The local build used its bundled Heros font fallback. The route checks cover landing states. Nested tools, exports, other browsers and the sibling applications were outside the interaction sweep. Custom generator recipes and supplied mark collections are outside the 181-file register. The drawings are review samples stored alongside this report.
