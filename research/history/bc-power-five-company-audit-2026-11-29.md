# The five companies in BC Power's 1954 annual report

Reviewed 29 November 2026. This is a legal-entity coverage audit, not a finding that all five companies were Crown corporations. The uploaded report describes the private group before the Province's acquisition of the Electric company's common shares.

## Follow-up: all five now have catalogue records

The three previously missing legal companies now have distinct, searchable PofBC gallery register entries: [Power Corporation](https://projects.ahmadjalil.com/PofBC/?view=gallery&subject=bc-power-corporation-limited), [Engineering](https://projects.ahmadjalil.com/PofBC/?view=gallery&subject=bc-engineering-company-limited), and [Motor Transportation](https://projects.ahmadjalil.com/PofBC/?view=gallery&subject=bc-motor-transportation-limited). Together with Electric and Railway, they cover the five-name roster without counting the shared BC Electric branding collection as a sixth company. The three additions are historical company context, not government atlas nodes or holdings of artwork. The original baseline audit follows below.

- **Power Corporation:** The [Corporations Canada profile, no. 0329231](https://ised-isde.canada.ca/cc/lgcy/fdrlCrpDtls.html?corpId=0329231) records federal incorporation on **19 May 1928** and Articles of Dissolution on **16 December 1980**. The status field gives the same dissolution day. The [federal inactive-corporations data](https://open.canada.ca/data/en/dataset/0032ce54-c5dd-4b66-99a0-320a7b5e99f2), row 329231 in the English non-CBCA CSV, corroborates the name, anniversary date and dissolved status, but does not give the dissolution day. The start date is also in the [1929 federal Secretary of State report, printed p. 68](https://publications.gc.ca/collections/collection_2024/se-ss/S1-1929-fra.pdf) and [1968] S.C.R. 17. Neither the transfer of Electric shares nor the settlement ended the separate holding company.
- **Engineering:** Retained month precision for incorporation (September 1954), day precision for the start of business (1 October 1954), and separate observations for Electric ownership in the 1954 report and Power Corporation ownership in the 1959 report. The operational end in early 1960 is not a legal end. IPEC's assumption of functions does not prove succession of legal identity.
- **Motor Transportation:** [British Columbia Electric Railway Company Limited v. Minister of National Revenue, [1958] S.C.R. 133, pp. 139–141](https://publications.gc.ca/collections/collection_2016/csc-scc/JU1-1-1958-eng.pdf) identifies British Columbia Motor Transportation Limited as Railway's wholly owned subsidiary in the 1950 proceedings. The 20 September Public Utilities Commission order conditioned withdrawal of regular passenger rail service between New Westminster and Chilliwack on substitute bus service. The 22 September order in council approved it; Railway retained freight. The dates are not incorporation, transfer, or dissolution dates. The 1954 roster separately corroborates the ownership relationship; the 1958 judgment does not attest to ownership in 1958. [VPL accession 10686](https://localhistory.vpl.ca/link/photos554) and [24537](https://localhistory.vpl.ca/link/photos45021) are operating-artifact leads, not authenticated legal-company artwork.

## Scope and repository coverage

Compared the generated historical bodies and events on main/base `bbc92b8e64bb67c206508a672323a0a666b869ea` and PR #121 at `997ef8dcf6e02831250032f53ff916bdc6f06298`, plus the PR's gallery subject and alias records. The follow-up described below adds evidence to the already integrated Railway identity; it does not add the other three missing standalone legal entities.

| Company in the report | Main/base | PR #121 | Classification supported by this review |
| --- | --- | --- | --- |
| British Columbia Power Corporation, Limited | Historical event mentions only; no standalone body | Same | Private holding company; remained a separate shareholder corporation after the Electric acquisition |
| British Columbia Electric Company Limited | Standalone `bc-electric-company-crown`; legal-name gallery aliases | Same | Existing record covers its 1961–1965 Crown period; the report concerns the earlier private period of this same company |
| B.C. Engineering Company Limited | Missing from the audited body, event and gallery name/alias records | Same | Private subsidiary; its parent had changed by 1959, and it stopped operating early in 1960; no Crown status established |
| British Columbia Electric Railway Company Limited | Historical lineage/event mention; no standalone body | Canonical `bc-electric-railway-company` and Crown-period facet `bc-electric-railway-company-crown` | One legal company with private history and later documented indirect Crown ownership; two period views, not two companies |
| B.C. Motor Transportation Limited | Missing from the audited body, event and gallery name/alias records | Same | Private Railway subsidiary in the 1954 report; later legal fate and Crown status not established by the reviewed primary evidence |

Thus, of these five legal companies, main has one standalone company represented, and the PR has two. Power Corporation is **mentioned**, not missing from every source, but its mentions are not a standalone entity. Engineering and Motor Transportation are not merely alternate names for the Electric or Railway companies. The gallery's shared BC Electric branding collection also does not substitute for their legal-entity records.

Repository evidence:

- [`bodies.json`](bodies.json): the existing `bc-electric-company-crown` record.
- [`events-power-steamship-2026-11-12.json`](../atlas/events-power-steamship-2026-11-12.json): `atlas:power-steamship-bcpowercorp-1928`, attached to the Electric record as a related private holding-company origin.
- [`events-round4.json`](../atlas/events-round4.json): `atlas:round4-bcelectric-settlement-1963-09-27`, mentioning Power Corporation as the compensation party.
- [`bodies-bc-electric-railway-2026-11-29.json`](bodies-bc-electric-railway-2026-11-29.json): the PR's two dated views of the one Railway company.
- [`collectingSource.js`](../../src/gallery/collectingSource.js) and [`bcElectricRailway.js`](../../src/gallery/bcElectricRailway.js): the legal identity and shared-branding boundaries.

The absence findings are bounded to those production registers and the searched history/atlas research inputs. They are not claims that the names cannot occur anywhere in the repository's archived documents.

## What the uploaded page actually establishes

The source is [BC Power's annual report 1954](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637389.pdf#page=4), printed p. 2 / PDF p. 4. Its president's report is dated 24 March 1955 on printed p. 12 / PDF p. 14. The relationship wording must be preserved:

| Entity | Relationship in the report | Business described |
| --- | --- | --- |
| Power Corporation | Holding company, no utility operations | Holding investments |
| Electric Company | **Voting shares** owned by Power Corporation | Generation/transmission of electricity; gas manufacture/distribution |
| Engineering Company | **Wholly owned** subsidiary of Electric Company | Consulting, design and construction engineering |
| Railway Company | **Voting stock** owned by Electric Company | Electricity distribution; urban passenger transport; railway freight |
| Motor Transportation | **Wholly owned** subsidiary of Railway Company | Interurban bus operations on the Mainland and Vancouver Island |

Voting control is not a statement that every class of shares is owned. A nearby year's different wording must not silently replace this report's wording. Its collective narrative label, “the Company,” is also not evidence that these were one corporation.

## Later evidence changes the 1954 ownership picture

### Power Corporation remained separate from the Crown acquisition

The [1962 annual report](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637381.pdf#page=4), printed pp. 4–5 / PDF pp. 4–5, records compensation for the Electric shares, remaining assets retained by Power Corporation, litigation against the Crown, and a dividend paid to its own shareholders on 20 December 1962. The directors' report is dated 21 March 1963. This supports a continuing private shareholder corporation after 1961, rather than nationalization of Power Corporation itself. The same report places its inception in 1928; an exact incorporation day and later legal end are not established here.

The [1964 Electric acquisition statute](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1185989628) concerns acquisition of the **Electric company's common shares**, effective 1 August 1961. Do not conflate the former holding company with either **British Columbia Power Commission** (`bc-power-commission`) or modern **Columbia Power Corporation** (`columbia-power`).

### Engineering cannot inherit Crown status from the 1954 chart

The uploaded [1954 report, printed p. 9 / PDF p. 11](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637389.pdf#page=11), records incorporation in **September 1954** and commencement of business on **1 October 1954**. Keep the first date at month precision. It describes staff and functions taken over, not a rename of another legal company.

The [1959 report, printed p. 1 / PDF p. 3](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637384.pdf#page=3), then lists Engineering as wholly owned by **Power Corporation**, rather than Electric. The transfer date is not supplied by those two observations. The [1960 report, printed p. 3 / PDF p. 5](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637383.pdf#page=5), reports that Engineering stopped operating early in 1960, with its functions thereafter performed by International Power and Engineering Consultants Limited (IPEC), in which Power Corporation held a 50% interest. Operational cessation is not a verified dissolution, and those facts do not establish that Engineering was renamed IPEC.

IPEC has its own later Crown evidence: [Hydro's 1963/64 report, printed p. 22 / PDF p. 24, Note 3](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632603.pdf#page=24), says Hydro acquired the remaining shares in October 1963. That concerns a separately named company. It must not be copied onto Engineering's lifecycle without evidence connecting their legal identities.

### Railway's asset sale and legal identity are separate questions

The 1960 report's same printed p. 3 records voluntary liquidation in **December 1960** and sale of the English Railway company's assets to Electric in **January 1961**. Those are now separate month-precision events in the PR. They do not establish the exact closing day or the company's dissolution.

The financial statements still identify Railway as Electric's wholly owned subsidiary in [Hydro's 1963/64 report, printed p. 24 / PDF p. 26, Note 7](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632603.pdf#page=26), and [1964/65 report, printed p. 24 / PDF p. 26, Note 5](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632604.pdf#page=26). These supply dated indirect Crown-ownership observations at 31 March 1964 and 31 March 1965. Neither observation creates a new Railway company or proves that its business still operated independently.

### Motor Transportation remains an open legal-history question

The 1954 report establishes a distinct wholly owned Railway subsidiary, not a trading-name alias. It is omitted from the 1959 report's principal-company page, which assigns interurban bus transportation to Electric. That change is a useful research lead; omission does not prove dissolution, a merger or an asset-transfer date. This review has not established whether the **legal company** survived into Crown ownership. An operating history of Pacific Stage Lines cannot by itself resolve that issue.

## Conservative integration decision

For this PR, retain the three missing standalone companies in this audit and integrate only the stronger evidence for the already added Railway company. Do not manufacture complete company lifecycles to fill the five rows.

A future explicit entity expansion can add Power Corporation and Engineering as dated **private historical context**, preserving the observed ownership changes, and Motor Transportation as a **private subsidiary observed in the 1954 report**. Each needs a canonical legal identity separate from any brand collection, unknown legal end where appropriate, and dated relationships using the source's voting/wholly-owned distinction. None should be carried forward as a current body. The Electric company's earlier private period can be represented as another period of its existing legal identity, rather than another company. Crown classification for Motor Transportation and any legal equivalence between Engineering and IPEC remain research questions.
