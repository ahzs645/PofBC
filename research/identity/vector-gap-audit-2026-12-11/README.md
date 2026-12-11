# Native-vector coverage audit — 11 December 2026

This audit checks the gallery register at base commit `2c4fe52560c3455ac25f27a34bd124e1ec213ecd`, acquires verified source artwork for nine previously uncovered subjects, and exports the complete remaining queue. It adds **11 source SVGs** without changing the set of **978 tracked subjects**.

## Coverage result

| Evidence state | Baseline | After recovery | Change |
| --- | ---: | ---: | ---: |
| Native vector | 471 | 480 | +9 |
| Raster specimen held | 201 | 196 | −5 |
| Artwork missing | 135 | 135 | 0 |
| Source located | 110 | 106 | −4 |
| Distinct identity unconfirmed | 29 | 29 | 0 |
| Reconstruction | 23 | 23 | 0 |
| Artwork held, other provenance | 5 | 5 | 0 |
| Shared identity | 4 | 4 | 0 |
| **Total tracked subjects** | **978** | **978** | **0** |
| **Without a native vector** | **507** | **498** | **−9** |

These counts come from `IDENTITY_COVERAGE`, not file extensions or a manually maintained total. “Native vector” means the subject has **at least one accepted source-native artwork version**. It does not mean every historical design, colourway, or original authoring master has been recovered. Source-native PDF extraction is recorded separately from a publisher-supplied SVG, reconstruction, and display adaptation.

The audit includes acquisitions from already documented leads. In particular, Gold River, Kent and COS had known PDF routes, while Vancouver Police already had native artwork in the Arms collection. Their prior source-location or gallery-coverage gaps are now resolved; they are not presented as entirely new identity discoveries.

## Accepted artwork

| Subject | Accepted source and locator | What is now held | Preserved distinction |
| --- | --- | --- | --- |
| BCRTC | [TransLink board presentation, 6 December 2019](https://www.translink.ca/-/media/translink/documents/about-translink/governance-and-board/board-of-directors/board-minutes-and-reports/2019/december/19_12_06_master_presentation_final.pdf#page=12), physical page 12 | White corporate signature; 38 painted paths | The green/grey publication specimen remains raster and selectable. SkyTrain service branding is not substituted for the company logo. |
| Strathcona Regional District | [Regional community engagement report](https://www.srd.ca/media/file/04-appendix-b-regional-community-engagement-summary-report#page=1), page 1 | Matching blue/green signature; four painted paths and two clipping paths | Earlier report and website specimens remain available under the original design ID. |
| Regional District of Bulkley-Nechako | [2025 Annual Report](https://www.rdbn.bc.ca/download_file/view/10350/4837#page=1), page 1 | Published navy circular seal; 155 painted paths | This is the navy colourway. The multicolour source master remains outstanding; its raster is retained. |
| Gold River | [Village brochure](https://goldriver.ca/wp-content/uploads/2022/03/brochure.pdf), pages 1 and 4 | Stacked gold wordmark (22 paths) and separate horizontal “Rooted in Nature” signature (36 paths) | Stacked replaces the matching preview, while the horizontal layout has its own entry. Source gold is unchanged. |
| Kent | [OCP 2025 update](https://www.kentbc.ca/media/2m3dsbwb/official-community-plan_2025-update.pdf#page=1), page 1 | White Kent–Agassiz signature; five paths | Original full-colour PNG remains selectable. No full-colour vector is manufactured from the white outlines. |
| New Westminster Police | Official [crest SVG](https://www.nwpolice.org/media/logo-nwpd-crest.svg) and [white wordmark SVG](https://www.nwpolice.org/media/logo-nwpd-wordmark-white.svg) | Two original publisher files, archived byte for byte | Crest and wordmark are separate designs. Internal CSS colours are preserved. |
| Saanich Police | [2024 Annual Report](https://saanichpolice.ca/wp-content/uploads/2025/09/2024-Annual-Report-Final-Version.pdf#page=1), page 1 | Full-colour crest with ribbon; 446 painted paths | This is distinct from the existing horizontal heraldic lockup. Publication year and approval context are not converted into an exact adoption date. |
| Vancouver Police | [2022–2026 Strategic Plan](https://vpd.ca/wp-content/uploads/2022/05/2022-2026-vpd-strategic-plan.pdf#page=1), page 1 | Navy/white badge; 183 painted paths | Original path data and fills match the existing Arms vector. A clean extraction connects this artwork to its own gallery subject. |
| Conservation Officer Service | [Bear Smart Communities brochure](https://www2.gov.bc.ca/assets/gov/environment/plants-animals-and-ecosystems/conservation-officer-service/bearsmart_brchr.pdf#page=1), page 1 | Full-colour native badge; 21,877 painted paths | The Canadian Heraldic Authority grant illustration remains a separate Arms holding. |

Every accepted source file is checksummed in `src/gallery/vectorGapRecovery20261211.json`. SVGs have no embedded bitmap, live text, script, foreign object or external resource dependency. PDF extractions preserve source geometry, fills and required clipping; surrounding photographs, page backgrounds and unrelated text are excluded. Small transparent crop margins do not change artwork geometry.

Source dates retain their actual precision. Report periods, upload directories, PDF metadata and retrieval dates do not establish design adoption. The Kent file is titled as a 2025 plan update but contains March 2026 PDF metadata; the title is not treated as proof of a 2025 first-use date.

## Priority leads that remain unresolved

### BC Cannabis Stores

The [Commons SVG description](https://commons.wikimedia.org/wiki/File:BC_Cannabis_Stores_logo.svg) attributes its source to a Shopify **300 × 27 PNG**. That does not establish native-source provenance. The raw SVG returned HTTP 403 during this audit, so its actual geometry and production method were not inspected. It is **not labelled a proven trace**, nor accepted as a verified native vector.

The official website references PNG header/age-gate logos. An LDB presentation in Prince George's November 2019 council packet contains a **1,199 × 171 bitmap**; a Victoria 2020 LDB letter contains a **689 × 102 bitmap**. Selected pages of the LDB annual/climate reports did not establish a native retail signature. The wholesale, retail, LDB corporate and campaign marks remain distinct.

See [cannabis-audit.json](cannabis-audit.json) for exact page scope, source hashes and blocked leads. The 162-page White Rock FOI release was only screened structurally and is explicitly marked preliminary, not exhaustively reviewed.

### Nicola Valley Institute of Technology

The statement that the repository holds only an EducationPlannerBC JPEG is outdated. The current gallery also contains official admission-form and dated historical eagle/rider specimens; those still do not establish a native source vector.

The June 2023 Board minutes contain tables and rules, not a logo. A page's 133 drawing objects therefore do not prove vector identity artwork. Other inspected NVIT PDFs contain bitmap logos: 234 × 234 in the 2024/25 accountability report, 118 × 118 in the 2023/24 report, 275 × 165 in the May 2025 facts sheet, and 578 × 407 in the emergency plan. The supplied government-hosted 2019/20 IAPR returned HTTP 503 twice and remains **uninspected**, not classified as raster.

See [nvit-bcrtc-audit.json](nvit-bcrtc-audit.json). It records 14 inspected PDFs and two blocked sources across both subjects.

### Central Kootenay and the courts

| Subject | Result of the inspected candidates |
| --- | --- |
| Central Kootenay | The 2025 financial statements do not supply the matching oval identity. The 2020 SOFI specimen is a 468 × 334 bitmap; the 2024 Q3 cover is a whole-page image. |
| Provincial Court | The 2024/25 annual-report cover is a bitmap. Notice 28 uses an 800 × 227 bitmap signature. |
| Supreme Court | The 2025 annual-report cover lacks the relevant green signature. PD-74 uses a 227 × 267 bitmap. |
| Court of Appeal | The 2025 annual-report cover lacks the relevant red signature. The remote-appearances directive uses a 241 × 286 bitmap. |

These are findings about **the inspected files and pages**, not claims that no native artwork exists elsewhere. [regional-court-audit.json](regional-court-audit.json) records 17 PDFs, including the two successful regional-district sources. A searchable or born-digital PDF may combine native tables, text and maps with a bitmap logo.

## Display, original downloads and performance

Stable gallery design IDs remain in place. Matching new source vectors become preferred versions; the old raster files and separately documented colourways remain selectable. The police directory now links directly to the three acquired police collections, alongside their heraldic records.

Display copies were generated with `scripts/build_collected_display.py`. White source variants use a clearly recorded dark adaptation on light surfaces. Strathcona and Bulkley-Nechako have explicit lightened-blue dark-theme display copies. Vancouver's navy/white badge retains its original inks on a light plate in the dark theme; this keeps its internal contrasts and ribbon readable. Original downloads keep published colours and are never replaced by these display adaptations.

COS uses the existing `preserve-ink` display option. Lossless cleanup reduced its SVG from **7,406,880 to 7,209,988 bytes (2.6582%)**. All 21,877 painted paths, paint order, clipping and effective transforms are unchanged. Before/after renderings are pixel-identical at 2× and 8×. It remains a large SVG; the audit does not claim a compact master or a mobile/network performance benchmark. Both themes share one generated display file.

## Complete coverage exports

[exports/coverage-summary.json](exports/coverage-summary.json) records the baseline, current counts by state and family, exact nine transitions, 11 acquired asset IDs and checksums of each CSV.

| Export | Rows |
| --- | ---: |
| [All tracked subjects](exports/coverage-all-subjects.csv) | 978 |
| [Original gap cohort, including subsequent recovery](exports/coverage-original-gaps.csv) | 507 |
| [All remaining native-vector gaps](exports/coverage-remaining-gaps.csv) | 498 |
| [Recovered subjects](exports/coverage-recovered-subjects.csv) | 9 |
| [Remaining municipalities](exports/remaining-municipalities.csv) | 48 |
| [Remaining school districts](exports/remaining-school-districts.csv) | 52 |
| [Remaining airports](exports/remaining-airports.csv) | 21 |
| [Remaining police services](exports/remaining-police-services.csv) | 43 |
| [Remaining regional districts](exports/remaining-regional-districts.csv) | 1 |
| [Remaining courts](exports/remaining-courts.csv) | 3 |
| [Remaining tourism DMOs](exports/remaining-tourism-dmos.csv) | 44 |

Each CSV includes subject ID/name, family, before/after state, priority, recorded source URLs, next action and a gallery link. These are complete queue exports, **not claims that every listed subject was investigated in this pass**. `municipal-website-probe.json` is reconnaissance of 50 recorded source hosts; some are partner or provincial pages rather than the municipality's own website. SVG icons and another body's branding are not accepted as that municipality's identity. In particular, a shíshálh Nation logo does not by itself establish a distinct Government District logo.

A useful next acquisition batch is the 26 school-district `source-located` records, followed by the remaining regional-district source and municipal PDFs. The historical health-board and commission gaps require a different specimen search; a successor or province-wide signature should not silently close a separate body's identity gap.

## Reproduction and validation

Extraction code, source/output hashes and source-download filenames are in [scripts/README.md](scripts/README.md) and [provenance/](provenance/). The scripts perform no network calls and reject PDF bytes that differ from the audited inputs. Large source PDFs are not duplicated in this change. Dependencies and extraction-library versions are recorded alongside the provenance.

```sh
# Verify source integrity, reachability, old variants and display records.
node --test src/gallery/vectorGapRecovery20261211.test.js src/gallery/vectorRecovery.test.js src/gallery/identityCoverage.test.js src/gallery/collectedDisplay.test.js src/gallery/primaryLogoVersions.test.js src/gallery/documentedLogoSources.test.js src/police/police.test.js

# Reproduce or check all coverage tables.
node research/identity/vector-gap-audit-2026-12-11/scripts/export-coverage.mjs
node research/identity/vector-gap-audit-2026-12-11/scripts/export-coverage.mjs --check

# Exercise the actual register and subject components in both themes.
CHOKIDAR_USEPOLLING=1 CHOKIDAR_INTERVAL=60000 node scripts/check-identity-render.mjs

# Verify the updated police export and view.
node scripts/export-police-directory.mjs --check
node scripts/check-police-render.mjs
```

The normal generated-artwork prerequisites must exist in a fresh checkout. This environment used the repository's normal local fallback font only for interface/generator dependencies; acquired logo SVGs contain no font dependencies. Polling avoids the environment's filesystem-watcher limit when checking this large repository.

- **57 focused tests passed.**
- Source bytes are intentionally preserved, including the two NWPD publisher SVGs’ trailing whitespace and the generated copies that inherit it. The other changed files pass the whitespace check; these five archival/display files are documented exceptions, not silently rewritten source downloads.
- **1,956 subject renders passed:** all 978 subjects in both themes, plus register/overview and local asset URL checks.
- The police render check passed all **183 records, 89 event permalinks and 27 connected histories**.
- Hash-pinned extraction replay reproduced every accepted PDF-derived SVG; the two NWPD files match their original publisher bytes.
- Browser evidence and its exact scope are recorded in [browser-validation.json](browser-validation.json); [proofs/](proofs/) includes source comparisons and gallery captures.

A complete production deployment or whole-site performance audit is outside this artwork acquisition change. No main-branch merge is performed by this audit.
