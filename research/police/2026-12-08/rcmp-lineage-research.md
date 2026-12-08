# RCMP connected-history research audit

Checked **2026-12-08**. Companion data: `rcmp-lineage-research.json`.

The research adds **9 historical nodes**, **32 events**, **31 sources**, and **11 explicit evidence gaps**. Event status counts are 30 recorded changes, one proposed change, and one future planned completion. It does not claim exhaustive coverage of BC historical local forces.

## Interpretation and integration

- A transfer of local policing to the RCMP does not establish the national force or necessarily establish the current named detachment. RCMP historical nodes have `parentId: bc-rcmp` and specific unit subtypes.
- Existing `police-surrey-historical` and `police-north-vancouver-city-historical` records are referenced instead of duplicated. Provincial predecessor ID is the normalized `bc-provincial-police`.
- The event model's `operational-change` and `agreement-change` types are used where a force did not legally dissolve or separate. Dates retain day, month or year precision from their supporting sources.
- `group` values associate locality histories. A group does not imply that every organization in it is a legal successor of another.
- Descriptions are paraphrased. No historical artwork, photographs, restricted maps or full source PDFs are copied into the repository.

## Most useful connected histories

| Locality | Documented changes | Important distinction |
| --- | --- | --- |
| Ridge Meadows | Shared detachment → Maple Ridge and Pitt Meadows, 2026-04-01 | Both successors remain RCMP units. Pitt Meadows also lists q̓ic̓əy̓ (Katzie) First Nation. |
| Surrey | Original department, 1887; RCMP takeover, 1951-05-01; SPS establishment, 2020-08-06; first deployment, 2021-11-29; SPS police of jurisdiction and SPOSU conversion, 2024-11-29 | These are different milestones; first deployment did not confer primary jurisdiction. |
| Surrey transition | SPOSU named arrangement ends and SPS District 2 expansion, 2026-11-29; remaining frontline assistance expected to end 2027-03-31 | The latter is planned, not complete. Provincial, federal and integrated RCMP functions do not end with local transition. |
| North Vancouver | City force → BCPP, 1934-10-15; BCPP → RCMP, 1950 | BCPP takeover covered City and District. City chief history is not a founding history for a separately inferred District force. |
| Langley | 1993 sharing agreement; 2023-05-10 notice; agreement ends 2025-05-10 | Municipal sources disagree about operational de-integration. No completed split or two invented successor detachments are added. |
| Barnston Island | Provincial unit based from Langley by 2022-03; publicly announced Surrey-to-Langley service transition effective 2024-11-05 | Earlier operational basing, later service/call-routing changes, municipal boundaries and provincial mandate are separate issues. |
| Burnaby | Municipal force → BCPP, 1935; RCMP service begins, 1950 | Exact founding and local takeover days remain unverified. |
| Richmond | Council decision, 1940-11; BCPP service records from 1941; RCMP takeover, 1950-08 | Do not turn the council decision into the operational date or assert an unsupported January 1 date. |
| Coquitlam / Port Coquitlam | First professional constable appointment, 1911-09-18; staffing separation, 1913; respective BCPP contracts, 1927 / 1926; RCMP succession, 1950 | Today's combined Coquitlam RCMP detachment is not retroactively created in 1950. |
| Nanaimo | Municipal force → BCPP, 1926; BCPP → RCMP, 1950-08-15 | Earlier RCMP presence ending in 1924 is not treated as continuous. |
| Prince George | Municipal-force period 1915–1925 | Period is documented by UNBC's report of original historical research; no guessed BCPP successor edge. |
| Kelowna | BCPP → RCMP, 1950 | Earlier municipal-force transitions remain gaps. |

## Source quality and unresolved issues

Official police publications establish modern changes. Municipal archive authority descriptions and municipal museum histories establish several older local transitions; their source kinds are explicit. The RCMP Commissioner's Report for the year ended March 31, 1951 is contemporary evidence of the provincial takeover and the municipal service inventory. Its printed pages 7–8 give August 15, 1950 for transfer of provincial duties and existing municipal contracts; page 72 lists municipalities receiving RCMP service as of March 31, 1951. This is not a universal list of current detachment establishment dates.

North Vancouver RCMP's history has an inconsistent closing reference to the BCPP ending in 1951 despite its own 1950 account. The contemporary federal report resolves the provincial year. Surrey's current transition page has an updated introduction but older lower FAQ/phase text; the dated November 25, 2026 release governs the current temporary support area. The SPOSU conclusion date comes from the RCMP's November 20 formal announcement of its two-year arrangement ending November 29; the later SPS release confirms remaining RCMP assistance, without identifying that as a continuing SPOSU unit.

Langley City's May 12, 2025 statement says policing de-integration lacked provincial approval; Township's subsequent annual report describes autonomy effective May 10, 2025. Neither the expired building agreement nor absence of a second current directory entry settles the operational question. The dataset preserves this discrepancy.

The Coquitlam RCMP merger is recalled firsthand by veteran Jim Warren, but without a year. The federal 1951 detachment list separates Maillardville and Port Coquitlam. The memoir places their later merger after Warren's 1966 posting; relocation to Christmas Way does not independently prove the exact merger date. No dated amalgamation event is fabricated.

Kamloops archival records were located, but its asserted 1938 handover and exact founding date were not verified from sufficient direct evidence. Kelowna's claimed 1932 municipal-to-BCPP transfer was not independently verified. UNBC's links to digitized BCPP general orders redirected to a library landing page during this research, and the old Kelowna inquiry PDF returned 404. Those gaps remain visible rather than importing unsourced dates from derivative lists.

## Validation performed

The companion JSON passed `validatePoliceHistory` from `src/police/historyModel.js` against existing catalogue identifiers plus the nine new nodes, with **zero errors**. Additional checks found no missing organization-source references or missing gap-service identifiers. Core application files were not edited by this research task.
