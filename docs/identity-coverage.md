# Identity coverage: implementation and review

The gallery's original automatic acquisition list selected only Crown corporations and health authorities. That left regional authorities such as TransLink, agencies such as the Liquor Distribution Branch, and service identities such as Compass outside the register even when their organizations or salary records were already known.

This change introduces an explicit identity-subject register, accepts source artwork where it can be inspected, and connects the collection to organization and salary records. Research leads remain visible when artwork is still missing. The register is a declared research scope, not a census of every institution in British Columbia.

## BC Parks Foundation

BC Parks Foundation has its own identity collection and register entry under Affiliated organizations. Its official charitable partnership links both collections. The [Foundation’s media kit](https://bcparksfoundation.ca/press-room/) supplies the seven current signature colourways. The white mark on [printed page 10 of *Connecting with Place*](https://nrs.objectstore.gov.bc.ca/kuwyyf/connecting_with_place_973426eb63.pdf#page=11) documents an earlier use in 2019. All eight downloadable signatures preserve the publisher’s native vector paths. The two gallery diagrams interpret the clear-space and colour-proportion pages shown in the [2025 launch](https://bcparksfoundation.ca/updates/bc-parks-foundation-launches-a-bold-new-visual-identity/).

## BC Electric Railway: 29 November 2026 integration

The Railway Company was already named in the 14 November missing-subsidiary audit and unresolved 1897 origin events, but it had no integrated organization record or searchable gallery subject. The Electric Company's existing Crown record is a separate legal entity. The [history research](../research/history/bc-electric-railway-2026-11-29.md) connects those records without projecting Crown ownership back to the private Railway in 1898. Two linked period views represent one Railway company: private origins in 1897, and indirect Crown ownership observed in financial statements at **31 March 1964 and 31 March 1965**. The follow-up also records voluntary liquidation in **December 1960** and completed asset transfer to Electric in **January 1961**, both at month precision. Those events and the parent's later amalgamation do not establish Railway's legal end.

The [five-company audit](../research/history/bc-power-five-company-audit-2026-11-29.md) addresses the user's 1954 report. Electric and Railway have standalone legal records; Power Corporation, Engineering and Motor Transportation remain research-only in that audit. The report's voting-control and wholly-owned relationships are preserved as different claims. The shared BC Electric branding collection does not substitute for the three other companies or establish their Crown status.

The canonical `bc-electric-railway-company` identity subject has full-name and BCER aliases, a dated organization link, and an explicit `shares-identity-with` relationship to the shared historical B.C. Electric identity. Dotted initialisms such as `B.C.E.R.` are searched as words instead of four unrelated letters. BCER also identifies the modern BC Energy Regulator, so a bare acronym can return both subjects with their full names.

The [logo research and manifest](../research/identity/bc-electric-railway-2026-11-29/README.md) now retain **six raster specimens across five designs in two collections**:

- **Railway collection:** the standalone script wordmark in its own advertisement published **19 November 1915**. The full advertisement and dated newspaper page preserve direct attribution.
- **Shared BC Electric collection:** the services emblem from the report dated **21 March 1946**; the script-oval thunderbird documented in reports dated **27 March 1952** and **24 March 1955**; the left-facing initials layout on the **18 October 1957** guide, with an earlier **1 March 1954** VPL photograph in `alsoSeen`; and the distinct right-facing initials layout from the report dated **23 February 1959**.

The cleaner 1955 script specimen is the default for the existing design while its **`bce-thunderbird-script-report-1952`** design ID and URL remain stable; the 1952 specimen stays selectable. The 1957 guide remains visible in full because its emblem alone is only 57 × 75 pixels. The 1954 photograph is corroborating proof, not an additional design or accepted specimen. None of the shared private-era marks is assigned exclusively to Railway or used to fill the Crown parent's artwork gap.

The 1915 advertisement establishes an emblem competition, with $50/$25 prizes and a 14 December submission deadline, but no winner or adoption. Its illustrated examples belong to New York Edison and Portland Railway, Light & Power, not BCER. The separate ornate circular emblem signed J.D.B. 1915 remains a qualified lead: the contemporary publication, artist's full identity and competition outcome are unverified. No matching original vector or adoption record was found. Museum evidence that BC Electric-labelled fare tokens continued under Hydro concerns reuse of fare media, not adoption of a Crown corporate mark.

The **12 September 1898** reduced-fare handbill remains a separately rendered historical artifact, matched byte-for-byte to New Westminster Archives record 41813. Its typeset company name does not count as an accepted logo. The 1957 guide also appears as Railway transit evidence. Private-period labels, source dates, original downloads and archival links remain attached to both objects.

The schema-2 artwork manifest inventories **19 held files**, with **five linked full source PDFs not committed**; the source index records **16 investigated sources**. Native-raster geometry, exact crop bounds, date proofs, checksums and unresolved artwork rights are retained in those records. The six accepted specimens are a subset of the 19 files; context pages and supporting details are not extra designs.

Review routes: `?view=gallery&subject=bc-electric-railway-company`, `?view=gallery&subject=bc-electric-historical-identity`, `?view=gallery&logos=collected-bc-electric-railway-company`, and `?view=gallery&logos=collected-bc-electric-historical-identity`. Focused checks are `node --test src/gallery/bcElectricRailway.test.js src/government/bcElectricRailway.test.js` and `node scripts/check-bc-electric-railway-render.mjs`.

## 20 November 2026 acquisition update

The [missing-artwork recovery](../research/identity/missing-recovery-2026-11-20/README.md)
adds attributable originals to previously empty subjects in the expanded 455-subject register.
Its [before/after counts](../research/identity/missing-recovery-2026-11-20/coverage-summary.json),
[accepted artwork list](../research/identity/missing-recovery-2026-11-20/acquired-identities.md),
and [remaining gaps](../research/identity/missing-recovery-2026-11-20/remaining-gaps.md)
are generated from actual owner-resolved coverage. The earlier held subjects remain held.

The additional manifest is `research/identity/missing-recovery-2026-11-20/assets-manifest.json`;
`scripts/build-identity-expansion.mjs` verifies it and generates `src/gallery/recoveredIdentityData.js`.
Original files and preserved publication evidence are in `public/identity-recovered/`.
The extraction check is `python scripts/extract-recovered-identities.py --check`.
The dated implementation and validation counts below describe the original expansion.

## What was included in the original 15 November expansion

- **105 curated subjects in 19 families**, including the full named audit scope: regional transit, Metro Vancouver, the LDB retail and wholesale family, Creative BC and BC Arts Council, emergency communications, ferry governance, development trusts, specialist health services, regulators, independent officers, courts, and historical agency identities. Six named wider institutions have a separate scope filter.
- **40 additional artwork collections containing 43 entries**: 21 vector artworks and 22 raster specimens. These extend the existing gallery without replacing its historical artwork or public links.
- **56 source and artwork files**, with recorded byte lengths and SHA-256 checksums. Original website assets, archived PDF pages, print-master members and extracted display files retain their own provenance.
- **18 current related-body records** with explicit governance classifications, separate from the provincial executive chronology.
- **12 employer-file links across 11 organizations**, reusing existing salary disclosures. The two Transit Police files remain separate.

The earlier 184-target Crown/health queue is retained. Overlapping curated subjects replace its generic description, so the combined register has **269 unique subjects**. Evidence counts are calculated at runtime from the actual gallery entries.

## Data model

| Layer | Location | Responsibility |
|---|---|---|
| Identity subject | `src/gallery/identitySubjects.js` | Name, aliases, legal/service kind, family, scope, priority, sources, remaining work and typed relationships. It does not assert that artwork is held. |
| Accepted artwork | `research/identity/coverage-expansion-2026-11-15/assets-manifest.json` | Source URLs, locators, publication/observation context, format, checksums, original files and reproducible extraction recipes. |
| Generated artwork data | `src/gallery/expandedIdentityData.js` | Deterministic browser data generated from the manifest. |
| Collection assembly | `src/gallery/collectedCollections.js` | Adds the new records to the established collection machinery. An explicit `graphNode: null` supports a service identity without inventing a legal organization. |
| Runtime coverage | `src/gallery/identityCoverage.js` | Joins subjects to their own entries, derives evidence states, retains the legacy queue and supplies filtering/search. |
| Related organizations | `src/government/relatedBodies.js` | Current sourced records for regional and independent organizations, typed relationships and exact employer-slug links. |

### Ownership determines coverage

A subject receives only entries whose owner resolves to that subject. An explicit parent collection, family relationship or atlas link does not confer the parent's artwork on a service. The same rule works within a shared historical shelf:

- Historical BC Ferry Authority and Urban Transit Authority retain their own raster specimens; their successors' vectors do not upgrade them.
- The BC Cancer Foundation remains a separate owner within the existing BC Cancer family collection.
- The modern `bc-ferry-authority-2003` is distinct from `bc-ferry-authority`, the 1964–1977 body.
- TransLink, CMBC, BCRTC, West Coast Express, the network T marker, SkyTrain, SeaBus, HandyDART and Compass are separate subjects, with relationships between them.
- A search for **GVTA** can find TransLink and the historical **GVTA Police** alias as separate results. **BCRTC** resolves to the operator rather than treating it as another name for the entire network.

The collection register derives the strongest artwork evidence actually held. A raster SVG wrapper is not a source vector, and a reconstruction saved as SVG remains a reconstruction.

| State | Meaning |
|---|---|
| Vector artwork held | At least one source vector is accepted. Other eras, variants or adoption evidence may remain missing. |
| Raster specimen held | A published image is accepted; a clean vector remains a useful acquisition target. |
| Reconstruction held | Reconstructed artwork is explicitly identified. |
| Artwork held | An existing entry has another documented provenance; its own evidence record remains authoritative. |
| Source located | A primary source or request/download route is recorded; no accepted artwork is counted. |
| Shares another identity | A source documents shared identity use, qualified to the evidence actually inspected. |
| Distinct identity unconfirmed | Research has not established a separate identity; this does not assert that none existed. |
| Artwork wanted / not yet catalogued | A known organization or candidate remains open for acquisition and research. |

No overall “percent complete” is claimed. Rights, file provenance, visual fidelity, publication dates and adoption dates remain separate questions.

### Dates and source colours

Website observation dates are not logo adoption dates. A dated document establishes a specimen sighting, with its supplied precision; years embedded in a URL or prose are not promoted to adoption dates. The subject's `graphYear`, where present, is navigation metadata derived from an existing atlas lifespan. It opens a historical organization in a valid year and does not date the logo.

The new artwork uses the source-file viewer, preserving source colours and transparency. White originals receive a dark display plate. There is no automatic palette generator for these files. The TransLink T marker therefore remains in the documented source colourway, with its toolkit guidance attached. Download links distinguish the accepted file from additional original print/source files.

## User-facing flow

The gallery landing page introduces the **Collection register**. Its filters cover names/aliases, family, evidence state and core versus wider-institution scope. Filters live in the URL. A subject page shows its identity context, artwork held, next research work, primary sources, and related subjects. Existing collection and single-mark pages link back to this context.

Organization links open either an existing provincial atlas node or the **Related public bodies** directory. Regional organizations are not inserted into a provincial ministry or projected back through the historical slider. Related records describe their current governance and explicitly say that their full chronology has not yet been reconstructed.

Salary navigation uses the original employer slugs and observations. A small runtime adapter adds exact organization links to both metadata shapes used by the salary UI. It preserves array offsets, periods, numeric values, source records and aliases. TransLink, CMBC, BCRTC and West Coast Express receive a corrected display sector, `Regional transportation`; their original sector remains in source metadata. The adapter neither merges employers nor infers person matches.

## Review routes

Append these query strings to a local checkout's running site. Existing `logos` and `mark` links continue to work.

| Query | What to check |
|---|---|
| `?view=gallery` | Register introduction, existing collections, new collections and alias search. |
| `?view=gallery&coverage=1&identity-family=transit` | Operators and service identities together, with distinct evidence states. |
| `?view=gallery&subject=translink` | Corporate artwork, historical research still open, primary sources and organization link. |
| `?view=gallery&subject=translink-t-marker` | Separate T-marker source specimen and supported colourway. |
| `?view=gallery&subject=british-columbia-rapid-transit-company` | Recovered official raster wordmark, dated source publication, and organization/salary connections. |
| `?view=gallery&subject=liquor-distribution-branch` | The branch identity and distinct retail/wholesale family members. |
| `?view=gallery&subject=bc-ferry-authority` | Historical specimen and valid historical atlas year. |
| `?view=gallery&subject=bc-ferry-authority-2003` | Separate modern authority. |
| `?view=gallery&coverage=1&identity-scope=institution` | The explicitly selected wider institutions. |
| `?view=government&mode=related&node=translink` | Current regional record, gallery link, operating companies and original salary records. |
| `?view=government&node=metro-vancouver-transit-police` | Both separately filed employer links and the distinction from Transit Security. |

The implementation uses the existing site navigation for cross-view links and history entries for gallery page changes. Register filter edits replace the current history entry. Back/Forward must return to the prior subject, collection or filter state.

## Build and validation

```sh
git submodule update --init --recursive
npm ci
npm run check:identity-coverage
npm run build
```

The check command verifies the artwork manifest and generated data, then runs gallery, related-body, government and browser-history regression tests. It also server-renders every subject page in light and dark themes, plus the register and overview, and checks its image URLs against local files under a project deployment base. Component rendering is not a substitute for browser interaction or visual layout review. Coverage tests exercise ownership boundaries, source-only/shared/unconfirmed states, alias handling and legacy-queue preservation. Registry tests resolve every atlas reference at its actual navigation year. Salary tests preserve both index formats and distinct employer-file identities.

Artwork can be regenerated offline with `npm run build:identity-expansion`. The acquisition README documents extraction reproduction and the image-review sheets. These are rendered artwork evidence, not screenshots of the application.

Local Linux builds use the repository's existing TeX Gyre Heros stand-in for unrelated generated Helvetica lockups when licensed Helvetica is unavailable. The newly collected logos retain their own original outlined or raster lettering. Release builds retain the repository's existing licensed-font requirements.

### Manual review checklist

1. Search **GVTA**, **BCRTC**, **Sea-Bus** and **BCLIQUOR**. Open their subjects and check their family relationships.
2. Filter transit to **With artwork**, open BCRTC, then use the organization and salary links. Verify that the remaining **Without artwork** subjects retain their own unresolved evidence.
3. Open the T-marker file. Confirm the source colourway, dated specimen label, original-source/download links and absence of unsupported recolouring controls.
4. Navigate subject → artwork → subject → organization → salary, then use browser Back/Forward.
5. Compare historical and modern Ferry Authority routes. Verify the historical link selects a real 1970s atlas node while the modern authority opens its current catalogue record.
6. At a narrow viewport, check filter controls, long aliases, status labels, source links and the related-body directory. Repeat key artwork pages in dark mode, including the white Transit Police and Powerex source files.

### Validation recorded for the original 15 November expansion

- `npm run check:identity-coverage`: **131 tests passed**, followed by **538 successful subject-page renders** (269 subjects in each theme), register/overview rendering and local image checks at `/PofBC/`.
- Salary navigation/search/people and existing government salary regressions: **34 tests passed**.
- `python3 scripts/extract-identity-expansion.py --check`: all **14 derivatives reproduced** from their preserved sources.
- `npm run build`: passed, with the repository's local font stand-in and existing large-chunk advisory.
- All 43 added artwork renders inspected; source-file and archive checks verify all 56 retained files.
- `git diff --check`: clean.

Live browser interaction and viewport layout review could not be completed in this execution environment: the local Chromium process could not open its required socket, the browser installer did not retrieve a valid archive, and the separate review browser could not reach the local app server. The component render checks above do not claim to cover those interactions. Use the manual checklist before marking the draft ready for release.

## Research that remains open

BCRTC, SeaBus, RapidBus, B-Line, Metro Vancouver Regional Parks, BC Children's Hospital and LandSure now have accepted source specimens in the 20 November recovery. SeaBus is represented by its official service icon; RapidBus and B-Line are dated raster specimens. These do not establish every wordmark, variant, master file or adoption date. The [current remaining-gap list](../research/identity/missing-recovery-2026-11-20/remaining-gaps.md) records subjects still without accepted artwork.

Adding a later acquisition requires a source, a checked local file and manifest record, regeneration, and the same ownership/provenance checks. It does not require changing a legal organization kind or adding a fictitious node to make the subject eligible.
