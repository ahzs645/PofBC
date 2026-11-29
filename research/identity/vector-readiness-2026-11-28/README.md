# Logo vector readiness audit

As of 2026-11-28. Base commit: `3e4ed2e89171334bd9973ae13fe73d51b8c8d951`. The inspected state is the working tree, including this batch’s additions. The snapshot digest in `summary.json` identifies the catalogue and inspected asset records.

## What was counted

The imported application has **1305 gallery design entries in 618 collections**, backed by 1870 collected source/version records and 75 rendered generator/supplied entries. School districts, municipalities, regional districts, airports, public bodies and program specimens are included through the gallery's own catalogue adapters.

| Status | Count |
|---|---:|
| generated-name-variant | 2 |
| mixed-or-bitmap-svg-only | 9 |
| raster-only | 396 |
| reconstructed-vector-held | 178 |
| source-derived-vector-held | 1 |
| source-vector-held | 716 |
| vector-container-unverified | 3 |

A separate visual triage reviews 420 source candidates and is attached to 420 matching gallery entries. All 420 primary source records lacking a preferred vector or preferred reconstruction were visually reviewed on 14 contact sheets. This is thumbnail-level feasibility triage, not detailed artwork certification, and includes context graphics and unpromoted alternatives. Routes express what to investigate next, not verified source-vector availability. Existing alternative vectors are resolved separately in the structural inventory.

These are distinct application entries, not a claim that each is a different visual design. A colourway or historical sibling is checked within its own design, and a successor body's vector does not fill a predecessor's gap.

## Other collections

| Area | Coverage |
|---|---|
| Political parties | 34 design groups, 65 source files, 12 parties with artwork in a 27-party roster |
| Forest departmental logos | 8 design records, 38 selectable variants; tracked ForestOval components and its live-text construction inspected |
| Posters, signs, cards and pins | posters: 27; signs: 16; cards: 3; pins: 5; these applied objects may repeat gallery logos |
| Applied SVG source files | 52 files structurally inspected, including publication covers |
| Identity subjects without accepted gallery artwork | 219 of 876 subjects; these are source-discovery gaps, not a raster-to-vector queue |
| Patches | 166 native SVG library entries (152 patches, 14 badges), 142 cards after variant grouping; all rejoined files match their manifest hashes |
| Provincial generator | Finite gallery examples inspected; arbitrary generated combinations are not counted as distinct historical logos |

## File inspection

| Status | Count |
|---|---:|
| mixed-vector-raster-svg | 10 |
| path-only-svg | 1132 |
| raster-image | 718 |
| vector-container-not-certified | 5 |
| vector-with-live-text | 5 |

An SVG with an `image` element remains mixed or bitmap-containing. Path-only structure is checked independently from provenance. Source-derived recolourings and rearrangements have their own category and are not counted as unchanged source masters. Internal SVG filter references to vector groups are not counted as raster images. Official-original metadata is not sufficient by itself; native-source matches still require the symbol, lettering, layout and period to agree with the reference. Files with live text need their named fonts or outlined exports. EPS/PDF/AI containers remain unverified until the logo's own objects are inspected.

## Recreate without automatic tracing

1. Search the recorded publisher, its downloadable brand kit, official website assets and dated PDF/EPS publications. Preserve native paths when available.
2. For lettering, identify the face, compare distinctive glyphs, and fit words with documented tracking, widths and baselines. A substitute font must remain labelled as a substitute.
3. Rebuild regular symbols from meaningful components: circles, repeated arcs, mirrored elements, measured strokes and reusable glyphs.
4. Rebuild detailed illustration by named parts with controlled Bézier curves. Avoid turning printing or embroidery noise into hundreds of contour nodes.
5. Align the reconstruction to a clean reference and compare overlays, silhouettes, spacing and regional details. A pixel score supports review; it does not prove official geometry or an adoption date.
6. Keep the source and reconstruction as separate versions and record the unresolved parts.

Every queued gallery design has a route and reason in `inventory.json`. Automated routes are metadata triage; the separate visual reviews remain explicitly identified. The queue includes existing traced reconstructions and source vectors whose match to the default raster remains unresolved. It is not a claim that all 432 queued designs can be recreated exactly.

## Validation findings

- 0 referenced files absent from the checkout.
- 0 generator entries could not be rendered because a dependency/build output was unavailable.
- 0 files marked vector but found to contain bitmap or otherwise non-pure structure.
- 17 reconstruction records disclose tracing or bitmap contour/centreline fitting and need method review.
- 27 inspected assets or native renderer variants contain live text.
- 166 Patcher drawings rejoined and checked; 0 manifest checksum/byte mismatches. All remain reference-based reconstructions with their recorded limitations.
- 8 gallery entries have a structurally vector, source-recorded version behind a non-vector default. These are review candidates, not automatic promotion instructions.

## Files and reproduction

- [report.html](report.html): interactive gallery audit and the acquired/reconstructed vector batch.
- [summary.json](summary.json): exact totals, validation exceptions and limitations.
- [inventory.json](inventory.json): every gallery entry, every inspected source/version, separate party, departmental and Patcher catalogues, applied SVG files, source links and unfilled subjects.
- [queue.md](queue.md): readable list of unresolved gallery designs with their source file, visual assessment and route.
- [visual-triage.json](visual-triage.json): the separately recorded thumbnail reviews of 420 source candidates.
- [acquisitions.json](acquisitions.json): the source evidence, methods and qualifications for the vector batch added with this audit.
- [xml-validation.json](xml-validation.json): XML parse results for 1391 SVG files and 174 rejoined/component documents (0 failures).

Run `node scripts/audit-logo-vector-readiness.mjs` from a checkout with artwork files hydrated, Node.js and Python 3 available. Run the project's CleanBC artwork build first when generated CleanBC files are absent. Hydrate the pinned Patcher submodule to reproduce its separate finite-catalogue inspection. Optional `--date=YYYY-MM-DD` and `--out=relative/path` choose an output snapshot.

## Limits

- Design counts follow application IDs, not a visual deduplication. Shared drawings and historical colourways can occupy multiple catalogue entries.
- Source-vector-held means source provenance is recorded and the SVG structure was inspected. It is not a fresh visual authenticity or exact-match certification of every logo.
- Automatic SVG inspection conservatively rejects every image-containing SVG as path-only, including legitimate mixed layouts.
- EPS, AI and PDF containers require separate native-object or logo-region inspection; this script never assumes vector geometry from an extension.
- Reconstruction recommendations are metadata triage. Fonts, curves, source quality and historical variants still need individual reference comparisons.
- ForestOval is a tracked vendored runtime: its native components and live-text construction are inspected, without claiming a browser render or exact-reference comparison of every variant.
- The package identifies these as reference-based reconstructions, not authenticated issue artwork. Native paths alone do not establish a manual or non-tracing construction method. Individual recorded limitations remain attached; this audit does not recertify all patch photographs or lettering. These catalogue entries overlap other PofBC logo collections and must not be added as unique visual identities.
- The main provincial generator can create arbitrary ministry/name/colour/lockup combinations. These are not enumerated as an infinite set of distinct historical logos.
- No adoption date is inferred from upload, specimen, filename or capture dates.
