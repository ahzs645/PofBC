# Bodies added from the missing-organizations audit (29 November 2026)

These are the priority-1 rows of `../missing-orgs-2026-11-29/triage-50plus.csv`: bodies the
Legislative Library catalogues with 50 or more items that had no gallery subject. Each is now a gallery
subject (`src/gallery/missingOrgsBatch.js`) with the best documented artwork found.

- `records.json` holds each body (subject fields, sources, relations) and each file's provenance.
- `build_register.py` writes `source-register.json` from it, hashing and checking every file:
  - A file called vector must have no embedded image, no text element and no outside reference.
  - Anything else must say it is not vector.
- `scripts/build-collected-marks.mjs` reads the register as a package. Packages may now carry files that declare themselves raster or bitmap-containing; every other file is still verified as pure vector.
- Every date is a sighting. No body had an adoption record with an exact day.

| Body | Subject id | Artwork | Dark page |
|---|---|---|---|
| BC Human Rights Tribunal | `bc-human-rights-tribunal` (graph) | Stacked and one-line lockups, the Tribunal's own PNGs. Raster only: every PDF checked places the logo as an image | Raster, on its plate |
| Independent Investigations Office | `sub-independent-investigations-office` (graph) | Vector from the 2025/26 annual report cover | Published white vector (2012/13 report) |
| Public Guardian and Trustee | `sub-public-guardian-and-trustee` (graph) | The site's inline SVG, as served; the navy 2023/24 report colourway | Published white vector (2024/25 report) |
| Labour Relations Board | `labour-relations-board` (graph) | The full lockup, a PNG; the symbol alone, the site's SVG (a separate design, not a vector of the lockup) | Symbol redrawn; lockup on its plate |
| Seniors Advocate | `sub-office-of-the-seniors-advocate` (graph) | Vector from the 2018/19 annual report | Published white vector (2025/26 cover) |
| Registrar of Lobbyists | `registrar-of-lobbyists` (no node; related to the OIPC) | The site's `ORL-logo-color.svg` and its high-contrast grey copy | Redrawn |
| BC Milk Marketing Board | `sub-bc-milk-marketing-board` (graph, added) | Current wordmark, vector (2024/25 report); cow-and-silos roundel, a 1997 image | Navy lightened (`dark-palette`) |
| BC Vital Statistics Agency | `sub-bc-vital-statistics-agency` (graph, added) | Script mark: the 2003 cover's white vector, with the 1998 black raster as a version. Separately, the BC signature lockup (2013), which contains the signature's sun bitmaps | Its own white mark |
| LiveSmart BC | `sub-livesmart-bc` (graph, added) | Two wordmarks, both vector: LiveSmart BC (2009) and LiveSmartBC.ca (2011) | Navy lightened (`dark-palette`) |
| ActNow BC | `sub-actnow-bc` (graph, added) | Wordmark and its published reverse, both vector (2008); the lockup beside the BC signature, which contains bitmaps | Published reverse |
| Citizens' Assembly on Electoral Reform | `citizens-assembly-on-electoral-reform` (graph, added) | Vector from the December 2004 Technical Report | Indigo lightened (`dark-palette`) |
| Emergency Management BC | `sub-emergency-management-bc` (graph, added; the Provincial Emergency Program's umbrella from 2006) | The colour BC-signature lockup (2012), which contains bitmaps | Published one-colour gold vector (2015) |
| Perinatal Services BC | `sub-perinatal-services-bc` (graph) | Vector with the PHSA line, from the October 2019 cannabis practice resource | Published reverse, vector |
| Conservation Officer Service | `sub-conservation-officer-service` (graph) | None yet (see below) | |
| BC Forest Service | `sub-bc-forest-service` (graph, added) | Three images: the evergreen emblem (Publication B. 43, 1973), its government lockup (1971–79 leaflet), and the tree oval (2002) | On their plates |

The bcIMC part of the same sweep is in `src/gallery/archivalReportArtwork.js`:

- **Pure-vector copies of the boxed-initials design:**
  - The 1999/2000 cover, with the name, added as a version of the held 2003/04 lockup.
  - The 2002/03 covers, the mark alone, added as its own design.
- **Every report from 2006/07 to 2013/14** draws the later globe as small images, so no vector of that design was found.

## Decisions

- **Graph ids:** every body uses its government-graph id; the seven that had no node were added to the graph the same day. The Registrar of Lobbyists has no node: it is an office of the Information and Privacy Commissioner.
- **Conservation Officer Service:** its own Bear Smart Communities brochure draws the badge as pure vector (Legislative Library handle 238619, page 1, region [50, 28, 190, 198]), but as 21,877 paths, or 7.4 MB. Gallery cards draw an SVG directly, so the file was not added. The Canadian Heraldic Authority's painting of the badge is in the Arms view.
- **Duplicate dropped:** the IIO's white site PNG, the same colourway as the white vector.
- **The Forest Service is current:** the Ministry of Forests and Range Act still directs the minister to continue a forest service, so its graph node has no end.

## Open items

- **Government graph:** done 29 November 2026. The six ministry units and programs are in `research/history/sub-divisions.json` and `sub-agencies-researched.json`, and the Citizens' Assembly is in `research/history/bodies-missing-orgs-2026-11-29.json`, each with sourced dates. Their gallery bodies now carry the graph ids (`sub-…`).
- **Still open in the graph:** ActNow BC's end (last seen February 2012), EMBC's day in 2006, the Milk Marketing Board's day in 1989, and when the Vital Statistics "Division" name began.
- **Conservation Officer Service:** a decision on the 7.4 MB badge. Options are to ship it with a raster card preview, or to find a lighter official file.
- **Rasters only:** the Human Rights Tribunal's and Labour Relations Board's master files.
- **Earlier designs not yet checked:** the Seniors Advocate (2014 report, handle 87468) and the Registrar of Lobbyists (2010 report, handle 66287). The Public Guardian's wordmark first appears between the 2019/20 and 2020/21 reports.
- **Further leads:** listed in `records.json` and in the register.
