# Public Utilities Commission and motor-carrier history

The 1972 carrier plate belongs to the Public Utilities Commission's motor-carrier function. PofBC records the issuing institutions and the succession of their functions. PlateForge owns the physical plate recipes, specimen transcription, photograph provenance and appearance evidence. A plate's authority lettering does not, on its own, establish a separate corporate logo or a logo adoption date.

## Institutional sequence

| Body or event | Date retained | Evidence and locator |
| --- | --- | --- |
| Public Utilities Commission administers the Motor Carrier Act | From 1939 | [Ministry of Transportation and Highways, 1995–96 annual report](https://www2.gov.bc.ca/assets/gov/driving-and-transportation/reports-and-reference/reports-and-studies/planning-strategy-economy/transportation-reporting/annual-reports/1995-96_ar.pdf), Appendix 10, printed p. 74, PDF p. 79 (1-based). |
| Motor Carrier Commission established | 1973; year precision | The same annual report expressly dates its creation to 1973. [Energy Act, SBC 1973, c. 29](https://free.bcpublications.ca/civix/document/id/hstats/hstats/305612376), sections 174–175, provides the legal foundation. The date of royal assent is not used as an unverified exact commencement date. |
| Former PUC orders and filings pass to the MCC | Statutory transition | [Motor Carrier Act, RSBC 1979, c. 286, archived 1991 consolidation](https://www.bclaws.gov.bc.ca/civix/document/id/91consol15/91consol15/79286), sections 31 and 65, continues the MCC and preserves PUC orders and transferred filings. |
| MCC replaced by the Passenger Transportation Board | June 28, 2004 | [Ministry of Transportation, 2005/06–2007/08 service plan update](https://www.bcbudget.gov.bc.ca/2005_sept_update/sp/trans/RelatedInitiativesandPlanningProcesses6.htm), Related Initiatives and Planning Processes, deregulation note 2. |
| New board established; old commission dissolved | Separate legal bodies | [Passenger Transportation Act, SBC 2004, c. 39, consolidation to December 31, 2004](https://www.bclaws.gov.bc.ca/civix/document/id/consol12/consol12/04039_01), sections 6 and 61. Section 63's temporary survival of old licences does not extend the commission's life. |

## Model choices

- The PUC's 1973 successors are two **function transfers**: energy regulation to the BC Energy Commission and motor-carrier regulation to the MCC. Neither branch claims to be a rename of the whole PUC.
- The MCC's passenger-transport function links to the existing `sub-passenger-transportation-board` record. No duplicate board node is created, and the full goods-and-passenger mandate is not represented as continuing unchanged.
- The PTB's exact 2004 establishment claim is separate from its retained 2005 Estimates sighting. A sighting remains an observation rather than becoming a founding date.
- The legal institution's 1973 origin and the [BCpl8s motor-carrier page's 1974 plate transition](https://www.bcpl8s.ca/MotorCarrier.htm) answer different questions. PlateForge holds the design evidence; a changed plate label is not used to move the institution's founding year.
- No historical ministry assignment is inferred as a sourced fact from today's parent. The new records leave unsourced responsibility periods empty.
- Both commission gallery subjects remain without independently verified logo artwork. Linked carrier specimens are evidence of an issued regulatory artifact.

The source inputs are `research/history/bodies.json`, the existing PTB entry in `research/history/sub-agencies-researched.json`, and its source catalogue. The reviewed readings in `research/legislation/instrument-decisions.json` distinguish the 1973 foundation, the 2004 board establishment and the commission's dissolution. The archived 2004 consolidation is used for dated historical relationships, rather than asserted as a current consolidation.

The PUC gallery history and government profile link to `?view=plates&plate=carrier-mc-1972&specimen=bc-carrier-1972-2-816`. Both read the same link record; the specimen itself remains in PlateForge.

Rebuild the government outputs with `GOVERNMENT_AS_OF=2026-09-30 npm run build:government`, then run `npm run check:government` and the focused motor-carrier, lineage, lifecycle and identity-coverage tests.

## Browser verification

After `npm run build`, `node scripts/check-carrier-ui.mjs` starts a production preview and checks the shared trailer subtype filters, Olympic utility discovery, the photographed serial in the year view, the specimen deep link and bundled photo, SVG/PNG downloads, and the PUC's two successor branches. It also checks the MCC's link to the existing PTB record and the specimen controls at a mobile width.

Use `NODE_PATH` for an existing Playwright installation and `CHROMIUM_EXECUTABLE_PATH` for an existing Chromium binary if they are outside the usual locations. `CARRIER_QA_URL` can target an existing preview. Reports, screenshots and downloaded reconstructions go to `CARRIER_QA_DIR` (default `/tmp/pofbc-carrier-qa`). For a focused rerun, `CARRIER_QA_FILTER` matches text in a check's name, for example `CARRIER_QA_FILTER='PUC profile'`.
