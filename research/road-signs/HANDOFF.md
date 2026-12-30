# B.C. road signs checkpoint

30 December 2026 · Branch `codex/road-sign-vectors-history` · Base `3eb865421694cfa7143f62dc3428938478b52c24`

Work is in PofBC, the repository behind the supplied links. PGMaps is unchanged. This is a local checkpoint. No changes have been pushed or deployed.

## Coverage

| Collection | Source paths | Reconstructed | Earlier tracings pending | Total |
| --- | ---: | ---: | ---: | ---: |
| Current ministry catalogue | 351 | 1,312 | 214 | 1,877 |
| Timeline | 882 | 22 | 31 | 935 |
| Total | 1,233 | 1,334 | 245 | 2,812 |

These are counts of records. Different editions can show the same design. The figures include previous work, and apply to the 13 current ministry sections and historical signs. The separate street-name collection was outside this pass. The SVG package covers the 2,567 records using original paths or reconstructed geometry. It excludes all 245 pending records. Its index includes the source URL for each drawing.

**Circle Route** has all 45 designs. The badge `CR-001` and Hot Springs left tab `CR-001-TaL` are separate SVGs. The arch, sunrise, mountain silhouette, tab alphabet, arrows and province lettering are assembled as vectors in `src/road-signs/drawings/circle.js` and `condensed.js`. The order list on PDF pages 3–5 distinguishes 90 order numbers. See [Circle Route Signs](https://www2.gov.bc.ca/assets/gov/driving-and-transportation/transportation-infrastructure/engineering-standards-and-guidelines/traffic-engineering-and-safety/traffic-engineering/traffic-signs-and-pavement-markings/standard-traffic-signs/supplemental-traffic-signs/circle_route_signs.pdf#page=3). Larger orders resolve to the corresponding design. The export contains one default example per design.

## Research and search

The timeline grew from 21 to 149 dated entries and from 65 to 935 illustrations. It includes 202 [ministry update notices](https://www2.gov.bc.ca/gov/content/transportation/transportation-infrastructure/engineering-standards-guidelines/traffic-engineering-safety/traffic-signs-markings/updates) across 124 dates and 297 rows from the sign number appendix. Searches include sign names, historical and modern numbers, order codes, dates and source titles. Dates distinguish printed examples from decisions and effective dates.

The December 2001 policy describes Circle Tour signs. The January 2010 field guide shows the route badge and Hot Springs series. The June 2021 sheets identify individual tabs. These documents do not establish the first installation date. Both Coast Discovery and Discovery Coast are searchable because the update and sheet use different word orders.

Source links, hashes and PDF page coordinates live in `plate-sources.json` and `plates-*.json` here. The archive extractor in `scripts/road-signs/archive.py` retains native paths from 1999, 2000, 2004 and 2016. Three ICBC figures use reconstructed lamps. The 2000 R-58 wording comes from its adjacent heading because the plate has missing letters. The 1994 towing sign uses its dimensioned drawing. Each is identified as a reconstruction.

## Checks completed

- All 20 tests in `node --test src/road-signs/roadSigns.test.js` passed, including timeline references, both requested IDs and Circle Route size aliases.
- All 11 `npm run check:views` server render checks passed.
- Rendered all 1,877 current default examples with Resvg. No render errors. All 935 historical records resolve to timeline dates and all linked comparisons resolve.
- Parsed each packaged SVG as XML and checked both ZIP archives. The packages contain no embedded images or scripts.

## Remaining work

1. [Pending redraws](pending-redraws.csv) lists each ID, name and reference. Finish 85 Information and 129 Service & Attraction signs, then the eight Games and 23 retired signs. The two current sections still load their earlier tracings only for these outstanding records. The historical ones remain in `history/games.json` and `history/retired.json`.
2. Review the newer regulatory drawings and all editable examples visually at large size. Confirm fine lettering, arrows, agency marks and signs with different order proportions. The reconstruction files are reference illustrations. Check the original specifications for fabrication or traffic control.
3. Complete the full comparison run with `CHROMIUM=/usr/bin/chromium node scripts/road-signs/audit.mjs` from PofBC after preparing the catalogue crops. The stored overlap files and scores are still the baseline. The viewer hides scores when the artwork method changed. Partial audit images were kept outside the project. Recheck the historical comparisons, source credits, static report, export labels and test expectations before release.
4. Run the complete project tests and production build, then check the timeline, both requested links, search and downloads in light and dark themes on desktop and mobile. These browser and release checks are outstanding. Further leads include the ministry’s Adopt a Highway, visitor centre and farmers’ market publications.
