# Finance research: transfers, statement breakdowns, estimates against actual

Research, 27 November 2026. These folders feed the atlas's Money card (`src/government/Money.jsx` and
`MoneyParts.jsx`) through `scripts/build-finance.mjs` (`npm run build:finance`, `npm run check:finance`).
The earlier stages (statement links and the Adjusted Net Income table) are in
[`public-accounts-23-1/`](public-accounts-23-1/README.md); its `proposal.md` sets out the plan these
three stages follow ("Staged plan", stages 2 to 4).

Downloaded files live in `cache/`, which is not committed. Every source URL is in the tables.

## A. From ministries: Government Transfers

**Source.** *CRF Detailed Schedules of Payments – Government Transfers*, BC Data Catalogue
([dataset](https://catalogue.data.gov.bc.ca/dataset/903c41c4-09c7-4af9-a43c-af3b6ff5c705), Open
Government Licence – British Columbia). One CSV per fiscal year, FYE 2007 to FYE 2026 (20 files): payee,
paying ministry and amount for every payee that received $25,000 or more from the Consolidated Revenue
Fund in the year. Rows under $25,000 appear when the payee's total for the year passes $25,000. A lone
dash is read as nil.

| File | What it is |
|---|---|
| `transfers/alias-decisions.csv` | Decisions made by hand: a payee spelling and the body it is, or a blank body to keep the payee out. |
| `identity-decisions.csv` | Decisions shared by every importer (transfers, the Province's supplier payments, the bodies' own schedules), each with its source, optionally dated (`from`, `to`) where one printed name belongs to different identities over time: a legal name kept after a body's public-facing name changed (British Columbia Safety Authority, operating as Technical Safety BC from 20 September 2017), or a former legal name printed abbreviated (the British Columbia Medical Association's, before it became the Association of Doctors of BC on 22 April 2020). |
| `aliases.csv` | Every payee spelling matched to a site body or entity (304 spellings; 298 matched, 6 kept out by decision), with the rule, first and last year seen, rows and the spellings as printed. A spelling that dated decisions give to two identities has a row for each. Decisions that keep a payee out are listed with a blank body. |
| `transfers/fye<YYYY>.csv` | The matched rows of each year, as printed, each with `source_row`: its row in the catalogue CSV (section E). |
| `transfers/totals.csv` | Each file's row count and total, and how much of it is matched. FYE 2025: 16,648 rows, $66,243,987,195; 447 rows and $47.3 billion matched to 153 bodies and entities. |
| `transfers/payer-totals.csv` | The same per paying ministry as printed, from the whole file (section E). |
| `transfers/payer-ids.csv` | Decisions made by hand joining a printed paying ministry to an atlas id, or leaving it unjoined (section E). |

**Matching** (`scripts/build_transfers.py`), in order: the hand decisions; the shared, possibly dated
`identity-decisions.csv`; school districts by number ("SCHOOL DISTRICT NO 5 …", "BOARD OF EDUCATION OF
SCHOOL DISTRICT NO. 91 …"); then a payee whose words equal one of the names of a body or of a reporting
entity (`suppliers/entities.csv`: the City of Prince George is paid in the transfers as well as in the
bodies' schedules), with "British Columbia" read as "BC" and Ltd./Inc./Corporation/Society ignored. A
spelling that names more than one is kept out. **Unmatched payees and every individual are kept out**:
only matched rows are written, and the raw files stay in the cache.

**One resolver** (`scripts/finance_identity.py`). The transfers, the Province's Other Supplier
Payments (section G) and the bodies' own schedules (section D) resolve a printed name against the same
identities by the same rules, each after its own `alias-decisions.csv`. Dates have a precision: an
atlas `ended` of "2013" is some day in 2013, read as its last day when asking whether a body stood
during a period (`established` as its first). The supplier schedules keep out a body that did not stand
in the period; the transfers keep such a row (a winding-up payment, or a legal name used after a
rename, can be right), and each must have a review in `transfers/date-review.csv` (status, note and
source) or the build stops. Of the six rows once outside their dates ($262.7 million, FYE 2007 to
2012), five were payees that are a different identity either side of a date, and dated
`identity-decisions.csv` rows now join each to the identity standing in its period (1 December 2026):
"KNOWLEDGE NETWORK" before 31 May 2007 is the Open Learning Agency, whose broadcaster it was, and "OPEN
LEARNING AGENCY" from that day is the Knowledge Network Corporation, the same corporation continued
(Knowledge Network Corporation Act, s. 2 (1); the Ministry of Advanced Education's yearly payment is
printed to the old name through FYE 2009 and to the new from FYE 2010); "VANCOUVER CONVENTION CENTRE
EXPANSION PROJECT" (and "LTD.") from 1 April 2008 is B.C. Pavilion Corporation, into which it
amalgamated (PavCo's 2009/10 service plan, page 5). The sixth, the Interim First Nations Health
Authority (FYE 2012, $4,000,000), is reviewed `same-organization`: the society later named the First
Nations Health Authority, which the atlas dates from the 2013 transfer of services (the First Nations
Health Council's 2012 consensus paper, pages 11 and 54). Money flows shows the review on the edge.

Reproduce:

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    python3 -I research/finance/scripts/build_transfers.py research/finance/cache/transfers research/finance/cache/bodies.json research/finance

**What is not matched** (`transfers/unmatched.csv`). Every row not matched is counted in one class,
per year and paying ministry as printed, and the classes add exactly to the rows and dollars not
matched (the build stops otherwise). No payee's name is written: only counts and totals.

| Class | What it is |
|---|---|
| `program` | A program's payments printed as one payee line, listed by hand in `transfers/program-lines.csv` with the program it belongs to (Medical Services Plan claims, income assistance, PharmaCare, child care, the Seniors' Supplement, foster care, youth agreements, disaster financial assistance, the pandemic benefit programs, LiveSmart BC, election expenses, "MISCELLANEOUS"). Never matched, like the CRF's aggregate lines. |
| `kept-out` | A payee kept out by a decision in `alias-decisions.csv` (a parent advisory council, a foundation). |
| `ambiguous` | A spelling naming more than one identity. |
| `organization-form` | A payee whose printed name has an organization's form (Ltd., Inc., Society, Association, City of, District, Nation, Band, School, University, Centre, Government, Minister, Receiver General…): an organization outside the catalogue, or one awaiting a match. A heuristic, said to be one wherever it is shown; the list of these names, largest first, is written to `cache/transfers/unmatched-organizations.csv` only, as a research queue. |
| `other` | Everything else: individuals, and organizations with no such word in their name. The two are not separated. |

FYE 2026: $19.24 billion not matched is $11.19 billion of program totals (Medical Services Plan
claims $5.47 billion, income assistance $3.35 billion, PharmaCare $2.14 billion, child care $143
million, …), $7.24 billion printed with an organization's form of name (9,528 rows), $795 million
other (5,750 rows) and $6.5 million kept out by decision.

## Source versions

`source-versions.csv` records every official file the research reads (the 20 Government Transfers
CSVs, the 20 Other Supplier Payments files, and each supplier schedule's document): its URL, SHA-256,
size in bytes, the day it was read, and a captured copy where there is one (a document read from the
Internet Archive is its own capture). An official file can be replaced at the same URL; the hash says
whether the file at the link is still the one read. Each schedule in the Money year files carries its
version (`source.version`), shown in a row's evidence.

    python3 -I research/finance/scripts/record_source_versions.py research/finance           # record (fetches missing documents)
    python3 -I research/finance/scripts/record_source_versions.py research/finance --check   # exit 1 if a cached file changed

Recording keeps the day of a file whose hash is unchanged. Where a schedule's `index.csv` note gave a
shortened hash ("sha256 2856aa86...d71a44"), the file must agree with it or recording stops: BC
Hydro's note had two characters transposed ("…1c9bcb8b" for "…9c1bcb8b"; the same 209-page file,
modified 29 September 2025) and was corrected. The raw files stay in the gitignored cache; the record
is what makes a change detectable and an archived copy findable.

**Archived copies.** `--archive` looks up each file's closest Internet Archive capture through the
availability API on archive.org, slowly (it refuses bursts), and `archive_status` says what is known:
`same` (the capture's bytes were fetched and hash to the record), `different`, `unverified` (a capture
exists; its bytes were not compared), `none` (no capture).

Status on 30 November, of 58 files: **13 `same`, 44 `unverified`, 1 `none`.**

- web.archive.org itself (captures, and the CDX index that gives each capture's digest) drops every
  connection from this environment's network, which is otherwise unrestricted, so captures were
  saved and compared from another network.
- The twelve files that had no capture were submitted to the Internet Archive's Save Page Now. For
  each that was saved, the replay of its exact timestamp (`…/web/<timestamp>id_/<url>`) was
  downloaded and hashed: the transfer and CRF files for FYE 2024 to FYE 2026, BC Housing, CNC,
  Northern Health 2025-26 and UNBC are the same bytes. School District No. 57's 2024-25 file is
  `same` at another address (`22.files.edl.io`), since the sd57.bc.ca link could not be saved (HTTP
  520). Its 2025-26 final report could not be saved either and stays `none`: the board attachments
  found instead were a memo and a draft, not the report.
- The official downloads made at the same time matched every recorded size and hash, so none of the
  twelve has changed at its link since it was read.
- Northern Health 2019-20 and 2020-21 were read from captures. Their replays were fetched, agree with
  the shortened hashes in their notes, and now carry their full hash and size (`same`). The same rows
  come out of this repository's `--verified` command run on those two files.
- The 44 `unverified` rows are captures made by others before this work, mostly September 2024 for
  the catalogue files. They exist, but their bytes have not been compared.

From a network that reaches web.archive.org, compare a capture with the file read:

    curl -L -o capture 'https://web.archive.org/web/<timestamp>id_/<original url>'
    python3 -I research/finance/scripts/record_source_versions.py research/finance --verified <source>/<key>=capture

First check that a real document came back, not an error page. For a row with no hash yet, the
command records the capture's hash after checking it against the note's shortened one.

## B. Revenue by source and expense by function

**Source.** Each body's own audited statement of operations: the Public Accounts' `sup-e` PDFs, and the
ministry's page for universities and colleges (`public-accounts-23-1/inventory.csv`,
`post-secondary-statements.csv`).

| File | What it is |
|---|---|
| `statements/index.csv` | One row per transcribed statement: body, fiscal year, URL, unit, title, PDF page, printed page, method, date checked, note. |
| `statements/<body>/<year>.csv` | Every revenue and expense line as printed, the printed totals and the year's result, each with its PDF page and printed page; each revenue line has a category from the fixed vocabulary (`province`, `federal`, `own-source`, `other-entity`, `investment`, `deferred-capital-amortization`, `other`). |

**Method.** `scripts/statement_text.py` fetches the PDF and keeps its text page by page (the PDF is then
deleted). `scripts/transcribe_statement.py` reads the statement-of-operations page, takes the
current-year column, and writes the CSV only when the revenue lines add to the printed revenue total,
the expense lines to the printed expense total, and revenue less expense to the printed result. Every
page was also read in full, and the current-year column checked. Pages with no text layer were read
from the page image (`scripts/record_statement.py`, same checks); for those, each figure was also
checked against the comparative column of the next year's statement where one is transcribed. The
categories are this site's grouping; the statement's own label is kept beside every line. Where a line
mixes sources (UBC's "Government grants and contributions"; BCNET's grants), it stays `other`, with a
note.

**Done: 63 statements, current five years (2021-22 to 2025-26).**

| Body | Years |
|---|---|
| Fraser Health, Interior Health, Island Health, Northern Health, Provincial Health Services Authority, Vancouver Coastal Health | all five |
| BCNET | all five |
| UBC, University of Victoria, UNBC, BCIT, Justice Institute of BC | all five |
| Simon Fraser University | 2022-23, 2024-25, 2025-26 |

Read from page images (no text layer): Northern Health 2021-22 and 2023-24, Interior Health 2022-23
and 2023-24, BCNET 2023-24. UNBC 2025-26: the published PDF prints four revenue figures with no label;
the labels in [brackets] were supplied from the 2024-25 statement, where the same figures (the 2025
comparatives) carry them. The note says so.

**Open.**
- Simon Fraser University 2021-22 and 2023-24: the page's lines do not add to its printed total as
  read (a footnote mark is read as a figure); not transcribed.
- First Nations Health Authority and the Nisga'a Valley Health Authority; the other 19 universities and
  colleges; the larger Crowns (BC Housing, BC Transit, Community Living BC, TI Corp, BCTFA and others).
- Restatements: a later statement's comparative column can restate a year (BCNET 2023-24, noted; PS 3280
  adoption in 2022-23). Each year shows its own statement as first published.
- Expense by object (the notes) is not transcribed.

## C. Estimates against actual, by ministry and vote

**Source.** The Public Accounts' *Consolidated Revenue Fund Supplementary Schedules*, "Schedule of Voted
Appropriations by Ministry" (`pa-<yyyy-yy>-crf-supplementary-schedules.pdf`), 2010-11 to 2025-26: per vote
and per ministry or office that accessed it, the Estimates as voted, other authorizations, total
appropriation, total actual expense and variance, in $ thousands. Cross-checked against the
*Supplement to the Estimates* CSVs (BC Data Catalogue, Treasury Board Staff), Budget 2013 to Budget 2026.

| File | What it is |
|---|---|
| `estimates/votes.csv` | 964 rows, 16 fiscal years, each with its PDF and printed page. |
| `estimates/vote-totals.csv` | The printed total of every vote more than one ministry accessed, and each year's "Total Voted Expense". |
| `estimates/checks.csv` | Every printed total against the sum of its rows: all exact. |
| `estimates/supplement.csv` | Each Budget's Supplement summed to ministry, sub-vote and voted/statutory, operating expense, first fiscal year. |
| `estimates/ids.csv` | Offices joined to atlas ids (Auditor General, Elections BC, the Legislative Assembly, the Premier's office …) and one printed typo. |

**Checks.** Each year's rows add exactly to the printed vote totals and to the Total Voted Expense. The
Supplement's voted operating expense equals the printed Estimates total exactly for 2013-14 (the June
2013 update), 2014-15 to 2016-17 and 2018-19 to 2025-26 (12 years). 2017-18 differs: the Budget was
updated in September 2017 and no catalogue file of that update's Supplement was found.

**Joining.** A ministry is joined to its atlas episode by its name, the one standing at the fiscal year's
end, else at its start. Every ministry row is joined, "Public Safety and Solicitor General" in 2015-16
too since the atlas dates that ministry from 11 December 2015 (section E). Not joined (no atlas node): the Merit Commissioner, the
Environmental Appeal Board and Forest Appeals Commission, the Auditor General for Local Government, the
Electoral Boundaries Commission, the combined "Officers of the Legislature" vote (2019-20, 2020-21), and
the Province-wide votes (Management of Public Funds and Debt, Contingencies, Capital Funding, Tax
Transfers and others).

Reproduce:

    python3 -I research/finance/scripts/extract_voted_appropriations.py research/finance/cache/crf research/finance/estimates
    python3 -I research/finance/scripts/summarize_supplement.py research/finance/cache/supplement research/finance/estimates

The CRF PDFs are fetched to `cache/crf/` from
`https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/government-finances/public-accounts/<yyyy-yy>/pa-<yyyy-yy>-crf-supplementary-schedules.pdf`.

**Open.** Votes only: statutory appropriations and special accounts are not in this schedule. Sub-vote
actuals (the ministry pages of the same PDF) are not extracted. 2009-10 and earlier are not read.

## On the card

- **Budget and actual** (ministries and offices): a year's votes, with estimates, appropriation, actual
  and variance; a vote shared after a reorganization shows only that ministry's row.
- **Revenue and expense**: two stacked bars, revenue coloured by category, expense by the statement's
  own lines, each line listed as printed with its unit and page.
- **From ministries**: a year's payments by ministry, with the note that these are cash payments to
  payees paid $25,000 or more and need not equal the revenue the body recognizes.
- Figures are never added across bodies: money moving between government bodies is counted by each.

## D. Supplier schedules: what a body paid to its suppliers

Research, 29 November 2026. A body's own schedule of payments to suppliers, published in its
Statement of Financial Information under the Financial Information Act: every supplier paid more than
the threshold in the period, with the amount, and the printed totals. These are the
organization-to-organization payments collected downstream of the ministries, for the Money flows
view (section E). Northern Health 2024-25 was the first schedule; the second collection added
Northern Health's other years, Interior Health, BC Hydro, ICBC, the University of Northern British
Columbia and the City of Prince George. Each schedule's figures are what it lists for its period, as
printed: cash paid for most, and for each what the document says or what it is read from ("Basis",
below).

### Collected schedules

Fourteen schedules fetched 29 November 2026, seven on 30 November (School District No. 57's two
years, the Regional District of Fraser-Fort George's 2024 two, the College of New Caledonia, BC
Housing and PHSA) and seven on 1 December, each the next period of a payer already collected ("Adjacent
years", below). "Printed totals" are
the listed suppliers / the suppliers at or under the threshold / all suppliers, as the document prints
them ("–" where it prints none). "Parsed" is the sum of every listed row read; "matched" are the rows
whose supplier is a site body (or a ministry episode or registered entity), which are the only rows
committed.

<!-- collected-schedules:start -->

28 schedules from 23 documents: 23 of payments to suppliers (`kind` `supplier-payment`) and 5 of grants and contributions (`kind` `grant`). Generated from `suppliers/index.csv` by `scripts/readme_schedules.py`.

| Payer (`payer_id`) | Kind | Period | Document | PDF pages | Rows | Printed totals (listed / at or under / all) | Parsed | Reconciled | Matched | Measure |
|---|---|---|---|---|---:|---|---:|---|---|---|
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2019-20 (2019-04-01 to 2020-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2020: Schedule of Payments to Suppliers of Goods and Services](https://web.archive.org/web/20250823131027/https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2019-20.pdf) | 1–28 | 1,163 | 488,447,273 / 14,052,319 / 502,499,592 | 488,447,272 | no | 24 rows, $60,538,142 | cash (stated) |
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2020-21 (2020-04-01 to 2021-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2021: Schedule of Payments to Suppliers of Goods and Services](https://web.archive.org/web/20260905165512/https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2020-21.pdf) | 1–30 | 1,239 | 538,023,404 / 13,205,667 / 551,229,071 | 538,023,411 | no | 20 rows, $57,091,243 | cash (stated) |
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2021-22 (2021-04-01 to 2022-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2022: Schedule of Payments to Suppliers of Goods and Services](https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2021-22.pdf) | 1–34 | 1,380 | 731,173,749 / 14,981,825 / 746,155,574 | 731,173,754 | no | 24 rows, $68,796,855 | cash (stated) |
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2022-23 (2022-04-01 to 2023-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2023: Schedule of Payments to Suppliers of Goods and Services](https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2022-23.pdf) | 1–35 | 1,429 | 894,670,143 / 15,779,199 / 910,449,341 | 894,670,152 | no | 26 rows, $74,104,042 | cash (stated) |
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2023-24 (2023-04-01 to 2024-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2024: Schedule of Payments to Suppliers of Goods and Services](https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2023-24.pdf) | 1–40 | 1,665 | 1,065,256,977 / 15,547,347 / 1,080,804,324 | 1,065,257,007 | no | 27 rows, $73,407,113 | cash (stated) |
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2025: Schedule of Payments to Suppliers of Goods and Services](https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2024-25.pdf) | 1–45 | 1,805 | 1,216,581,498 / 16,531,650 / 1,233,113,148 | 1,216,581,497 | no | 29 rows, $86,386,076 | cash (stated) |
| NORTHERN HEALTH AUTHORITY (`northern-health`) | supplier-payment | 2025-26 (2025-04-01 to 2026-03-31) | [Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2026: Schedule of Payments to Suppliers of Goods and Services](https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2025-26.pdf) | 1–45 | 1,811 | 1,195,532,351 / 15,354,856 / 1,210,887,207 | 1,195,532,344 | no | 30 rows, $76,369,268 | cash (stated) |
| Interior Health Authority (`interior-health`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [Interior Health Authority, Statement of Financial Information: Schedule of Suppliers of Goods or Services, For the Year Ending March 31, 2025](https://www.interiorhealth.ca/sites/default/files/PDFS/schedule-of-suppliers-of-goods-or-services-2025.pdf) | 1–44 | 2,849 | 2,590,574,389 / 27,159,263 / 2,617,733,652 | 2,590,574,396 | no | 32 rows, $137,472,511 | cash (stated) |
| BRITISH COLUMBIA HYDRO AND POWER AUTHORITY (`bc-hydro`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [British Columbia Hydro and Power Authority, Financial Information Act Return for the Year Ended March 31, 2025](https://www.bchydro.com/content/dam/BCHydro/customer-portal/documents/corporate/accountability-reports/financial-reports/annual-reports/f2025-financial-information-act-return.pdf) | 151–188 | 2,614 | – / 70,428,589 / 6,765,175,728 | 6,694,747,176 | no | 57 rows, $167,795,197 | cash (stated) |
| BRITISH COLUMBIA HYDRO AND POWER AUTHORITY (`bc-hydro`) | supplier-payment | 2025-26 (2025-04-01 to 2026-03-31) | [British Columbia Hydro and Power Authority, Financial Information Act Return for the Year Ended March 31, 2026](https://www.bchydro.com/content/dam/BCHydro/customer-portal/documents/corporate/accountability-reports/financial-reports/annual-reports/f2026-financial-information-act-return.pdf) | 156–211 | 2,446 | – / 57,400,973 / 7,047,381,339 | 6,989,980,392 | no | 65 rows, $211,816,865 | cash (read from its words) |
| Insurance Corporation of British Columbia (`icbc`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [Insurance Corporation of British Columbia, Statements and Schedules of Financial Information, Year Ended March 31, 2025](https://www.icbc.com/assets/en/10CXGK0oeSAq5ybfK0NgdC/financial-info-2024-2025.pdf.pdf) | 110–151 | 4,407 | 4,519,190,028 / 59,212,538 / 4,578,402,566 | 4,519,190,028 | yes | 22 rows, $1,350,268,455 | cash (stated) |
| UNIVERSITY OF NORTHERN BRITISH COLUMBIA (`university-of-northern-bc`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [University of Northern British Columbia, Statement of Financial Information, Year Ended March 31, 2025 (Published in Accordance with the Financial Information Act)](https://www.unbc.ca/sites/default/files/sections/finance/unbc-sofi-2025-final-submission-be-uploaded-website.pdf) | 40–44 | 261 | 53,698,343.62 / 13,727,886.86 / 67,426,230.48 | 53,698,343.62 | yes | 12 rows, $6,143,231.76 | cash (read from its words) |
| UNIVERSITY OF NORTHERN BRITISH COLUMBIA (`university-of-northern-bc`) | grant | 2024-25 (2024-04-01 to 2025-03-31) | the same document | 45 | 9 | 1,542,488.42 / – / – | 1,542,488.42 | yes | 2 rows, $164,552.97 | not stated (read from its words) |
| City of Prince George (`city-of-prince-george`) | supplier-payment | 2024 (2024-01-01 to 2024-12-31) | [City of Prince George, Public Bodies Report for the Year Ended December 31, 2024 (Statements of Financial Information: Financial Information Act)](https://www.princegeorge.ca/sites/default/files/2025-07/2024%20SOFI%20%28FIA%29%20Statement%20of%20Financial%20Information%20-%20Final.pdf) | 25–35 | 380 | 214,327,827.06 / 6,057,475.03 / 220,385,302.09 | 214,327,827.06 | yes | 17 rows, $53,789,268.58 | cash (read from its words) |
| City of Prince George (`city-of-prince-george`) | grant | 2024 (2024-01-01 to 2024-12-31) | the same document | 36 | 12 | 5,575,786.98 / 350,783.63 / 5,926,570.61 | 5,575,786.98 | yes | 4 rows, $5,037,082.98 | cash (read from its words) |
| City of Prince George (`city-of-prince-george`) | supplier-payment | 2025 (2025-01-01 to 2025-12-31) | [City of Prince George, Public Bodies Report for the Year Ended December 31, 2025 (Statements of Financial Information: Financial Information Act)](https://www.princegeorge.ca/sites/default/files/2026-06/2025_SOFI_(FIA)_Statement_of_Financial_Information_-Final_Signed.pdf) | 27–36 | 374 | 233,820,916.99 / 5,373,138.55 / 239,194,055.54 | 233,820,916.99 | yes | 16 rows, $57,302,084.69 | cash (read from its words) |
| City of Prince George (`city-of-prince-george`) | grant | 2025 (2025-01-01 to 2025-12-31) | the same document | 37 | 17 | 6,487,686.95 / 453,972.62 / 6,941,659.57 | 6,487,686.95 | yes | 4 rows, $5,089,329.95 | cash (read from its words) |
| School District No. 57 (Prince George) (`school-district-57`) | supplier-payment | 2024-25 (2024-07-01 to 2025-06-30) | [School District No. 57 (Prince George), Statement of Financial Information (SOFI), Fiscal Year Ended June 30, 2025](https://sd57.bc.ca/wp-content/uploads/2026/02/2024-25StatementofFinancialInformation.pdf) | 74–77 | 145 | 54,123,939.64 / 7,940,600.45 / 62,064,540.09 | 54,123,939.64 | yes | 12 rows, $4,615,515.73 | cash (stated) |
| School District No. 57 (Prince George) (`school-district-57`) | supplier-payment | 2025-26 (2025-07-01 to 2026-06-30) | [School District No. 57 (Prince George), Statement of Financial Information (SOFI), Fiscal Year Ended June 30, 2026](https://sd57.bc.ca/wp-content/uploads/2026/11/2025-26-Statement-of-Financial-Information.pdf) | 73–76 | 168 | 56,638,855.35 / 5,174,885.46 / 61,813,740.81 | 56,638,855.35 | yes | 9 rows, $4,911,318.62 | cash (stated) |
| Regional District of Fraser-Fort George (`regional-district-fraser-fort-george`) | supplier-payment | 2024 (2024-01-01 to 2024-12-31) | [Regional District of Fraser-Fort George, 2024 Statement of Financial Information (for the year ended December 31, 2024)](https://www.rdffg.ca/media/file/statement-financial-information-2024pdf) | 69–71 | 132 | 39,756,097 / 3,438,804 / – | 39,756,098 | no | 8 rows, $18,204,470 | cash (read from its words) |
| Regional District of Fraser-Fort George (`regional-district-fraser-fort-george`) | grant | 2024 (2024-01-01 to 2024-12-31) | the same document | 72 | 21 | 2,825,695 / – / – | 2,825,696 | no | 3 rows, $390,126 | not stated (read from its words) |
| Regional District of Fraser-Fort George (`regional-district-fraser-fort-george`) | supplier-payment | 2025 (2025-01-01 to 2025-12-31) | [Regional District of Fraser-Fort George, 2025 Statement of Financial Information (for the year ended December 31, 2025)](https://www.rdffg.ca/media/file/statement-financial-information-2025) | 75–77 | 121 | 38,593,971 / 3,429,908 / – | 38,593,973 | no | 7 rows, $13,668,570 | cash (read from its words) |
| Regional District of Fraser-Fort George (`regional-district-fraser-fort-george`) | grant | 2025 (2025-01-01 to 2025-12-31) | the same document | 78 | 21 | 3,930,440 / – / – | 3,930,440 | yes | 4 rows, $1,475,621 | not stated (read from its words) |
| COLLEGE OF NEW CALEDONIA (`college-of-new-caledonia`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [College of New Caledonia, Statement of Financial Information, April 1, 2024 - March 31, 2025](https://cnc.bc.ca/docs/public/governance/budgets---financial-statements/statement-of-financial-information/sofi-report-2024-2025.pdf) | 13–16 | 190 | 36,813,500 / 8,911,409 / 45,724,909 | 36,813,510 | no | 10 rows, $2,292,185 | payments and invoices (stated) |
| COLLEGE OF NEW CALEDONIA (`college-of-new-caledonia`) | supplier-payment | 2025-26 (2025-04-01 to 2026-03-31) | [College of New Caledonia, Statement of Financial Information, April 1, 2025 - March 31, 2026](https://cnc.bc.ca/docs/public/governance/budgets---financial-statements/statement-of-financial-information/sofi-report-2025-26.pdf) | 13–16 | 153 | 39,180,560 / 6,913,827 / 46,094,387 | 39,180,562 | no | 10 rows, $2,326,630 | payments and invoices (stated) |
| British Columbia Housing Management Commission (`bc-housing`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [British Columbia Housing Management Commission, Statement of Financial Information, Required under the Financial Information Act, March 31, 2025](https://www.bchousing.org/sites/default/files/media/documents/BC-Housing-Management-Commission-Statement-of-Financial-Information-2025.pdf) | 29–41 | 604 | 450,792,266 / 6,921,814 / 457,714,080 | 450,792,287 | no | 3 rows, $4,679,920 | cash (read from its words) |
| Provincial Health Services Authority (`provincial-health-services-authority`) | supplier-payment | 2024-25 (2024-04-01 to 2025-03-31) | [Provincial Health Services Authority, 31 March 2025: Supplier payments greater than $25,000 (PHSA)](https://www.phsa.ca/about-site/Documents/FY2025-Supplier-Payments-Exceeding-25000.pdf) | 1–74 | 3,167 | 5,687,113,211 / – / – | 5,687,113,211 | yes | 30 rows, $1,332,223,931 | cash (read from its words) |
| Provincial Health Services Authority (`provincial-health-services-authority`) | supplier-payment | 2025-26 (2025-04-01 to 2026-03-31) | [Provincial Health Services Authority, 31 March 2026: Supplier payments exceeding $25,000 (PHSA)](https://www.phsa.ca/about-site/Documents/FY2026-Supplier-Payments-Exceeding-25000.pdf) | 1–69 | 2,954 | 5,937,994,315 / – / – | 5,937,994,315 | yes | 29 rows, $1,356,765,948 | cash (read from its words) |

<!-- collected-schedules:end -->

Every "no" is a difference of $1 to $37 on schedules printed in whole dollars (BC Hydro, which prints
no listed total, is compared through its printed grand total), and in each a second,
independent reading (of the text layer, or for the scans of every amount by OCR at other settings and
by eye) gives the same rows and sum. It is read as rounding (the printed
total taken from unrounded amounts); it cannot be shown from the published figures. UNBC and Prince
George print dollars and cents and reconcile to the cent; ICBC prints whole dollars and reconciles
exactly. Northern Health 2022-23's own printed totals do not add: $894,670,143 listed and $15,779,199
at or under the threshold make $910,449,342, and the document prints "TOTAL PAID TO VENDORS"
$910,449,341 (page 35, read again from the text layer on 29 November; the `index.csv` note said they
added exactly, and was corrected). Every other schedule printing all three totals adds exactly.

**Largest matched bodies** (sum of the matched rows, per schedule):

- Northern Health: the Provincial Health Services Authority every year ($20.3 million in 2019-20 to
  $28.3 million in 2024-25), WorkSafeBC ($6.6 to $20.1 million), the Ministry of Citizens' Services
  ($11.2 to $17.2 million, 2019-20 to 2024-25; no row in 2025-26), BC Hydro ($5.1 to $6.4 million),
  BC Emergency Health Services, the Health Employers Association of BC, Infrastructure BC.
- Interior Health 2024-25: PHSA $59,600,021; WorkSafeBC $53,809,804; the Health Employers Association
  of BC $8,354,677; BC Hydro $5,995,806; Northern Health $2,892,432; and 14 school districts.
- BC Hydro 2024-25: Waneta Expansion Power Corporation $59,783,462, Arrow Lakes Power Corporation
  $46,158,877 and Brilliant Expansion Power $33,785,718 (Columbia Power's subsidiaries, held as
  sub-agencies); WorkSafeBC $5,969,022; UBC $3,090,276; the City of Prince George $2,789,377; 15
  school districts.
- ICBC 2024-25: the Ministry of Health $46,612,568; the Medical Services Plan $3,932,852; Vancouver
  Coastal Health $2,502,471.
- UNBC 2024-25: UBC $2,596,696.48 (three rows: "University of British Columbia" and two Okanagan-campus
  rows), BC Hydro $1,004,436.15, BCNET $891,588.78, Northern Health $576,614.59, the City of Prince
  George $371,710.80. Grants: UBC $127,539.97, University of Victoria $37,013.00.
- City of Prince George 2024: the Regional District of Fraser-Fort George $19,379,448.69, the
  Fraser-Fort George Regional Hospital District $15,533,734.17, BC Transit $6,113,435.72, BC Hydro
  $4,474,802.58, Tourism Prince George $1,880,672.76. Grants: Tourism Prince George $327,000, UNBC
  $310,000, the Regional District of Bulkley-Nechako $50,000.

- School District No. 57 2024-25 (July 2024 to June 2025, placed in Money year 2025-26 by its period
  end): WorkSafeBC $2,012,382.58, BC Hydro ("B C HYDRO") $1,508,724.04, the College of New Caledonia
  $423,475.81, the City of Prince George $375,609.61 (its "- UTILITIES" row joined by decision), UNBC
  $79,314.83, Technical Safety BC, School Districts No. 28 and 91, ICBC. Its reconciliation page says
  the schedule is cash and includes capitalized payments and 100% of GST; it prints no grants schedule.
  The two pension commissioners and "MINISTRY OF FINANCE EHT" (Employer Health Tax) are kept out.
- Regional District of Fraser-Fort George 2024: the City of Prince George $7,494,649 (printed "PRINCE
  GEORGE, CITY OF", by decision), E-Comm $614,775 (by decision), BC Hydro $351,999, WorkSafeBC
  $205,385, ICBC $139,900. The Municipal Finance Authority of BC ($9,273,747, its largest payee) is
  joined since 30 November 2026, as is the Village of McBride ($88,412) and Valemount ($35,603). Each row prints the district's vendor number before the name (taken off with the
  extractor's `--vendor-codes`); the under-threshold total is printed only in a summary on the grants
  page (read with `--totals-pages 72-72`), and no total of suppliers alone is printed. Three grant
  recipients are joined since 30 November 2026: the McBride and Valemount public library associations
  and the Village of Valemount ($390,126 together); the others, a museum, galleries and societies, the
  Lheidli T'enneh First Nation and the district's own Pineview Recreation Commission, have no identity
  (the First Nation and the Huble Homestead society only travel-guide records).
- College of New Caledonia 2024-25: a scan with no text layer, deskewed and read by tesseract into a
  text-layer copy kept in the cache, then by the unchanged extractor; nine OCR misreadings of names
  corrected against the page images, no amount changed. BC Hydro $774,617, BCNET $655,960,
  Infrastructure BC $380,490, WorkSafeBC $159,447, the City of Prince George $78,908, Camosun College,
  ICBC, Northern Health ("Corporate Office", by decision), the Climate Action Secretariat and the
  Ministry of Post-Secondary Education and Future Skills (by a decision for CNC: the printed words are
  also a 1986 episode's name). Its grants schedule is printed "-Nil-". The College Pension Fund and the
  Receiver General are kept out.
- BC Housing 2024-25: page images ("Print To PDF"), read by `scripts/ocr_supplier_schedule_bc_housing.py`
  (tesseract 5.3.4 at 300 dpi, the amount column read twice, checked by a digit-by-digit glyph
  comparison; every disagreement read on the page image). **Two scopes**, on page 41: the 604 listed
  suppliers ($450,792,266) and $6,921,814 at or under $25,000 make "Total supplier payment including
  capital expenditure" $457,714,080; "Less: capital expenditure" $327,100,075 leaves "Total supplier
  payment" $130,614,006, the capital-excluded figure the Reconciliation of Expenditures (page 42)
  carries to the Statement of Operations. The rows and every total collected are capital-inclusive;
  the capital-excluded figure is not split by supplier and is kept in the note. The page's own
  figures differ by $1 (457,714,080 less 327,100,075 is 130,614,005). Eight names were corrected
  (`bc-housing/2024-25-ocr-fixes.csv`). BC Hydro $4,539,884, Technical Safety BC $79,358, UNBC
  $60,678; Lonsdale Energy Corporation (the City of North Vancouver's utility) is kept out. A grants
  total ($1,032,881,099 over $25,000) is printed with no list of recipients.
- PHSA 2024-25: page images at 150 dpi, read by `scripts/ocr_supplier_schedule_phsa.py`: rows cut
  from each page's ink profile, each amount read three times (the page; the amount column at 300 dpi;
  the column at 400 dpi, digits and commas only), checked for comma grouping and the amount's inked
  width. 3,116 of 3,168 lines agreed all three times; in the other 52 one pass read an 8 as a 3 and was
  outvoted, each confirmed on the page image. The rows add to the printed total exactly. Vancouver
  Coastal Health $340.4 million, Interior Health $217.1 million, Fraser Health $203.8 million, Island
  Health $202.2 million, WorkSafeBC $132.8 million (printed "Workers Compensation Board", decided for
  PHSA only), UBC $71.9 million, Providence $46.5 million, E-Comm $45.9 million, Northern Health $45.2
  million, BC Hydro $7.8 million. 25 OCR-damaged names were corrected from the images; the corrections
  name individuals, so they stay in the cache.

So the collected payers now meet: UNBC pays Northern Health and the City; the City pays UNBC (a
grant), BC Hydro and ICBC; Northern Health and Interior Health pay each other and BC Hydro, and
Northern Health pays the City every year; BC Hydro pays both health authorities, UNBC and the City; ICBC pays BC
Hydro, both health authorities and the City.

| File | What it is |
|---|---|
| `suppliers/index.csv` | One row per collected schedule: payer, `kind` (`supplier-payment` or `grant`), period label and its dates, document and URL, PDF pages, threshold, basis, unit, the row count and sum of the full parse, the printed totals, whether they reconcile, the matched count and sum, method, date checked, and a note giving where the document was linked, its size, date and sha256, the printed totals with their pages, the reconciliation, and what it says about its basis, quoted with the page. |
| `suppliers/<payer_id>/<period_label>.csv` | The matched rows only (`<period_label>-grants.csv` for a schedule of kind `grant`), in printed order: supplier as printed, amount, PDF page, the row's ordinal in the schedule (`source_row`, from 1), body and rule. |
| `suppliers/alias-decisions.csv` | Decisions made by hand: a supplier spelling and the body, ministry episode or entity it is, or a blank body to keep it out; a blank `payer_id` holds for every payer, and a `period_label` with a `payer_id` for that one schedule. |
| `suppliers/entities.csv` | Identities the atlas does not hold, for every importer: what each is (`kind`), how it stands to government (`control`), whether the name rule may find it by its name and `aliases` (`match` `name`) or only a hand decision (`match` `decision`), its year end where known, `link` its employer key in the salaries data, and a source for its legal form (`source_title`, `source_url`). The City of Prince George, the Consolidated Revenue Fund, and from 30 November 2026 the Municipal Finance Authority, the Province, three public libraries and two villages ("Financial counterparties outside the atlas", below). |
| `suppliers/relationships.csv` | Rows of a body's schedule typed by hand as other than a payment for goods or services, each by payer, schedule kind and label and its name exactly as printed: `relationship` `remittance` (taxes, fees or fines paid over to a government), with a note. The build fails if one names no matched row. |

### Adjacent years (1 December 2026)

The next period of five payers, so each has two years to compare (the audit of 30 November 2026,
batch 4). Every file's SHA-256 is in `source-versions.csv`.

- **City of Prince George, 2025** (suppliers and grants): the 2024 report's layout two pages later;
  native text, reconciled to the cent (374 rows, $233,820,916.99; 17 grants, $6,487,686.95). The
  Municipal Finance Authority ($2,949,063.23), the Prince George Public Library's grant
  ($4,401,235.95), and two ministries by decision: "Ministry of Transportation Infrastucture" printed
  again with its 2024 misspelling, now the Ministry of Transportation and Transit, standing all 2025,
  and the Ministry of Water, Land and Resource Stewardship.
- **Regional District of Fraser-Fort George, 2025** (suppliers and grants): the 2024 layout six pages
  later, vendor numbers taken off; 121 rows, $2 over the printed listed total (rounding), read the same
  a second way (pdftotext -raw); 21 grants reconciled exactly. The Municipal Finance Authority
  ($9,766,859), the City of Prince George ($2,404,784, and a separate $1,026,421 grant), McBride.
- **BC Hydro, 2025-26**: 2,446 rows in one column (pages 156 to 211, two columns in 2024-25), $26 over
  the printed "Total" with the under-threshold figure; read the same a second way. This return prints
  no note on its basis (2024-25's did), so cash is read from the heading, `basis_stated` `no`.
  65 bodies matched, among them the Liquor Distribution Branch ("BC Liquor Distribution Branch", a new
  decision for every payer).
- **PHSA, 2025-26**: the same scanned layout and the unchanged OCR script; 2,954 rows reconciled
  exactly to the printed $5,937,994,315. Northern Health $51,725,382. The reporting entity is still
  PHSA; BC Shared Health Services, established April 2026, begins after this year.
- **College of New Caledonia, 2025-26**: a scan read as in 2024-25 (no skew this year); 153 rows, $2
  over the printed listed total; every amount read a second time from the amount column at 600 dpi,
  one disagreement resolved on the page image. Still "payments made and/or invoices received" (page
  17). BCIT ("BCIT/BC Institute of Technology", a new decision).

**A decision for one schedule.** `suppliers/alias-decisions.csv` has a `period_label` column (1
December 2026): a decision with a payer and a period holds for that schedule only and wins over one
for the payer, which wins over one for every payer. A ministry printed under its former name after a
rename is a different episode each year, as the City's "Ministry of Transportation Infrastucture" is.

### Basis, and what each document says about reconciling to its statements

Each schedule's measure is in `index.csv` (1 December 2026): `basis` (`cash`, `accrual`,
`payments-and-invoices` or `unspecified`), `basis_stated` (`yes` where the document says it, `no`
where it is read from the schedule's own words) and `basis_wording` (those words with their page).
Thirteen state cash (Northern Health, Interior Health, BC Hydro, ICBC, School District No. 57); six are
read as cash from their headings or reconciliations (UNBC's suppliers, the City's two, the Regional
District's suppliers, BC Housing, PHSA); the College of New Caledonia states "payments made and/or
invoices received" (`payments-and-invoices`, its page 17 checked against the image); and the grants
lists of UNBC and the Regional District say nothing on whether their amounts were paid
(`unspecified`). Nothing defaults to cash: `build_suppliers.py` and `build-money` stop on a row
without all three. Money flows names each schedule's measure, says in the evidence whether the
document states it, never adds a payments-and-invoices or unspecified schedule into cash paid (what a
body was paid is grouped by period and measure), and warns when two years' schedules of one payer
differ in measure. Quoted in full, with the page, in each `index.csv` note.

- **Northern Health** (every year, last page): "This schedule is not directly reconcilable to the
  Statement of Operations. 1. The financial statements are prepared on an accrual basis while the
  above schedule is prepared on a cash basis. ..."
- **Interior Health** (page 44): "The schedule is prepared on a cash basis while the financial
  statements are prepared on an accrual basis"; capital payments are in the statement of financial
  position; amounts paid to vendors on behalf of employees are in the remuneration schedule.
- **BC Hydro** (page 208): "A reconciliation of amounts reported in the Financial Information Act Return
  and the audited consolidated financial statements has not been prepared. ... the amounts reported in
  the Financial Information Act Return are based on cash payments in the year."
- **ICBC** (page 73): the same, "due to the significant volume and complexity of reporting for supplier
  payments", and names the other differences (non-operating and capital payments, claims suppliers).
- **UNBC** (page 44): it "uses accrual accounting ... As a result, total payments made to vendors in a
  year is not equal to total operating expenditures in the financial statements." It prints no
  reconciliation.
- **City of Prince George** (page 24): prints a "Reconciliation of Supplier Payments to Financial
  Statements": supplier payments $220,385,302, grants $5,926,571 and employee and elected officials'
  expenses make "Total payments per Financial Information Statements" $227,695,764, which with salaries,
  depreciation, accruals, capital expenditures, "Payments made to other taxing authorities"
  ($61,442,000) and other items becomes "Amount per Consolidated Financial Statements Note 18"
  $208,484,000. It states no basis in words; the schedule is payments.

### Method

`scripts/extract_supplier_schedule.py` reads the PDF's text layer page by page (`pdftotext -layout`)
into the full row list in `cache/suppliers/<payer>/<period>/rows.csv`, with the printed totals in
`totals.csv` (label, the printed count of suppliers where there is one, amount, page) and anything it
could not place in `warnings.txt`. `--pages FIRST-LAST` reads only the supplier schedule of a combined
SOFI (never its remuneration schedules). The second collection met layouts the first did not, and the
extractor now handles, generally:

- **Pages in two columns** (BC Hydro, ICBC): rows are ordered down the first column, then the second;
  a total printed in the second column beside a row in the first is still a total.
- **A title block above a column heading** ("Vendor name  Amount", "SUPPLIER NAME  AMOUNTS  SUPPLIER
  NAME  AMOUNTS"): everything above the heading is skipped, so UNBC's repeated page titles are no
  longer taken for wrapped names. Text set apart from the rows by a blank line is never part of a name.
  A line that is only a page number ("38", "Page | 23") is a footer.
- **Summary lines**: a label that says "total" or states the threshold with a dollar figure ("Suppliers
  greater than $25,000:", "OTHERS UNDER $25,000"), with a printed count where there is one ("380 $
  214,327,827.06"); an unlabelled line of figures after the rows (Prince George prints its listed and
  grand totals so) is kept as "(no label)" and noted. A total's label wrapped onto two lines is joined
  (BC Hydro's "Consolidated total of other suppliers / with payments of $25,000 or less").
- **Suppliers named "Total"** ("Total Hydraulics Inc.", "TOTAL BODY HEALTH"): a "total" with more rows
  after it in the schedule is read back as a row and noted.
- **A name too long for its line** whose amount `-layout` sets on the next line (Interior Health page 2;
  BC Hydro page 163, where the amount starts the next line beside the second column's row), and a long
  name that meets its amount with a single space (six ICBC rows: only a figure with thousands
  separators is split off). Control characters in the text layer ("$\x08" in ICBC's totals) are dropped.

**Regression.** After every change the extractor was re-run on every collected schedule: Northern
Health 2024-25 still gives exactly the first collection's `rows.csv` (1,805 rows, $1,216,581,497,
byte for byte) and totals, and every other schedule's rows and totals were unchanged by each later
change.

**Second reading.** Each schedule was read a second time, independently, from PyMuPDF's words (grouped
into lines, and split at mid-page for the two-column schedules); every schedule gave the same rows and
sum once its title lines were set aside. Every committed row was found on its PDF page with its amount,
and pages were looked at as images for each payer.

`scripts/build_suppliers.py <payer_id> <schedule_key> …` (the key is the period label, with `-grants`
for a grants schedule) matches suppliers by the Government Transfers rules (section A, through
`transfers_common.payee_key`): the hand decisions; school districts by number ("School District #57",
"SCHOOL DISTRICT #05", "School District - 33 (Chilliwack)"); then a supplier whose words equal one of a
body's names. A body matched by rule must have stood during the period. Two additions:

- **Ministry episodes.** `--episodes` takes the dump of `scripts/dump_episodes.mjs` (every ministry
  episode with its `from` and `to` years, from `src/government/episodes.js`). A decision may name an
  episode; it must have stood in the schedule's period (its years overlap the period's), or the build
  stops. Ministries are never matched by rule: a name runs through several episodes, so a ministry
  decision is made per payer.
- **Entities.** An entity from `entities.csv` (the City of Prince George, which other bodies pay) is
  an identity like a site body: a decision may name it, and the name rule matches it.

It writes the matched rows and the counted columns of the schedule's `index.csv` row (the rest of the
row is written by hand), checks that the printed totals typed into `index.csv` are ones the extractor
read, and reports decisions made for this payer that the schedule does not use. After matching, the
whole unmatched list of each schedule was read by eye for public bodies the rule missed (for Northern
Health's other years, every spelling not already read in 2024-25).

### Decisions (`alias-decisions.csv`, each with its reason)

**Ministries as payees** (task of the Addendum, item 2):

- Northern Health's "Ministry Of Citizen's Services" → `ministry-of-citizens-services-2017` (2017 to
  2026), every year 2019-20 to 2024-25 ($17,239,722 in 2024-25, page 35). Decided for Northern Health
  only, since another payer's schedule from before 2017 or after the 2026 change would need another
  episode.
- Northern Health's "Ministry Of Children And Family" (and "& Family") → the Ministry of Children and
  Family Development, `ministry-of-children-and-family-development-2001` ($191,141 in 2024-25; also
  2019-20).
- **"Ministry - BC Mail" is kept out** ($341,816 in 2024-25, and every year): BC Mail Plus is a service
  of the Ministry of Citizens' Services, not the ministry, and the site holds no BC Mail body.
- Northern Health 2025-26's "Ministry - Kings Printer" ($32,795) → the King's Printer
  (`sub-kings-printer`), which, unlike BC Mail, the site holds as an office of its own.
- The City of Prince George's "Ministry of Transportation Infrastucture" ($62,463.57) →
  `ministry-of-transportation-and-infrastructure-2008`, which stood until it became Transportation and
  Transit in November 2024: the printed name is that episode's, though a late-2024 payment may have
  reached the renamed ministry.
- ICBC's "MINISTRY OF HEALTH" ($46,612,568) → `ministry-of-health-2011`, decided for ICBC.

**Other joins**: the City of Prince George (printed by UNBC, BC Hydro, ICBC and Northern Health every
year) → the entity; "Provincial Health Services" (Northern Health and BC Hydro) → PHSA; "BC Cancer
Agency" → `sub-bc-cancer`; "Medical Services Plan Of BC" → `sub-medical-services-plan`; UBC's Okanagan
campus, Continuing Professional Development and the Canadian Microbiology Proficiency Testing program
→ UBC; "Vancouver Coastal - Pathology" → Vancouver Coastal Health; "Northern Lights College Dawson
Creek" → the college; "Worksafe BC" / "WORK SAFE BC" → WorkSafeBC; "Vancouver School Board" → School
District No. 39; "Coast Mountain Bus Co. Ltd." → Coast Mountain Bus Company; "SERVICE BC - STEWART
GOVERNMENT AGENT" → Service BC; and the first collection's (Vancouver Island Health, Coast Mountains
School District 82, Workers Compensation for Northern Health).

**Kept out by decision** (besides the first collection's): "Workers' Compensation Board" with no
province (Interior Health $68,666 and ICBC $1,610,108 print WorkSafeBC as a separate row beside it);
"Fraser Fort George Regional" and "Northern Rockies Regional" (cut short; could be either of two
bodies, or a municipality); "Vancouver General Hospital" (a hospital of Vancouver Coastal Health, not a
body of its own; not attributed to the authority); "Government Agent - Atlin / Bella Coola / Dease
Lake" (probably Service BC offices, but not named so); "Ministry of Finance Ambulance Services"; every
"Minister of Finance - <account>" row (ICBC prints thirteen: Public Safety $25,019,755, Employer Health
Tax $10,289,962, Transportation $3,346,285 and $85,500, Tech Solutions, Service BC, Citizens' Services,
BC Mail Plus, Civil Resolution, Climate Action, GeoBC, Cloud BC, Finance & Admin; Northern Health
2025-26 "Accommodation & Real Estate" $24,776,249): the payee is the Minister of Finance, and the suffix
names an account, not a payee (those naming a site body or ministry carry a decision with this
reason); the BC Hydro Pension Plan, the Municipal Pension Plan, UBC Properties
Trust, the BC Cancer Foundation, Providence Health Care Research Institute.

Not site bodies, so not matched: municipalities other than Prince George, regional districts other
than Fraser-Fort George and Bulkley-Nechako, First Nations, federal port and airport authorities, other
provinces' bodies, unions, private companies, charities, and every individual.

### Financial counterparties outside the atlas (30 November 2026)

A payment is drawn only when its payee is an identity the site holds. Some of the largest rows of the
collected schedules went to organizations the atlas does not hold and need not hold as bodies of the
provincial government: they are now identities in `entities.csv`, each with its legal form, its
relation to government and a source, so a library or a village paid public money is never shown as a
Crown body. Kind and control are separate columns:

| Entity | `kind` | `control` | Source of its legal form |
|---|---|---|---|
| `municipal-finance-authority-of-bc` | `municipal-finance-authority` | `local-government-members` | Municipal Finance Authority Act, s. 2: a corporation without share capital whose members the regional boards appoint |
| `province-of-british-columbia` | `province` | `province` | Financial Administration Act, s. 12; `match` `decision` |
| `prince-george-public-library` | `municipal-library` | `municipal-board` | BC Public Libraries Statistics (BC Data Catalogue): BPG, "Municipal Library"; Library Act, s. 5 (council appoints the board) |
| `mcbride-public-library-association` | `public-library-association` | `association` | the same: BMB, "Public Library Association"; legal name "McBride & District Public Library" to 2023, "McBride Public Library Association" from 2024; Library Act, Part 4 |
| `valemount-public-library` | `public-library-association` | `association` | the same: BVALE, "Public Library Association" |
| `village-of-mcbride`, `village-of-valemount` | `municipality` | `local-government` | Legally Defined Administrative Areas of BC, records 37 ("The Corporation of the Village of McBride") and 39; also in the site's municipal register and salaries data |

The City of Prince George (`local-government`, record 38) and the Consolidated Revenue Fund
(`province`, Financial Administration Act s. 12) carry the same columns. `build-money` writes `k`
(kind), `g` (control) and, for an entity whose salaries employer has a municipal profile, `p` (the
gallery subject) into `MONEY_NODES`; Money flows names an entity by its legal form ("Public library
association") and its relation to government, never as a "body".

**The Province, by decision only.** "PROVINCE OF BC" covers taxes, fees, fines and purchases alike,
so the name rule never matches the Province (`match` `decision`): BC Hydro's "Province of British
Columbia" ($269,721,266 in 2024-25) and the CRF's two "PROVINCE OF BC TRUST" rows (FYE 2011 and 2013) stay unmatched
until a decision reads their accounts. ICBC's five rows on page 141 are joined by decisions for ICBC.
Four are typed `remittance` in `relationships.csv` (motor vehicle fees $635,289,283, premium tax
$267,914,683, sales tax $290,178,005, motor vehicle fines $99,406,853: $1,292,788,824); BC OnLine
($50,628), a provincial service ICBC pays for, is joined but not typed. The Province stays apart from
the Consolidated Revenue Fund (no schedule says which account a payment reached) and from any ministry
(no ministry is read from an account label). A remittance is its own row in Money flows, never added
into the counterpart's ordinary payments; its evidence says what it is, and the CSV export carries a
`Relationship` column.

**What the new identities join.** Every row they gain is an added row; no existing row was matched
differently. Bodies' schedules: the Municipal Finance Authority from the Regional District
($9,273,747) and the City ($2,762,826.69); the Prince George Public Library's grant from the City
($4,350,082.98, printed "PG Public Library"); the regional district's grants to the two library
associations and Valemount, and its payments to both villages; the villages in Northern Health 2022-23,
2023-24 and 2025-26, BC Hydro 2024-25 and School District No. 57 2024-25. Government Transfers: the
three libraries and both villages, FYE 2007 to 2026 (+159 rows over the twenty years). The CRF's Other
Supplier Payments: both villages and the Municipal Finance Authority (FYE 2008 to 2022, eight rows).

**Re-matched, and not.** Every collected schedule whose source could be fetched was re-matched with the
new identities, from files whose SHA-256 equals `source-versions.csv`: the Government Transfers and
CRF files, ICBC, the City, the Regional District, Northern Health 2021-22 to 2025-26, BC Hydro, and
School District No. 57 2024-25 (from the archived copy on files.edl.io the version table names). CNC,
BC Housing and PHSA were read by OCR (tesseract 5.3.4) for the new names: none prints one, so their
files are unchanged; Interior Health and UNBC print none either. **Not re-matched**: Northern Health
2019-20 and 2020-21 (the Internet Archive reset every connection from the build environment) and
School District No. 57 2025-26 (sd57.bc.ca refuses scripted requests, and no archived copy is
accepted). Both villages appear in Northern Health's and the 2024-25 district schedules, so these three
files may lack village rows until they are re-run.

### Grants schedules

UNBC and the City of Prince George print their grants and contributions as a schedule of their own,
beside the supplier schedule. A grant is not a payment for goods or services, so each is collected as
a separate `index.csv` row of **`kind` `grant`**, never merged with the supplier schedule and never
read as one. `index.csv`'s `kind` column says what every schedule is: `supplier-payment` (a schedule of
payments to suppliers) or `grant` (a schedule of grants and contributions); nothing is inferred from a
label or title. The grants row's `period_label` is the real label (`2024-25`, `2024`), its period
dates the real ones, and its `schedule_title` as printed ("GRANTS AND CONTRIBUTIONSS", with the
document's typo; "Individual Suppliers - Grants"). A payer has at most one schedule of a kind for
overlapping dates; the file of a grants schedule is keyed `<period_label>-grants`
(`university-of-northern-bc/2024-25-grants.csv`, `city-of-prince-george/2024-grants.csv`), which is
also the `<schedule_key>` `build_suppliers.py` takes and the cache folder's name. `build-money` gives
them the schedule kind `grant` and the id `grants:<payer_id>:<period_label>` (section E); the Money
flows view shows them as "Grants and contributions", a group of their own with its own total and
coverage. The City's carries `basis` `cash` (its reconciliation on page 24 counts its grants among
its payments); UNBC's and the Regional District's state no basis and are `unspecified`. BC Hydro's
Statement of Grants and Contributions (page 189) prints only consolidated totals (contributions
$740,246) and no payee, so it is not collected.

### Reproduce

The PDFs are fetched into the gitignored cache first (each URL is in `index.csv`; BC Hydro's and ICBC's
servers want a browser user agent):

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    node research/finance/scripts/dump_episodes.mjs research/finance/cache/episodes.json
    C=research/finance/cache/suppliers
    X="python3 -I research/finance/scripts/extract_supplier_schedule.py"
    $X $C/northern-health/vendor-payments-2024-25.pdf $C/northern-health/2024-25     # and each year
    $X $C/interior-health/schedule-of-suppliers-2025.pdf $C/interior-health/2024-25
    $X $C/bc-hydro/f2025-fia-return.pdf $C/bc-hydro/2024-25 --pages 151-188
    $X $C/icbc/financial-info-2024-2025.pdf $C/icbc/2024-25 --pages 110-151
    $X $C/university-of-northern-bc/unbc-sofi-2025.pdf $C/university-of-northern-bc/2024-25 --pages 40-44
    $X $C/university-of-northern-bc/unbc-sofi-2025.pdf $C/university-of-northern-bc/2024-25-grants --pages 45-45
    $X $C/city-of-prince-george/2024-sofi.pdf $C/city-of-prince-george/2024 --pages 25-35
    $X $C/city-of-prince-george/2024-sofi.pdf $C/city-of-prince-george/2024-grants --pages 36-36
    $X $C/school-district-57/sd57-sofi-2024-25.pdf $C/school-district-57/2024-25 --pages 74-77   # sd57.bc.ca refuses scripts: fetch with a browser
    $X $C/regional-district-fraser-fort-george/sofi-2024.pdf $C/regional-district-fraser-fort-george/2024 --pages 69-71 --vendor-codes --totals-pages 72-72
    $X $C/regional-district-fraser-fort-george/sofi-2024.pdf $C/regional-district-fraser-fort-george/2024-grants --pages 72-72 --vendor-codes
    # CNC: deskew and OCR pages 13-16 into a text-layer copy (tesseract --psm 6, PDF output), then the extractor on it (index.csv note)
    # BC Housing and PHSA (page images): research/finance/scripts/ocr_supplier_schedule_bc_housing.py and
    #   ocr_supplier_schedule_phsa.py, each with its usage in its docstring (OMP_THREAD_LIMIT=1 for PHSA)
    # then, for each payer and period:
    python3 -I research/finance/scripts/build_suppliers.py <payer> <period> $C/<payer>/<period>/rows.csv \
        research/finance/cache/bodies.json research/finance/suppliers --episodes research/finance/cache/episodes.json
    # the same with --check writes nothing and exits 1 if a committed file is out of date
    npm run build:money && npm run check:money

A new schedule needs its `index.csv` row written by hand first (document, period, threshold, printed
totals, note).

### Open

- **Not collected, no text layer.** BC Transit's Statement of Financial Information FY2025
  ([PDF](https://www.bctransit.com/wp-content/uploads/2025/09/Statement-of-Financial-Information-FY2025-Final-with-FS.pdf),
  67 pages) is page images. PHSA, BC Housing and CNC, also images, are now read by OCR (above); the two
  OCR scripts are tuned to their own layouts (column positions), so BC Transit would need its own.
- **Not re-matched with the counterparties of 30 November 2026**: Northern Health 2019-20 and 2020-21
  and School District No. 57 2025-26 (above). Not added as identities yet: the other municipalities and
  regional districts that ICBC, the transfers and the CRF pay (ICBC alone prints over fifty), the
  Regional District's museum, gallery and society grantees, the Lheidli T'enneh First Nation (an
  identity for a First Nation government needs its own research), and other public libraries (CNC
  pays the Fort St. James and Vanderhoof libraries). BC Hydro's "Province of British Columbia" row
  ($269.7 million) awaits a decision on what it pays.
- School District No. 57's 2025-26 schedule (July 2025 to June 2026) is collected; by its period end
  it is filed under Money year 2026-27, which has no provincial schedule yet (section E).
- "FAMILY MAINTENANCE ENFORCEMENT PROGRAM" in PHSA's schedule ($110,125) is kept out by decision, as the
  pension plans are: support an employer remits into the program the BC Family Maintenance Agency
  runs, to pass to families, not a payment to the agency for goods or services.
- New decisions that hold for every payer ("BC HYDRO & POWER", E-Comm's legal name, "GREATER VANCOUVER
  SEWERAGE" to Metro Vancouver, the Northern Health corporate office, the Receiver General and three
  "MINISTER OF FINANCE - …" keep-outs) were checked against the other cached schedules; Northern
  Health 2019-20 and 2020-21 could not be fetched again to check.
- **Not collected yet**: the Powerex Corp. and BCHPA Captive Insurance supplier schedules in BC Hydro's
  return (pages 194 to 197 and 205); Interior Health's other years (2018 to 2026 are linked from its
  financial reporting page); UNBC's other years; Prince George's and the Regional District's years
  before 2024; Northern Health's before 2019-20. From the 2025-26 BC Hydro return, the Powertech Labs
  Inc. supplier schedule (page 227) as well.
- **Not archived yet**: the five documents of 1 December 2026 have no Internet Archive capture
  recorded (`archive_status` blank in `source-versions.csv`); the archive could not be reached from
  the build environment.
- Northern Health 2019-20 and 2020-21 are no longer linked by Northern Health and their URLs return 404;
  they are read from Internet Archive captures of those URLs (dates in `index.csv`).
- The differences of $1 to $37 are put down to rounding but cannot be shown from the published figures;
  BC Hydro prints no listed total at all.
- Judgments worth a second look: "Workers Compensation" → WorkSafeBC for Northern Health only; the
  campus and department rows joined to UBC; "Vancouver School Board" → School District No. 39; the
  Prince George row joined to the 2008 Transportation and Infrastructure episode; the "Minister of
  Finance - <account>" rows kept out (a decision could join, say, "Minister of Finance - Civil
  Resolution" to the Civil Resolution Tribunal if such payments are taken to be the tribunal's).
- Northern Health 2022-23's printed totals differ from each other by $1 (above); the document gives no
  reason.

## E. Money flows: shared relationships

Built 29 November 2026. `scripts/build-money.mjs` (`npm run build:money`, `npm run check:money`) turns
the transfers (section A), the bodies' supplier and grants schedules (section D) and the Province's
Other Supplier Payments (section F) into one set of reported relationships, payer to payee, by
provincial fiscal year, for the atlas's Money flows view (`?view=government&mode=money`). Each
relationship is an **edge**: one printed row of one schedule, with the payer and payee as printed beside
the ids they are joined to, the amount, and where the row is. Edges are never added together across
schedules or payers, and nothing allocates one edge to another: Health's payment to Northern Health and
Northern Health's payment to BC Hydro are two reported relationships, not a traced dollar.

### Transfers additions

- **`source_row`**, the last column of `transfers/fye<YYYY>.csv`: the row's number in the catalogue CSV
  as a spreadsheet opening it shows it. The first line of the file is row 1, so title lines count:
  the header is on row 1 for FYE 2016 to 2018, row 4 for FYE 2007 to 2011 and row 5 for the others,
  and the first payment is on the row after it. Every record in the 20 files is one line (CRLF, no
  quoted line breaks), so this is also the line number. (The working contract said "header is row 1";
  that holds only for the three files without title lines.)
- **`transfers/payer-totals.csv`**: `fye,ministry_as_printed,rows,total,matched_rows,matched_total`, per
  paying ministry as printed, from every row of the year's file. The part of a ministry's payments that
  went to payees the site does not hold (organizations and individuals) is `total − matched_total`;
  no unmatched payee is written. 449 ministry-years; each year's rows add exactly to `totals.csv`.
- Rerunning with a fresh `bodies.json` (the cached one was older than the site's committed bodies) added rows
  without changing any other: `bc-ferry-services-inc` (an atlas body) now matches
  "B C FERRY SERVICES INC" / "BRITISH COLUMBIA FERRY SERVICES INC." (18 rows, FYE 2007 to 2023, among
  them $308,000,000 from Transportation and Infrastructure in FYE 2021), and `st-michaels-centre`
  gained the alias "St. Michael's Centre Hospital Society" (12 rows, FYE 2010 to 2022). Every other
  column of every year file, and of `totals.csv` and `aliases.csv`, is unchanged apart from those rows
  and the counts that include them.

### Paying ministries joined to atlas identities

A transfer's payer is a ministry's printed name ("Health") in a fiscal year. It is joined as the
estimates are (section C), by the shared code in `scripts/lib/finance-ids.mjs` (`ministryJoiner`):

1. `transfers/payer-ids.csv` (`as_printed,fye,body_id,note`; blank `fye` = every year; blank
   `body_id` = deliberately not joined, and then a note is required) — join `decision`;
2. else the one episode of that name standing in the calendar year the fiscal year ends — `name-end`;
3. else the one standing in the calendar year it starts — `name-start`.

The joined id must stand in the fiscal year (an episode's years overlap it; an office's dates do), or
the build fails. A name no rule settles fails the build until `payer-ids.csv` decides it; nothing is
guessed. A ministry renamed during a year is printed under one name; it is joined to the identity that
name had in that year, and the printed name stays on every edge (`fromName`). Example: FYE 2020 prints
"Advanced Education, Skills and Training", which became "Advanced Education and Skills Training" in
November 2020; both names reduce to the same key, and FYE 2020 joins the 2017 episode (`name-start`).

**Joined: 410 of 449 ministry-years; by dollars, 100.0% (to one decimal) in every year except FYE 2007 (99.8%), FYE
2016 (98.8%) and FYE 2021 (99.7%).** Decisions: "Office of the Premier" → `office-of-the-premier`
(every year); five FYE 2007 to 2009 spellings with a typo or abbreviation ("Aboriginal Relations and
Reconcilliation", "Aboriginal Rel & Reconciliation", "Advanced Education & LMD", "Energy, Mines &
Petroleum Res", "Small Business, Tech & Econ Dev") → the episode they spell. **Not joined** (edges keep
`from: null` and the printed name):

| Printed payer | Years (FYE) | Why |
|---|---|---|
| Officers of the Legislature | 2008 to 2026 | One line for the independent offices together; it names no single office. |
| Other Appropriations | 2007, 2009 to 2011, 2013 to 2026 | Province-wide appropriations, not a ministry. FYE 2021: 983 rows. |
| (blank) | 2021 | One row prints no ministry. |

Rows per year joined: every payer row except those above (253,499 of 254,807 rows over 20 years).
"Public Safety and Solicitor General" in FYE 2016 (278 rows, 23 matched, $3,332,879) is joined by name
since 1 December 2026: the atlas episode now begins on 11 December 2015, when Mike Morris was sworn in
as Minister of Public Safety and Solicitor General and Justice went on under Suzanne Anton (Premier's
statement, news.gov.bc.ca 2015PREM0097), not in 2017; its id, `…-2017`, is kept so the research and
links that name it still find it (`src/government/episodes.js`, with the split from Justice).

### Generated files

**`public/money/<fiscal-year>.json`** (`2024-25.json` for 1 April 2024 to 31 March 2025), one per
fiscal year with any edge: FYE 2007 to FYE 2026 today, 20 files, 3.1 MB. A schedule goes in the file
of the fiscal year its period ends in, and keeps its own label and dates (a municipality's calendar
2024 goes in `2024-25.json` labelled `2024`).

| Field | What it is |
|---|---|
| `year`, `period.start`, `period.end` | The provincial fiscal year. |
| `release` | The data release (`MONEY_RELEASE`): the first 12 hex digits of a SHA-256 of every generated year file and the index's data, so a link or export names the exact data. |
| `checked` | When the build was last checked against the research (`MONEY_CHECKED`), a readable date beside the release. |
| `schedules[]` | Each published schedule the year holds: the transfers, then the bodies' supplier schedules, then their grants schedules, then the Province's Other Supplier Payments (each group by id). |
| `edges[]` | Every matched row of those schedules, sorted by schedule (in that order), printed payer (English collation, the same on every machine), amount (largest first), row. |
| `nodes` | `id → { name, type, kind?, control? }` for every id an edge or schedule names in the file. |
| `decisions` | `reference → { file, key, body, note, from?, to?, source?, payer?, fye? }`: each hand decision an edge or paying ministry of the year rests on, once (the file it is recorded in, the printed key, the identity, the reason, dates and source where it has them). |

A **schedule**:

| Field | What it is |
|---|---|
| `id` | `transfers:<year>`, `suppliers:<payer_id>:<period_label>`, `grants:<payer_id>:<period_label>` or `crf-suppliers:<year>` (section F); edges point to it. |
| `kind` | `transfer` (the Province's Government Transfers), `supplier-payment` (a body's schedule of payments to suppliers for goods and services, or the Province's Other Supplier Payments) or `grant` (a body's schedule of grants and contributions, `index.csv` `kind` `grant`; never a supplier payment). |
| `payer`, `payerName` | The paying id and its printed name when the schedule has one payer (supplier and grants schedules); `payer` is `null` for transfers, whose payers are listed in `payers`. |
| `title` | The schedule's own title. |
| `source` | `{ title, url }` of the document: for transfers the year's catalogue CSV (`url`) and the dataset (`dataset`); for suppliers the PDF and `pages: [first, last]`. |
| `period` | `{ label, start, end }`: the schedule's own label and real dates. |
| `basis` | `cash` for the Province's schedules; for a body's schedule its `index.csv` basis (`cash`, `accrual`, `payments-and-invoices`, `unspecified`), with `basisStated` and `basisWording`. None is expense or revenue recognized. |
| `status` | `actual` (as first published; a restatement would be a separate schedule). |
| `threshold`, `unit` | The disclosure threshold in dollars (25000) and `dollars`. |
| `cents` | `true` only on a supplier or grants schedule printed in dollars and cents (a row amount or printed total with two decimals: UNBC's and Prince George's); the view then shows every amount of it with cents, whole ones too. Absent otherwise. |
| `method`, `locator` | How it was read; `row` (transfers: an edge's `row` is the catalogue CSV row) or `page` (suppliers: `page` is the PDF page and `row` the row's ordinal in the schedule, from 1). |
| `coverage` | See below. |
| `payers[]` | Transfers only: each paying ministry as printed: `id` (or `null`), `name` (printed), `join`, `note` (decisions), and its `rows`, `total`, `matchedRows`, `matchedTotal` from `payer-totals.csv`, largest total first. |
| `checked`, `note` | Supplier and grants schedules: from `suppliers/index.csv` (the CRF schedules: `note` from `crf-suppliers/summary.csv`). |

**Coverage** (rule E: missing coverage is shown, not hidden):

| Field | Meaning |
|---|---|
| `rows`, `total` | Every listed row of the published schedule and their sum (transfers: the whole catalogue file; suppliers: the full parse, `parsed_total`). |
| `matchedRows`, `matchedTotal` | The rows whose payee is a site body, which are the schedule's edges. `total − matchedTotal` is **published but not matched**: payees the site does not hold, and individuals. |
| `recipients` | Transfers: distinct site bodies paid. |
| `listedTotal`, `underThresholdTotal`, `grandTotal` | Supplier and grants schedules: the printed totals (listed payees; payees at or under the threshold, which the schedule prints only as a total; all payees), `null` where the document prints none (BC Hydro prints no listed total; UNBC's grants print only the listed total; the CRF schedules print theirs in thousands, `printed`, section F). `underThresholdTotal` is the **below the threshold** state: never itemized, never an edge. |
| `reconciled` | Supplier and grants schedules: `true` when the parse equals the printed listed total to the cent; when `false`, the schedule's `note` says why. |

Per ministry, `payers[].total − payers[].matchedTotal` is that ministry's published-but-not-matched
amount. A body with no supplier schedule in a year has none in the file: that is **not collected**,
never "paid nobody".

An **edge**:

| Field | What it is |
|---|---|
| `schedule` | The schedule's `id`. |
| `from`, `fromName` | The payer id (`null` when not joined) and the payer as printed. |
| `fromJoin` | How the payer was joined: `name-end`, `name-start`, `decision`, `unjoined` (transfers), `schedule` (supplier, grants and CRF schedules: the schedule's own payer). |
| `to`, `toName` | The payee id and the payee as printed. |
| `toJoin` | How the payee was matched: `decision`, `school-district` or `name` (a ministry episode or office only by `decision`). |
| `toWhy`, `fromWhy` | Where a join is a hand decision, its reference in the file's `decisions`: the build finds it as the importer did (the importer's own `alias-decisions.csv`, a payer's own decision first, then the dated `identity-decisions.csv`; a paying ministry's in `transfers/payer-ids.csv`) and stops if it is missing, names another identity or gives no reason. |
| `review` | A transfer kept outside its body's atlas dates: `{ status, note, source }` from `transfers/date-review.csv`. |
| `rel` | `remittance` where `suppliers/relationships.csv` types the row (section D). |
| `amount` | Dollars as printed (whole dollars; two decimals only where a schedule prints cents, `"50000.00"` becoming `50000` in JSON, which is why the schedule carries `cents`). Negative or zero where printed so (transfers have negative adjustments; CRF FYE 2023 prints two rows of 0). |
| `row`, `page` | The locator (see `locator`). |

**Node types**: `ministry` (a ministry episode, named as the episode is), `office` (the Legislative
Assembly, an independent officer or a central agency such as the Office of the Premier), `body` (an
atlas body), `sub-agency`, `local` (regional hospital and hospital improvement districts), `related`
(the related-body catalogue: universities, colleges, school districts, societies), `entity` (from
`suppliers/entities.csv`, with `kind`).

Excerpt (`public/money/2024-25.json`, one payer, two edges and three nodes shown):

```json
{
  "year": "2024-25", "period": { "start": "2024-04-01", "end": "2025-03-31" }, "checked": "2026-11-29",
  "schedules": [{
    "id": "transfers:2024-25", "kind": "transfer", "payer": null,
    "title": "Government Transfers for the Fiscal Year Ended March 31, 2025",
    "source": { "title": "CRF Detailed Schedules of Payments – Government Transfers (BC Data Catalogue, Open Government Licence – British Columbia)",
                "url": "https://catalogue.data.gov.bc.ca/dataset/903c41c4-09c7-4af9-a43c-af3b6ff5c705/resource/bb8595a9-6a6f-4265-821e-30b36d60b628/download/fye25-govt-transfers.csv",
                "dataset": "https://catalogue.data.gov.bc.ca/dataset/903c41c4-09c7-4af9-a43c-af3b6ff5c705" },
    "period": { "label": "2024-25", "start": "2024-04-01", "end": "2025-03-31" },
    "basis": "cash", "status": "actual", "threshold": 25000, "unit": "dollars", "method": "catalogue csv", "locator": "row",
    "coverage": { "rows": 16648, "total": 66243987195, "matchedRows": 434, "matchedTotal": 46728528755, "recipients": 148 },
    "payers": [
      { "id": "ministry-of-health-2011", "name": "Health", "join": "name-end", "rows": 214, "total": 37278588952, "matchedRows": 19, "matchedTotal": 28599860693 },
      { "id": null, "name": "Officers of the Legislature", "join": "unjoined", "note": "One line for the independent offices together (…)", "rows": 17, "total": 8519938, "matchedRows": 5, "matchedTotal": 216185 }
    ]
  }, {
    "id": "suppliers:northern-health:2024-25", "kind": "supplier-payment", "payer": "northern-health", "payerName": "NORTHERN HEALTH AUTHORITY",
    "title": "Vendors who received aggregate payments exceeding $25,000",
    "source": { "title": "Northern Health Authority, Statement of Financial Information for the Fiscal Year Ended March 31, 2025: Schedule of Payments to Suppliers of Goods and Services",
                "url": "https://www.northernhealth.ca/sites/northern_health/files/about-us/reports/financial-accountability/documents/vendor-payments-2024-25.pdf", "pages": [1, 45] },
    "period": { "label": "2024-25", "start": "2024-04-01", "end": "2025-03-31" },
    "basis": "cash", "status": "actual", "threshold": 25000, "unit": "dollars", "method": "pdf text layer (pdftotext -layout)", "locator": "page",
    "coverage": { "rows": 1805, "total": 1216581497, "matchedRows": 29, "matchedTotal": 86386076,
                  "listedTotal": 1216581498, "underThresholdTotal": 16531650, "grandTotal": 1233113148, "reconciled": false },
    "checked": "2026-11-29", "note": "Linked as \"Vendor payments 2024-25\" from (…)"
  }],
  "edges": [
    { "schedule": "transfers:2024-25", "from": "ministry-of-health-2011", "fromName": "Health", "fromJoin": "name-end",
      "to": "northern-health", "toName": "NORTHERN HEALTH AUTHORITY", "toJoin": "name", "amount": 1634729019, "row": 10078 },
    { "schedule": "suppliers:northern-health:2024-25", "from": "northern-health", "fromName": "NORTHERN HEALTH AUTHORITY", "fromJoin": "schedule",
      "to": "bc-hydro", "toName": "BC Hydro", "toJoin": "name", "amount": 6290382, "row": 112, "page": 4 }
  ],
  "nodes": {
    "bc-hydro": { "name": "British Columbia Hydro and Power Authority", "type": "body" },
    "ministry-of-health-2011": { "name": "Ministry of Health", "type": "ministry" },
    "northern-health": { "name": "Northern Health Authority", "type": "body" }
  }
}
```

**`src/government/moneyIndex.js`** (generated, 74.0 KB, 13.2 KB gzipped), shipped with the page:

- `MONEY_CHECKED`: the date above; `MONEY_RELEASE`: the release, which citation links carry as
  `data=` (a link naming another release, or a date as links did before 1 December 2026, says the
  data has changed since) and the CSV export as its last column.
- `MONEY_YEARS`: one entry per year file, oldest first: `{ year, start, end, schedules, edges,
  transfer: { rows, total, matchedRows, matchedTotal, recipients, payers, edges }, supplierPayment: [{
  id, payer, label, start, end, rows, total, matchedRows, matchedTotal, reconciled }], grant?: [ the
  same ] }`. `supplierPayment` lists the bodies' supplier schedules, then the year's CRF schedule
  (section F); `grant` lists the grants schedules and is present only in a year that has one
  (2024-25 today). Coverage is listed per schedule and never summed across payers or kinds.
- `MONEY_SOURCES`: `{ transfers: { title, url }, crfSuppliers: { title, url }, suppliers: [{ id, payer,
  title, url }] }`; `suppliers` has one entry per body's supplier or grants schedule (by `id`).
- `MONEY_NODES`: `id → { n: name, t: type, k?: entity kind, a?: other names, l?: salaries employer key, tp?, tr?, sp?, sr?, gp?, gr? }`
  (`a` holds the short names, aliases and legal names search reads: "UNBC", "SD57", "Association of
  Doctors of BC"): the fiscal
  years the organization pays (`tp`) or is paid (`tr`) in the transfers, pays (`sp`) or is paid
  (`sr`) in supplier schedules (the CRF's among them), and pays (`gp`) or is paid (`gr`) in grants
  schedules, as runs of consecutive years `[first, last]`. Example:
  `"tourism-prince-george": {"n":"Tourism Prince George","t":"related","gr":[["2024-25","2024-25"]],"sr":[["2024-25","2024-25"]],"tr":[["2011-12","2011-12"],["2020-21","2022-23"],["2024-25","2024-25"]]}`.
  A ministry is a payer (`tp`) in every year the schedule prints it, even when none of its payees is
  a site body (its file then shows its published total with no edge). 366 organizations.

**`src/government/moneyHoldings.js`** (generated with it): `MONEY_SALARIES`, per organization the
employer key the Salaries view opens and its first and last reporting period with disclosure rows and
how many, from the Salaries view's own employer index (`public/salaries/employers/index.json`, fiscal
years and, for municipalities, calendar years): 140 organizations, every one with years. The organization card's "What the site holds" panel reads it
with `MONEY_NODES` and the finance index (`holdingsOf` in `moneyFlows.js`): statements, the Adjusted
Net Income row, transfers, the organization's own schedules, its appearances in others', and
salaries, each a measure of its own and none summed into another; a kind with nothing held reads
"none collected".

**Edges per year** (transfers + the bodies' supplier schedules + grants + CRF supplier payments):
2006-07 587 + 95 (CRF), 2007-08 429 + 104, 2008-09 416 + 122, 2009-10 394 + 102, 2010-11 388 + 116,
2011-12 388 + 121, 2012-13 378 + 114, 2013-14 362 + 112, 2014-15 378 + 99, 2015-16 371 + 101, 2016-17
364 + 111, 2017-18 388 + 103, 2018-19 363 + 101, 2019-20 395 + 24 + 105, 2020-21 439 + 20 + 136, 2021-22
419 + 24 + 102, 2022-23 440 + 26 + 77, 2023-24 430 + 27 + 72, 2024-25 460 + 220 + 9 grants + 75,
2025-26 482 + 169 + 8 grants + 107, 2026-27 9 (School District No. 57 only). 10,882 in all: 8,271
transfers, 519 supplier rows of bodies' schedules, 17 grants and 2,075 CRF supplier payments (1 December
2026).

### How supplier schedules are read

`build-money` reads `suppliers/index.csv`, each `suppliers/<payer_id>/<period_label>.csv` (with
`-grants` for a row of `kind` `grant`) and `suppliers/entities.csv` when they exist (section D); with
no `suppliers/` folder it builds the transfers alone. Each row's `kind` gives the schedule's kind and
id: `supplier-payment` → `suppliers:<payer_id>:<period_label>`, `grant` → `grants:<payer_id>:<period_label>`.
It fails if a `kind` is neither; a `period_label` ends in `-grants` (the label is the schedule's own;
the kind says what it is); a payer is neither a site body standing during the period nor an entity;
a payee's `body_id` is none of a site body standing during the period, an entity, or a ministry
episode or office joined by decision (below); a payer has two schedules of one kind with the same
label or overlapping dates; a schedule file is missing; `matched_rows` or `matched_total` is not its
file's count and sum, or `matched_rows` exceeds `rows`; an amount is not whole dollars or dollars and
cents; a `source_row` repeats within a schedule; `reconciled` is `yes` while the parsed and printed
listed totals differ, `no` while they are equal, or `no` with no note; or the printed listed and
under-threshold totals do not add to the printed grand total, unless the note says "printed totals do
not add" (Northern Health 2022-23, section D). Printed totals are read from their printed form (`$`,
commas).

A supplier row's `body_id` may also be a **ministry episode id or `legislative-assembly`** (contract
addendum, item 2; atlas offices such as `office-of-the-premier` are site bodies already). It must be
joined by `decision` (with its note in `suppliers/alias-decisions.csv`) and stand in the schedule's
period (`episodeStandsDuring` in `scripts/lib/finance-ids.mjs`: the episode's years overlap the
period's calendar years); its node is typed `ministry` with the episode's name, or `office`. The build
fails on an episode that did not stand, one joined by `name` or `school-district`, or an id that is
nothing the site holds.

### The Province's Other Supplier Payments (section F), added 29 November

`build-money` also reads `crf-suppliers/` when `totals.csv` is there: one schedule per fiscal year,
**`crf-suppliers:<year>`** (distinct from `transfers:<year>` and `suppliers:<payer>:<label>`), kind
`supplier-payment`, paid by the entity **`consolidated-revenue-fund`** (`suppliers/entities.csv`, kind
`provincial-fund`): the files name no paying ministry, so no edge is attributed to one and the
schedule has no `payers` list. Each year file lists these schedules **after** the transfers and the
bodies' own supplier and grants schedules, so the earlier order is unchanged. Fields added (nothing renamed or
moved):

| Where | Field | What it is |
|---|---|---|
| schedule | `source.dataset`, `source.format` | The catalogue dataset, and the file's real format (`csv`, or `xlsx` for FYE 2025, which the catalogue labels CSV). |
| schedule | `source.publication` | `{ title, url, page }`: the Public Accounts' *CRF Detailed Schedules of Payments* PDF and the page of its Summary of Payments. |
| schedule | `method`, `locator` | `catalogue csv` or `catalogue xlsx (labelled CSV)`; `row` (an edge's `row` is the file's row as a spreadsheet shows it, title lines counted; no `page`). |
| `coverage` | `recipients` | Distinct site bodies paid. |
| `coverage` | `aggregateRows`, `aggregateTotal` | Lines that are not one supplier (debt servicing, revenue refunds, juror payments …, `crf-suppliers/aggregate-lines.csv`): inside `rows` and `total`, never edges. |
| `coverage` | `printed` | `{ unit: 'thousands', listed, underThreshold, benefitsTransfer, total }`: the Summary of Payments' "Other Suppliers receiving $25 thousand or greater", "… less than $25 thousand" (the **below the threshold** state), "Transfer of benefits to salary listing" and the schedule total, in thousands as printed. `listedTotal`, `underThresholdTotal` and `grandTotal` (dollars) are `null`: nothing is printed in dollars. |
| `coverage` | `reconciled` | `true` when `total` rounded to the thousand is `printed.listed`; when `false` the schedule's `note` says where the file and the PDF differ. |
| index | `MONEY_YEARS[].supplierPayment[]` | Each year's CRF schedule, same fields as a body schedule's (`payer` is `consolidated-revenue-fund`), listed last. |
| index | `MONEY_SOURCES.crfSuppliers` | `{ title, url }` of the dataset. `MONEY_SOURCES.suppliers` stays one entry per body's supplier or grants schedule; each CRF schedule names its own file. |
| index | `MONEY_NODES` | The fund is `{"n":"Consolidated Revenue Fund of British Columbia","t":"entity","k":"provincial-fund","sp":[["2006-07","2025-26"]]}`; the bodies it pays gain `sr` years. |

With the CRF schedules `moneyIndex.js` grew from 51.7 KB to 70.0 KB; with the grants kind (`grant`,
`gp`/`gr`, section D) it was 74.0 KB (13.2 KB gzipped); with the financial counterparties of 30
November 2026 it was 88.5 KB (16.6 KB gzipped); with the adjacent years of 1 December it is 93.4 KB
(17.1 KB gzipped), 366 organizations, and `public/money/` 3.8 MB. Edges: 10,882 in all, of which
2,075 are CRF supplier payments (section E's count by year). The build fails if the entity is missing; a year's rows, total, bodies
or matched rows disagree with `totals.csv`; a `source_row` repeats or is under 2; an amount is not
whole dollars; a body is not a site body or did not stand in the fiscal year; `reconciled` in
`totals.csv` is not what the figures give; a non-reconciled year has no note; or the printed summary
lines do not add to their printed total.

### Checks and reproducing

`scripts/money.test.mjs` (in `check:money`): the outputs are what the build makes; every edge id is a
node, and every node a site body, episode, office or entity; every transfer edge equals its research
row (payee, ministry, amount, body, rule, `source_row`); no edge or source row repeats; each year's
coverage is `totals.csv` and its ministries add to it; every joined payer stands in its year, and the
unjoined list is exactly the table above; the index agrees with the year files (grants listed apart,
with their own `gp`/`gr` years); supplier and grants fixtures (a temporary folder) for placement by
period end, coverage, the `grant` kind (its id, real label, `cents`, order after the supplier
schedules) and each validation; the collected grants schedules are kind `grant` with their real
labels; and, when the raw
catalogue files are in `cache/transfers/`, the CSV row `source_row` holds the edge's payee, ministry
and amount (skipped when the cache is absent).

`src/government/moneyFlows.test.js` and `moneyFlowsLayout.test.js` (also in `check:money`) test the
view's logic against the real year files: groups never summed across periods or kinds (a grants
schedule is its own group), coverage per schedule (the CRF's aggregate lines and its summary in
thousands kept apart), cents, comparing years without dropping a row, and the address.
`npm run check:money-render` (`scripts/check-money-render.mjs`) drives the page in Chromium, as
`check:segmented` does, and so needs Playwright: every perspective, choosing an organization,
evidence, a shared link after a reload, the not-collected state, the grants group, a 390px viewport,
and leaving the view.

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    python3 -I research/finance/scripts/build_transfers.py research/finance/cache/transfers research/finance/cache/bodies.json research/finance
    npm run build:finance && npm run build:money
    npm run check:finance && npm run check:money

### Open

- "Officers of the Legislature" could be split only from another source.
- Transfer recipients are matched by name without checking that the body stood in the year (the
  section A rule); supplier recipients are checked. A transfer outside its body's atlas dates needs a
  review in `transfers/date-review.csv` (one, the Interim First Nations Health Authority, section A).
- The atlas dates the First Nations Health Authority from 2013, the transfer of services; the society
  behind it is older (the First Nations Health Society, transitioned to the interim authority by 2012,
  consensus paper page 11). An atlas date for the society, from its registration record, would make
  the review unnecessary.
- Payees the site does not hold are counted in coverage only, by class (section A, "What is not
  matched"). The bodies' schedules collected are section D's; most other health authorities, Crowns
  and universities are not collected yet.
- A schedule goes in the year file of the fiscal year its period ends in. School District No. 57's
  2025-26 schedule (July 2025 to June 2026) is the only one in `2026-27.json`, a year with no
  Government Transfers or Other Supplier Payments schedule yet. Such a later year is allowed (only
  bodies' own schedules, after the last provincial year); the mode still opens on the latest year with
  the transfers (`LATEST_FISCAL_YEAR`), and the overview says the provincial schedule is not published.
  Where an organization's own schedules are named (the holdings panel, the coverage line), they go by
  their own labels and periods ("2024-25, 2025-26, each July to June"), not the Money years they are
  filed under; its appearances in others' schedules still go by Money year.
- The overview compares two years paying ministry by paying ministry only when both hold the
  Government Transfers schedule (`overviewComparison`); otherwise it says provincial transfer data are
  not available for the comparison, and no ministry reads as appeared or disappeared. Its year picker
  marks a year holding only organizations' own schedules apart from a provincial year.
- A holding the year on screen does not hold opens the period it names (`holdingTargets`): "Open
  2024-25 supplier schedule", or each of several schedules, with the Money year it is filed under.
  Switching perspective otherwise keeps the year.
- One rule says whether the site holds financial information for an organization and where its Money
  entry point opens (`moneyAvailability`): any organization the explorer can open (`ORG_NODES`, the
  payment identities and the finance index together). The organization pages' Money card uses it, so
  a body with accounts only opens its accounts, and a body with payments but no Public Accounts record
  still has a card and a link, opening the latest year held at or before the one on screen.

## F. From the Consolidated Revenue Fund: Other Supplier Payments

Research, 29 November 2026. What the Province itself paid its suppliers, the sibling of the
Government Transfers (section A): a different relationship (a purchase, not a transfer), shown
separately and never added to the transfers.

**Source.** *CRF Detailed Schedules of Payments – Other Supplier Payments*, BC Data Catalogue
([dataset](https://catalogue.data.gov.bc.ca/dataset/f6bad1d5-d1dc-4fdd-a076-650f55cc3fbc), Open
Government Licence – British Columbia; the API's `package_show` lists 20 resources, FYE 2007 to FYE
2026, each labelled CSV). The dataset's description, in full: "The details of payees receiving $25,000
or more. Published in the Province of British Columbia Public Accounts." The files are the "Other
Suppliers" schedule of the Public Accounts' *Consolidated Revenue Fund Detailed Schedules of Payments*
(`https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/government-finances/public-accounts/<yyyy-yy>/pa-<yyyy-yy>-crf-detailed-schedules-of-payments.pdf`,
linked from [Public Accounts](https://www2.gov.bc.ca/gov/content/governments/finances/public-accounts)),
whose Summary of Payments (PDF page 6 or 7) prints, every year, "Other Suppliers receiving $25
thousand or greater", "Other Suppliers receiving less than $25 thousand" and "Transfer of benefits to
salary listing", "(In Thousands–Unaudited)".

**What is and is not in it**, as the PDF's notes to that summary say (2025-26, page 7; the first
paragraph is worded the same, with its own dates, in every year from 2006-07): "The following schedules report invoices posted to the corporate accounting
system between April 1, 2025 and March 31, 2026. … These schedules include invoices, which could relate
to either fiscal year 2025/26 or 2026/27. The expense for the invoice will be reported in the
appropriate year but the payment information will appear in the fiscal year 2026/27 report. These
schedules are done on a cash basis, and reflect invoices for operating expenses and financing
transactions. Listing of salaries, travel and supplier payments made by Legislation are shown
separately under the Supplementary Information." And (a footnote from 2007-08; not in 2006-07):
"Travel and government transfers do not include GST. GST is reported under other suppliers." So: cash
posted in the fiscal year, operating and financing payments, GST included, payments "made by
Legislation" listed elsewhere (the notes do not say more; the Public Accounts page also links a
separate Legislative Assembly payments PDF), suppliers under $25,000 a year only as a total, and a
deduction for benefits already shown in the salary listing. Only Consolidated Revenue Fund payments: Crown corporations, health authorities and other
bodies pay from their own accounts and are not here.

**Payer detail.** None: each row is a supplier name and an amount (two columns). **No row names a
paying ministry**, so the payer is the Consolidated Revenue Fund as a whole, the entity
`consolidated-revenue-fund` in `suppliers/entities.csv`; nothing is attributed to a ministry. A few
lines carry a ministry-like prefix in the name itself from FYE 2022 ("AE B C GRANTS", "FC SEVERANCE
SETTLEMENTS"); that is part of the printed name, not a payer column, and those lines are aggregates
in any case.

**The files, read by content** (`scripts/build_crf_suppliers.py`). Every CSV record is one line (CRLF),
so `source_row` is the line number; for the workbook it is the sheet's own row number. Amounts are
whole dollars in every file (".00" in FYE 2009 to 2011 and 2014); no negatives; FYE 2023 prints two
school-district rows as 0, kept as printed.

| FYE | Real format | Encoding | Header row: header | Rows | Total ($) | Printed ($ thousands) | Reconciles | Aggregate lines | Matched rows / $ | Bodies |
|---|---|---|---|---:|---:|---:|---|---|---|---:|
| 2007 | csv | utf-8 | 1: Name, Amount | 5,682 | 6,153,386,302 | 6,153,386 | yes | 15 / 1,590,257,465 | 90 / 991,916,722 | 87 |
| 2008 | csv | utf-8 | 1: Name, Amount | 5,605 | 7,284,179,442 | 7,284,179 | yes | 16 / 2,313,727,400 | 101 / 1,033,480,172 | 96 |
| 2009 | csv | utf-8 | 1: Name, Amount | 5,548 | 7,738,913,072 | 7,738,913 | yes | 12 / 2,049,984,719 | 119 / 1,270,975,427 | 113 |
| 2010 | csv | utf-8 | 1: Reported Supplier Name, Rounded | 5,204 | 7,621,513,174 | 7,621,513 | yes | 12 / 2,065,185,495 | 99 / 1,115,045,819 | 92 |
| 2011 | csv | utf-8 | 1: Name, Amount | 4,968 | 7,625,997,652 | 7,625,998 | yes | 13 / 2,189,106,382 | 112 / 1,305,777,960 | 105 |
| 2012 | csv | utf-8 | 1: Name, Amount | 4,745 | 7,767,990,105 | 7,767,990 | yes | 12 / 2,269,658,137 | 118 / 1,135,002,985 | 111 |
| 2013 | csv | utf-8 | 1: NAME, AMOUNT | 4,976 | 8,142,327,402 | 8,142,327 | yes | 13 / 2,235,319,914 | 111 / 1,263,590,393 | 103 |
| 2014 | csv | utf-8 | 1: NAME, AMOUNT | 4,597 | 8,558,058,385 | 8,558,058 | yes | 13 / 2,883,990,507 | 106 / 1,255,726,399 | 100 |
| 2015 | csv | windows-1252 | 1: Name, Amount | 4,535 | 7,705,642,746 | 7,705,643 | yes | 14 / 2,085,407,772 | 95 / 1,171,464,242 | 89 |
| 2016 | csv | windows-1252 | 1: Name, Amount | 4,561 | 8,097,448,788 | 8,097,449 | yes | 13 / 2,362,660,690 | 97 / 1,361,263,472 | 92 |
| 2017 | csv | windows-1252 | 1: Name, Amount | 4,662 | 8,418,452,084 | 8,418,452 | yes | 15 / 2,807,310,250 | 107 / 1,314,224,948 | 100 |
| 2018 | csv | windows-1252 | 1: Name, Amount | 5,168 | 8,885,735,796 | 8,885,736 | yes | 17 / 2,935,119,636 | 99 / 1,349,766,531 | 95 |
| 2019 | csv | windows-1252 | 1: Name, Amount | 5,308 | 8,875,872,085 | 8,875,877 | **no** | 14 / 2,611,126,791 | 97 / 1,428,118,591 | 92 |
| 2020 | csv | windows-1252 | 5: Name, Amount | 4,946 | 9,706,803,814 | 9,706,804 | yes | 13 / 3,144,308,171 | 100 / 1,829,482,373 | 95 |
| 2021 | csv | windows-1252 | 5: Name, Amount | 5,048 | 10,053,991,492 | 10,053,991 | yes | 12 / 2,853,077,697 | 131 / 1,544,871,823 | 125 |
| 2022 | csv | windows-1252 | 5: Name, Amount | 5,691 | 11,143,168,262 | 11,143,168 | yes | 12 / 2,888,691,422 | 97 / 1,945,079,684 | 94 |
| 2023 | csv | windows-1252 | 5: Name, Amount | 5,107 | 10,682,737,467 | 10,682,737 | yes | 13 / 2,718,202,544 | 74 / 1,345,425,567 | 69 |
| 2024 | csv | windows-1252 | 5: Name, Amount | 5,931 | 13,405,088,412 | 13,405,273 | **no** | 12 / 4,304,892,980 | 67 / 1,410,799,399 | 63 |
| 2025 | **xlsx** (labelled CSV) | xml (utf-8) | 5: Name, Amount | 6,018 | 15,638,501,316 | 15,541,668 | **no** | 12 / 5,319,008,995 | 72 / 1,843,785,838 | 68 |
| 2026 | csv | windows-1252 | 5: Name, Amount | 4,893 | 16,040,612,027 | 16,040,241 | **no** | 8 / 5,611,075,978 | 102 / 1,450,179,844 | 100 |

Quirks: from FYE 2020 four title lines precede the header ("Other Suppliers", "for the Fiscal Year
Ended March 31, <yyyy>", "(Details of payees receiving $25,000 or more)", a blank line); FYE 2025's
workbook (a single sheet, no formulas, with a stale external link to an internal working file) has the
same title rows. FYE 2010 prints its grand total ($7,621,513,174) on a last line with no name; the
rows add to it exactly. FYE 2011 and FYE 2017 carry editing notes in a third column (11 and 2
lines: "Remove Z/PT and add "Bank Service Charges"", "updated"), ignored. FYE 2015 has three empty
trailing columns; FYE 2012 pads its header and amounts with spaces; FYE 2007 to 2009 end with empty
records. The only non-ASCII character in the Windows-1252 files is an en dash. FYE 2023 lists its
aggregate lines out of alphabetical order at the end.

**Reconciliation** (`crf-suppliers/summary.csv`, typed from each year's Summary of Payments page, with
the page; each year's three lines add to its printed total). Sixteen years add to the printed figure
to the thousand. The other four were compared amount by amount against the PDF's Other Suppliers
listing (2018-19, 2023-24, 2024-25 and 2025-26 read in full with `pdftotext -layout`), and each
difference is found and noted in `summary.csv` (it becomes the schedule's `note`): in FYE 2019, 2024
and 2026 the catalogue file's severance-settlements line differs from the PDF's ($8,198,727 against
$8,203,901; $8,336,048 against $8,521,000; $12,973,243 against $12,602,695), every other amount being
the same; in FYE 2025 the workbook has seven bank lines the PDF does not print ($96,833,122: Bank of
Montreal (Mastercard), Toronto-Dominion, Amex, Royal Bank, CIBC, HSBC, Bank of New York Mellon) and
splits one First Nation's line in two. With those corrections each PDF listing adds to its printed
figure exactly. The edges are the catalogue files' rows (none of the differing lines is a site body).

| File | What it is |
|---|---|
| `crf-suppliers/fye<YYYY>.csv` | The matched rows of each year: `fye,supplier_as_printed,amount,body_id,match_rule,source_row`. No ministry column: the source has none. |
| `crf-suppliers/totals.csv` | Per year: rows and total of the whole file, matched rows, total and bodies, source URL, real format, encoding, title lines, header row and text, a printed nameless total, editing notes found, aggregate rows and total, the printed listed total in thousands, and `reconciled`. |
| `crf-suppliers/summary.csv` | The Summary of Payments' Other Suppliers lines per year, in thousands, with the PDF and page, and a note for every year that does not reconcile. |
| `crf-suppliers/alias-decisions.csv` | Hand decisions (`payee_key,body_id,note`, the shape of `transfers/alias-decisions.csv`): 66, of which 16 keep a payee out. |
| `crf-suppliers/aggregate-lines.csv` | 31 spellings that are a category of payments, not a supplier (`payee_key,note`). |
| `crf-suppliers/aliases.csv` | Every spelling matched to a body or kept out by decision (271), with rule, years, rows and the spellings as printed, as `aliases.csv` is for the transfers. |

**Matching**, as section A (`transfers_common.payee_key` and `build_transfers.py`'s rules, imported
unchanged): hand decisions; school districts by number; a name whose words equal one of a body's
names, a spelling naming more than one body kept out. Added: a body matched by school district or
name must have stood during the fiscal year (atlas dates), else the row is kept out and reported; a
decision whose body did not stand stops the run. Unmatched organizations and every individual are
kept out; only matched rows are written, and the raw files and the review list of unmatched
spellings (`cache/crf-suppliers/unmatched.csv`) stay in the cache. The largest unmatched spellings and
every one that looked like a public body were read by hand.

**Matched: 1,994 rows, $27,365,978,189, 206 bodies over 20 years** (1,118 rows by name, 414 by
school-district number, 462 by decision). Largest:

| Body | Years (FYE) | Rows | Total ($) |
|---|---|---:|---:|
| `bc-transportation-financing-authority` | 2007–2026 | 20 | 7,319,828,118 |
| `translink` | 2007–2026 | 32 | 6,707,962,056 |
| `bc-ferry-services-inc` | 2007–2026 | 20 | 4,212,226,849 |
| `bc-housing` | 2007–2026 | 16 | 1,963,701,362 |
| `sub-broadway-subway-project` | 2021–2026 | 6 | 1,417,581,092 |
| `bc-hydro` | 2007–2026 | 41 | 506,326,925 |
| `bc-transit` | 2007–2026 | 20 | 491,646,322 |
| `provincial-health-services-authority` | 2007–2026 | 20 | 432,017,383 |
| `transportation-investment-corporation` | 2009–2026 | 17 | 396,220,649 |
| `workers-compensation-board` | 2007–2026 | 39 | 358,405,417 |
| `vancouver-coastal-health` | 2007–2026 | 20 | 350,773,151 |
| `interior-health` | 2007–2026 | 20 | 229,452,495 |
| `island-health` | 2007–2026 | 20 | 213,388,571 |
| `icbc` | 2007–2026 | 20 | 206,001,040 |

A body printed under two spellings in one year (TransLink as "South Coast British Columbia
Transportation Authority" and "Greater Vancouver Transportation Authority"; BC Hydro with and without
"SBC") has two rows, both kept as printed.

**Decisions** (each with its reason in `alias-decisions.csv`): the transfers' decisions where the same
spelling recurs (BC Transit Victoria, E-Comm, the First Peoples' Heritage, Language and Culture
Council, the Conseil scolaire francophone, the Liquor Distribution Branch, Tourism Vancouver Island,
Legal Services Society of BC, Lheidli T'enneh kept out), copied, the transfers files untouched; 28
regional hospital districts printed "Regional Hospital District of X" (or, for Powell River, under a
historical name the name rule does not read); WorkSafeBC as "WORK SAFE BC"; the Oil and Gas
Commission without "BC"; UBC Okanagan and UBC Continuing Studies; SFU's multi-tenant facility; the
JIBC Centre for Conflict Resolution; the BCCDC as a PHSA "society branch"; BC Place Stadium; the GVRD
as "Regional District of Greater Vancouver"; the BC Medical Association; BC Hydro with the suffix
"SBC" ($197 million over 19 years; the schedule does not say what the suffix marks) and its "Energy
Rebate Program" ($107 million in FYE 2013 and 2014).

**Kept out by decision**: offices of the government paid from the same fund (Queen's Printer $266
million, Product Distribution Centre, BC OnLine, the Legislative Assembly): charges inside the
government, not payments between organizations, although the site holds three of them as
sub-agencies or an office; the Minister of Finance; the Public Service superannuation fund and the
long-term disability plan; the Public Guardian and Trustee *in trust*; the Greater Vancouver
Sewerage and Drainage and Water Districts (Metro Vancouver's separate corporations, which the site
does not hold); two regional hospital district spellings that are ambiguous ("Cariboo",
"Northern Rockies"). Aggregate lines (`aggregate-lines.csv`, $57.2 billion over 20 years): public
debt servicing costs (the largest line of every year, $1.3 to $5.0 billion), revenue refunds, B.C.
grants (student aid), postage, severance and grievance settlements, gratuities, death benefits,
juror, witness and victim payments, sundry accounts, damage claims, disaster assistance, interest on
rebates and suitors' deposits, and "MISCELLANEOUS UNDER 25K" (FYE 2008 $946,413,908, FYE 2011
$12,537,431), which despite its name is inside the listed total, not the printed under-$25,000 total.

**Out of the atlas's dates, kept out** (the name matched, the body had not begun or had ended):
"B C BUILDINGS CORP" FYE 2007 ($1,109,147; BCBC ended 2006); "BRITISH COLUMBIA TRANSMISSION CORPORATION" FYE 2011
($430,671; the atlas ends BCTC in "2010", read as 1 January); "EMERGENCY HEALTH SERVICES COMMISSION"
FYE 2014 ($289,498; ended "2013"); "PACIFIC CARBON TRUST INC." FYE 2014 and 2015 ($2,440,309 and
$2,484,364; ended "2013"); "BRITISH COLUMBIA SAFETY AUTHORITY" FYE 2026 ($120,593; the atlas ends the
BC Safety Authority in 2017 when it became Technical Safety BC, whose legal name it still is).
"KNOWLEDGE NETWORK" FYE 2007 ($50,729), kept out here until 1 December 2026, is joined to the Open
Learning Agency by the dated decision of section A: the network was the Agency's until 31 May 2007.

Reproduce (the files are fetched into the gitignored cache):

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    python3 -I research/finance/scripts/build_crf_suppliers.py research/finance/cache/crf-suppliers research/finance/cache/bodies.json research/finance
    # the same with --check writes nothing and exits 1 if a committed file is out of date
    npm run build:money && npm run check:money

`scripts/money.test.mjs` checks: one CRF schedule a year, paid by the entity, never a ministry, with
distinct schedule ids; every edge is its research row and every row an edge, with a body standing in
the year and no individual's name; coverage equals `totals.csv` and `summary.csv`, with notes where
it does not reconcile; aggregate lines and kept-out spellings are never edges; the index entries;
when the raw files are cached, the file's row (CSV line, or the workbook through the research
script's reader) holds the edge's supplier and amount; and copies of the research with a repeated
row, a wrong total, a body out of its dates, a wrong `reconciled`, a missing note, unbalanced printed
lines or no entity each fail.

**Open.**
- The six out-of-dates rows: the BCTC, EHSC and Pacific Carbon Trust ones fall inside a year the
  atlas gives only as a year (an end in "2010" or "2013" is read as 1 January); exact end dates in the
  atlas would let them match. The FYE 2026 "British Columbia Safety Authority" is Technical Safety BC
  by its legal name; a decision cannot be year-limited in this file's shape.
- `dump_bodies.mjs` reads `names` given as strings or `{ name }`, not the `[name, from, to, …]`
  tuples the regional hospital districts use, so their historical names (Powell River) need decisions.
- What "SBC" on BC Hydro's line marks, and what IRMA ($246 million, FYE 2021 to 2026), "HOSPITALS
  PROTECTION PROGRAM" and "BC STUDENT LOANS" are, is not stated in the schedule; IRMA and the other
  two are left unmatched and not classed as aggregates.
- "Regional Hospital District of Cariboo" (FYE 2009 to 2014): which of the two Cariboo districts.
- The differing severance lines and the FYE 2025 bank lines: why the catalogue files differ from the
  published PDF is not explained by either.
- Not done: no ministry detail exists to collect; the "for the Month Ended April 30" schedules (the
  next year's first month) are not read.
