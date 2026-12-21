# Consistency audit, 20 December 2026

Three read-only audits compared what the site says it does with what it does: how the 30 views are
wired, whether the logo data follows [AGENTS.md](../../AGENTS.md), and whether the documents still
match the data. This page lists what was fixed that day and what needs a decision. File and line
references are as of commit `7edde40c`.

The core is sound. Every view is registered in the menu, the loaders, the app and the tab title.
All 2,326 gallery asset files exist; every recorded SHA-256, byte count and checkable pixel size
matches; no asset or body id is duplicated; every `preferredVector` resolves to a source vector.
`npm test` passed with 1,913 tests before the changes.

## Fixed

| Area | Was | Now |
| --- | --- | --- |
| View change | `review`, `open`, `model` and `colour` stayed in the address when the menu opened another view, so `?view=badges&review=artwork` followed by Patches opened the studio | `writeView` in `src/site/App.jsx` clears them |
| Loading states | Four fallbacks had no `role="status"` (government, gallery, collector pins, budget) | All four announce themselves |
| Page description | `index.html` said "the three official lockups" | It carries the generator's current description |
| Breadcrumbs | Political Parties named its trail two ways in one file | Both are "Political Parties" |
| Shared helper | Three views had byte-identical `assetUrl` helpers | One in `src/site/assetUrl.js`, used by Parties, School Districts, Initiatives and Fire Departments |
| Bitmap flag | Eight SVGs that embed a bitmap lacked `containsRaster: true` | Flagged at their sources and regenerated; no default or display copy changed |
| README counts | School district artwork (67), party files (68, 65 and 65), ministry terms (1,236 across 241 of 242 episodes), sub-agencies (239; 26 dated, 3 gone), submodules (four), agent tools (six) | 171; 69, 66 and 66; 1,254 across all 252; 243; 52 dated, 40 gone; eight; seven with `list_current_marks` listed |
| School district notes | "29 vector and 31 raster", "96 logo files" | 31 vector and 29 raster, 171 files |
| Unlinked documents | Six `docs/` files and three section READMEs were linked from nowhere | README has a "Further documentation" list |
| Stale comment | `searchSources.js` cited a test file that does not exist | It names `search.test.js` |

## Settled on 21 December 2026

These numbers refer to the list below, which is kept as it was written.

| Item | Outcome |
| --- | --- |
| 1 | Year-only adoptions are sightings or reported dates. BC Ferries keeps its adoption (2 April 2003, the company's own release). The other three with a day in their notes do not: BCLC's is a press report, and Pacific Gateway's and StrongerBC's records do not give the day the logo was adopted |
| 2 | Redraws keep opening first; `AGENTS.md` now says when and how |
| 7 | "Third-party" is said only where the record credits someone else |
| 11 | Every pull request runs `npm test`, `npm run check:views` and the two research drift checks |
| 13 | The tab names the open record in every view that has records |
| 16 | The README, `package.json` and comments say five |
| 17 | The README describes each section and its present contents |
| 21 | Every date goes through `src/site/dates.js`, as "2 December 1996" |

Also settled then: bad links say so in every view, searches stay in the address, directories share one
search panel and "Show more", and `src/site/viewStandards.test.js` holds views to it.

## Needs a decision

### Logo dates and defaults

1. **Year-only "adoption" dates.** Twenty-two hand-written `documented_adoption` records (four
   gallery entries, eighteen timeline eras) show "Adopted 2005" without the exact day and source
   link the rule requires: `src/gallery/collections.js:184,190,543,672`, `src/gallery/timelines.js`
   and `src/gallery/railwayHistoryData.js`. Four have an exact day in their notes (BCLC 13 August
   2008, BC Ferries 2 April 2003, Pacific Gateway, the StrongerBC plan) and can become real
   adoption records; the rest should be sightings. `estimated_era` is a third date kind that
   AGENTS.md does not define.
2. **Reconstructions open first.** 325 designs hold a documented raster but open on a redraw
   through `preferredReconstruction`, a field AGENTS.md does not mention; 209 of 652 collection
   covers are reconstructions. All are labelled as reconstructions. Either the rule or the default
   should change.
3. **Readers of adoption fields.** AGENTS.md says `adoptionOf` is the only reader.
   `src/schools/SchoolDistrictsView.jsx:143,164` and `src/flags/FlagsView.jsx:23` read the fields
   themselves; the flags page prints the raw ISO date. The data behind them is valid.
4. **Party logo dates** use their own schema (`dateLabel`, `dateFrom`, `dateBasis`). Two labels
   present a month as an introduction date (`bcp-2022-colour`, `bcp-2022-reverse`).
5. **Held vectors that are not the default.** Fifteen designs; about nine are only a reverse
   colourway. `source-recovered-municipal-midway-website-logo` holds a light-ground vector while a
   test pins the PNG. Lytton, Metchosin, SD84 and SD93 prefer a reconstruction over a held vector.
6. **Nineteen cards date a design from `historicalDateLabel`** ("2005 · reproduced 2025",
   "1980s"), which the rule would keep in `dateNote`.
7. **"Third-party reconstruction" is the fallback label** for 179 reconstructions with no
   `provenance`; only three are third-party work (`collectedCollections.js:236`).
8. **Vector provenance gaps** among 1,094 source vectors: 19 school district vectors have no
   publisher, 4 have no source URL, 49 have no locator, 14 have no SHA-256, and 460 describe their
   extraction only in prose.

### Wiring

9. **No single owner for a view's URL keys.** Five sections export `*_PLACE_KEYS`; about twenty
   others are sixty literals in `App.jsx`, which is how four keys were missed. Fire Departments
   exports its own.
10. **URL parameters follow four conventions**: prefixed kebab-case (`party-query`), camelCase in
    courts (`courtScope`), a mismatched prefix in school districts (`district` with
    `school-query`), and bare shared words (`mode`, `family`, `specimen`, `year`, `area`, `q`).
    Renaming them would break shared links unless the old names keep working.
11. **Most pull requests run no tests.** Only flags, health maps and salary search have pull
    request workflows; the full `npm test` runs after merge. Fifteen of 21 `check:*` scripts run in
    no workflow, including every `check-*-render.mjs` except the flags'.
12. **Sections without deep links or search**: certificates, stationery and careers have no URL
    parameters; certificates and stationery have no search source.
13. **Tab titles.** Nine views name the open record; the other 21 do not, although their pages
    have addresses.
14. **Names for the same view differ**: "Logos" in the menu but "Gallery" in breadcrumbs and
    loading text; "Courts & Tribunals" against "Courts and tribunals"; folders `schools`, `health`
    and `internal` behind the ids `school-districts`, `health-map` and "Departmental Logos".
15. **Orphan scripts.** `check-survey-markers-render.mjs`, `check-identification-browser.mjs` and
    `check-vector-recovery-render.mjs` are referenced nowhere; 272 files in `scripts/` are
    referenced by nothing, most of them one-off salary research runs.

### Documents

16. **Four or five identities.** The README, `package.json` and a code comment say four; the
    generator and the menu have five.
17. **Sections the README does not describe**: Police, Publications, Certificates, Airports,
    Careers and Coats of Arms. Posters (5 of 11 series), signs (1 of 8), stickers (4 of 6), cards
    (4 of 7) and patches (counts of 125 and 149 against 130 and 144) describe an earlier catalogue.
18. **The README describes the gallery as it was at launch** ("A Gallery button", "the second is
    BC Hydro") against 679 collections, and contradicts itself on whether a shelf of sought marks
    is shown (lines 274 and 1942).
19. **Era dates disagree**: the brand kits give the flag identity as about 1983–2005 and the BC
    mark from 2011; the government timeline gives 1983–2001, arms 2001–2005 and the mark from 2005.

### Views

20. **External links** are written three ways (the shared `ExternalLink`, a text arrow, no
    marker) across 166 links; five text arrows are read aloud by screen readers.
21. **Dates print in two orders**, "December 12, 2001" and "12 December 2001", from twelve
    formatters; flags print the ISO date.
22. **Six private copies of a visually-hidden class** differ slightly from `.visually-hidden` in
    `site.css`; they are equivalent in effect.
23. **Directory grids** are lists in four views and plain `div`s in six; three index pages start
    at `h3`.
24. **About twenty views write their own source lists** where `SourceList` exists.
