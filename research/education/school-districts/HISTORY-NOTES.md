# British Columbia school district historical evidence

Research date: 22 November 2026.

## Curated outputs

This document preserves the consolidated historical research findings. Current artwork counts, brand-event coverage, and build instructions are maintained in the [collection guide](README.md); the [illustrated catalogue](CATALOGUE.md) provides a readable current-district and merger index.

[`history.json`](history.json) records all 60 current districts from the provincial directory, 151 current-district timeline events and 64 earlier districts. Of the earlier districts, 63 have a documented abolition date. The exception is Sarita River.

[`gazette-1946-district-index.json`](gazette-1946-district-index.json) independently indexes all 74 numbered districts in the original 18 April 1946 Gazette. It preserves their original names, departmental notice date, publication date, and printed/PDF page locators. This is an archival roster, not a mapping by number to the current districts.

The southern 20-district research contribution is merged into the reviewed history input. Downloaded PDFs, HTML, OCR images, and extracted text were inspected as working evidence; source URLs and precise locators are retained in the manifest. The repository build reads the curated inputs. Intermediate extraction scripts are not authoritative replacements for those records.

## Coverage and date semantics

| Measure | Count |
| --- | ---: |
| Current districts | 60 |
| Dated establishment or institutional-origin claims | 52 |
| Day precision claims | 46 |
| Year precision claims | 6 |
| Unresolved establishment dates | 8 |
| Legally effective 1996 creations supported by original OICs | 15 |
| Legally effective creations of Vancouver Island North and Vancouver Island West in 1965 | 2 |
| Legally effective creation of Stikine in 1966 | 1 |
| Other reported establishment dates | 31 |
| Institutional-origin dates | 3 |
| Current timeline events | 151 |
| Former districts included in Vancouver Island West in 1965 | 7 |
| Former districts included in Creston-Kaslo in 1966 | 2 |
| Former districts included in Stikine in 1966 | 6 |
| Former districts included in Shuswap in 1968 | 2 |
| Former districts joining Courtenay, Sooke and Vancouver in 1969–70 | 3 |
| Sarita River, with the asset transfer dated separately | 1 |
| Districts divided between two successors in 1970 and 1972 | 2 |
| Other districts joining Alberni, Kamloops, Williams Lake and Peace River North | 5 |
| Former districts included in Vancouver Island North in 1965 | 2 |
| Former districts included in Skeena-Cassiar in 1968 | 2 |
| Historical districts merged into Prince George in 1970 | 1 |
| Immediate 1996 predecessor entities | 31 |
| Earlier boundary-notice events attached to historical predecessors | 30 |

A dated claim is not automatically a verified legal commencement date. `established.kind` distinguishes `legal-creation`, `reported-establishment`, `institutional-origin`, and `unresolved`. `established.disputed` identifies unresolved source differences. `meaning`, `evidenceType`, `notes`, and `locator` should remain visible or readily accessible in the product.

The eight unresolved current establishment dates are **SD28 Quesnel, SD41 Burnaby, SD45 West Vancouver, SD46 Sunshine Coast, SD47 qathet, SD54 Bulkley Valley, SD61 Greater Victoria, and SD63 Saanich**. Every one has an original 1946 numbered-district boundary notice in its timeline. The inspected financial statements omit a formation date. A null establishment field therefore represents a specific evidence gap, alongside concrete historical evidence.

The year-only selected claims are SD36 Surrey (1946), SD69 Qualicum (1946), SD70 Pacific Rim (1887 institutional origin), SD71 Comox Valley (1946), SD81 Fort Nelson (1955 institutional origin, disputed), and SD93 CSF (1995 original authority, disputed).

## Original 1946 notices

Primary source: [The British Columbia Gazette, 18 April 1946, volume 86, no. 16](https://archive.org/details/governmentgazett86nogove_m4u8), created by the Government of British Columbia and digitized by University of Victoria Libraries. The source record provides the original PDF and searchable OCR; the index retains printed and PDF page locators.

The education notices for SD1–74 are dated **12 April 1946** and published **18 April 1946**. Their operative wording defines district boundaries; it does not separately state a legal commencement date. These are `boundary-notice` events. They have not been used to populate unresolved establishment fields or replace dates explicitly reported by the districts.

The enabling [Public Schools Act Amendment Act 1946, chapter 64](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/723856512), section 8, re-enacted the relevant power to create districts and define boundaries. Section 121 provides for commencement by proclamation. Retrieving the original creation orders and relevant proclamation remains the appropriate next research step for the eight unresolved dates.

There are genuine date distinctions in the retained primary material:

| District | Audited establishment claim | Original boundary notice |
| --- | --- | --- |
| SD10 Arrow Lakes | 10 April 1946 | 12 April 1946 |
| SD22 Vernon | 1 April 1946 | 12 April 1946 |
| SD43 Coquitlam | 1 July 1946 | 12 April 1946 |
| SD50 Haida Gwaii | 1 April 1946 | 12 April 1946 |
| SD52 Prince Rupert | 1 April 1946 | 12 April 1946 |
| SD57 Prince George | 15 April 1946 | 12 April 1946 |

These are different source statements and potentially different milestones. No blanket 12 April date was assigned across districts.

## The 1996 amalgamations

All 15 current amalgamated districts in this set were legally created **2 December 1996**. The original OICs explicitly abolish the predecessor districts on the same effective date and transfer their assets and liabilities. Order approval dates are separate events. The July and August approval events contain no predecessor links, so they do not generate duplicate lineage.

| Current district | Original OIC | Immediate predecessors |
| --- | --- | --- |
| 5 Southeast Kootenay | 861/1996 | 1 Fernie; 2 Cranbrook |
| 6 Rocky Mountain | 862/1996 | 3 Kimberley; 4 Windermere; 18 Golden |
| 8 Kootenay Lake | 970/1996 | 7 Nelson; 86 Creston-Kaslo |
| 20 Kootenay Columbia | 971/1996 | 9 Castlegar; 11 Trail |
| 51 Boundary | 867/1996 | 12 Grand Forks; 13 Kettle Valley |
| 53 Okanagan Similkameen | 868/1996 | 14 Southern Okanagan; 16 Keremeos |
| 58 Nicola-Similkameen | 869/1996 | 17 Princeton; 31 Merritt |
| 67 Okanagan Skaha | 870/1996 | 15 Penticton; 77 Summerland |
| 73 Kamloops/Thompson | 871/1996 | 24 Kamloops; 26 North Thompson |
| 74 Gold Trail | 872/1996 | 29 Lillooet; 30 South Cariboo |
| 78 Fraser-Cascade | 873/1996 | 32 Hope; 76 Agassiz-Harrison |
| 79 Cowichan Valley | 874/1996 | 65 Cowichan; 66 Lake Cowichan |
| 82 Coast Mountains | 875/1996 | 80 Kitimat; 88 Terrace |
| 83 K̓wsaltktnéws ne Secwepemcúl’ecw | 876/1996 | 21 Armstrong-Spallumcheen; 89 Shuswap |
| 91 Nechako Lakes | 877/1996 | 55 Burns Lake; 56 Nechako |

Primary OIC URLs follow the exact source links in each record, for example [OIC 870/1996](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0870_1996). The cited BC Laws URLs provide the original scans inspected during this research.

The contemporary [April 1996 government announcement](https://archive.news.gov.bc.ca/releases/archive/pre2001/1996/nr13-96.asp) described a proposal to reduce the number of districts to 57 and referred to a December 1 target. It is not evidence of the final enacted roster or effective creation date. The final orders govern these records.

## Source differences requiring visible qualifications

### SD70 Pacific Rim: earlier institutional origin

The district's [2024 audited accounts](https://media.sd70.bc.ca/media/Default/medialib/sd70-final-signed-fs-6-30-2024-package_revised.d3e1699110.pdf), PDF page 11, Note 1, report establishment in **1887**. This predates the modern numbered system. The selected field is explicitly `institutional-origin`; it is not labelled legal creation of the current numbered district.

The original 1946 SD70 Alberni boundary notice is separately retained. [OIC 528/2020](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0528_2020) changed the name to Pacific Rim on **20 September 2020**.

### SD75 Mission: 1946 financial claim versus later separation

The [2021–2022 SOFI](https://www.mpsd.ca/Board/Reports/Budgets/Financial%20info/2021%202022/2021-22%20SOFI_for%20website.pdf), Note 1, reports **12 April 1946**. However, the original 1946 Gazette names **SD34 Abbotsford-Mission** and its numbered list ends at SD74. A historical study reports Mission's separation on **30 June 1947**, but that original legal notice has not been retrieved. The selected financial claim is marked `disputed: true` and must not be presented as a resolved creation date for an independent SD75.

Research lead for the 1947 notice: [School Sports & Mission Teenagers in the 1950s](https://roncoreau74.opened.ca/physical-education-and-sport-in-british-columbia%EF%BF%BC/). This lead is not used as primary legal evidence.

### SD81 Fort Nelson: 1955 versus 1959

The [2025 SOFI](https://www2.gov.bc.ca/assets/gov/education/administration/resource-management/school-district-financial-reporting/financial-information/sd81-sofi-2025.pdf), PDF page 13, Note 1, reports **1955**. The district-hosted [2024–2025 financial report](https://sd81.bc.ca/wp-content/uploads/2024-25-Financial-Statements-and-Financial-Discussion-Analysis.pdf) corroborates that claim.

[OIC 3065/1962](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3065_1962), first page, describes an establishment order dated **20 April 1959**, published at page 1497 of the 1959 Gazette. The latter might represent a later constitution, but the original 1959 notice is needed to establish that. The dataset selects the district-reported institutional origin of 1955, marks it disputed, and records the 1959 legal cross-reference separately.

### SD85 Vancouver Island North

The Council of Public Instruction minute attached to [OIC 3561/1964, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3561_1964#page=2) gives **1 January 1965** as the effective date for creating School District No. 85 (Vancouver Island, North) under section 16 (a) and (b) of the Public Schools Act. [OIC 2458/1965, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2458_1965#page=1), approved on 26 August 1965, explicitly confirms the creation date and inclusion of the entire area of both former districts.

[OIC 3559/1964, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3559_1964#page=2) for SD73 Alert Bay and [OIC 3560/1964, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3560_1964#page=2) for SD74 Quatsino were approved on 21 December 1964. The attached minutes specify **31 December 1964** for abolition and the end of all trustees’ terms. Both cite creation and boundary orders dated 12 April 1946. The Alert Bay order was amended on 13 May 1958. The original effective dates remain unverified. The 1946 Gazette entries describe boundaries on printed pages 1149 and 1150.

[OIC 152/1965, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0152_1965#page=1) and [OIC 237/1965, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0237_1965#page=1) record the inclusion of both former districts on **1 January 1965**. The transfer of assets and liabilities took effect that day. [OIC 3519/1967, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3519_1967#page=1) refers to OIC 237 by the recommendation date of 29 January 1965. The Lieutenant Governor’s approval at the head of OIC 237 is dated 1 February 1965.

[OIC 3561/1964, pages 1 and 4](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3561_1964#page=4), approved on 21 December 1964, appointed Ronald F. Lucas as Official Trustee from 1 January 1965. [OIC 1042/1965, pages 1 and 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1042_1965#page=2), approved on 8 April 1965, ended that appointment on 12 April. It gives no new creation date.

The [2025 Statement of Financial Information](https://www2.gov.bc.ca/assets/gov/education/administration/resource-management/school-district-financial-reporting/financial-information/sd85-sofi-2025.pdf#page=14), PDF page 14, Note 1, gives **1 July 1965**. The timeline retains that separate claim. The sources reviewed do not explain the difference.

### SD92 Nisga’a: 1975 supported, other publications inconsistent

The [2025 SOFI](https://www2.gov.bc.ca/assets/gov/education/administration/resource-management/school-district-financial-reporting/financial-information/sd92-sofi-2025.pdf), PDF page 14, Note 1, and the district's [Long Range Facilities Plan](https://www.nisgaa.bc.ca/links/SD92%20Final%20LRFP.pdf), printed page 6, both state **1 January 1975**. This is the selected establishment claim.

The district's 2023 student-learning report instead says 1 January 1976, and its 2024 report says 1974. Nisga’a Lisims Government also reported a 50th-anniversary celebration in November 2024. An order made in 1974 and effective in 1975 could explain part of this, but that is a hypothesis, not a verified conclusion. The original creation instrument remains outstanding, so the claim retains `disputed: true` and source-difference notes.

### SD93 Conseil scolaire francophone: authority creation and subsequent milestones

A [contemporaneous 1997 provincial announcement](https://archive.news.gov.bc.ca/releases/archive/pre2001/1997/0607.asp) describes creation of the original francophone authority by regulation in **1995**. The [School Amendment Act 1997](https://free.bcpublications.ca/civix/document/id/hstats/hstats/1429105205), section 26, retrospectively validates the original regulation effective **2 November 1995**; section 21 continues the authority under the CSF name.

The CSF's [2024–2025 SOFI](https://www.csf.bc.ca/wp-content/uploads/2025/12/SOFI-2024-2025-Rapport.pdf), PDF page 36, Note 1, separately states establishment on **3 January 1996**. The dataset preserves the 1995 original-authority year and the 1996 financial claim, and marks unresolved source differences.

[OIC 341/1998](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0341_1998) directly verifies two subsequent jurisdiction milestones: eight additional district areas on **1 July 1998**, and the whole province on **1 July 1999**. Neither is substituted for original formation. The 2012 and 2022 visual-identity announcements are separate branding events.

## Names, numbers, and identity

District numbers are reused. Examples from the original 1946 roster include SD5 Creston, SD6 Kootenay Lake, SD8 Slocan, SD20 Salmon Arm, SD51 Portland Canal, SD53 Terrace, SD58 McBride, SD67 Ladysmith, SD73 Alert Bay, and SD74 Quatsino. These are not interchangeable with the current entities that use those numbers.

The predecessor links in the manifest preserve both number and name and use the actual effective amalgamation date. Parent integration should assign stable entity IDs using the historical identity, not the number alone.

Verified current-name milestones include:

- SD48 Howe Sound → Sea to Sky, effective **1 January 2009**, OIC 687/2008 as printed in the 9 October 2008 Gazette.
- SD70 Alberni → Pacific Rim, **20 September 2020**, OIC 528/2020.
- SD47 public adoption of qathet, **25 September 2023**. The district's later letter requesting provincial legal amendment is separately cited; public use and legal order are not assumed to be the same date.
- SD83 board adoption of its gifted Secwépemctsín name, **24 September 2024**, per the district's 16 October 2024 release. This is distinguished from the later ceremony and provincial legal confirmation.

Earlier district names in 1946 are retained as aliases where the continuity is supported. Predecessor incarnations created through mergers remain separate entities.

## Portland Canal, Terrace and Skeena-Cassiar

The minutes attached to [OIC 891/1967, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0891_1967#page=2) and [OIC 892/1967, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0892_1967#page=2) give **31 December 1967** for abolition of SD51 Portland Canal and SD53 Terrace and the end of trustees’ terms. Both orders were approved on 20 March 1967. The minutes date the original creation orders to 12 April 1946. Their effective dates remain unverified. The Portland Canal minute also cites a boundary order dated 3 January 1967.

[OIC 242/1968, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0242_1968#page=1), approved on 23 January 1968, records inclusion of both former districts in SD88 Skeena-Cassiar and transfers their assets and liabilities effective **1 January 1968**. [OIC 296/1968, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0296_1968#page=1) confirms the effective creation date of SD88 and inclusion of the whole area of SD53. [OIC 1968/1967, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1968_1967#page=1) concerns Health District 16 and points to the Council of Public Instruction order of 6 April 1967 in the Gazette, page 817.

The board resolved to seek a name change on 16 April 1974. [OIC 2594/1974](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2594_1974#page=1) changed the name of SD88 from Skeena-Cassiar to Terrace on **1 January 1975**. [OIC 2593/1974](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2593_1974#page=1) separately redefined the boundaries that day. Both orders were approved on 2 August 1974.

[OIC 875/1996, sections 1–5](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0875_1996#page=1) abolished SD88 Terrace and SD80 Kitimat and created SD82 Coast Mountains on **2 December 1996**. Section 1 (b) refers to a Gazette publication on 9 August 1974. The earlier creation and subsequent name change are separately documented. Today's SD51 Boundary and SD53 Okanagan Similkameen have their own predecessor records.

## McBride and Prince George

[Order in Council 1984/1970, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1984_1970#page=2) dates the original McBride order to 12 April 1946 and gives **30 June 1970** as the abolition date. The creation order’s date does not establish its effective date.

[Order in Council 2131/1970, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2131_1970#page=1) identifies **1 July 1970** as the amalgamation date and transfers the assets and liabilities of McBride to Prince George. [Order in Council 3588/1970, page 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3588_1970#page=1) confirms that the whole area entered Prince George that day. The successor keeps its earlier reported establishment date.

## Earlier district changes

### Vancouver Island West

[Order in Council 3562/1964, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3562_1964#page=2) lists Amai, Esperanza, Fair Harbour, Kyuquot, Muchalat, Tahsis River and Zeballos by name, with creation dates. Hecate Tahsis became Esperanza on 12 November 1946. Tahsis River was a separate district created that day. The minute abolished the seven districts and ended their trusteeships or trustees’ terms on **31 December 1964**.

[Pages 3–4 of the minute](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3562_1964#page=3) create SD84 (Vancouver Island, West) from the seven districts, define its boundaries and appoint J. A. Dion official trustee effective **1 January 1965**. [Order in Council 236/1965](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0236_1965#page=1) transfers all seven districts’ assets and liabilities as of that date. The [2025 financial statement, page 15](https://www2.gov.bc.ca/assets/gov/education/administration/resource-management/school-district-financial-reporting/financial-information/sd84-sofi-2025.pdf#page=15) gives the same establishment date.

### Creston and Kootenay Lake

[Order in Council 219/1966](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0219_1966#page=1) records the abolition of SD5 Creston and SD6 Kootenay Lake on **31 December 1965**. Both entered SD86 Creston-Kaslo on **1 January 1966** and their assets and liabilities transferred that day. [Order in Council 3144/1965, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3144_1965#page=2) and [Order in Council 3145/1965, page 2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3145_1965#page=2) date both earlier creation orders to 12 April 1946 and end the trustees’ terms on 31 December 1965. The first recital of [Order in Council 1382/1966](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1382_1966#page=1) confirms SD86’s creation date and inclusion of the whole area of Creston. [Order in Council 3557/1970](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3557_1970#page=1) confirms both transfers in a land registration matter.

The original SD86 creation notice is on [6 January 1966, page 5](https://archive.org/details/governmentgazett0106gove/page/n8/mode/1up), in the third column. [Order in Council 970/1996, section 1](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0970_1996#page=1) gives a later publication date of 23 December 1966. That citation remains unresolved. The 1996 order abolished SD86 and SD7 Nelson and created the present SD8 Kootenay Lake. The earlier SD6 Kootenay Lake and the earlier SD8 Slocan have separate records.

### Stikine and Shuswap

Atlin, Good Hope Lake, Haines, Lower Post, McDame Creek and Telegraph Creek ended on **31 December 1965**. [The Stikine minute](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3554_1965#page=2) gives their creation dates and creates SD87 Stikine. [Order in Council 220/1966](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0220_1966#page=1) dates inclusion and the transfer of assets and liabilities to **1 January 1966**.

SD20 Salmon Arm and SD78 Enderby ended on **31 December 1967**. The [first notice](https://archive.org/details/governmentgazett0107gove_u8k8/page/n1/mode/1up) gave the same date for creation of SD89 Shuswap. The [amendment of 11 December](https://archive.org/details/governmentgazett0107gove_m5t7/page/n1/mode/1up) moved creation to **1 January 1968**, the day both districts joined and their assets and liabilities passed to SD89 under [Order in Council 3797/1967](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3797_1967#page=1). Shuswap and SD21 later formed SD83 North Okanagan-Shuswap. The board adopted its current public name in 2024.

The [1953 notices](https://archive.org/details/governmentgazett93nogove_v2g6/page/n7/mode/1up) distinguish Enderby’s 27 January creation order from the 1 January start of its boundaries. The adjacent notice renames Armstrong-Enderby as Armstrong-Spallumcheen. The notices do not assign one of these districts to the other.

### Districts divided between two successors

| Former district | Abolished | Area divided | Successors at the time | Assets and liabilities transferred | Order and schedule |
| --- | --- | --- | --- | --- | --- |
| SD8 Slocan | 31 August 1970 | 1 September 1970 | SD7 Nelson and SD10 Arrow Lakes | 1 January 1971 | [492/1971, pp. 1–2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0492_1971#page=1) |
| SD67 Ladysmith | 30 June 1972 | 1 July 1972 | SD65 Cowichan and SD68 Nanaimo | 1 January 1973 | [33/1973, pp. 1–2](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0033_1973#page=1) |

Operations continued under a trust through 31 December in each case. The schedules assign school property by boundary. Slocan’s 75% and 25% shares apply only to liquid assets in the specified capital accounts. Cowichan’s contributions to Ladysmith school loan payments varied by by-law. [Order in Council 2225/1972](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2225_1972#page=1) dates Ladysmith’s abolition. [Order in Council 780/1995](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0780_1995#page=1) changed SD68 Nanaimo to Nanaimo-Ladysmith. It was approved on 6 July 1995 and gives no separate effective date.

### Districts joining an existing district

Each transfer order below records abolition on the preceding day and transfer of assets and liabilities on the day the area joined its neighbour.

- SD79 Ucluelet-Tofino joined SD70 Alberni on **1 January 1970**. See the [abolition minute](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1061_1970#page=2) and [Order in Council 1145/1970](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1145_1970#page=1). Alberni became Pacific Rim in 2020.
- Bamfield, also recorded as Bamfield Rural, joined SD70 Alberni on **1 January 1970**. The [abolition minute](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1062_1970#page=2) dates the creation order to 23 October 1918 and the boundary order to 5 April 1962. [Order in Council 1146/1970](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/1146_1970#page=1) confirms the amalgamation and transfer of assets and liabilities.
- SD25 Barriere joined SD24 Kamloops on **1 January 1971** under [Order in Council 493/1971](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0493_1971#page=1). The printed name was checked against the scan.
- SD82 Chilcotin joined SD27 Williams Lake on **1 January 1972**. See the [abolition order](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3562_1971#page=1) and [Order in Council 4693/1971](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/4693_1971#page=1). [Order in Council 2648/1973](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2648_1973#page=1) changed Williams Lake to Cariboo-Chilcotin effective **1 January 1974**. The 22 March 1974 Hansard reference documents later use of the new name.
- SD83 Portage Mountain joined SD60 Peace River North on **1 January 1972**. [Order in Council 4694/1971](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/4694_1971#page=1) gives **31 December 1971** for abolition. The [earlier order](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3564_1971#page=1) directing abolition and extending Peace River North’s boundaries came into operation on **1 January 1972**.

### Former rural districts

The [2 April 1970 notices](https://archive.org/details/governmentgazett0110gove_z2b2/page/n5/mode/1up) give Bamfield’s creation date of 23 October 1918 and Ucluelet-Tofino’s creation date of 2 April 1953. Two separate transfers brought them into Alberni on the same day. Sarita River’s [1948 boundary notice](https://archive.org/details/governmentgazett88nogove/page/n5/mode/1up) and [23 December 1963 asset transfer](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/3336_1963#page=1) leave its exact abolition date uncertain. Its territory was part of Alberni by the time the transfer was approved.

The [September notices](https://archive.org/details/governmentgazett0000gove_m4m3/page/n81/mode/1up) give 1 September 1969 for Comox Airport joining Courtenay, and 1 January 1970 for Fraser Canyon becoming Hope. The [December issue](https://archive.org/details/governmentgazett0109gove_r0y3/page/n2/mode/1up) records University Hill joining Vancouver on 1 January 1970. [The following page](https://archive.org/details/governmentgazett0109gove_r0y3/page/n3/mode/1up) records Belmont Park joining Sooke on the same day.

## Historical coverage still to expand

The records cover 33 earlier districts and 31 immediate predecessors in the 1996 amalgamations. Earlier creations, reconstitutions, other boundary changes and name changes still need research.

## Validation performed

The manifest has 60 unique current district numbers matching the provincial roster. Slocan and Ladysmith each have two successors, giving 65 dated territorial relationships from 63 earlier districts. Sarita River has one distinct relationship for approval of an asset transfer. The directory groups changes by recipient, date and type. All timeline events have a URL, title and locator. Null establishment dates use `precision: unknown`. Year-only evidence retains year precision.

Scanned 2025 financial notes for SD49, SD60, SD69, SD81, SD84, and SD92 were OCR-extracted locally; the retained PDF page locators identify the original evidence. Primary notices and OIC text were inspected directly. Quesnel and Burnaby's original Gazette pages were also visually checked by the southern researcher.
