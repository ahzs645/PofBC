# Federal grants and contributions for B.C. recipients

The [reader guide](../../docs/canopener.md) follows one disclosure through CanOpener, PofBC and the federal portal. This note documents the snapshot behind `?view=grants`.

## Scope and interpretation

The directory counts **102,891 disclosure references** across 49 federal departments. It includes 28,954 grants, 73,862 contributions and 75 other transfer payments. The federal [data dictionary](https://open.canada.ca/data/recombinant-published-schema/grants.json) defines the fields.

- The highest amendment for the department and reference must report recipient country `CA` and province `BC`. This locates the recipient. Project sites and beneficiaries can be elsewhere.
- The included federal categories are Indigenous recipients (`A`), for-profit organizations (`F`), governments (`G`), international non-government recipients (`I`), non-profits and charities (`N`), and academia (`S`). Individuals or sole proprietorships (`P`), other and missing categories are outside this selection. A department’s category is taken as filed. Published names and descriptions can still mention people. The export has no business number, street address or postal code field.
- Amounts represent the total agreement value in Canadian dollars for that version. Each version can repeat the full amount. An agreement number can also recur under multiple references. The site never adds these amounts to report spending. Provincial payments in **Money Flows** remain in their original accounts.
- The agreement start date controls the year chart. The range runs from 22 February 2006 to 1 April 2027. One filing starts after the snapshot. The series reflects reporting coverage as well as activity. It cannot establish annual cash flows.
- Negative values (834) and zero values (902) are preserved. The national connector marks 2,451 included records with a foreign currency entry as `FX`. The federal `agreement_value` field is already denominated in CAD. The record page explains the flag and no conversion is applied.

## Sources and checks

The [Government of Canada dataset](https://open.canada.ca/data/en/dataset/432527ab-7aac-45b5-81d6-7597107a7013) supplies the records. Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).

[CanOpener’s prebuilt grants file](https://github.com/shreddybear/CanOpener/releases/download/data-2026-12-31/canopener-data-2026-12-31-grants.duckdb.zst) holds 1,262,593 records captured on 29 December 2026. The [release manifest](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/pieces.json) pins its size and SHA-256 digest. [source.json](source.json) also records the mapping from department names to federal [publisher codes](https://open.canada.ca/data/api/3/action/organization_list?all_fields=true&limit=1000). The source code and the public records have separate licences.

The [extractor](../../scripts/build-grants.py) uses only this checksummed release. It finds the highest amendment **across Canada before filtering**. It stops if several source records tie at the highest amendment. A changed business number or agreement number can cause CanOpener to store several records for one reference. PofBC combines their available numeric histories and keeps the CanOpener IDs. Earlier versions can report a different location or a missing category. Only the current entry supplies the directory name and classification.

The [independent comparison](../../scripts/check-grants-data.py) checks the snapshot against the [federal DataStore](https://open.canada.ca/data/api/3/action/datastore_search?resource_id=1d15a62f-5656-49ad-8c88-f40ce689d831&limit=1). On 31 December 2026 it read 113,760 B.C. rows matching the six categories, then fetched unfiltered histories where the B.C. rows alone could not explain a difference. The [comparison record](federal-check.json) preserves the counts and paired publisher codes.

| Reconciliation | Count |
| --- | ---: |
| Federal department and reference pairs with at least one eligible B.C. row | 103,233 |
| Latest entry outside the geographic scope | −34 |
| Latest entry outside the recipient categories | −11 |
| Second publisher of an already included filing | −297 |
| Directory references | **102,891** |

The two publishers of a shared filing must agree on the reference, recipient name, province, country, recipient and agreement types, agreement number, English title, dates, amendment number and value. CanOpener must also hold the matching repeated version. Of the 297 second copies, 290 pair Western Economic Diversification Canada with Pacific Economic Development Canada and seven pair it with Prairies Economic Development Canada. Filtering by either publisher finds the filing. Both official URLs appear in exports. Nine other reference strings are shared by unrelated disclosures and remain separate.

Every displayed start date, end date, amendment number, amendment date and amount matched the federal version rows, including nulls. The latest recipient category and agreement type also matched. For every reference, the comparison checked the latest legal name, operating name, city, agreement number, English program name and English title. It collapsed whitespace, took the first component of bilingual names and cities and omitted operating names identical to the legal name apart from capitalization.

The comparison did not independently verify descriptions, department notes, expected results, legal identity, actual payments or the government’s underlying claims. [65 individual portal checks](portal-checks.json) cover every publisher, negative amounts, unusual references and the flood case. Those checks recorded the reference, publisher, date and value. The current portal can change after a snapshot.

## What the browser loads

[The directory](../../src/grants/GrantsView.jsx) fetches a 3.39 MB compressed index only when opened. A web worker decompresses, searches, filters, sorts and prepares CSV downloads. The main thread receives the visible rows and counts. Opening a reference requests one compressed department file with the descriptions, reported versions and provenance. There are 50 static files in `public/grants/` including the index, about 7.75 MB in total. No client query is sent to the federal service.

- Index keys are department code and the full, case-preserved reference string. The amount is an integer number of cents. The CSV expresses CAD in dollars. A JSON record identifies the units and supplies the capture date, source URL, release checksum and source IDs.
- For 641 references the optional `recordCount` gives the number of CanOpener records grouped under that reference. The remaining 102,250 each have one. The Sources filter can show these multi-record histories or the filings with two federal publishers. The CSV includes the count for every row.
- Each department file is keyed by reference. A history entry is `[amendment number, amendment date, start, end, cents]`. The directory preserves 113,569 distinct versions from 103,631 CanOpener records. The 40,965 references with a positive highest amendment include 32,442 without an original filing in the available history. The UI flags gaps and never infers missing values or changes.
- [Name links](../../scripts/build-grant-links.mjs) ignore capitalization and require a complete name. The script includes four explicit employer name variants for BC Hydro, BC Transit, BCIT and UBC. It links 130 salary employers and 141 First Nations with 14,297 matching references. A separate check finds 73 organizations in Money Flows. It omits ministries, whose names recur over time. The counts overlap. These links are leads for readers, never a basis for combining totals.
- The site-wide search loads linked names and department names. A reference or project title goes in the Federal Grants search box. Text searches are shareable through the URL and can appear in browser history.

## Reproduce the snapshot

The ordinary Node build uses the checked-in files. Run these checks from the repository root after the normal PofBC installation.

```sh
npm run check:grants
npm test
npm run check:views
```

With Playwright and Chromium installed, `npm run check:grants:browser` exercises the worker, retry path, keyboard navigation, links and downloads. It runs a temporary Vite server by default. To test a running build, append `-- http://localhost:4173/PofBC/`. Set `CHROMIUM_EXECUTABLE_PATH` when using a system browser.

The source-level check below was tested with Python 3.12. Use a local working directory outside the repository with space for the compressed release and a temporary expanded database.

```sh
work="$(mktemp -d)"
python3 -m venv "$work/venv"
. "$work/venv/bin/activate"
python -m pip install duckdb==2.0.1 zstandard==0.26.0
curl -fL --retry 3 -o "$work/grants.duckdb.zst" \
  https://github.com/shreddybear/CanOpener/releases/download/data-2026-12-31/canopener-data-2026-12-31-grants.duckdb.zst
npm run build:grants -- "$work/grants.duckdb.zst" --check
```

The extractor verifies the checksum before opening a read-only DuckDB connection with external access disabled. The check compares decompressed JSON so gzip implementation differences do not change the result. To rebuild the static files, omit `--check` and then run `npm run build:grant-links`.

A live independent comparison is optional. The following command uses the public API serially, with pauses, and can resume from its cache. Use a **fresh directory** for a new snapshot. The cache may contain published legal names. Keep it outside Git. New or corrected filings can make a later comparison fail.

```sh
python3 scripts/check-grants-data.py --cache "$work/federal"
```

For a new release, review the manifest, dataset schema, department codes, dates and licence first. Update `source.json`, rebuild, then review any changed scope, missing sources or paired publishers. Use `--write` on the federal comparison only after checking the snapshot. Revisit the individual portal examples and update the tests and these notes. Run the directory, rendering, search and site checks before publishing.
