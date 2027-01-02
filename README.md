# Province of British Columbia — logo generator

A Vite app that builds the Province's lockups — five identities' worth, from the
historic arms and the crest era to the marks in use today — for any ministry, in any colourway, and exports them as SVG, PDF, PNG,
WebP or JPEG. The rendering core underneath it is plain JavaScript with no framework dependency, so
it can be reused from another app, a build script or a server.

```
git clone --recurse-submodules <this repo>
npm install
npm run dev
```

Already cloned without `--recurse-submodules`? `git submodule update --init --recursive`.

Without a licensed Helvetica (macOS ships one; elsewhere set `FONT_SOURCE`), the font step builds
from TeX Gyre Heros instead (`src/fonts/stand-in`): a free clone with Helvetica's widths, so layout,
outlined exports and PDFs all work, with slightly different letterforms. Builds with `CI` or
`FONT_REQUIRED` set still require Helvetica. `npm run shots:salaries` screenshots the salary
pages at phone and desktop widths and counts their words (needs Playwright with Chromium).

## Laws

Choose **Laws** or open `?view=laws`. Explore 12 illustrated topics, search 3,334 laws and historical entries, or see which ministry looks after an Act. Try **BC Parks plates** to follow the money or **Driving on the right** to compare two traffic districts in 1920. The [reader guide](docs/laws.md) covers search, examples and dates.

## Courts and tribunals

The **Courts & Tribunals** view (`?view=courts`) maps court, tribunal and administrative review
routes. Its initial catalogue has 30 bodies, 53 conditional routes and 28 explicit examples,
supported by 56 primary sources checked on 11 December 2026. Choose a case type, select a body or
connection, read its conditions and evidence, or switch to the route list. BC, federal and combined
scopes, abbreviation search, shareable selections and JSON export use the same catalogue.

This is a route graph, so different case types can take different paths. Small-claims appeals
do not inherit an onward BC Court of Appeal connection; current CRT challenges use judicial review;
some criminal and tribunal appeals bypass BC Supreme Court. Twenty existing Government records
link to the new view and back. Diagram position describes review context, not executive control.

Run `npm run check:courts` for the data, route, URL, cross-link and rendered-view checks. See
[Courts and tribunals: coverage and maintenance](docs/courts-and-tribunals.md) for the source policy,
scope, example links and extension instructions. The dedicated view loads on demand.

## School district histories and logos

The **School Districts** view (`?view=school-districts`) connects all 60 current B.C. districts
to their original logos, sourced histories, documented predecessors and existing salary records.
Open a district directly with `?view=school-districts&district=school-district-57`.
The collection includes 31 immediate predecessors of the 1996 amalgamations, clickable succession
links, 171 artwork files and the separate source evidence behind dates and identity changes.

The [district catalogue](research/education/school-districts/CATALOGUE.md) shows every current
district and its collected logo. The [research notes](research/education/school-districts/README.md)
distinguish legal creation, district-reported dates, earlier institutional origins and unresolved
claims. The current district roster is complete; the earlier district and logo histories remain
open to further documented additions.

Rebuild offline with `npm run build:school-districts`; run `npm run check:school-districts` to
check source dates, predecessor identities, original asset hashes, salary links and rendered pages.
The same catalogue supplies the Logos register and Government’s related-bodies directory.

## First Nations and their logos

The **First Nations** view (`?view=first-nations`) lists the First Nations in British Columbia, with
the Haida and Nisg̱a'a national governments: 210 records, 165 of them with a logo from the Nation's
own site (178 files). Open one with `?view=first-nations&nation=haisla`. Each page gives the Nation's
name as it writes it, its other listed names, its languages, any modern treaty, any published
acknowledgement wording and the sources. Language, tribal council and logo filters narrow the
directory, and Cmd+K finds any Nation, with or without accents and glottal stops.

The names, languages, websites and acknowledgement wording are a pinned copy of the registry in
[bcdatamapper](https://github.com/ahzs645/bcdatamapper/tree/main/datascrapers/manual), which
[PGMaps](https://pgmaps.ahmadjalil.com/dev/acknowledgement) reads too: correct them there, then run
`npm run sync:first-nations`. **Each logo belongs to the Nation that
published it; ask the Nation before using it.** Logos are shown as published and never recoloured for
the dark page, and nothing here interprets what a crest means. The
[catalogue](research/first-nations/CATALOGUE.md) lists every record, and the
[research notes](research/first-nations/README.md) explain the sources, the rules and the 45 Nations
whose logo is not held. Rebuild with `npm run build:first-nations`; check with
`npm run check:first-nations`.

## Fire departments and their logos

The **Fire Departments** view (`?view=fire-departments`) lists every fire department in B.C.,
built from the 583 fire halls in the Province's First Responders data and grouped into
379 departments. Open one with `?view=fire-departments&fire=kamloops-fire-rescue`. Each page
gives the department's operator, its halls, the emblems collected from the department or its
operator, and the sources. Search, region and emblem filters narrow the directory, and Cmd+K
finds any department. 190 departments have an emblem (205 files). The rest record
what was checked: an operator's logo only, nothing found, or a site that refused automated
requests.

The [emblem studio](public/fire-departments/bc-fire-emblems-studio.html) compares all 205
published emblems with editable SVG reconstructions. Open it from the directory or choose
**Edit in emblem studio** on a specific crest, patch, badge or wordmark. A published vector
opens first when available. For raster artwork the reconstruction opens first, with
**Published** alongside it. Both files remain available to download. The studio runs offline
and can export a drawing as SVG or its parameters as JSON.

The [source package](artwork/bc-fire-emblems/README.md) contains the drawing engine, lettering,
fitted designs, correction history and comparison tools. To rebuild the studio, SVGs, ZIP,
specifications, display copies and catalogue, run `npm ci --prefix artwork/bc-fire-emblems`
once, then `npm run build:fire-emblems`. The ordinary site build serves the checked-in files.

The [catalogue](research/fire/departments/CATALOGUE.md) lists every department by region. The
[research notes](research/fire/departments/README.md) explain the roster, the corrections, the
first-party and byte-exact rules for emblems, and how emblems were lifted out of published PDFs.
Dates on emblems are sightings, not adoptions. Rebuild with `npm run build:fire-departments`;
run `npm run check:fire-departments` to check that the previews and data are current and that
every page renders.

## Political parties

The **Political Parties** view (`?view=parties`) shows B.C.'s provincial parties through the marks
they used: nine lineages (BC Liberal → BC United, CCF → BC NDP, Social Credit, the Conservatives,
the Greens and others) as strips of designs, oldest first, and a page per party
(`?view=parties&party=bc-ndp`) with its designs and their colourway/format files, organizational
history (formations, registered-name changes, deregistrations), open gaps and numbered sources.
All 27 parties and historical labels are listed, including the 15 with no recovered artwork. In
Government, the premiers' parties and the 2026 standings link to their party pages.

The research package (22 November 2026) is filed whole in
[`research/parties/bc-political-party-logos-2026-11-22`](research/parties/bc-political-party-logos-2026-11-22/README.md):
its data, notes, PDF catalogue and contact sheet. Its 69 original files (66 artwork records and 3
cropped PDF companions) and 66 display previews are served from `public/parties/assets/` and
`public/parties/previews/`. Rebuild with `npm run build:parties`. Run `npm run check:parties` to
check that the generated data is current, every file is served, designs are in order, and the
directory and all 27 party pages render.

## Flags

The **Flags** view (`?view=flags`) groups 106 designs into 95 collections. Each design has a
standalone SVG. Choose a thumbnail on a flag page to switch designs, or follow a link to
the relevant logo, coat of arms, pin or patch. Each design keeps its own address, evidence,
artwork credits and original reference. Open `?view=flags&flag=bc-ferries-geometric-dogwood`
to compare the two BC Ferries flags.

The ZIP includes the selected SVGs with a catalogue and attribution. Individual components
appear under **Related artwork** on the flags that use them. Existing
`?view=flags&flag-tab=pieces` links still open the 20 source components. See the
[flags research and contribution guide](research/flags/README.md) for coverage,
matching rules and verification. Run `npm run build:flags` to regenerate the catalogue
and reverse links, then `npm run check:flags` to validate the data, routes and exports.

## Salary data and coverage

The [consolidated recovery and preservation checks](research/salaries/consolidation-2026-11-06.md) keep original salary evidence and reviewed name decisions intact while adding official elected, Assembly staff and police records. The Workforce view also provides all 30 archived official Workforce Profile CSV tables, separately from employee payment records.

The Employers view (`?view=salaries&browse=employers`) compares the latest official annual
employee disclosures in the selected periods and sector. Cards and sortable tables include
median and average remuneration (in whole dollars), the share paid $100,000 or more, the
**typical raise** (the median change for names on both of two consecutive comparable lists) and
the change in published employee records. The $75,000 threshold has not moved since 2002, so the
record count grows as pay rises; the typical raise is the headline measure. These
organization-level figures combine different roles; the counts are not employee headcount.
Council, board, executive-only, compiled and incomplete schedules are excluded from these
comparisons; latest reporting periods and thresholds remain visible. Rankings require at least ten
records (fifty names on both lists for raises) and leave out employers whose latest disclosure ends
more than about 18 months before the newest in the selection.

Person pages and employer trends can show amounts in the latest year's dollars, using the B.C.
consumer price index from Statistics Canada ([source and method](research/salaries/cpi/README.md)).

Employer pages download the chosen year's records, or every year, as CSV, and rank any amount among
the year's records. Person pages flag a payment that more than doubled or halved from the year
before. **About** (`?view=salaries&browse=about`) explains the sources and their limits, privacy, and
how to report a correction. The [coverage roadmap](research/salaries/coverage-roadmap-2026-11-09.md)
lists the remaining gaps and where their sources are.
The small `public/salaries/employer-stats.json.gzip` companion is rebuilt from existing employer
exports by `npm run build:employer-stats` (also part of `build:salaries`) and checked for freshness
by the salary tests. Existing salary records and indexes are unchanged by that companion build.

The **Workforce** tab (`?view=salaries&browse=workforce`) adds the official
PSA-2024-42006 aggregate series for all B.C. Public Service employees and the
Victoria-office subset, covering source year labels 2017–2024. Exact **Average
HeadCount** and **Average Salary** labels, PDF page links and calculation limitations
stay with the figures. Download the source-qualified CSV or JSON. These aggregates
remain separate from named payment records and the existing Public Accounts FTE
series; see the [workforce source notes](research/salaries/workforce/README.md).

The [OpenCompensation comparison](research/salaries/opencompensation/README.md)
reconciles its saved, filtered B.C. employer directory against every published
PofBC employer export and the immutable original compilation. It identifies
historical name aliases, official/compiled overlap and compensation figures that
can be reproduced only when expenses are added to remuneration. Run
`npm run audit:opencompensation` to regenerate the evidence and
`npm run check:opencompensation` to check it. Matching aggregate statistics do not
establish individual-record parity or complete workforce coverage.

The salary search (`?view=salaries`) combines verified official remuneration schedules with
explicitly labelled, retained compiled disclosures. Reporting periods, source links, disclosure
scope and remaining gaps are attached to the records. The original three compiled editions are
not a complete annual history or a workforce census.

The [salary audit and source recovery report](research/salaries/README.md) explains the corrected
Hydro-group and public-service years, duplicated records, earlier history, remaining source work,
and the limits of name matching. The [employer coverage inventory](research/salaries/coverage-inventory.md)
lists every employer; [the source inventory](research/salaries/source-inventory.md) distinguishes
accepted reports from located sources awaiting extraction or review. Current record totals and
official-source coverage are reported in the generated inventories. The
[23 October follow-up](research/salaries/interface-review-2026-10-23.md) adds Fraser Health history,
eight BCIT schedules, four BC Transit schedules and salary-interface corrections.

The **Council pay** tab (`?view=salaries&browse=council`) adds CBC's complete 2021 municipal
survey, a verified subset of its 2019 survey, official historical office rates and Vancouver's
named council-payment schedules. Office survey figures, annual base rates and actual named
payments retain distinct definitions, source links and year filters. Download either the filtered
rows or the full CSV/JSON. The [council-pay source report](research/salaries/council-pay-history-2026-11-04/README.md)
documents exact coverage, conflicts, the held 1996 Vancouver report and remaining historical work.
The [time-series extension](research/salaries/council-pay-history-2026-11-04/timeseries-expansion.md)
adds 2004–2019 Vancouver payments, fills its 2016–2018 rate gap, and extends 18 other municipal histories.
This companion preserves existing salary records and name links. Rebuild it alone with
`npm run build:council-pay` and verify it with `npm run check:council-pay`; the regular salary
build and check commands include it too.

Rebuild all salary views offline with `npm run build:salaries`, then reconcile their rows and
refresh the inventory with `npm run check:salaries`. The accepted normalized schedules, source
hashes and immutable compiled baseline are committed under `research/salaries/`; the original
external CSV directory is no longer required for the default build. Run `npm run preview:salaries`
for a salary-only development preview without the separate licensed artwork/font build. Use
`npm run preview:salaries -- --build` to verify its production bundle.

The [repeatable external coverage comparison](research/salaries/sunshine-lists/README.md)
imports saved or authorized Sunshine Lists snapshots and reconciles them with every published
employer file: run `npm run audit:sunshine`. It produces an employer inventory and source-processing
queue, keeping official records, compiled edition labels, reporting periods and disclosure scopes
distinct. The committed reference contains three employer summaries and explicitly does not
establish complete Sunshine Lists directory or annual coverage. The GitHub **Compare salary
coverage with a saved reference** workflow reruns it on demand and checks report freshness on PRs.
The accompanying [North Island College history](research/salaries/north-island-history/README.md)
adds five original employee schedules with source controls and a documented replacement review.

---

## Five identities

**Departmental Logos** is a separate view in the title menu (`?view=internal`). It
opens on Forests and the Department of Travel Industry. Travel Industry opens its
map-and-dogwood specimen from the department’s undated book *This is British Columbia*
(about 1970). Its former link under “On the BC mark” opens the departmental page.
Selecting Forests shows the Forest Service's
**evergreen emblem** — the white map of the province with a dark evergreen on a
rounded green badge, its mark before about 1973 (a working date, not yet
confirmed by a source) — and Forest Oval's three main
ovals: Forests, the long ministry name, and Forest Service, with historical
comments and sources beneath each logo. The emblem is a plain vector drawing
rather than a Forest Oval recipe; it opens its colourways (its reconstructed
green, and the two greens sampled from the posters it is printed on) and links
to those posters at their emblem (`&internal-logo=forest-service-emblem`).
A **Forest Service, yellow-sky oval** (`&internal-logo=forest-service-yellow-sky`), redrawn from two
photographs, opens in the two colourways they show: green around a yellow sky, and cream. A further oval, **Forest Service, green and gold** (`&internal-logo=forest-service-green-gold`), is
likewise a supplied drawing: FOREST SERVICE and BRITISH COLUMBIA in gold on a dark green oval around
a lone evergreen, mountains and a lake. Its adoption date is unverified; it opens in full colour and
two generated colourways. The oldest design, an engraved **Forest Service, Lands Department** seal
(`&internal-logo=forest-service-lands-department`), opens the family: its wording places it in the
Department of Lands years (1912–1945), and the view says why that is not yet a date. It is shown from a
lighter copy of its 5.6 MB master. Drawn designs are fetched when first shown, and recoloured by mapping their own colours to new ones
(`src/internal/forestLogos.js`), and their source packages are in [`artwork/internal/`](artwork/internal). Each oval opens its colour and service
variants: full colour, black and white, generated green and reversed colourways,
and the related Wildfire presets. Forest Service also includes black
and gold, navy and gold, and the Airtanker package with the shared tree crest.
Display recolours are labelled
separately from reference variants. The family has a direct link at
`?view=internal&internal=forests`; add `&internal-logo=forest-service` to open a
design's variants. Known sightings and related uses are kept
separate from unverified adoption dates. The artwork and
lettering engine are bundled locally from a pinned Forest Oval revision; see
[`vendor/forestoval/README.md`](vendor/forestoval/README.md). The badges retain
their reference/reconstruction labels. This view displays the specimens without
the lettering editor or its options.

An **Identity** switch at the top of the controls chooses between them. They have almost nothing in
common, so most of the panel changes with it.

| | Crest | Flag | Arms | Historic | Current |
|---|---|---|---|---|---|
| What it is | The crest lockups, from the supplied artwork | BC beside the waving provincial flag | The coat of arms with the BRITISH COLUMBIA wordmark | Fixed headings from old documents ([below](#historic-document-arms)) | The Province's published ministry marks |
| Wording | Any ministry, any second line, any wrapping | Any, plus an optional province line and a third line | Any, plus a trailing line | Fixed | Any, typeset in the marks' own alphabet |
| Lockups | Four | Three symbols × two placements | Three arrangements × two placements | Four layouts | One per ministry |
| Colour | Anything, mark and type independently | Three flag palettes, plus ink | Anything | Arms and lettering independently | Four official colourways |
| Language | — | — | — | — | English and French |
| How it is made | Drawn from parts on every render | Drawn from parts | Drawn from parts | A traced arms with outlined stand-in lettering | Published mark, typeset wording |

Every era keeps its **own background and ink**, because their palettes have nothing to do with each
other. Switching identity leaves each side as you had it. Sharing them was a bug twice over: the
crest era's forest green showed through the flag's gaps, and the arms' white type once landed on a
white ground.

A **Gallery** button opens the marks the generator does not make, grouped by whose they are. The
first collection is the Province's one-off marks — BC Parks and its like — which follow no pattern
the generator can offer and so have nothing to be loaded into. Each still opens for recolouring, and
each draws itself from the same renderer as everything else, so a card cannot drift from what it
gives you. On a dark page the cards show every mark in its reversal: a mark supplied with a reversed version takes it, and the Crown corporations' other marks (ICBC, BCLC, BC Ferries, WorkSafeBC, BC Transit) have their black and navy inks drawn white, their own colours kept, rather than sitting on a white plate; opened, each is still drawn exactly as supplied. The second is **BC Hydro**, in all three of its identities (below); `src/gallery/collections.js` is where another body's
marks would go, and an entry's `kind` decides what opening it shows.

**Events and Initiatives** include two reconstructed marks with editors in Logos. Open
[B.C. Centenary](artwork/events/bc-centenary-1958/) with `?view=gallery&mark=bc-centenary-1958`
for the black, gold and colour versions, or [British Columbia — Handle with care](artwork/initiatives/handle-with-care/)
with `?view=gallery&mark=bc-handle-with-care` for the stacked and horizontal versions.
The event and campaign pages are at `?view=events&event=bc-centenary-1958` and
`?view=initiatives&initiative=bc-handle-with-care`. Each drawing is built from paths,
including the lettering. The two artwork folders contain
the SVGs and source notes. Run `node scripts/build-gallery-reconstructions.mjs` after editing
the drawing modules to refresh those files.

**Public bodies have timelines.** BC Hydro's page runs through its three identities oldest first,
and so does every other body's: BC Parks from its flag-era badge to today's logo, BC Timber Sales
from its first banner in 2003, and — under each one-off, when it is opened — WorkBC, WelcomeBC,
BC Stats, BC Wildfire Service and the rest, each with the eras its body has had. A rail across the
top steps through them. An era whose mark the gallery does not hold keeps its place as an empty
slot, with where its artwork has been seen; an era in which the body had no mark of its own says
so; and an era the generator draws (the flag logo, today's BC mark) opens there. Every era cites
its sources, and most dates are first seen in a Wayback Machine capture rather than adopted, and
say so. The eras are in `src/gallery/timelines.js`; how they were found, and the artwork still to
obtain, is in [`research/identity/`](research/identity/README.md).

**ICBC** and **BCLC** have collections of their own, from two logo-history research packages
(27 September 2026). ICBC's runs from a 1974 registry emblem through the half-disc lockups of 1989
to the road badge — serif, heavier sans, then rounded since about 2008, in blue and, on icbc.com
today, orange. BCLC's runs from the sun-and-waves lockup to the lowercase `bclc` of August 2008, and
its later purple, coral and yellow palette. **BC Ferries**, from a third package, runs from its
first name, the British Columbia Toll Authority Ferry System (three wordmarks, 1960 to 1964, rebuilt in
substitute lettering, in [`artwork/bc-ferries/toll-authority/`](artwork/bc-ferries/toll-authority)), through
the dogwood flag of the 1960s and the geometric dogwood beside "BC FERRIES" (about 1978) to the wave the
company announced on 2 April 2003, which came in with the company that replaced the Crown corporation. **WorkSafeBC**, from
a fourth, has the 1983 province-and-worker mark and today's black-and-orange wordmark, both rebuilt,
with its documented 1968 design kept as an empty era until a picture of it turns up. **BC Transit**,
from a fifth, has its blue-and-green loop (by 2009), with its earlier flag lockups kept as an empty
era; neither livery change (2007, 2024) is counted as a logo. With it, every body the research
companion listed as missing has a collection, and the "not yet in the gallery" shelf is hidden
until another is found. Their marks are
drawn **exactly as supplied** and are not recoloured: each package file already says whether it is
supplied paths, a declared recolour, or a reconstruction, and the gallery repeats that rather than
blurring it. The SVGs are in [`artwork/icbc/`](artwork/icbc), [`artwork/bclc/`](artwork/bclc),
[`artwork/bc-ferries/`](artwork/bc-ferries), [`artwork/worksafebc/`](artwork/worksafebc) and
[`artwork/bc-transit/`](artwork/bc-transit); `npm run build:crown-marks` packages them into
`src/assets/crownMarks.js`.

**Recreation and Conservation** is the department's collection, from a reconstruction package of
21 November 2026 redrawn from its annual reports: an engraved dogwood oval in 1970; five square
symbols from 1971 to 1973, one for the department and one each for Fish and Wildlife, Provincial
Parks, the Provincial Museum and Commercial Fisheries, each opening in black, the reports' two greens
and white; and the 1973 Fish and Wildlife emblem and Parks dogwood shield. The Parks Branch's spirals
and shield also start **BC Parks'** timeline, and the Provincial Museum's square starts the **Royal BC
Museum's**, whose collection is now a researched one with today's logo and an open era between. The
22 park signs *proposed* in the 1971 report are in the **Signs** view (`?view=signs&sign=proposed-park-symbols`),
each with its own panel, labelled throughout as a proposal. The package's other files (report dividers,
cover blocks, report and handbook lettering, the Provincial Museum's handbook panels) are kept with
the marks in
[`artwork/recreation-conservation/`](artwork/recreation-conservation/README.md), its notes and
construction records in
[`research/identity/recreation-conservation-2026-11-21/`](research/identity/recreation-conservation-2026-11-21/README.md).

Most of the gallery is the **Best Place on Earth years**: WelcomeBC, WorkBC, BC Stats,
Environmental Reporting BC, the BC Public Service's "Where ideas work", Canada's Pacific Gateway,
and the stacked BC mark with its tagline. Each is the BC mark with a shaded sun, a gold divider, and
a name in large Garamond. `scripts/build-one-offs.mjs` lifts them from the published files in
[`artwork/one-offs/`](artwork/one-offs) and labels every shape with its part (sun, rays, mountains,
wordmark, tagline, name, the gold accent), so any part can be recoloured.

**StrongerBC** (2021) is lifted the same way but belongs to a later generation: a flat sun, gold
rays over a light disc, with no shading to sample; a grey divider; and a heavy sans in place of the
Garamond. The build tells the two kinds of sun apart by what the file contains. It finds the divider
by its shape rather than its colour, so a grey one counts.

**BC Wildfire Service** has the same flat sun, but the gold divider and the Garamond are back. It
comes in two arrangements, both published reversed and both lifted as drawn: the name on two lines
("BC Wildfire" over "Service"), from a page where it sits over a photograph, and on one line, from
the cover of the Province's 2025 prescribed-fire report. "On white" gives the BC-blue version of
either. The photograph is in the file as bitmaps; the build ignores any bitmap not clipped to a
shape, so it drops out.

**Environmental Lab BC** is the same generation again — flat sun, gold divider, Garamond — in
Environmental Reporting BC's two-line arrangement. The build reads rectangles and polygons for it,
which Illustrator writes for straight-sided shapes like a divider.

**PreparedBC** is the one card that is not lifted. Its own lockup — used since 2015, much like this
one but with "BC" in gold, and printed on its guides in one ink of each guide's colour — has not been
obtained, so it is remade as a ministry mark is today: the published BC mark with "PreparedBC" set in
the ministry alphabet. The card is drawn by the current
era's renderer and opens in the generator with the wording typed, where every colourway and export
applies to it.

**BC Timber Sales** has a collection of its own, because it has several marks: "BCTS" over "BC
Timber Sales", first on its own with the name in a slab serif (on its site from 2005 to 2017), then
beside the BC mark (flat sun, grey divider) with the name in a sans. Its initials were published in two greens: forest
(`#016a37`) on white, and teal (`#009979`) on the reversed mark, whose type is white — so on a white
page its picture looks like the symbol and "BCTS" alone. Every one of its marks can start from
either green. The build lifts them the same way, with two additions: a second colour beside the
mark is a *descriptor* line rather than more of the name, and a manifest entry marked `alone` is a
name with no BC mark, so there is no sun or divider to find.

- **The glow is sampled, not guessed.** The print files shade the sun, and the converter wrote each
  shading as a small bitmap clipped to its shape. Those bitmaps are read back into radial gradients
  about the sun's centre, as a mix from the core's light to the sun's gold. The glow recolours
  with everything else and stays vector. One ink draws the sun flat instead, with the rays and core
  cut out of it.
- **The wordmarks are the ministry marks' alphabet, tracked tighter.** WelcomeBC and WorkBC fit
  the same kerned Adobe Garamond at −20/1000 em instead of −10. WelcomeBC is where the capital `B`
  was lifted from. WorkBC's `rk` pair was opened by hand: its `k` sits 5/1000 em right on both
  sides.
- **One thing the lifting turned up:** the committed `W` sits 14/1000 em lower than the `W` drawn
  in both WelcomeBC and WorkBC, exactly where the licensed font puts it. It was recovered from the
  one corrupt file that has a `W`, and its height looks to have come from the font. The other
  capitals the Province drew (`B`, `N`, `O`) also sit 11–14/1000 em from the font's, so the
  artwork's Garamond is a slightly different cut. The committed `W` is left as it is until that is
  looked into properly.

### The current era: a published mark, typeset wording

**The mark itself is never recreated.** Both of the Province's guideline documents say in bold that
the marks must be used *exactly as provided*, so `scripts/extract_current_marks.py` lifts the drawn
vectors out of the published PDF and packages them unchanged.

The *wording* is a different matter, and it is now set rather than stored. The published artwork
draws each ministry name as outlines, which meant a ministry that had been renamed — or one that
never had a mark published — had nothing to use. So the serif was identified, and the alphabet
recovered from the artwork itself:

- **It is Adobe Garamond Pro.** Confirmed by overlaying outlines glyph for glyph: 1.3% worst case,
  0.5% median. BC Sans, the Province's screen face, is not the serif on these marks.
- **The marks are kerned, and tracked at −10/1000 em.** Kerned rather than merely letter-spaced:
  fitting with the pairs gives a residual of 0.005 pt against 0.150 without them.
- **Letterforms are combined by coordinate-wise median, not mean.** Forty-six published marks
  contain many copies of each letter, and a handful of the files are off-standard; the mean was
  pulled 70/1000 em by them, the median 7.8.
- **`W` appears in only one file, and that file is corrupt.** It was recovered by rasterising
  candidate outlines and matching on overlap — an index-based resampling scored 0.44, rasterising
  scored 0.054.
- **Four English files are unusable**: three merge two lockups into one, and a fourth holds French
  text. Typesetting sidesteps all four.
- **The PDF has a text layer.** Finding it removed every remaining guess about line breaks, which
  had until then been inferred from a baseline grid — heads break on commas and feet break on
  apostrophes, so neither alone clusters the lines correctly, but a grid survives both.

What is committed is the alphabet the published marks are *themselves* drawn with, plus advance
widths and kerning pairs. The rest of the alphabet is built from a licensed font and gitignored —
see [Requirements](#requirements).

**Forty-six marks have no capital N or O.** No current ministry name starts a word with either, so
until the list offered historical ministries nobody noticed. Then "Forests, Lands, Natural Resource
Operations and Rural Development" was drawn as "atural Resource perations". The fix is the
Province's own drawing again, not a font: older marks were drawn in the same alphabet, and
`scripts/lift-current-letters.mjs` takes the letters the alphabet lacks out of any mark listed in
[`artwork/current/lifted/`](artwork/current/lifted).

- **It fits before it lifts.** Each line's size and origin are fitted against the letters the
  alphabet already has. On the FLNRORD mark every known letter lands within 0.6/1000 em of where the
  metrics put it, and a file that misses by more than 0.02 pt is refused.
- **It also settled a line-break rule.** The rules below used to cap a mark at three lines,
  because no current mark has four. FLNRORD has four: an even two-line split of its name would make
  a line 13579 wide, where the widest any current mark sets is 12296. So above 13000 the ministry
  proper takes three lines, evened the same way, and the published mark comes out exactly.
- **An English name with a comma is a list, and breaks between its items**: after a comma, or on
  either side of the closing "and". The even split alone set "Jobs, Economic / Development and
  Innovation" and "Energy, Mines and Low / Carbon Innovation", where the Province's marks read
  "Jobs, Economic Development / and Innovation" and "Energy, Mines and / Low Carbon Innovation".
  Width cannot tell these apart from "Children and Family / Development", which *is* the even split
  and is published that way: both miss the evenest break by about 100/1000 em. The comma can, since
  without one the "and" may sit inside a single item. None of the 46 current marks moves.
- **A name a published mark has confirmed is set as drawn, whatever the rules say.**
  [`src/current/confirmedBreaks.js`](src/current/confirmedBreaks.js) lists every one, with where it
  was seen: all 46 current marks, FLNRORD, and older marks kept in
  [`artwork/current/confirmed/`](artwork/current/confirmed). The rules only set names no mark has
  shown, so improving them for one mark can never move another that is already known. The tests
  still check the rules against every confirmed name. The two they miss (French Agriculture and
  Education) are pinned as exceptions, so a new one fails a test instead of slipping through.
- **Still missing: `U`, `V` and the full stop**, which 6 historical names use. (`B` came later, from
  the WelcomeBC wordmark: see the gallery above.) A published mark containing them, added to the
  lifted folder's `index.json` with the tracking it was set at, closes that gap.
- **A typewriter `'` is set as `’`**, which is what the marks use, so "Women's Equality" needs no
  letter the marks never drew.

The current era's ministry list is the published marks first, then every other name the other three
identities offer, including every ministry since 1976. Those have no official wording, so they are
set by the rules.

The four colourways are the Province's own, from its colour-accessibility guidance: **Colour**,
**Reverse**, **Solid black**, **Solid white**. Reverse is the interesting one — the mountains
lighten to BC Blue at 60% while the wordmark turns white, and both are the same blue in the source
artwork. That is why the extraction labels every shape with a `data-role` rather than recolouring by
fill. The solid colourways drop the sun's rays entirely so the background shows through them;
painting them white would ring the mark with a halo on anything but a white page.

In the current era the background swatches are the BC identity colours, and choosing one moves the
colourway to the one the guidance pairs with it: BC Blue and black get Reverse, the golds and the
60% tints get Solid black. Choose a colourway by hand and it stops following, as the wordmark and
the alignment do.

Each mark is also a plain file — `current-marks/for-en.svg` and so on, listed in
[`current-marks/index.json`](https://ahzs645.github.io/PofBC/current-marks/index.json) — so current-era
artwork can be fetched directly without running the page.

Two things worth knowing about the source PDF: it draws the marks in CMYK-native `#053673` and
`#fdb913`, while the Province's colour-accessibility guidance specifies `#234075` and `#e3a82b` for
screen. The extracted files carry the screen values and record the print ones. And three rows of the
PDF are inconsistent — one has its divider drawn twice, and two use a different vector export of the
same logo — all handled by the extraction rather than papered over.

---

## The four lockups

These are the **Crest** identity's, one of the five identities above. The first three are reconstructed from
the supplied Illustrator exports in [`artwork/`](artwork),
and each keeps that file's own type size, leading and tracking — they were set individually and do
not agree with each other, so the differences are preserved rather than averaged away.

| | Layout | Set from | Notes |
|---|---|---|---|
| **Stacked** | Mark above a left-aligned text column | `artwork/lockup-stacked.svg` | 122.2 units, 1.2 em leading |
| **Centred** | Mark centred above centred text | `artwork/lockup-centred.svg` | 121 units, 1.04 em leading, tracked −0.02 em |
| **Horizontal** | Mark left, text right, vertically centred | `artwork/lockup-horizontal.svg` | 121.64 units, 1.2 em leading |
| **Side by side** | Mark, wordmark and ministry as three columns | *no vector original* | 121.64 units, 1.2 em leading |

**Side by side is the one without a source file.** It was reconstructed from a photograph of
signage, so it borrows its type size and leading from the horizontal lockup — its closest relative,
and the only other one that sets the mark beside the type. Its two original numbers are the gap
from the mark (shared with the horizontal lockup) and the gutter between the columns, set to half
the mark's width. Those are the only invented constants in `src/logo/layouts.js`; everything else
there was measured. `npm run compare` covers the three that have originals.

The lockups disagree about the province wordmark: the centred one is drawn without it, so that
lockup is just the ministry and its second line under the mark. Picking a lockup therefore adopts
what its artwork does — until you set the wordmark yourself, after which it is your decision and
switching lockup leaves it alone. A restored share link counts as having set it.

All three take a ministry from a list or typed in free-hand, an optional second line, separate
colours for the mark and the type, a background colour or transparency, and a clear-space margin.
Explicit line breaks are honoured.

---

## The flag identity

BC beside the waving provincial flag, from [`artwork/flag/spirit-of-bc-flag.svg`](artwork/flag) —
twelve shapes, kept as drawn. Three symbols (the letters beside the flag, the flag above them, the
flag alone) each take the wording below or beside them.

**There are three palettes, and the supplied file is not the official one.** The standards page
specifies Pantone Blue 072C, Red 032C and Yellow 109C — `#10069f`, `#ef3340`, `#ffd100`. The SVG
supplied for this project carries `#013366`, `#ad0000`, `#fcba19`, a later recolouring. Both are
offered rather than one being corrected into the other, alongside a third that sets the whole
symbol in a single ink.

That third one exists because **the flag's white is the page showing through it**, not a white
shape. Full colour on a green ground therefore shows green through every gap in the flag, which is
what the printed documents avoid by setting the whole lockup in one ink. The palette picker
recommends it whenever the background is dark enough to matter.

The proportions come from seventeen printed references, because the standards page gives the symbol
and its colours but never shows a ministry name against it. All seventeen reproduce. The documents
disagree with each other, and where they do the reading is kept rather than averaged.

The measure the wording wraps to was wrong for a while, and wrong in a way worth recording: it had
been arrived at by dividing a flag's *width* by its height ratio, which is not a quantity. It broke
"Province of British Columbia" in two — a line nearly every document keeps whole, which is what
made it visible. There is now a test that pins exactly that.

The **BC Parks badge** is built from this flag and its frame, but it belongs to the gallery rather
than to the generator: both of its words are the wordmark, set alike, rather than a ministry name
under a symbol. The frame is the real artwork and not a shape fitted to it — it was a superellipse
until the drawing turned up, and the drawing is not symmetrical, running 30.3 units of wall on the
left against 30.5 on the right and 29.6 at the top against 30.7 at the bottom. It was drawn by
hand, and no fitted curve was going to find that.

---

## The coat of arms

The full achievement of arms with the BRITISH COLUMBIA wordmark, and a ministry set against it.
Both pieces are artwork — the arms as drawn, the wordmark as outlines rather than as text — so the
ministry is the only thing typeset. `scripts/build_crest.py` does the extraction in Python rather
than in this project's own path reader, because the source uses relative arcs and the reader does
not implement them.

Everything else here was measured off twelve printed documents, and the measuring taught more than
the numbers did.

### Check the aspect before believing the reading

Every proportion below was taken by finding the arms and the wordmark in a rasterised reference and
reading their heights. The check that makes those readings trustworthy is to compute each drawing's
own aspect first: across all twelve the arms come out at 0.818–0.833 against this project's 0.831,
and the wordmark at 2.483–2.511 against its 2.523. That is what rules out having measured something
rescaled, cropped or simply misidentified — and it caught two documents that had been read as side
by side when they in fact stack.

### The documents disagree, so several constants are choices

Three of them draw the arms and the wordmark at much the same height (0.878, 0.899, 0.891); three
draw the arms about twice as large (0.493, 0.493, 0.433). Both are printed, so both exist:
**Stacked** and **Stacked, large arms**. A single averaged value would have matched neither.

The same is true of the ministry's size, which runs from 0.212 to 0.294 of the wordmark, and of
where the ministry's lines break, and of whether a trailing line is set smaller than the ministry
above it. Each became a control rather than a number.

### Band height is not cap height

Reading type size off a rasterised reference means reading the height of a band of ink, which
includes any descender in the line. In Helvetica the ascenders reach 0.718 em against the cap
line's 0.717, so a line with ascenders and no descenders bands at exactly its cap height, and one
with descenders bands at cap plus 0.208. Converting each reading that way turned a spread that
looked continuous into three clean settings.

### The unit is usually the bug

Two constants were wrong not in value but in what they were a share of.

The gap from the mark to a ministry set beneath it was measured against the arms, where the twelve
documents spread 0.125 to 0.397 and no constant fits. Against the wordmark the stacked ones land on
0.453, 0.427 and 0.448. The wordmark is the one drawing whose size holds across the arrangements,
so a share of it means the same thing in all three; a share of the arms does not. The ministry's
size moved to the same unit for the same reason.

The measure the ministry wraps to was in arms heights, which was fine until the ministry's size
became a choice — then the largest setting overran a backstop that could not grow with it. It is
now in cap heights of the ministry's own type, pinned just above the widest line these documents
print whole ("Ministry of Employment and Investment", 25.1 caps in its document and 26.2 as this
project sets it).

### A typed break wins over the measure

The documents were set line by line and disagree about where to break, so there is no rule to
infer. The measure is a backstop for text nobody has broken yet; a line broken by hand is set as
typed. This is the rule the current era already followed.

### What still differs

`selection-1 (2)` reads 0.433 for wordmark-to-arms where the large-arms form uses 0.49, the median
of its three readings — it is the smallest, lowest-resolution image of the set. `selection-1 (5)`
cannot be compared at all: its arms are an embedded raster in the source file. And `selection-1
(7)`'s vertical rule is a page margin, not part of the lockup.

---

## Design history and events

[BC Hydro](https://projects.ahmadjalil.com/PofBC/?view=gallery&logos=bc-hydro) traces the H through three identities.
[On the BC mark](https://projects.ahmadjalil.com/PofBC/?view=internal&internal=bc-mark) compares five provincial marks,
two government web headers and 41 variants grouped by language and use. Select a mark to open its studio.
Select an archival image for a larger view, use the arrow keys to compare examples and press Escape to close.

[Expo 86](https://projects.ahmadjalil.com/PofBC/?view=events&event=expo-86) brings together the posters, logos, pins,
patches and licence plates. Each section links to the individual records and their original viewers.
Compare the Expo 86 pinback button and enamel lapel pin or the seven-cent stamp from the
[1971 Confederation centennial](https://projects.ahmadjalil.com/PofBC/?view=events&event=bc-centennial-1971) with
Canada Modern’s photographs. Download a drawing as SVG or open the
[button](https://projects.ahmadjalil.com/PofBC/?view=pins&pin=expo-86-button) or
[lapel pin](https://projects.ahmadjalil.com/PofBC/?view=pins&pin=expo-86-lapel-pin)
in Pins for a 3D view, story and export. The backs and fittings are illustrative.

[Events](https://projects.ahmadjalil.com/PofBC/?view=events) also covers royal tours, the 2010 Winter Games, BC150, the 1958
centenary and the Forest Service's hundred years, with a search and a filter by type. The events are in `src/events/events.js`.
What each one is connected to (government pages, flags, logos, campaigns, licence plates) is in `src/events/eventLinks.js`, which
those pages read to link back; a test checks that both ends exist and link to each other. `npm run build:event-artwork` redraws
the 1987 royal plate from PlateForge.

See the [sources and reconstruction notes](research/identity/design-history.md),
[offline comparison](research/identity/design-history/BC-design-history.html) and
[illustrated PDF](research/identity/design-history/BC-design-history.pdf).

## BC Hydro, in the gallery

The gallery's second collection is BC Hydro, in its three identities, oldest first. Each opens in
the generator's own layout: the preview stage with its backdrop control, then a column of panels
ending in the same Download panel (SVG, PDF, PNG, WebP, JPEG).

| | 1961 design | Around 1990 | By November 2015 |
|---|---|---|---|
| The mark | Jim Rimmer's ringed H beside "B.C.Hydro" | "BC hydro" in a heavy slab, the symbol squared off after it | The symbol as a circle before "BC Hydro", with "Power smart" |
| Where it comes from | Rebuilt from five pages of its identity manual | Lifted from the supplied Illustrator file ([`artwork/hydro/bc-hydro-1990.ai`](artwork/hydro)) | Lifted from BC Hydro's February 2020 brand guidelines ([`artwork/hydro/brand-guidelines-2020-logo.pdf`](artwork/hydro), its two logo pages) |
| What can change | Everything, with the manual's rules checked | Any part's colour | Only which of the guidelines' variations, the background and clear space |

`scripts/extract_hydro_marks.py` (`npm run extract:hydro-marks`) lifts the 1990 and current marks
into `src/assets/hydroMarks.js`, every shape labelled with its part. It checks, rather than
assumes, that the guidelines' black, reverse and untagged logos are the colour logo's own drawing,
and it tells the "BC Hydro" letters from the tagline by where each letter's top sits, since the
`y` descends past the symbol.

**The current logo is offered only as the guidelines give it**, for the same reason the Province's
current marks are served unaltered: the guidelines forbid reconfiguring, recolouring, distorting
or resetting it. That leaves six variations — Colour, Black, Reverse, Without tagline (signage and
permanent installations only), Symbol, and Symbol with border — each described in the guidelines'
own words, with a warning when the background is not the kind a variation is for. Clear space
defaults to the guidelines' own unit, one symbol's width on every side. The colours are the
guidelines' digital values (Grass `#50b848`, Sea `#10a3c8`, Granite `#3e3935`), not the slightly
different print conversions in the PDF's artwork.

The gallery reconstructs the historical signatures from the manual. No production master is on file.

| | |
|---|---|
| Signatures | Corporate, Gas Operations (the flame), Rail (a division after the wordmark), the full authority name on two lines |
| Applications | The signature alone; identification signs with a facility name; five single-colour forms on general backgrounds; positive and reverse vehicle pairs — 19 presets in all |
| Treatments | Corporate colour, black, white, or one other ink |
| Editable | Wording, facility names, every proportion, background, declared value, screen palette |
| Exports | The generator's formats — SVG (outlined or live text), PDF, PNG, WebP, JPEG — plus emblem only, a specimen sheet per group or of all 19, the rules as JSON, and the settings as a file the original studio's v1 and v2 files also load into |

**The manual's rules are checked as you go**, and each note names the page it comes from: a sign's
borders are half a cap height (a full one above the Gas flame) and its facility name starts one
x-height below the baseline; black is allowed on a background of at most 20% value and white on at
least 80%, with nothing prescribed between; vehicles switch at 30/31% instead, and the manual says
the two thresholds are not interchangeable; the alternative ink needs 70% value on white. A value is
declared, never read off a hex colour — the manual's percentages describe ink on a surface, which a
screen colour cannot establish. Where the manual gives no number (how much to enlarge a reversed
signature), the view says so rather than inventing one.

**The lettering is set in TeX Gyre Termes.** The June 1983 manual names Times Roman (H03).
The precise fitted lettering is unavailable. The reconstruction uses the widths of Nimbus Roman
and its free derivative Termes. Because Termes is under the LaTeX Project Public License, its metrics, kerning and outlines
are committed (`src/hydro/serif.js`, from `npm run build:hydro-serif`), unlike Helvetica and Adobe
Garamond — so the layout runs in Node, and the lettering draws identically on every machine with no
font installed. Exports outline it by default; live text asks for Termes, then Nimbus Roman, then
Times.

**"B.C.Hydro" is not typeset.** Its nine letters were fitted one at a time over the printed
signature, each with a position and scale of its own, because the original was lettered tighter
than any typeface's spacing allows (`src/hydro/hydroMark.js`). Any other wording is typeset at the
wordmark's size, and flagged as not historical.

The print recipes — CMYK for coated and uncoated stock, and the non-process numbers — ride along in
each SVG's metadata. They do not change the screen colours, which are sampled from the scan and are
approximations. None of this is current BC Hydro brand guidance.

### Collected logos, as the page shows them

The [20 November missing-artwork recovery](research/identity/missing-recovery-2026-11-20/README.md)
adds official municipal, transit, independent-office and historical specimens to previously empty
subjects. Its [accepted files](research/identity/missing-recovery-2026-11-20/acquired-identities.md)
and [remaining gaps](research/identity/missing-recovery-2026-11-20/remaining-gaps.md) are explicit.
These originals use their source colours, with a dark plate for white lettering; they retain
format, source hashes, publication context and reproducible extraction records.

The **Tourism BC & Destination BC** collection connects websites and apps, source logo specimens,
native publication vectors, a dated timeline and publication leads. Its searchable source inventory
preserves all 193 addresses listed in the 2013 asset-transfer order, including historical email
addresses and repeated entries. The [tourism research record](research/identity/tourism-asset-transfer-2013/README.md)
documents the sources and extraction methods. Both bodies keep their own graph nodes and artwork
ownership, and their earlier collection links still work. Rebuild with `npm run build:tourism-collection`
and verify the data, assets, links and search with `npm run check:tourism-collection`.

The collected files under `public/identity-collected/` are kept exactly as found, and they are what
the gallery offers for download. For the collected **SVGs**, the gallery shows display copies from
`npm run build:collected-display` (Python with numpy, scipy and Pillow, and the pre-installed
Playwright Chromium). These copies are written to `public/identity-display/` and listed in
`src/gallery/collectedDisplay.js`. Each copy is:

- trimmed to the logo by its viewBox, so tiles size every logo by its own extent;
- redrawn for the light and dark pages where its ink would vanish into them. Neutral ink is
  reversed, and on the dark page coloured ink is lightened only as far as it needs to be.

Only ink that meets the page is changed. The decision is made for each place the file sets a colour,
so white lettering inside a badge keeps its colour. Per-logo exceptions are in
`scripts/collected-display-overrides.json`. Raster files (PNG, JPEG, GIF and EPS previews) still sit
on a plate of their own.

Where the government history records one body carrying on as another under a new name, the gallery
shows a single collection with an era for each name. These are:

- the Oil and Gas Commission, then the BC Energy Regulator;
- PGE, then BC Rail;
- BC Assets and Land, then Land and Water BC;
- BC Enterprise Corporation, then PavCo;
- Partnerships BC, then Infrastructure BC.

BC Ferries' and BC Transit's earlier bodies sit in eras of their own histories instead: the Toll
Highways and Bridges Authority's ferry system and the BC Ferry Authority, and the Urban Transit
Authority. Old `?logos=collected-…` links still open the merged collection, and the collecting list
opens it at the body's era.

**Only one-to-one lines are merged.** A timeline of names claims a single lineage, so a body is folded
into another only when the history records it becoming that body and nothing else shares the link:

- no other body with logos here became the same one (that would be an amalgamation, many to one);
- no other body took its work over (a split, one to many).

So these keep a collection each, with their links left to the government diagram:

- the 2001 health regions, boards and councils that became Fraser, Interior, Northern, Vancouver
  Coastal and Island Health;
- the BC Power Commission and the BC Transmission Corporation, which became part of BC Hydro;
- BC Place Ltd. and the BC Development Corporation, which together became the BC Enterprise
  Corporation.

The list is `CONTINUATIONS` in `src/gallery/collectedCollections.js`, and
`collectedCollections.test.js` checks each fold against `src/government/historyData.js`.

### Gallery artwork and source images

The [December review](research/identity/logo-review-2026-12-13/README.md) covers 208 designs.
The gallery uses the accepted SVGs for collection covers, search results, logo pages and
downloads. Trail uses verified PDF artwork. The other 207 designs open their reconstructions
and identify them as such. Choose another version on the logo page to see or download the
published source. The design IDs and historical dates stay the same.

The comparison tool is retired. Old bookmarks open the gallery home. The project keeps
the proof PDF and the full findings log under research. The gallery links to published
sources and retains the editable artwork downloads.

### Earlier comparison archive

Earlier sources superseded in the gallery are listed in `src/gallery/vectorReviewArchive.json`.
Their original bytes are kept under `public/identity-study-sources/` when no longer held in the current gallery.
The first review covers 97 raster originals and one SVG with embedded bitmap lettering.
Ten drawings already existed as SVGs. The 78 additions under `public/identity-vectors/`
include four conversions from matching EPS artwork. The remaining drawings are
reconstructions. Several clippings and colour variants share artwork.

- **Adaptations** reuse shapes, sometimes from a clearer reproduction of the same design.
  The notes identify changes to colour, orientation or layout.
- **Traces** follow the printed or digital contours. Print damage can remain visible.
  **Redraws** reconstruct shapes by hand and may use substitute lettering.
- **Approximations** need stronger evidence. **Partial artwork** isolates a heading or
  emblem from an object, page or photograph.

The original downloads, source classifications and historical coverage counts are unchanged.
The review excludes display previews. It makes no new claims about authenticity or rights.
To add a comparison, map the collected asset ID in `src/gallery/vectorOptions.json` to
its SVG, method, basis asset ID and note. Use `dark` for white artwork. Run
`node --test src/gallery/vectorReview.test.js` to check coverage and the ZIP contents.

---

## Signs

**Signs** in the title menu (`?view=signs`) works as Posters does, on the same stage: signs grouped by
series, each opening with hidden hotspots, a panel per part, a tour and export. The series
are the Forest Service's fire signs, fire danger rating boards (1960s to 2025), Forest Service road assemblies in 2D and 3D, the *Entering
British Columbia* highway signs, the Province's caution, warning and danger templates and welcome signs, a
Fish & Wildlife Branch angling notice, the Provincial Parks Branch's proposed park symbols, and the Revelstoke bear
awareness window sign. One to start with is the British Columbia Forest Service's triangular **LOOKOUT** sign: click the red wordmark, BRITISH
COLUMBIA up its slopes, FOREST SERVICE along the base, or its two green frames. The wordmark's panel
says what fire lookouts were, from the Province's 2012 release on restoring them; the service's
links on to its marks in Departmental Logos and to its posters and badges.

Open `?view=signs&sign=putnam-creek&part=channel` to see the RR-28 plate fitted across two older boards.
Choose **1977 grid** to compare the lettering and rules, or **3D** and **Apart** to separate the supports, boards,
graphics and fasteners. GLB exports preserve the individual records.

Posters and Signs are both shelves (`src/posters/ShelfView.jsx`): the same index, address handling,
loading and viewer, given a catalogue. A sign is added as a poster is: its drawing and parts under
`src/signs/`, an entry in `src/signs/catalogue.js`, and a loader in `SignsView.jsx`.
`src/signs/signs.test.js` checks the parts and links; the package is in
[`artwork/signs/`](artwork/signs/README.md).

---

## Road signs

**Road Signs** in the Objects menu (`?view=road-signs`) covers four collections.

- **Road signs** has 1,877 drawings in the ministry’s thirteen sections. Open `&sign=PS-001` and choose **Overlap**
  to see shared ink, missing ink, extra ink and colour differences. Pick a labelled area or drag a box on the map.
- **Street names** covers 133 designs with 213 examples, including 54 custom designs. Whole-sign measurements
  are available for 27 designs. The register covers 162 entries in the local government directory. There are 26 research
  notes on signs that still lack a drawing.
- **Forest roads** at `&section=forest-roads` links six studies and an earlier Harrison East comparison to
  photographs, the 1977 manual, order artwork, district records and the revised 2026 catalogue.
  [Research notes and component register](research/road-signs/forest-roads/README.md) explain the evidence behind each reconstruction.
- **Timeline** at `&section=timeline` links 65 historical drawings to 21 dated events from 1927 to 2026.
  For example, `&section=timeline&sign=2000-SP-1` opens the school sign from the 2000 manual.
  A date on an illustrated manual records the edition. Approval, enactment and withdrawal dates are labelled separately.

Each current drawing links to its PDF page and can be saved as SVG or PNG. The catalogue uses the original vector outlines
where available and new ink traces for bitmap sources. It includes ministry artwork by permission for this project.
The artwork belongs to its respective owners. Consult current ministry specifications for signs intended for road use.

The [SignForge](https://github.com/ahzs645/signforge) submodule holds the road signs, their history and their measurements, and has
[its own app](http://projects.ahmadjalil.com/signforge/). The [sheetmetalsigns](https://github.com/ahzs645/sheetmetalsigns) submodule
supplies the street-name formats and their lettering. The site loads the road sign faces by section. Edits replace only the requested
sample wording and hide the score until the measured example is restored. Editable letters use the library’s alphabets.
[Rebuild and audit the drawings](vendor/signforge/scripts/README.md) in SignForge before changing an edition, a crop or an outline.

Search by title, sign number, place or inscription. In **Street names**, choose **Custom** to see neighbourhood signs,
commemorations, bilingual names and other special designs together. With both filters set to **All**, open **Research by place**
to check coverage, including places without a drawing. Notes explain what the evidence leaves open.

The cards and viewer show the example matching a search. The viewer has editable fields, a choice of examples where available,
PNG and SVG downloads, measurements, sources and limitations. Whole-sign overlap compares the ink in place.
Where a design has changed, **Show measured example** opens the exact drawing and wording used for that comparison.
Open **Compare street icons** to compare any two of 49 SVGs and 72 measured details, with an optional horizontal reflection.
These comparisons centre the two shapes and scale by their longer edges. A high score can hide different subjects.
Open an individual street sign for icon downloads, evidence and other examples that use the drawing.

| Address | Opens |
| --- | --- |
| `?view=road-signs&section=warning` | The ministry's warning signs |
| `?view=road-signs&sign=R-001-u` | A ministry sign, also found by the number of any of its sizes |
| `?view=road-signs&section=street-names&family=island` | Vancouver Island |
| `?view=road-signs&section=street-names&kind=custom&q=Prince+George` | Prince George's custom signs and notes |
| `?view=road-signs&street=prince-george-punjabi&example=3` | The English and Punjabi Kelly Street example |
| `?view=road-signs&street=ubc-okanagan&example=measured` | The campus sign used for the whole-sign comparison |
| `?view=road-signs&section=street-names&q=poppy` | Remembrance signs and notes |

Local street signs can carry civic and community marks. The [icon research](research/road-signs/README.md#street-sign-icons)
distinguishes published vector paths, adapted artwork, reconstructions and unresolved details.
Rights remain with the creators and issuers. These drawings are for reference.

In `src/road-signs/`, `catalogue.js` puts SignForge's signs beside the street-name formats and local designs, `place.js` reads the address
and `signFonts.js` loads typefaces as needed. The view shares the licence plates' layout and styles.
Vite aliases `signforge`, `signforge/bc` and `sheetmetalsigns/bc` to the submodules' source ([embedding SignForge](vendor/signforge/docs/embed.md)). The catalogue loads with the
view or site search. The comparison masks load when visitors open **Compare street icons**. `src/road-signs/roadSigns.test.js` draws every example.
For locally researched signs, edit `src/road-signs/streets/`.

---

## Survey markers

**Survey markers** in the Objects menu (`?view=survey-markers`) collects British Columbia survey caps
and control tablets. Nine specimen and base-face reconstructions cover seven face configurations;
dated examples of a shared face are selectable variants. Open a marker to inspect its crown,
inscriptions, field stamps, evidence and organization links on the same stage as Signs and Pins.
Each full face has bronze and monochrome SVG downloads, with additional modern crown/lettering
components: 24 self-contained vector files altogether.

The markers link to their historically appropriate departments and, separately, present
administrators or records custodians. Those historical departments and LTSA link back to the
collection from their organization pages. Dates are specimen inscriptions, not asserted design
adoptions; uncertain stamps and incomplete references stay explicit.

Artwork, reproducible generators, font notices and source records are documented in
[`artwork/survey-markers/`](artwork/survey-markers/README.md). The collection lives in
`src/survey-markers/`; `node --test src/survey-markers/surveyMarkers.test.js` checks vector integrity,
viewer parts and historical/current organization destinations. `node scripts/build-survey-markers.mjs --check` verifies byte-identical reconstruction from the bundled font inputs.

---

## Pins, badges and patches

**Pins** (`?view=pins`) includes 46 photographed designs alongside the ten earlier pins.
Thirteen cloth designs are filed by organization in **Patches** and the Matsqui scroll badge
in **Badges**. The perimeter checks, size controls, comparisons and source tables of all 60 are in
the offline document (`npm run export:pins`); the site shows each as a finished piece.
The [archive pins](artwork/pins/archive/README.md), more than 600 of them, are redrawn from an archive
of photographs, one small module each (`npm run build:pin-archive`). The shelf's **Series** filter
sorts them by town, region, games, festivals, parks and public service.
The original catalogue address opens Pins, and previous individual links still reach the correct shelf.

Try `?view=pins&pin=quesnel` for the Goldpan City brooch, flag and municipal identity,
`?view=pins&pin=matsqui-enamel` for the linked pin, badge and shoulder patch, or
`?view=patches&patch=deputy` to compare both Patcher drawings.
The [collection notes](scripts/pins/README.md) describe the drawing methods, uncertainties,
campaign history and offline export. Rebuild with `npm run build:pins` and verify with
`node --test scripts/pins/*.test.mjs`.
The [pin artwork workflow](scripts/pins/imagegen.md) preserves the three ImageGen prompts,
reference order and review steps for future reconstructions.

## Patches

Photographed cloth patches such as `?view=patches&patch=prince-rupert` open in the same
embroidery viewer as `?view=patches&patch=S30-O03`. The viewer digitizes the photographed
collection’s SVG on demand. Source and Compare show the registered photographs.
The disclosure below the viewer contains the outline study, size observations and 3D model.
The selected simulation width is independent of the specimen’s estimated width.

**Patches** in the title menu (`?view=patches`) is the patch library of
[Patcher](https://github.com/ahzs645/patcher), a git submodule at `vendor/patcher`. Its cards cover
the patch designs and variants from the BC Forestry Patch Atlas, grouped by organization under sectors. The atlas
lists a design once per photograph it appears in; Patcher merges those into one patch (the Parks scenic
arch, seen in five photographs, is one card), and the viewer links every photograph. Some designs use a better drawing supplied to Patcher in
place of the atlas's (the Parks Branch elk roundel, the Recreation and Conservation arch, the scenic
arch's landscape, the BC Parks flag patches, which take this site's own flag badge, and the B.C. Hydro
Security shield, which takes this site's BC Hydro symbol). The British Columbia / SPCA roundel
(S56-O38) is redrawn from a supplied photograph with concentric circles, a heavier cross and revised
lettering; its source and construction are in `vendor/patcher/library/supplied/bc-spca-roundel/`. The Lands
Department pine-bough seal is a printed seal, not a patch, so it is left out there and kept in
Departmental Logos. The atlas's Forest Service and Wildfire Service ovals are replaced by this site's own
Forest Ovals (Departmental Logos → Forests): four cards (the tree oval, the Forests and long ministry-name
wildlife ovals, and the green-and-gold oval), each with a variant switch for its
colourways and its Wildfire Management, Wildfire Service, Fire Control, Airtanker and Ministry of Forests
editions. Patcher's `supplied/pofbc-forest-ovals/capture.mjs` renders them from this site's dev server
with the lettering outlined; an old link to an atlas id they replaced (`&patch=R22-O01`) opens its
variant. The green-and-gold oval keeps its two photographed variants, Full colour and Light band.
The yellow-sky oval was printed on Forest Service posters, not sewn, so it is not a patch: a link to
its old patch card (`&patch=FO-yellow-sky`, its other variants, or the atlas ids S04-O01, S05-O01 and
S54-O01) opens it in Departmental Logos instead, and a link to one of the green-and-gold oval's dropped
black recolours opens its full-colour patch (`src/patches/retiredPatches.js`). Among
them are the BC Forest Service, BC Parks, the Conservation Officer Service and
its Fish & Game predecessors, BC Sheriff Service, BC Corrections, Highways and Motor Vehicles, BC
Hydro's patrol patches and the universities. The atlas's logos, signs, decals and printed emblems
(the Province's ministry lockups, BC Timber Sales, the BC Hydro, BC Transit and ICBC logos, …) are
left out by Patcher's `library/orgs.json`. The library's 14 metal badges have their own
view, **Badges** (`?view=badges`), next to Patches in the title menu. **Front relief** lets you turn
the reconstructed front under a light. The Junior Forest Warden shield has a worn copper tone in
photograph S01. Its exact alloy is unverified. Choose **Embroidery adaptation** to preview stitches
and download machine files. Printed and digital designs also offer embroidery as an adaptation.

Filter either catalogue by organization (`&org=bc-parks`) or search by description, current ID or
a merged atlas ID. On a patch such as `&patch=S25-O01`, you can inspect the vector, preview the
embroidery at 3″ to 5″, and choose the edge (merrow, satin or cut) and the ground. Until a reader
picks, each patch has the edge, cloth and thread colours of the real one, from Patcher's
[`library/profiles.json`](vendor/patcher/library/profiles.json): the Game Warden tabs are cut felt. Downloads
include an embroidered PNG, Tajima DST, Melco EXP and the SVG drawing. **Open in Patcher** opens
the design with the full set of digitizing controls.

The **3D** viewer builds a solid model from the badge outline and raised artwork using the
[Medal Forge](https://github.com/CatsJuice/medal-forge) geometry core. You can turn the model,
adjust its curve and download a PNG or GLB. The dimensions, relief and finish are illustrative.
See [the badge reconstruction notes](research/badges/README.md) for the source and modelling method.

**Source overlay** superimposes the current SVG on a selected reference crop and lets you vary
the drawing opacity. Each crop carries its own source medium. For example, the Parks Branch dogwood
cap badge appears in a metal specimen photograph and in a printed catalogue. The crop index is
`src/patches/sourceCrops.json`. Patch crops and the registered Warden crop come from PofBC's source
review. The other badge crops use the atlas inventory's native pixel rectangles. The drawing is
fitted proportionally to the crop. The rotated Ranger group views and two angled forest ovals carry
individual alignment values. Overlap and perspective can still affect the comparison.

A patch's **History** comes from this site: `src/patches/patchHistory.js` matches the wording on
it (Lands Department, Forest Service, its parks, Department or Ministry of Forests, Airtanker, Wildfire)
to the dates the [BC Forest Service timeline](https://bcfs100.for.gov.bc.ca/bscripts/timeline.asp)
gives for them, which bound the wording rather than date the patch, and links a Forest Oval card to
its Departmental Logos entry. The Parks Branch and BC Parks flag semicircles are constructed in Patcher
(a true semicircle, its field the exact inset, concentric lettering). The artwork review keeps its own
references and study inputs. The drawings, the organization each belongs to, and the
digitizer are all Patcher's (see its [`library/README.md`](vendor/patcher/library/README.md)). To
regroup a patch, edit Patcher's `library/orgs.json` and re-import there, then move the submodule
forward (below). The shared index is `src/patches/PatchesView.jsx`. A patch opens in
`PatchViewer.jsx` and a badge in `src/badges/BadgeViewer.jsx`. The optional study tools
open in `StudyViewer.jsx` and `BadgeStudio.jsx`. Patcher stores repeated crests and outlines once (29 MB of drawings in
8 MB), so the viewer gets each drawing from `loadPatchSvg`, which joins a patch with its shared parts
and checks the result against the atlas's SHA-256. `vite.config.js` aliases `patcher` and `patcher/library` to the
submodule's TypeScript source, which Vite compiles together with Patcher's digitizing worker.
`src/patches/patches.test.js` checks that the submodule is checked out, that its library hangs
together, and that every patch joins back into the atlas's drawing (or the supplied one) byte for byte.

The catalogue also offers **Group by → Template family** and an independent template filter. The
curated Patcher metadata assigns 98 designs across both collections to 26 families; unrelated or
unclassified designs remain under Other designs. Membership groups related layouts, without merging
wording, dates, specimen numbers or source evidence. Fifteen provincial ministry shields can therefore
be compared across five organizations while keeping their individual records. The URL retains
`group=template`, `family`, `org` and `q` through opening a design and using Back/Forward. Search includes
old atlas aliases and opens the matching variant, and explicitly generated colourways are labelled.

The gallery loads metadata and thumbnails first and loads the viewer, digitizer and exports when a
design opens. Patcher keeps recently joined SVG text in a bounded 16 MiB cache, reusing a verified drawing
on repeat visits. These improve browsing; the existing exact shared-artwork storage remains unchanged.
The [collection audit](research/patches/catalogue-audit-2026-11-13/README.md) records missing-design leads,
specimen corroborations, template decisions and measured storage. New candidates remain research
records until their source and drawing can be reviewed.

To take a newer Patcher:

```
git -C vendor/patcher fetch && git -C vendor/patcher checkout origin/main
git add vendor/patcher && git commit -m "Patcher: …"
```

### Reviewing patch embroidery

In **Patches → Artwork review** (`?view=patches&review=artwork`), choose **Review 141 with sources** to compare
each design with its own reference. **Review all 154** includes 13 additional
colourways. Their related examples document shape only. **Review 16 flagged**
starts with potential identification and colour issues. The numbers follow your
organization, search and review filters. Each variant has its own review record.

The current patch viewer and 3D badge viewer remain the default. To open an individual
study directly, append `&specimen=MC32-O01` or `&specimen=S56-O36` to the patch review URL.
The review keeps earlier template inputs and retired colourways under
`src/patches/study-bases/`. These are the joined Patcher SVGs from revision
`1e41f5e01a517d2232197ff57ba5b4f1c9d0636e`, checked against their original SHA-256 digests.
Other reviewed drawings use the pinned Patcher library.

**Compare 16 studies** opens an experimental interpretation of each flagged
design. Switch between **Study** and **Detailed** to compare
the proposed and original artwork. Study is opt-in. The dark fabric behind
MC24-O01, MC31-O05 and MC32-O01 is a preview background. The study SVG and PNG
are transparent there, and neither the field nor the rectangular edge is sewn.
The studies in `src/patches/patchStudies.js` and `collectorStudies.js` are
local to this viewer. Both badges and patches fit outlined lettering with
`outlinedCaption.js`. New letters use the build’s bold face, which can be
TeX Gyre Heros when Helvetica is unavailable. Confirm the type, colours and
small heraldic details against the physical specimens.

In **Study → All three**, choose **Generator crest** on MC32-O01 or
**Published fan** on S56-O36 to inspect the logo beside the study vector
and its stitches. **Show original crop** returns to the photograph.
MC32-O01 uses the generator’s complete framed symbol in gold. S56-O36 takes
only the four paths in the published S56-O46 monogram. The snapshot and its
source are in `artwork/patches/justice-institute/`. These two studies use
finer thread. Check the tiny letters on an actual sew-out.

Use **Archive roundel** on S56-O35 to see the BC Ferry Corporation photograph.
Its checksum matches the historical uniform photograph in the BC Ferries
research package. **Related arch** shows a different three-line specimen on
S56-O37. The two-line reading remains uncertain. On S56-O36, O48 and O49,
use the nearby design for a second view of the centre mark. The original
board crop and citation remain available. Search includes proposed titles.
Five suggested readings carry an **Unverified wording** notice in Study and
an equivalent annotation in the SVG. They leave the catalogue labels intact.

1. Choose **All three** to compare the reference, SVG and simulated embroidery.
   Check the silhouette, wording and colours against the source first. Small
   collector-board images can leave lettering unresolved. **Open source**
   links to the original. Use **2× zoom** and point or tap to inspect a detail
   across the views. Placement is proportional and can differ between crops.
2. Compare **Detailed** with **Classic** at the same width, edge and finish.
   Detailed is the default. It recognizes outlined captions, keeps smaller
   regions and samples straight edges every 0.52 mm before smoothing them.
   Its thread shading follows the stitch paths. **Auto** uses flat lettering
   on the Forest Ovals and selected Parks designs. Where a separate lettering
   layer exists, try **Flat** or **Raised** to compare small counters and serifs.
   Classic uses Patcher’s original digitizer settings and renderer.
3. Use **Review and notes** to mark a design and export the browser’s notes.
   The flags in `src/patches/patchReference.js` are observations about the
   drawing or source. They do not set your review status. **Next**, **Previous**
   and the arrow keys keep your comparison settings during a review.
4. PNG, DST and EXP use the selected plan. Glossy and Metallic affect the
   preview and PNG only. Metallic appears when Detailed or Study detects
   gold or brass colours in the thread palette. Other colours stay matte.
   Classic and Detailed preserve the original SVG. Study downloads
   carry a `study-` prefix and use the experimental artwork. Test on scrap before
   production. The reference may be a printed emblem, poster or drawing, and
   actual thread colours, dimensions and machine settings still need checking.
   **Open in Patcher** opens the source design with that app’s own settings.

For new sources, save the image under `public/patch-references/` and record the
original URL, filename and SHA-256 in `src/patches/patchReferences.json`. A
design entry points to the source key. The optional crop is in source pixels
as `[left, top, right, bottom]`, with `selection` set to `atlas` or `manual`.
An optional `comparison` object gives the secondary source key, box and
label. The viewer clips the image at display time. S58 uses the embedded JPEG
from page 75 of the Ministry of Forests PDF. The 61 source files include shared
photographs and existing artwork. Check permission to republish the reference
material before a public release. The matching tests in `patchRendering.test.js`
check source links, hashes, related designs, lettering and edge geometry.

### Making and reviewing badges

Start in **Badges → Badge studio** (`?view=badges&review=artwork`). The 14 drawings use seven templates.
For example, **Numbered Ranger shield** groups six specimens. Open **174** for
the classic shield, **672** for the green inset, or **1229** for the full arms.
The main source of a variation remains the specimen you started with.

1. **Choose a base.** Filter by template, organization, review status or words.
   Open a card or use **Review** to step through that selection. The order stays
   fixed until you return to the list.
2. **Compare the evidence.** In **Method**, read the specimen check and expand
   **Parts and limits**. Switch photographs where available. In **Overlay** align
   the shoulders, lower edge and centre of the badge before checking smaller
   discrepancies. The opacity slider fades the drawing. **Try another photo**
   accepts a local PNG, JPEG or WebP for this visit. Photo files and alignment
   settings stay out of exports.
3. **Build a study.** Toggle layers, change their size or offsets, then check
   lettering, plate number and colours. Each changed line is outlined along
   its existing straight, quadratic or elliptical baseline. Long lines may
   compress. Compare the result at full size and shorten crowded inscriptions.
   **Show original vector** compares the unedited drawing without losing the study.
   Record the new source, visible details and estimates in **Study source and notes**.
4. **Review.** Check the silhouette, emblem, exact wording, digits and material.
   Mark uncertain readings **Find a better source**, and geometry corrections
   **Needs work**. **Reviewed** is a workflow status, with no claim of authenticity.
   Download review notes as JSON to share decisions across browsers.
5. **Save.** Download the SVG and **Save recipe**. Use **Build → Load recipe**
   on the same specimen to resume. The browser keeps one current study per
   specimen, so save a recipe before starting another. The filtered badge ZIP
   includes originals, separate edited SVGs, recipes and a `badges.json` index
   with reference links and checks. Embroidery uses the original atlas drawing.

#### Adding another specimen

For a different outline, emblem or caption arrangement, add a base drawing to
Patcher and update the submodule. Preserve the source ID, link, SHA-256 and crop
in original image pixels. Record a template, master, parts, placement transform,
caption runs, evidence and limits alongside the vector. Use a separate sighting
when the same object appears in several photos. Keep the original photo in
`public/badge-references/<specimen>.jpg` when appropriate for distribution.
The 14 primary files match the hashes in the SVG metadata. Four additional
photographs supply 14 alternate crops in `src/patches/badgeReferences.js`.
S32 stays linked on Drive because the photograph also shows ID cards.

Map the family to its template and add a specimen check in
`src/patches/badgeDesign.js`. Each top-level drawing operation belongs to the
frame, emblem, lettering or number layer. Preserve the paint order. Update the
coverage counts and run `node --test src/patches/*.test.js`. Check the overlay
and download a study. Reopen the recipe and compare the two SVGs. Recipes bind
the source and drawing hashes to a specimen and record the replacement font.
A new photo alone cannot generate the underlying geometry.

---

Patches the library does not hold are drawn here and filed beside its own. `src/patches/additions/additions.json`
lists them, written by the builds in `artwork/patches` through `additions.mjs`; each build replaces only its own
records. An addition can bring an organization (`newOrgs`), join a library card as another edition (`joins`) and
carry the words and site links shown beside it (`about`, `links`). `artwork/patches/crews-and-clubs/build.mjs`
draws nine: the Forest Service Compliance & Enforcement oval, the Ministry of Forests and Lands shield with its
rocker and chest tab, two BC Wildfire patches, the BC Rail Police arch, and the Spruce City Wildlife Association
and Omineca Wildlife Patrol patches. It starts from drawings the site already has wherever there is one.

## Licence plates

**Licence Plates** in the title menu (`?view=plates`) shows British Columbia's licence plates from
[PlateForge](https://github.com/ahzs645/plateforge), a git submodule at `vendor/plateforge`: 533
designs in 16 families (passenger, commercial, farm, trailer, motorcycle, trade, industrial,
carrier, specialty, consular, amateur radio, official, events, municipal, bicycle and samples), each
family laid out era by era from 1904 to today. Periods PlateForge documents but has not drawn are
kept in their place. Every plate is drawn live as SVG by PlateForge's renderer, with no images, and
the thumbnails are drawn only as they near the screen. A family or a plate is linked by its
address: `?view=plates&family=commercial`, `?view=plates&plate=1953`.

**Decals** (`?view=plates&section=decals`) lists the passenger renewal decals from 1970 to 2023, decade
by decade, with a search and a decade filter (`src/plates/DecalsView.jsx`). A decal's page
(`&decal=1996-pink`) puts the drawing beside BCpl8s's photograph and lists the plates that take it, each
drawn wearing it and opening that way: `?view=plates&plate=1985-flag&decal=1996-pink`.

**By year** turns the index into a timeline, after the government view's year bar: one strip per
family on a shared axis from 1901 to today, each design a bar across the years it was issued or
valid. The year is scrubbed, played, stepped from one change to the next (a design beginning or
ending), or reset to today. The plates in use that year are listed under it, grouped by family.
Choosing a family, from the menu or its strip's label, spreads its designs out so each has its own
bar. The year is in the address too: `?view=plates&year=1953&family=trailer`. An open plate shows
its family the same way under the drawing, the plate marked, with any other design a click away.
The timelines are drawn in the site's own greys and inks, with the masthead's sun as the cursor,
so they follow the light and dark themes like the rest of the page. The plates themselves are
artwork and keep their own colours. On a phone the introduction is hidden so the controls come
first.

A plate opens with the same serial its card shows, and its fields can be edited: serial, renewal
tab, decal, finish, lettering and whatever else the format offers. The button beside the serial draws
another valid one, keeping the appearance choices. The page keeps to the plate, its fields and its
photograph. The ⓘ by the plate's name opens the rest of what is known: its era, PlateForge's description
and caveats, and its sources (BCpl8s chapters, mostly); the one by the photograph has its provenance. The
⋯ at the top right holds the options: the switches below, the 3D view's, the downloads (SVG and PNG, with
fonts embedded) and a link to the same design in the full PlateForge editor. Both are shared parts:
`src/site/ui/InfoDialog.jsx` and `src/site/ui/OptionsMenu.jsx`.
The drawing is embossed by the plate's own 3D shape, not by drawn shading: PlateForge lights the same height
map the 3D view is cut from and lays that light over the flat artwork, on the cards, the open plate, its
PNG and SVG, and **Overlay** beside a photographed specimen, where **Show only the differences**
leaves what the photograph and the reconstruction disagree on. **Embossed drawing** turns it off.
**Research lettering** switches between the letters traced from source photographs and
PlateForge's earlier dies, as PlateForge's own inspector does. These are research reconstructions,
not issued registrations. PlateForge marks samples, prototypes, souvenirs and uncertain designs,
and the cards carry those labels.

**3D** on an open plate shows it as an object in the drawing's place, at the drawing's size, with nothing
behind it; until it is built, or where WebGL is off, the drawing stays. It is built from the same drawing: a leather, porcelain, tin,
cardboard, brass or pressed-metal body with the lettering raised or fixed on, and renewal tabs, strips
and bolts as separate pieces (`src/plates/PlateModel.jsx`, on the badges' stage). It follows the
edited serial, and **Pressed**, **Porcelain** and **Leather** remake any plate in another material,
saying what the original was. The address keeps it: `?view=plates&plate=1953&model=made`,
`&model=porcelain`. It downloads as PNG (the view on screen), GLB (the model in colour, in metres) and
STL (one solid with a flat back, in millimetres, for 3D printing), beside the plate's SVG. The
materials are the ones recorded for each design; thickness, relief and the back are typical of the
material, not measured, and the viewer says so. three.js is loaded only when a plate is first shown
in 3D.

A plate with raised lettering also shows how it was pressed. **Into steel** strikes the letters between
matched dies, with crisp edges; **Into rubber** strikes them against a rubber pad, with soft edges. Each
plate opens the way BCpl8s records its dies being used, and says so when that isn't recorded and steel
is assumed. **Dies** shows the blocks themselves: the letter dies, and above them the hollow dies turned
over (they read backwards) or the rubber pad. They download as GLB and STL too. The letters are the
plate's own; block sizes, depths and edge slopes are estimates. Addresses: `&press=rubber`, `&show=dies`.

The view (`src/plates/`) is only the site's chrome. Everything else comes from PlateForge's embed
entry points, documented in its [`docs/embed.md`](vendor/plateforge/docs/embed.md):
`plateforge/bc` registers the B.C. region alone, and `plateforge` provides the renderer, the seeded
samples, export, and the family → era grouping PlateForge's own gallery uses; `plateforge/model`
builds the 3D. All are aliased in `vite.config.js` to the submodule's TypeScript source, which Vite compiles as it does Patcher's.
The plates' fonts (Barlow Condensed, Noto Sans and Serif, Pinyon Script, Noto Sans Canadian
Aboriginal) are `@fontsource` dependencies here, pinned to the versions PlateForge's font manifest
records, since its export checks each face against that manifest. PlateForge keeps its Chinese,
Japanese and Korean subsets in a separate list the embed never imports, so the build carries about
2 MB of plate fonts rather than about 94 MB. `src/plates/plates.test.js` checks that the submodule is
checked out, that the aliases reach it, and that every font it imports is installed here at the
pinned version.

To take a newer PlateForge:

```
git -C vendor/plateforge fetch && git -C vendor/plateforge checkout origin/main
git add vendor/plateforge && git commit -m "PlateForge: …"
```

If PlateForge changes a font package version, change it in `package.json` too. The test above says
which one.

---

## Paper models

**Paper Models** in the title menu (`?view=paper-models`) shows fold-up models made in
[PackCAD](https://github.com/ahzs645/packcad), each folding in 3D step by step beside its printable
sheet. The first are the two **Gallery In Transit** buses: the BC Transit livery in red and white
(`?view=paper-models&model=bc-transit`, 31 panels, 7 folding stages) and the original Gallery In
Transit bus in green, orange, blue and yellow (`&model=gallery-in-transit-original`, 27 panels, 5
stages, open bottom). Each offers its `.packcad.pdf`, which prints at actual size and also carries
the editable project, so dropping it onto PackCAD reopens the model with its stages. The files are in
`public/paper-models/`; `src/paper-models/paperModels.test.js` holds the catalogue's counts and sheet
sizes to them, and their checksums to the export they came from.

PackCAD is React 19 and TypeScript on its own three.js and the
[Atelier](https://github.com/ahzs645/atelier) engine, so the site does not import it. PackCAD ships
an embeddable viewer page ([`docs/embed.md`](vendor/packcad/docs/embed.md)): the editor's viewport,
fold solver and settlement worker without the editor. `npm run build:packcad` (part of
`build:assets`) builds it into `public/packcad/`, and the view puts it in an iframe, drawing the
model picker, stages, play and downloads itself and driving the viewer with window messages
(`src/paper-models/packcadFrame.js`). Both are submodules: `vendor/packcad`, and `vendor/atelier`
beside it, because PackCAD depends on Atelier by the sibling path `../atelier`. The build installs
each with pnpm (or `npx pnpm@9` if pnpm is not installed) only when its lockfile changes, and
rebuilds the viewer only when either pinned commit does.

To take a newer PackCAD, or the Atelier it needs:

```
git -C vendor/packcad fetch && git -C vendor/packcad checkout origin/main
git -C vendor/atelier fetch && git -C vendor/atelier checkout origin/main
git add vendor/packcad vendor/atelier && git commit -m "PackCAD: …"
```

To add a model, export it from PackCAD (**File → Export PDF Project…**, and the project as JSON),
put both under `public/paper-models/<series>/`, and add it to `src/paper-models/catalogue.js`.

---

## Identification cards

**Cards** in the Objects menu (`?view=cards`) holds the Forest Service's *England Expects* fire-prevention
card, the standard and gold CareCards, and four historical Conservation Officer card
studies: Leighton, Sinclair, Lenfesty and Fowkes. Each retains its
original scan, a reproducible authored SVG layout, an outlined export, an editable Template
Printer package and explicit source/uncertainty notes. The Leighton drawing contains no raster
images; the other three retain photographic portrait crops within their vector layouts.

The cards use the existing PofBC museum arms reconstruction or enclosed provincial mark, as
documented per record. The chosen typefaces and manually drawn signatures are reconstruction
choices, not recovered originals. Scans do not establish physical size: the initial 90 mm width
is an adjustable study setting, with the scan's insert proportions preserved.

The **Compare** view aligns the reconstruction to a fixed paper-insert crop, with opacity,
difference, offset, rotation and scale controls. Comparison registration never changes the
printed artwork. Reproducible masked ink comparisons and retained before/after proofs are in
[`research/identification/conservation-officer-cards`](research/identification/conservation-officer-cards/).

[Template Printer](https://github.com/ahzs645/template-printer) is pinned at
`vendor/template-printer`. Its framework-independent `embed/laminated.ts` builds the Three.js
preview: paper stock, two transparent films, independent film printing, rounded corners,
physical thickness, gloss and an exploded view. The Lenfesty emblem is modelled independently
because it crosses the photograph/paper seam; its placement on the film remains an unconfirmed
construction hypothesis and can be switched to the insert. No reverse artwork is invented.

**Download outlined SVG**, **Editable SVG** and **Vector PDF** export the current insert.
**Film artwork SVG** exports only the surface ink on a pouch-sized transparent artboard.
The current editable package contains the fields, open fonts and separate laminate settings
and artwork; it excludes the reference scan. **Open original in Template Printer** opens the
original package in the full pinned editor, built at `identification-editor/`. The editor owns
its React/Tailwind dependencies and local browser storage independently of the host page.

```bash
git submodule update --init vendor/template-printer
npm run build:template-printer       # also part of build:assets
npm run build:identification         # Python, fontTools and Pillow
python3 scripts/build-identification.py --proof  # plus Inkscape, NumPy and SciPy
```

The generated editor output is ignored; the source gitlink, historical assets and reconstruction
script are committed. The deployment fetches the exact pin and caches the built editor by that
revision. See [`src/identification/README.md`](src/identification/README.md) for integration details.

## Historic document arms

**Historic** (the historic arms) in the Identity builder adds four fixed historical-heading studies: arms alone,
split **BRITISH / COLUMBIA**, the two-line government caption, and a blackletter Crown-grant
heading. Choose the layout, independent arms and lettering colours, background and export margin.
The reference images are kept in the research folders, not shown beside the preview; the panel's
information button links to the research and the main sources. They include the independently
retrieved **OIC 1121/1978** government heading (page 1) and Crown-grant map heading (page 4),
OIC 832/1978, two different engravings in the same 1954 mining booklet, the Province's small
illustration of the 1906 design and the original supplied crops. The map sheet's unknown creation
date stays distinct from the order's 1978 approval date.

The shared arms path is the same provisional study used on the **1919 cardboard plate**. It is a
vector conversion of a generated master, **not a verified period engraving**. The original document
drawings differ. Noto Serif Bold, Barlow Condensed Bold and UnifrakturMaguntia Book are explicitly
identified open-font stand-ins, not recovered historical typefaces. These choices are stated in
the interface and the exported SVG metadata. No period standard for these exact headings has
been verified.

All fixed lettering is outlined, so this identity's preview and export need no font download.
Readable and compressed share links preserve the layout, palette and colour linkage. Each
identity also remembers its own linked-colour setting while switching between them. Arms alone
ignores saved lettering when choosing the Auto preview surface or calculating contrast. A bundle
exports formats and sizes of the selected heading.

[Verified sources and archival leads](research/identity/document-arms-2026-11-14/README.md)
· [New evidence sheet](research/identity/document-arms-2026-11-14/source-evidence-review.png)
· [Reference comparison](research/identity/document-arms-2026-11-13/review-layouts.png)
· [Renderer and rebuild instructions](src/documentArms/README.md)
· [Continuation validation](research/identity/document-arms-2026-11-14/validation.md)

## Visual guides

**Visual Guides** in the title menu (`?view=guides`) holds identity manuals rebuilt page by page as
drawings, from the ManualKit reconstruction project: the Province's **Visual Identity Program**
(the General, Reproduction, Sign and Vehicle manuals of 1977, and the September 1982 policy memo)
and **BC Hydro's Graphic Standards Manual** of June 1983, 156 pages in all. Each family opens to its
books, each book to a grid of its pages, and each page full size with zoom, previous and next (the
arrow keys too), its reconstruction notes, and its SVG to download. A page is linked by its address:
`?view=guides&guide=sign&page=S05`.

The pages and the viewer live in [brandkit](https://github.com/ahzs645/brandkit), a git submodule
at `vendor/brandkit`, so they can be reused for other identities and brand kits: the pages are its
BC manual pack (`vendor/brandkit/manuals/bc/`), and the view is its manual library with this site's
links added (`src/guides/guides.js`). brandkit's Vite plugin serves the pages at `visual-guides/`
in development and copies them there in the build, the address they always had.

Only the rebuilt pages are there. The reference scans and PDFs are not: the pages are live text in
open-licence stand-ins (TeX Gyre faces for Helvetica and Times) and drawn geometry. Four pages of the
1982 memo carried cropped pieces of the scan, two photographs and two handwritten signatures; each
is replaced by a labelled placeholder. brandkit's `scripts/import_visual_guides.py` copies the pages
in from ManualKit and `scripts/render-guide-thumbnails.mjs` renders the grid images; its tests check
that every page is there and that none embeds an image, and `src/guides/guides.test.js` here checks
that the submodule is checked out and every family's links go somewhere. The pages embed subsets of
TeX Gyre Heros, Termes and Cursor and of Noto Sans; their licences are served beside the pages, in
`visual-guides/font-licences/`.

---

## Stationery

**Stationery** in the title menu (`?view=stationery`) fills in the Visual Identity Program's
**General Use** stationery of 1977: the calling card (3½ × 2 in), the letterhead (8½ × 11 in,
Format A) and the No. 10 envelope. Each is rebuilt from the millimetre grid and point sizes on the
Reproduction Manual's specification sheet ([R08](?view=guides&guide=reproduction&page=R08), with R03
explaining the letterhead and card): the symbol, crest and ring, at 19, 16 and 12.5 mm; the type
hung from its specified line; the rule where the band ends. Choose a ministry from the list (every
ministry since 1976) or type one; fill in a name, title, component, address and telephone once,
and every piece uses them. Each downloads as SVG (text live), PNG or PDF (text outlined), or all
three zipped.

The pieces are data (`src/stationery/bcStationery.js`), drawn by brandkit's template engine in the
site's Helvetica (`src/stationery/helveticaFonts.js`, over the same metrics and outlines as the
lockups); the editor is brandkit's template studio. Two choices are the site's, and labelled as
such: Helvetica Medium is set in the bold the site carries, and the italic is the regular slanted.
The symbol prints in Pantone 462 brown, shown as Pantone's screen conversion (#5C462B), or in black.

---

## Brand kits, for every era

[`brandkit/`](brandkit/README.md) writes each of the Province's identities as a
[brandkit](https://github.com/ahzs645/brandkit) brand and packs it as a brand pack, one zip per
era, oldest first:

| Pack | Era |
|---|---|
| `bc-province-engraved-arms` | **Earlier engraved arms**: the full coat of arms over formal script. It starts with Grace M. McCarthy's calling card, rebuilt from a photograph as an editable template. Earlier arms also appear on 1978 documents; 1977 is not a universal cutoff. |
| `bc-province-1977` | **The Visual Identity Program, 1977**: the crest and ring, the ministerial signatures, stationery, forms, signs and vehicles of the four manuals |
| `bc-province-flag` | **The flag logo**, about 1983–2005 |
| `bc-province-arms` | **The coat of arms and BRITISH COLUMBIA wordmark** |
| `bc-province-current` | **The BC mark**, 2011 to the present, with every published ministry mark |

```sh
npm run brandkit:pack                      # every era → brandkit/out/packs/
npm run brandkit:pack -- bc-province-flag  # one era
npm run brandkit:release                   # every pack, zipped for a release
```

Each `<id>.zip` opens in brandkit by drag and drop or `?url=`; `catalog.json` lists them all and
`bc-province.bundle.zip` adds all five at once. The flag, arms and current brands are written from
the same layout code the generator draws with, so the two cannot disagree; the 1977 brand's
generator, which brandkit used to carry, now lives here and reads the symbol and ministries from
`src/`, and the engraved-arms brand reads the card's reconstruction package in
`artwork/stationery/grace-mccarthy/`. `npm run brandkit:build` writes the brand folders alone
(`brandkit/out/brands/`). The **Release brandkit packs** workflow, run by hand, rebuilds the release
zip on a clean checkout and attaches it to a GitHub Release.

---

## Posters, by series

**Posters** in the title menu (`?view=posters`) holds printed pieces rebuilt as drawings, grouped by
series. Each opens as a full-screen stage with nothing on it marked as clickable: move the pointer
across it and the part underneath comes forward while everything else settles back. Click, and the
view glides onto that part while a panel tells its history. Arrow keys step through the parts, digits
jump, `P` plays a tour, `E` exports (SVG, PDF, PNG, WebP, JPEG) and `Esc` steps back out. The place is
kept in the address — `?view=posters&poster=dont-drop-it&part=credit` — so any part can be linked to.

| Series | Posters |
|---|---|
| Ministry of Environment | **Coastal Forest** (1979–86), with its live crest-lockup studio |
| British Columbia Forest Service | Thirteen notices, campaign posters and advertisements, among them **FIRE NOTICE!**, **REWARD — A Living Forest** and **Enjoy & Protect our Forests** |
| B. C. Forest Service fire prevention | **DON’T DROP IT!**, **Don’t gamble with FIRE** and **Be Careful** (the two decals appear in Protection Bulletin No. 3, 1960) |
| Ministry of Forests, Forest Practices Branch | **Wildlife Trees** (about 2001, from the artist’s mark), told as a story too |
| Noxious Weeds, the same branch’s campaign | **Shattering the Environment** and **Explosion in Slow Motion** (posters, March 2000), each told as a story |
| Department of Public Works | **Rule of the Road** (1920 and 1921) |
| Ministry of Health | **BC’s New CareCard.** |
| Super, Natural British Columbia | Three tourism advertisements |
| British Columbia Aviation Council | **Air Facilities Map** cover |
| Expo 86 | Two art posters and **Our British Columbia**, a pavilion film poster |
| Revelstoke Bear Awareness Program | **We Are Bear Aware** (1997) |

**Stickers** (`?view=stickers`) uses the same viewer. It includes the B.C. Forest Service
**Prevent Forest Fires** sticker, its Airtanker Operations and Wildfire Management decals,
**I ♥ BC PARKS**, and both BC Ferries car decals.
Old poster links for the ferry decals open their sticker pages and retain the selected part.

The panels link on: the emblem on either Forest Service poster opens the evergreen emblem in
Departmental Logos (which links back), a service credit opens the department the Forest Service sat in on
the government diagram, a decal's authority opens the Toll Authority or the Ferry Authority there and its
flag BC Ferries' marks in Logos, and each poster links to the others in its series. Wildlife Trees' tree oval
opens the Forest Service tree oval in Departmental Logos (which lists the poster under *On the posters*), and its
arms signature opens the Ministry of Forests in 2001 on the government diagram, with its lockup. Every claim
that is not established — a date, a typeface, an ink — is said to be so.

**Story mode.** A poster whose parts each carry a `story` (a list of paragraphs) gets a **Story** button
(and `S`): the panel becomes one scrolling column of chapters, one per part, and the drawing follows the
reading, gliding onto each part and lighting it as its chapter reaches the reading line. Stepping any other
way (the dock, the arrow keys, a click on the drawing, the tour) scrolls the column to match. It is kept in
the address as `&story=1`. Wildlife Trees is the first, read as it is drawn: from the broken top of the tree,
past the six animals, to the roots, then down the copy to the two marks.

**Wildlife Trees** is the largest drawing on the site, so it is handled differently: a lighter copy of its
45 MB master (14.8 MB, 1,960 paths, about 4.5 MB compressed; see
[`artwork/posters/wildlife-trees/`](artwork/posters/wildlife-trees/README.md)), fetched as a file rather than
built into a script, never fetched ahead of being opened (`prefetch: false` in its catalogue card), and a
small JPEG for its card.

**The Noxious Weeds pieces** are rebuilt from their supplied PDFs by
[`artwork/posters/noxious-weeds/build.py`](artwork/posters/noxious-weeds/README.md): their photographs
are the PDFs' own JPEGs, as files; their copy, in fonts the PDFs never carried, is set in chosen free
substitutes and outlined; and each element is tagged with its part (`data-part`, which a part's
`layer` can select). A weed that is part of a composite photograph gets a highlight (`data-highlight`):
a copy of the photograph masked to it, shown only while the spotlight is on it (`pv-lit`), so the weed
stays bright as the rest settles back. Their signatures link to the Ministry of Forests in 2000 and to
the same branch's signature on Wildlife Trees, and a weed that is on more than one piece links to it there.

Wildlife Trees opens at once on a 198 KB four-tone preview and sharpens when the drawing
arrives: a module can give the viewer a light stand-in as its drawing and an `upgrade` that resolves to
the real one, which replaces it without moving the view. Add `&frames=1` to the address to see how many
frames each zoom draws and how long they take, to check a drawing on a real device.

**Coastal Forest** was its own app, [coastal-forest-poster](https://github.com/ahzs645/coastal-forest-poster),
and imported this repository's renderer through an alias; it now lives here, importing the same
modules directly.

**Adding a poster** is three steps: a folder under `src/posters/` with its drawing and its parts,
an entry in `src/posters/catalogue.js`, and a loader in `PostersView.jsx`. A part is a box in the
drawing's own units, a `layer` selector to spotlight, and a panel. Panels can be data —
`src/posters/forest-service/posters.js` writes every part as paragraphs, facts, palettes, notes and
links (and, optionally, a `story` for story mode) — or components, as the coastal poster's are, through a `useExtras` hook that can also take over
the frame and the export targets. Where parts overlap (a badge's lettering and the cigarette laid
across it), `hit: 'shape'` makes the drawn shapes of the layer the hotspot instead of its box. A new
series is one more entry in `SERIES`. `src/posters/catalogue.test.js` checks that every part sits on
its drawing, names layers the drawing has, and that every link lands somewhere that exists. The
supplied reconstruction packages are in [`artwork/posters/`](artwork/posters/README.md).

---

## Airports, arms, publications, certificates and careers

Five smaller sections, each a view in the title menu:

- **Airports** (`?view=airports`): the province's land airports, water aerodromes and heliports, with
  the artwork found for the ones that have a mark. `airport` opens one; the research
  is in [`research/identity/airports-2026-11-25/`](research/identity/airports-2026-11-25).
- **Coats of Arms** (`?view=arms`): the Province's arms with their dated specimens from the 1895 design on,
  and the arms of universities, colleges, public bodies and municipalities. `holder` opens one.
- **Publications** (`?view=publications`): Provincial Museum handbooks, Recreation and Conservation annual
  reports, forest and outdoor-safety guides, turned over as books in 3D. Adding a book is a
  folder: see [`src/publications/README.md`](src/publications/README.md).
- **Certificates** (`?view=certificates`): a 1961 Certificate of Training as a specimen, a reconstruction and
  a form to fill in, with a guilloché border generator (`src/certificates/bc-guilloche-generator.mjs`).
- **Careers** (`?view=careers`): the career pages of public bodies and local governments, and saved
  CivicInfo BC job searches. The links come from
  `src/government/organizationLinks.json`. Each organization also links to its page here and, where its
  employer is known, its salaries; run `npm run build:career-links` after changing the links or the employers.

Police Services has [its own guide](docs/police/README.md).

---

## Historical health maps

Open **Health Maps** in the view menu, or link to `?view=health-map&layer=councils&area=<id>`.
Five tabs show the province as it was divided before and at the December 2001 consolidation:
the **11 regional boards, 34 community councils and 7 service societies** of the 1997 Ministry
maps (published by the Auditor General in March 1998), the **20 Statistics Canada regions** of
2000, and the **five health authorities as they stood on 12 December 2001**. Select any area to
see its organization's dates, earlier names, LHA make-up, how closely it matches the printed map,
and the related boards, councils, societies and successor authority. A toggle lays the original
printed map, georectified, over the boundaries. Organization records link back to their map area.

Every boundary is a union of modern local health areas (LHAs). Each printed map panel, insets
included, is georectified to the modern LHA linework (held-out median error 0.2–0.7 km), and each
printed region takes the LHAs it covers by at least half. The boards plus councils, and separately
the statistical regions, cover all 89 LHAs exactly once; each society is exactly its councils.
Rebuild with `npm run build:health-map` and `npm run build:health-boundaries`; see
[`research/health-geography/README.md`](research/health-geography/README.md) for the method, inputs,
decisions and sources. `npm run preview:health-map` serves the feature alone at port 4174 without
the licensed artwork fonts; add `-- --build` for a standalone production preview.

## Requirements

**Node 20.19+ or 22.12+**, **a copy of Helvetica**, and ten git submodules. A copy of **Adobe
Garamond Pro** is optional and widens the current era's alphabet.

### The submodules

[`vendor/plateforge`](https://github.com/ahzs645/plateforge) is the licence-plate renderer and
B.C. plate data behind **Licence Plates** (above). Like Patcher, it needs no build step; it is
marked `shallow` in `.gitmodules`, since its history carries large review images the site never
uses.

[`vendor/signforge`](https://github.com/ahzs645/signforge) draws the road signs in **Road Signs** (above) and keeps their history and
overlap maps. It needs no packages here either.
[`vendor/sheetmetalsigns`](https://github.com/ahzs645/sheetmetalsigns) draws the street-name signs beside them. It needs no
build step and no packages.

[`vendor/patcher`](https://github.com/ahzs645/patcher) is the patch library and embroidery
digitizer behind **Patches** (above). It needs no build step: Vite compiles its source directly.


[`vendor/brandkit`](https://github.com/ahzs645/brandkit) is the manual library behind **Visual
Guides**, with the BC manuals' pages, the template engine and studio behind **Stationery**, and the
engine and packer the era brands in [`brandkit/`](brandkit/README.md) are built and packed with. It
is a project of its own, with its own site: brand kits (logos, business cards, letterhead, social
graphics, a brand guide, web files) generated in the browser from one `brand.json`. Vite aliases
its source (`brandkit`, `brandkit/studio`, `brandkit/manuals`) as it does Patcher's, with React
deduplicated so its components share this app's; modules Node's test runner loads import it by
relative path. Its export module (`src/export/render.js`) makes this site's PNG, JPEG, WebP and PDF
files and saves every download (`src/export/download.js`), and its pattern scripts
(`scripts/brands/`) draw the 1977 era's pattern studies from the data in
`brandkit/scripts/lib/patterns/`. A newer brandkit may import packages this site does not have yet:
the build names each one, and it belongs in this site's `package.json`. To take a newer brandkit:

```
git -C vendor/brandkit fetch && git -C vendor/brandkit checkout origin/main
git add vendor/brandkit && git commit -m "brandkit: …"
```

[`vendor/json-url`](https://github.com/ahzs645/json-url) compresses a lockup configuration into a
share link. It gitignores its own `dist/`, and every entry in its package `exports` points there,
so it has to be built before Vite can resolve the import. `npm run vendor:build` does that, and
`prepare`, `dev` and `build` all run it for you. It is a no-op once built, so the dev loop pays
nothing for it.

[`vendor/geo-toolkit`](https://github.com/ahzs645/geo-toolkit) is the map toolkit behind **Health
Maps** (above). Its source is TypeScript with Tailwind-processed CSS, so the site imports its built
`dist/`: `npm run build:geo-toolkit` (part of `build:assets`) builds it, and only again when the
pinned commit or its lockfile changes.

[`vendor/packcad`](https://github.com/ahzs645/packcad) is the fold-up model viewer behind **Paper
Models** (above), and [`vendor/atelier`](https://github.com/ahzs645/atelier) is the engine it
depends on by the sibling path `../atelier`. `npm run build:packcad` (part of `build:assets`)
builds the viewer into `public/packcad/`.

[`vendor/template-printer`](https://github.com/ahzs645/template-printer) is the card editor and
laminated 3D preview behind **Cards** (above). `npm run build:template-printer` (part of
`build:assets`) builds the editor at `identification-editor/`.

### Helvetica

The artwork is set in real Helvetica — verified, not assumed: the advance widths in the source
files match Helvetica's to five decimal places, and no other face on the machine comes close. macOS
ships it at `/System/Library/Fonts/Helvetica.ttc`, which is where the build looks by default.

```sh
FONT_SOURCE=/path/to/Helvetica.ttc npm run build:fonts   # elsewhere, or another licensed copy
```

Helvetica is licensed, so the subset faces the build produces are **not committed** —
`src/fonts/generated/` and the `src/fonts.css` that points at it are both gitignored and rebuilt on
each machine. `npm run dev` and `npm run build` do that for you.

`src/logo/fontMetrics.js` *is* committed. It holds advance widths and side bearings, not outlines,
and it is what lets the layout engine measure text in Node — including in CI, on a machine with no
Helvetica at all.

### Adobe Garamond Pro, optionally

The current era's wording is set in the serif its marks are drawn with, which is Adobe Garamond Pro.
The letters the published artwork *itself* contains were recovered from that artwork and are
committed, so every official ministry name works out of the box, as do the capitals lifted from
older marks. The rest of the alphabet — the letters that appear in none of them — has to come from
the font:

```sh
GARAMOND_SOURCE=/path/to/adobe-garamond-pro npm run build:current-extras
```

**`GARAMOND_SOURCE` has no default, deliberately.** Picking a licensed font up off the machine
automatically would mean an ordinary `npm run build` quietly bundled it, and a deploy published it.
Without the variable the build simply produces a smaller alphabet, and the app names any letters it
cannot set rather than dropping them silently.

---

## How it fits together

```
artwork/                     the supplied artwork — the source of truth for every era
  crest/, current/, flag/    the arms' wordmark, the ministry-marks PDF (and older marks, in
                             current/lifted/), the flag SVG
  one-offs/                  the gallery's marks, as published, and what each is
  hydro/                     BC Hydro's 1990 artwork and the logo pages of its current guidelines
scripts/
  build-mark.mjs             extracts the mark, proves all three copies are identical
  build-fonts.mjs            subsets Helvetica, emits the metrics table and the glyph outlines
  build_crest.py             extracts the arms and their wordmark (relative arcs, hence Python)
  extract_current_marks.py   lifts the published ministry marks out of the PDF, unchanged
  recover_current_names.py   reads their wording back, from the outlines and the PDF's text layer
  build-current-glyphs.mjs   the alphabet and metrics the current era typesets from
  lift-current-letters.mjs   the capitals that alphabet lacks, from older published marks
  build-one-offs.mjs         the gallery's one-off marks, lifted from their artwork
  build-hydro-serif.mjs      BC Hydro's 1961 serif (TeX Gyre Termes) as metrics, kerning and outlines
  extract_hydro_marks.py     BC Hydro's 1990 and current marks, lifted from their artwork
  letterFit.mjs              finds the letters in drawn type, and the line they were set on
  build-vendor-json-url.mjs  builds the share-link submodule
  sfnt.mjs, svgPath.mjs,     the font and path surgery those need
  svgAbsolute.mjs
  compare-artwork.mjs        re-renders each lockup over its original and diffs them
vendor/json-url/             submodule — compresses a configuration into a share link
vendor/brandkit/             submodule — the manual library and BC manual pages, and the template
                             engine and studio the stationery is drawn with
brandkit/                    every era as a brandkit brand: sources, generators, and the pack script
vendor/patcher/              submodule — the patch library and embroidery digitizer
vendor/plateforge/           submodule — licence plates: the B.C. region data and its SVG renderer
vendor/signforge/            submodule — road signs: B.C.'s catalogue, its history and their drawings
vendor/sheetmetalsigns/      submodule — street-name signs: B.C.'s data and its renderer
vendor/geo-toolkit/          submodule — the map toolkit the health maps are drawn with
vendor/packcad/              submodule — the paper models' fold-up viewer
vendor/atelier/              submodule — the engine PackCAD is built on
vendor/template-printer/     submodule — the identification cards' editor and laminated preview
src/
  assets/                    generated artwork: the mark, the flag, the arms, the Parks frame
  logo/                      the framework-free core: layouts, measurement, colour, rendering
  flag/                      the flag identity, its palettes, and the BC Parks badge
  crest/                     the coat-of-arms identity
  current/                   the published marks, and the alphabet their wording is set in
  gallery/                   marks the generator does not make, in collections by whose they are
  hydro/                     BC Hydro's signatures, the manual's rules, and its view
  export/                    SVG/PDF/PNG/WebP/JPEG, single files or a zipped bundle
  ministries/                the ministry list and its search
  guides/                    the Visual Guides: brandkit's manual library, with this site's links
  stationery/                the 1977 General Use stationery, as brandkit templates
  site/                      the React generator UI
```

### Reusing the core

The package has no framework dependency below `src/logo/BcLockup.jsx`. `renderLockupSvg()` returns
a complete SVG document as a string and runs anywhere:

```js
import { renderLockupSvg } from './src/logo/renderLogoSvg.js'

renderLockupSvg({
  layout: 'horizontal',
  ministry: 'Ministry of Water, Land and Resource Stewardship',
  color: 'white',          // sets both halves at once…
  markColor: 'gold',       // …unless one of them says otherwise
  background: 'green',
  padding: clearSpacePadding('snug')
})
```

`resolveLockup()` returns the resolved geometry — box, mark position, per-line baselines — without
drawing anything, for callers placing the lockup inside a larger drawing. In React:

```jsx
import { BcLockup } from './src/logo/BcLockup.jsx'

<BcLockup layout="stacked" ministry="Ministry of Forests" color="white" background="green" />
```

The component renders the markup that the exporter produces, rather than rebuilding it as React
elements, so the preview cannot drift away from the download.

---

## The mark is stored once

The three source files are three exports of one Illustrator artboard, and each carries a full copy
of the provincial mark — about 21 KB of path data, three times over, at three different positions
on the board.

`npm run build:mark` normalises all three to a common origin, compares them coordinate by
coordinate, and writes the drawing out once:

```
mark verified identical across 3 lockups (largest coordinate delta 0.010)
497.02 × 497.19, 26 shapes, 21.4 KB
→ src/assets/markup.js (42.8 KB of duplicated path data dropped)
```

The comparison is numeric with a 0.011-unit tolerance, because Illustrator wrote two decimal places
against three different artboard offsets and the same point can land either side of a rounding
boundary. The shapes carry no `fill` of their own — colour inherits from the wrapping `<g>` — so one
copy serves every colourway with no markup rewriting at render time.

The check matters more than the saving: if a future artwork drop changes one lockup's mark and not
the others, the build fails loudly instead of silently blessing whichever file was read first.

---

## Checking the reconstruction

`npm run compare` re-renders each lockup through the generator, crops the original to the same
frame — aligned on the mark, the one element guaranteed to be shared — and writes a difference
sheet to `tmp/compare/comparison.png`. It needs `python3 -m pip install cairosvg pillow`.

Measured against the source artwork, per text line:

| Lockup | Line widths | Position |
|---|---|---|
| Stacked | exact | 0.78 units |
| Horizontal | exact | 0.00 horizontal, 7.83 vertical |
| Centred | exact | 19.1 and 28.0 units |

Every line's width matches the original exactly. The position differences are deliberate, and all
three come from the same decision: the reconstruction is built on a rule, and the originals were
placed by hand.

- **Stacked** aligns the mark to the leftmost ink in the whole text block; the original aligns it
  to the `P` of *Province* specifically. 0.78 units apart, and the rule does not depend on which
  letter happens to come first.
- **Horizontal** centres the mark on the text's cap band. The original sits it 7.83 units higher —
  1.6% of the mark's height.
- **Centred** actually centres. The original's two lines are 19 and 28 units off centre, and
  disagree with *each other* by 9, so there is no single offset that could have been copied.

These numbers are pinned by the tests in `src/logo/renderLogoSvg.test.js`, so they cannot drift
without a test failing.

### The other three eras

They have no Illustrator source to diff against, so they are checked against printed references
instead — seventeen documents for the flag identity and twelve for the arms, rasterised and
measured rather than eyeballed. All of them reproduce.

The method that matters is measuring each drawing's **own aspect** before trusting any reading
taken from it. A height read off a reference is only meaningful once you know you have found the
right drawing at its true scale, and that check caught both a misidentified arrangement and a
proportion that turned out to have two printed values rather than one. Every constant in
`src/flag/flagLayout.js` and `src/crest/crestLayout.js` carries the readings it came from in a
comment, including the ones that disagree.

Where the documents genuinely disagree the readings are kept as choices rather than averaged into a
value that matches none of them. Averaging was the failure mode throughout this project: a mean
across off-standard published marks, a single stacked proportion standing in for two, one ministry
size standing in for three.

---

## Exports

| Format | Notes |
|---|---|
| **SVG** | Both faces inlined as base64 `@font-face`, so the file is self-contained |
| **PDF** | Real vector, page sized to the lockup, type still live and selectable |
| **PNG / WebP** | Transparency preserved; 512–4096 px wide |
| **JPEG** | No alpha channel, so it is composited onto white |

### Live text or outlines

Vector exports keep their type live by default, with both faces embedded — the file stays
editable, selectable and searchable. **Convert text to outlines** turns each letter into a path
instead, which is what a printer usually means by "supply it with the text outlined": nothing in
the file refers to a font any more, so nothing can substitute one.

Outlining is not an approximation. The pen arithmetic in `src/logo/textOutline.js` mirrors
`measureLine()` exactly, and the tests measure the emitted path data back and compare all four ink
edges against the layout model — they agree to within 0.01 of a unit, without involving a
rasteriser at all.

It usually makes the file *smaller*, because the embedded font goes away with it:

| | Live text | Outlined |
|---|---|---|
| SVG | 172 KB | **36 KB** |
| PDF | 122 KB | 140 KB |

The glyph table is about 200 KB and loads on demand, so it costs nothing until someone asks for it.
The accessible `<title>` is kept either way — outlining removes the text from the document, and
that title is then all a screen reader has.

The viewBox hugs the ink — actual glyph extents, not the font's full ascender and descender — so a
lockup with no descenders carries no empty band beneath it. **Clear space** then adds a margin on
top of that, measured as a fraction of the mark's width so the proportion holds at any size. Where
the lockup has a background colour, the colour fills the margin too, so clear space also decides how
much of a coloured panel the export is. `None` is available for a logo being dropped into someone
else's layout, but it is not the default — type set hard against the edge of a coloured panel reads
as a mistake.

Formats the browser cannot encode are detected and disabled rather than offered and then quietly
substituted.

### Colour, and the transparent case

The mark and the type take their colours independently; `color` is a shorthand that sets both, and
the UI keeps them linked until you say otherwise.

A transparent export has no background of its own, so the generator reports contrast twice — against
white and against black — and names whichever of the mark or the type is the weaker of the two. A
white lockup is 1:1 on white and 21:1 on black, and both numbers are worth knowing before you hand
the file over.

The preview surface follows from the same reasoning. On **Auto** it turns dark when the artwork
would otherwise be invisible against a light page, which is the one case where a preview actively
misleads. It is a preview control only and is never part of the export; the checkerboard appears
only when the export really is transparent, so the pattern always means the same thing.

---

## Bundles

**Bundle** in the download panel renders the cross-product of the lockups, formats and pixel widths
you tick, and zips it:

```
bc-ministry-of-forests/
  stacked/       …-stacked-ffffff.svg  .pdf  -1024.png  -2048.png
  centred/       …
  horizontal/    …
  columns/       …
  README.txt     what is in the box, and which file to hand a printer
```

Everything goes through the same `renderLogoBlob()` as a single download, so a bundled asset is
byte-for-byte the one you would have got on your own. The default selection is 16 files; ticking
everything is 56, and the button says so before you commit to the work. Already-compressed formats
are stored rather than deflated, which costs nothing and saves the time.

---

## Share links

The address bar follows the generator as you choose, so reloading, bookmarking or copying the
address reopens the lockup on screen, and **Copy link** copies that address in one tap. The whole
configuration is in the URL — there is nothing to upload and nothing stored anywhere. [`@firstform/json-url`](https://github.com/ahzs645/json-url) does the compression,
with two of its transforms doing the work on length: defaults are stripped, so a link carries only
what was changed, and the survivors are renamed to single letters.

| Configuration | Token |
|---|---|
| Untouched | none: the address is bare, or only names the identity (`?era=document`) |
| One change | 36 characters |
| A typical lockup | ~145 characters |
| Everything changed | ~195 characters |

The engine is pinned to json-url's `lz` codec, and a test asserts that across the whole size range.
That pin started as a workaround: json-url's `raw` codec (plain base64) is the natural pick for the
smallest payloads, but its base64 helper reached for Node's `Buffer` global, so a raw token
compressed happily in a browser and then threw on the way back. The asymmetry made it a problem for
whoever *opened* a link rather than whoever made one, and it only appeared on payloads small enough
for the engine to choose raw — which is the common case of a nearly-default lockup.

That is now fixed upstream in json-url (base64url is implemented locally against the `buffer`
package, as the rest of that library already does). The pin stays anyway: one codec that works at
every size is simpler than two, and the few characters raw would save on a short link are not worth
the branch.

A decoded link is treated as hostile, because it is: it arrives from whoever wrote the URL, not
from whoever opens it. `sanitizeShare()` coerces every field back into something the app could have
produced — enumerated values must be in their enum, booleans must be booleans, text is capped and
stripped of control characters, and a colour must match a pattern that cannot contain a quote or an
angle bracket. The renderer escapes what it interpolates as well; the two are independent.

The engine is loaded on demand, so a visit that neither arrives with a link nor changes a setting
never downloads it.

`src/site/lockupAddress.js` keeps the address and the lockup in step:

- It writes 400 ms after the last change, replacing the current history entry. Typing or dragging
  through the colour picker is one write, which keeps under Safari's limit of 100 in 30 seconds. A
  compression that finishes late is dropped if anything newer has been chosen or the address has moved.
- At the default settings the address carries nothing. Other parameters are left alone.
- Another view's address never carries the lockup. Back restores the one its entry holds; returning
  through the menu puts the current one back.
- Leaving before a change has been compressed, or without the engine (offline), writes the readable
  `?c=` form below instead. A `?c=` link that was opened stays as written until something is changed.

Left out: the **Preview on** surface, which is how you are looking at the lockup; the **Download**
choices (format, width, outlines, bundle), which are not part of it; and the settings of the other
identities, since a link describes the one on screen. Text is held to 200 characters a field, the
length a link has always restored. The generator takes no uploaded files.

---

## For agents

Two things here are aimed at software rather than people.

### Handing over a configuration

An agent that has read the manifest can describe exactly the lockup it wants — and then needs a way
to hand it over. `capabilities.json` describes the generator's *browser* exports; it is not itself
an export, so without this the only route was writing the settings out as instructions for a person
to re-enter by hand.

So the configuration is a documented object, in the same vocabulary as the manifest and the tools:

```json
{ "lockup": "columns", "ministry": "Ministry of\nEnvironment", "markAlignment": "top",
  "markColor": "#eee3c0", "background": "transparent", "clearSpace": "none" }
```

Pass it URL-encoded as `?c=…` and the generator opens with those settings already applied, ready to
export — or paste it into the **Configuration** box on the page. Absent fields keep their current
value, so a partial object changes only what it names. **Copy readable link**, beside that box, goes
the other way.

### capabilities.json

[`/capabilities.json`](https://ahzs645.github.io/PofBC/capabilities.json) states the whole option
space in one fetch: every lockup with the artwork it was derived from, every format and whether it
holds transparency, the palette, the clear-space presets as both a rule and a number, the ministry
list with the date it was last checked, and how share links are formed. It is generated by
`scripts/build-capabilities.mjs` from the same constants the application imports, so it cannot
drift from what it describes — adding a lockup updates it for free, and a test asserts the two
agree.

It is written in the vocabulary the URL and the tools below accept, so a value read out of it can
be passed straight back in.

### WebMCP

Where the browser implements [`navigator.modelContext`](https://webmachinelearning.github.io/webmcp/docs/proposal.html),
the page registers seven typed tools, so an agent calls them instead of hunting for the right button:

| Tool | |
|---|---|
| `get_lockup_state` | The current lockup, wording, colours, the size it would export at, and its contrast |
| `set_lockup` | Lockup, ministry, second line, wordmark, alignment, clear space — any subset |
| `set_colours` | Mark, type and background, independently |
| `export_lockup` | Downloads in any supported format, optionally with the type outlined |
| `get_share_link` | A URL reproducing the current lockup exactly |
| `list_current_marks` | The Province’s ministries and the official wording of their marks, in English and French, with the code to pass to `set_lockup` |
| `find_ministry` | Searches the listed ministries, ignoring case and punctuation |

Their JSON Schemas enumerate their options from `LAYOUT_ORDER`, `EXPORT_FORMAT_ORDER` and the rest,
so a tool can never offer something that does not exist.

WebMCP is a W3C draft and currently a Chrome preview, so this is written as pure progressive
enhancement: where the API is absent nothing runs, and the page behaves exactly as it always did.
Nothing else in the app depends on it.

**What was deliberately not done.** An `llms.txt` was considered and skipped — no major provider
documents reading one at inference time, and an analysis of 300,000 domains found no measurable
effect, so it would have been decoration. The accessibility tree is what browser agents actually
read today, and that is served by the ordinary ARIA and labelling the UI already uses.

---

## The government, and its timeline

A **Government** button opens the Province's structure as a radial graph, modelled on
[graph.civlab.org](https://graph.civlab.org)'s diagrams of the US government: the people at the
centre, the three branches as sectors of a disc, each tier of authority a ring further out, shape
for the kind of body and colour for its branch. Choosing a body turns the disc until it sits at six
o'clock, draws what it is connected to, and opens a panel with who leads it. The surfaces follow
the model's warm stone; the branch colours are taken from the BC identity palette the generator
already draws with, and the people are the sun.

Current organization records link to official websites, profiles and careers in Government, Related
bodies and the Gallery. The “i” on the Government **Sources and caveats** card offers a JSON download keyed by
the atlas, Related bodies and gallery record IDs. An organization can have a dedicated careers
page, a role-specific recruiting page, or a named shared recruiter such as the BC Public Service
or PHSA. The file records the review date and source URLs. A null link marks a page that could
not be verified. Official profiles and documents are labelled with their source type.

The Gallery link review includes municipalities, regional districts, airports, agencies, service
brands, and historical subjects. `galleryStatus` records whether the subject is current, historical,
or unconfirmed. `reference` links the subject's published evidence. For a local government without
a verified recruiting page, `careersSearch` opens CivicInfo BC with the employer filter applied.

Beneath it, a **timeline** runs from Confederation in 1871 to today. Moving it carries every body
from where it stood to where it stands in the new year, so a reorganisation can be watched rather
than inferred. The strip shows the premiers by party, each election, how many ministries changed
each year, and the four government-wide identities this generator draws. That last strip is the point of putting
the two together: a ministry chosen on the timeline is shown in **the lockup of its own year**
(the flag for 1986, the arms for 2003, the sun and mountains since 2005) and opens in the
generator in that identity.

- **A year is read at its last day** (or today, for the present), so the year of a reorganisation
  shows the government it ended with rather than the old and new ministries side by side. A
  ministry that began and ended within one year is shown in that year.
- **The ministry history is corrected on the way in, not in place.** `src/ministries/history.js`
  is a faithful record of the BC Archives diagram and stays so. `src/government/episodes.js` closes
  the eleven episodes it leaves open although they were renamed, adds what happened after its last
  revision (Jobs and Economic Growth, July 2025, and the November 2024 splits and merges it records
  only as endings and beginnings), and **binds each rename to the pair of runs it joins**. Renames
  in the source are keyed by name, and a name can run three times: bound by name, the 2022 Ministry
  of Forests would appear to have become Forests and Lands, which the 1976 one did in 1986.
- **Every year has its people.** Who held each ministry comes from the Legislative Library's
  *Executive Council Appointments 1871–1986* and its cabinet lists since (1,254 terms, matched to
  all 252 ministry episodes). The Speaker, the officers of the Legislature and the three
  chief justices are those in office that year. Crown corporations and agencies appear in the
  years they stood, including the ones since wound up — the Provincial Police, the PGE, BCRIC,
  Expo 86, BC Ferries as a Crown corporation — each with what it came from and became. Which
  ministry answered for a body is shown where a source states it; otherwise it is placed beside
  the forerunner of the ministry that answers for it today, and the panel says so. Only the
  present has deputy ministers, chief executives and staffing (`src/government/currentData.js`,
  checked 2026-09-25).
- **The history is built, not typed.** `scripts/build-government-history.mjs` reads the research
  files and writes `src/government/historyData.js`, matching each portfolio to the episode it
  headed and keeping every record's source (`npm run build:government-history`). The research
  itself is committed in [`research/`](research/README.md), which explains how to add to it, how
  to record an editorial decision between competing sources (`research/decisions.json`), and what
  is still wanted ([`research/WANTED.md`](research/WANTED.md)). Portfolios that headed no ministry of their own — President of the
  Council, Deputy Premier, the "Minister Responsible for…" roles — are left unmatched and listed.
- **Marks are drawn for the page.** A ministry's mark sits on the panel with no ground of its own:
  the current mark in its Colour version on light and its Reverse version on dark, the flag in its
  three inks on light and in one ink on dark (its white is the page showing through), and the arms
  and crest lockups in the page's own ink.
- **The identities' dates are estimates.** The flag from about 1983, the arms from 2001, the current
  mark from 2005; the crest lockups are dated only by naming a "Ministry", a word used from 1976.
  Each era carries its confidence and evidence in `src/government/timelineData.js`.

The view takes the whole page, as its model does. The site's views are now a menu off the title
("Province of British Columbia / Generator ▾"), which the government view carries in its
breadcrumb. The legend is the model's: every kind of body and every kind of line can be hidden,
including the ministers' head circles. A **Graph | List** switch shows the same year as a list —
each ministry with its minister and the bodies answering to it — for reading on a phone or with a
screen reader.

The diagram's outline is the government's own shape. Each branch is one territory from the
centre to the rim, separated from the next by a seam of constant width; each ministry's family of
Crown corporations and agencies packs beyond it, up to three deep, and a family that needs more
room than the band gives pushes a tooth out of the rim to hold it — so the cog changes with the
year. Beyond their parents sit **sub-agencies** as dots, as the model draws its own: 243 of them
today, from ministries' divisions (BC Wildfire Service, BC Parks, Service BC) and the
administrative tribunals to the Crowns' subsidiaries (Powerex, BC Cancer), researched into the same
build as the rest of the history.

Most were collected from 2026 sources and have no start date, so before today they are drawn only
when "Undated bodies" is on. A reviewed tranche (`research/history/sub-agencies-researched.json`,
2026-09-26) dates 52 of them and adds 40 that are gone, as claims rather than a finished history:
each start says what it dates (the Civil Resolution Tribunal's 2016 commencement, not its 2012
assent), an end is exclusive (GPEB stands until the day IGCO replaced it), and a name or parent is a
period only where a source gives one — a single sighting places it in that year alone. Where the
review dated a parent, a body is not placed under it outside that period (BC Renal joins PHSA in
2002, not at its 1997 founding); where nothing names a parent, it is drawn apart in the no-ministry
lane; and a start the review could not settle (WorkBC, Powertech) says so — BC Timber Sales' was settled
by a recorded decision. The brief listing what is still missing for every sub-agency
(`research/sub-agencies/BRIEF.md`) is regenerated from the data by `npm run build:research-brief`.

**The health authorities have their own ancestry.** Following the institutional-history research of
2026-10-21, the five geographic authorities no longer share one generic "1997 regional boards"
predecessor: each came from the boards and councils Schedule A of B.C. Reg. 293/2001 names (3, 17,
13, 5 and 6 of them), and those boards from the councils the December 1996 orders folded into them —
Prince George's council into Northern Interior, Northern Interior into Northern Health. The seven
community health services societies passed their services on rather than amalgamating, so the
Cariboo society's went to both Interior and Northern. A body whose start no source gives is drawn
from the first day a source shows it, and says so; one with neither stays in its successor's
"Came from" list without being drawn. PHSA is a society of its own (12 December 2001), not a sixth
successor of the boards. A primary-evidence follow-up then dated every board and council from its
original designation order (Northern Interior on 17 November 1994), drew each under the name it
had that year (the Upper Fraser Valley Health Board of 1994 is the Fraser Valley Health Region of
2001), and stated which ministry each answered to, so 1997 shows the 52 bodies of that system and
the societies stand until the registry dissolved them in February 2002.

**Every body's line to the people.** Choosing a body draws its whole line of accountability, not
only its nearest connections, as [graph.civlab.org](https://graph.civlab.org) does: a health
authority to its ministry, the ministry's minister to the Premier, the Premier to the Assembly whose
confidence they hold, the Assembly to those who elect it. Every route is kept — beside the Assembly's
confidence, the Lieutenant Governor's appointment of the Premier is drawn too, and the panel says
the Crown is not elected. The people's sun lights up when the line reaches it; a line that would
cross the centre bows round it; each line names itself when pointed at, the people's with the
number of members they elect. The panel lists each step and marks any the sources do not state for
that year. Partnerships, funding and the rest are not part of it, and FNHA, the Crown and the
courts have no route. The people are described as more than the electors, and a year before 1949
says whom the franchise left out.

**An atlas, not just an org chart.** Following the BC government atlas research package of
2026-09-25 (its model notes and acceptance cases are what the tests in
`src/government/atlas.test.js` check):

- **Typed, dated events** (`src/government/eventsData.js`, built by
  `npm run build:government-events` from the package's seeds and the follow-up research): a
  function's origin, a unit's establishment, legal and operating names, logo changes, appointments,
  transfers — each at the precision its source gives. "1957" stays 1957, never 1 January.
  WorkSafeBC is the Workers' Compensation Board's operating name, not a second body.
- **Typed relationships.** Only a stated ministerial responsibility draws a line. Appointments,
  funding and reports tabled are listed but never drawn as a reporting line. FNHA is a *partner* of the
  Ministry of Health, not a child of it. A body with no stated ministry stays visible in a lane marked
  "no ministry established" rather than being attached to a plausible one.
- **Unknown is not absent.** "Undated bodies" in the legend draws, faint and dashed, bodies whose start
  no source gives.
- **Evidence and freshness.** Every claim on a card links its source. What only the present records
  says when it was checked.
- **The Lieutenant Governors** follow the Legislative Library's list: commission, effective date and
  swearing-in are separate, and the 1920 administrator is kept but marked unverified.
- **Staffing** is FTE by fiscal year from the Public Accounts' Statements of Staff Utilization,
  budget and actual kept apart. **The 43rd Parliament** lists each member's party at election apart from
  every dated caucus change. **The 2026 election** is a sequence of scheduled stages with no results
  until they are published. These come from `npm run build:government-atlas`.
- **Compare** two years for an account of what changed. **Coverage** (under Sources) reports how much
  is known, each figure with its denominator.
- **Logos** carry provenance, fidelity, dating and rights status. A shelf lists the marks still being
  sought — ICBC, BCLC, BC Ferries, BC Transit, WorkSafeBC — with no artwork drawn.

The year and the chosen body are in the address bar (`?view=government&year=1986&node=…`), so a
view can be shared. The view loads only when opened, as the gallery does.

## What every view shares

These are each kept in one place, so changing it there changes the whole site.
`src/site/viewStandards.test.js` fails when a view goes its own way, and when a new view is not listed in it.

| What | Where |
|---|---|
| How a date reads ("2 December 1996") | `DATE_ORDER` in `src/site/dates.js`; `'month-first'` turns the whole site to "December 2, 1996" |
| The browser tab's title, naming the open record | `usePageTitle` in `src/site/pageTitle.js` |
| What a link to a missing record says | `src/site/RecordNotFound.jsx` |
| Search kept in the address (`q`) | `src/site/useAddressText.js` |
| Search box, filters, result count and "Show more" | `src/site/ui/Directory.jsx`; `DIRECTORY_PAGE` is how many a list shows first |
| "Show all" under a long group (a family of plates, an organization's patches) | `useOpenGroups` and `ShowAll` in `src/site/ui/Directory.jsx`; `groupPreview.js` says how many show first |
| Dropdowns | `src/site/ui/Select.jsx` |
| Phone text no smaller than 16px in fields, so iPhones do not zoom in | the last rule in `src/site/site.css` |

Every pull request runs the full test suite, a render of the catalogue pages (`npm run check:views`), and a check
that the generated government and salary research is current (`.github/workflows/pull-request.yml`).

---

## Updating the ministry list

Ministries are renamed at every cabinet shuffle. The list lives in
[`src/ministries/ministries.js`](src/ministries/ministries.js) with a `MINISTRY_LIST_REVIEWED`
date that the UI displays, and the generator always accepts a typed-in name — a stale list should
never be the reason someone cannot make the logo they need.

---

## Deploying

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds and publishes to GitHub Pages on
every push to `main`, and can be run by hand from the Actions tab. Enable it once under
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

For a release already validated locally, merge with `[skip ci]`, then manually run
**Deploy generator site to GitHub Pages** on `main`. Leave **Repeat the full test
suite before deployment** unchecked to build and deploy without repeating the
recorded local tests. Main pushes that run the workflow continue to execute the
full suite. This still uses the existing macOS build and Pages deployment jobs.

Two things make this workflow unusual:

- **It runs on `macos-latest`, not Ubuntu.** The build subsets the real Helvetica the artwork is set
  in, and the only copy it can legally reach is the one macOS itself ships — the font is not
  committed here. A Linux runner has nothing to subset. A step checks for the font up front and
  fails with an explanation rather than part-way through the build. macOS minutes are free on public
  repositories; on a private one they bill at ten times the Linux rate, so if that matters, the
  alternative is to commit a metric-compatible libre face (Arimo or Liberation Sans have identical
  advance widths, so none of the layout constants would change) and move the job to Ubuntu.
- **It checks out submodules.** `vendor/json-url` builds its own `dist/`, so `submodules: recursive`
  is required or `npm ci` cannot resolve the dependency.

The base path comes from the repository's own name via `BASE_PATH`, so renaming the repository
cannot leave every asset URL pointing at a path that no longer exists. Locally, `npm run deploy`
still works for a one-off publish from your own machine.

---

## Further documentation

Notes kept beside the code and research, for the views and rules this page does not cover in full:

- [Police services and jurisdictions](docs/police/README.md): the **Police Services** view
  (`?view=police`), its directory, history, artwork and map sources.
- [Courts and tribunals](docs/courts-and-tribunals.md): source policy, scope and how to extend the
  route graph.
- [Initiatives](docs/initiatives.md): how programs, campaigns and their identities are recorded.
- [Identity coverage](docs/identity-coverage.md): the gallery's subject register and its reviews.
- [Forest Service identity story](docs/forest-service-identity-story.md): evidence and editorial
  decisions behind the forestry Story and Timeline.
- [Public Utilities Commission and motor-carrier history](docs/motor-carrier-history.md).
- [Salary name search](docs/salary-name-search.md): the discovery directory behind the name search.
- [Publications](src/publications/README.md): adding a book to `?view=publications`.
- [Guide templates](src/guides/README.md) and [adding a pin or button](src/pins/README.md).
- [`AGENTS.md`](AGENTS.md): the project's rules for gallery artwork and logo dates.

---

## Licence and use

The marks are provincial symbols reproduced from the supplied artwork; their use is governed by the
Government of British Columbia. The Province's guideline documents say in bold that the current
ministry marks must not be altered and must be used exactly as provided, which is why that era
serves them unchanged.

Helvetica and Adobe Garamond Pro are licensed typefaces. The build subsets each from a copy already
on the machine and commits neither — only advance widths and kerning, which are not letterforms.
Distributing a built site distributes the embedded subsets, which is your call to make under
whatever licence covers your copies. `GARAMOND_SOURCE` has no default path so that this cannot
happen by accident.

The Vancouver/Richmond comparison now applies the reviewed provisional 5 km northward local adjustment. Current reference geography, the original trace and the adjusted trace have separate layer controls; the original published inset remains visible in the evidence panel. Download all nine reference/trace features as GeoJSON, or open the focused four-layer GeoLibre project. The original global registration is retained.
