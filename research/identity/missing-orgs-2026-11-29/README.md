# Missing organizations, re-run (29 November 2026)

This re-runs the [28 November sweep](../missing-orgs-2026-11-28/README.md) against the repo as it
stands on 29 November (HEAD `4ee345945`), compares the two absent lists, and sorts the absent bodies
with 50 or more Legislative Library items into an action list.

## Method

The four scripts in `../missing-orgs-2026-11-28/scripts/` ran unchanged, as that README describes:

1. `fetch_authors.py authors.json 5` against the live Library API: 5,200 authors on 52 pages, last
   count 4, with the script's own pauses and no parallel requests.
2. `dump_known.mjs known.json` from the repo root: 6,605 names (6,498 on 28 November). It reads the
   same sources: 2,871 gallery-subject names, 653 collection and 637 collection-body names, 990
   related bodies, and 1,175 graph bodies and 279 ministry names.
3. `match_authors.py` and 4. `triage_absent.py`, unchanged.

Rows with 50+ items were then checked by hand. For each row, the repo was searched under other names
(aliases, predecessors, parents, Arms, Patches and Posters data). The Library was then queried once
per author for its earliest and latest five items (`discover/search/objects?f.author=<label>,equals`,
sequential, 1 s apart). The sites of the priority bodies were also checked for a logo of their own.
The raw Library responses are not committed.

## Results

- **The Library has not changed.** It returned the same 5,200 authors with the same item counts as
  on 28 November, so every difference comes from the repo.
- **Resolved: 8 of the 838 in-scope rows** (9 counting all ratings). `diff-vs-28-nov.csv` lists them
  with the subject now matched:
  - British Columbia Electric Railway Company (1,976 items) → `bc-electric-railway-company`
  - Auditor General for Local Government (91) → `auditor-general-for-local-government`
  - BC Transplant (77) and British Columbia Transplant Society (16) → `sub-bc-transplant`
  - Motor Carrier Commission (68) → `motor-carrier-commission` (a lead with no artwork)
  - BC Mental Health & Substance Use Services (19) → `sub-bc-mental-health-and-substance-use-services`
  - BC Renal Agency (15) → `sub-bc-renal`
  - B.C. Gaming Commission (15) → `sub-bc-gaming-commission` (a lead with no artwork)
  - Also: Parks Branch, a "check" row, → `sub-bc-parks`
- **Remaining: 830 in-scope rows** (`absent-orgs.csv`). 680 are unknown to the project, 106 are in
  the graph with no gallery subject, and 44 are "maybe" pairings. Two of the remaining rows are now
  known to the graph: Motor-Vehicle Branch and Compliance and Enforcement Branch (a "maybe").
- **New: none.** No author dropped into the absent list.
- **152 rows have 50+ items** (156 on 28 November). `triage-50plus.csv` gives each one a class,
  a priority, an action, the parent or relationship, the reason, and the Library's date range with a
  sample item.

### Classes for the 152 rows with 50+ items

| Class | Rows | P1 | P2 | P3 | In progress |
| --- | ---: | ---: | ---: | ---: | ---: |
| (a) provincial body or office | 66 | 13 | 32 | 21 | 0 |
| (b) sub-unit, program or initiative of a held body | 52 | 4 | 10 | 38 | 0 |
| (c) wider institution | 9 | 0 | 5 | 2 | 2 |
| (d) held under another name | 10 | 1 | 2 | 7 | 0 |
| (e) out of scope | 15 | 0 | 0 | 15 | 0 |
| Total | 152 | 18 | 49 | 83 | 2 |

The classes:

- (a) A provincial body or office that should be a graph body, a gallery subject, or both.
- (b) A sub-unit, program or initiative of something the repo already holds.
- (c) A wider institution, like `bc-injury-research-and-prevention-unit`. Two of these are in
  progress elsewhere: the BC Centre on Substance Use and the BC Centre for Excellence in HIV/AIDS.
- (d) A false positive, already held under another name.
- (e) Out of scope.

Priority 1 means act next: the body has a known mark of its own (checked on its site on 29 November
where noted), or a one-line fix links held artwork.

**(a) provincial body or office**

- P1 **British Columbia Human Rights Tribunal** (8,183 items). graph bc-human-rights-tribunal; sibling of held bc-human-rights-commission. Action: gallery subject for graph body.
- P1 **British Columbia Milk Marketing Board** (1,485 items with its second heading). regulated by graph sub-bc-farm-industry-review-board. Action: graph body + gallery subject (one body with 'British Columbia. Milk Board').
- P1 **Independent Investigations Office of BC** (429 items). graph sub-independent-investigations-office. Action: gallery subject for graph body.
- P1 **Forest Service** (397 items). part of the forests ministries (department-of-lands-1908 ... ministry-of-forests-2022); badge artwork held in Patches/Posters views. Action: gallery subject + historical graph body.
- P1 **British Columbia Vital Statistics Agency** (187 items). part of the health ministry (ministry-of-health-2011). Action: graph body + gallery subject.
- P1 **Public Guardian and Trustee of British Columbia** (148 items). graph sub-public-guardian-and-trustee. Action: gallery subject for graph body.
- P1 **Labour Relations Board** (213 items with its second heading). graph labour-relations-board / labour-relations-board-1947. Action: gallery subject for graph body.
- P1 **Citizens' Assembly on Electoral Reform** (118 items). 2003-2004 assembly set up by the Legislature; related to held chief-electoral-officer. Action: historical graph body + gallery subject.
- P1 **Office of the Seniors Advocate** (109 items). graph sub-office-of-the-seniors-advocate. Action: gallery subject for graph body.
- P1 **Emergency Management BC** (95 items). successor of held provincial-emergency-program; predecessor of ministry-of-emergency-management-and-climate-readiness-2022. Action: graph body + gallery subject (or later era of the PEP subject).
- P1 **Conservation Officer Service** (58 items). graph sub-conservation-officer-service; badge already in the Arms view (arms/holders.js). Action: gallery subject for graph body.
- P2 **Environmental Assessment Office** (2,382 items). graph sub-environmental-assessment-office. Action: gallery subject for graph body.
- P2 **Central Statistics Bureau** (592 items). predecessor of held sub-bc-stats. Action: graph predecessor + earlier era for BC Stats.
- P2 **Public Affairs Bureau** (231 items). predecessor of held government-communications-and-public-engagement. Action: former name / predecessor of the GCPE subject.
- P2 **Office of the Fire Marshal** (418 items with its second heading). predecessor of graph sub-office-of-the-fire-commissioner. Action: former name on graph sub-office-of-the-fire-commissioner; gallery subject for the line.
- P2 **British Columbia Council on Admissions and Transfer** (166 items). council set up by the post-secondary ministry (1989). Action: graph body + gallery subject.
- P2 **Superannuation Commission** (162 items). predecessor of held bc-pension-corporation. Action: historical graph body; earlier era for BC Pension Corporation.
- P2 **Workers' Compensation Appeal Tribunal** (130 items). graph sub-workers-compensation-appeal-tribunal. Action: gallery subject for graph body.
- P2 **Municipal Finance Authority of British Columbia** (71 items). statutory authority (Municipal Finance Authority Act, 1970); act listed in amrData. Action: graph body + gallery subject.
- P2 **BC Patient Safety & Quality Council** (56 items). health-ministry council, now Health Quality BC. Action: graph body + gallery subject.

**(b) sub-unit, program or initiative of a held body**

- P1 **LiveSmart BC** (2,422 items). program of ministry-of-energy-mines-and-petroleum-resources-2005; with Canada ecoENERGY. Action: gallery subject (program mark).
- P1 **Office of the Registrar of Lobbyists** (470 items). part of held information-and-privacy-commissioner (Commissioner is also Registrar). Action: gallery subject (or second mark in OIPC collection).
- P1 **Perinatal Services BC** (256 items). part of provincial-health-services-authority (graph sub-perinatal-services-bc). Action: gallery subject (PHSA agency).
- P1 **ActNow BC** (169 items). initiative of ministry-of-healthy-living-and-sport-2008 / ministry-of-health-2005. Action: gallery subject (initiative mark).
- P2 **Broadway Subway Project** (140 items). part of transportation-investment-corporation (graph sub-broadway-subway-project). Action: gallery subject or TI Corp entry.
- P2 **Climate Action Initiative** (105 items). program delivered by held bc-agricultural-research-development-corporation with bc-agriculture-council. Action: gallery subject (initiative mark) in the agricultural-partners family.
- P2 **The four pension plans (Municipal, Public Service, College, Teachers')** (321 items). administered by held bc-pension-corporation. Action: pension-plan subjects or marks in the Pension Corporation collection.

**(c) wider institution**

- P2 **British Columbia Achievement Foundation** (275 items). independent foundation endowed by the Province (2003). Action: institution subject.
- P2 **British Columbia Law Institute** (207 items). successor of held law-reform-commission (commissionHistory). Action: institution subject.
- P2 **Viasport British Columbia** (115 items). not-for-profit that delivers provincial amateur-sport funding. Action: institution subject.
- P2 **Fraser Basin Council** (100 items). multi-government nonprofit (1997-). Action: institution subject.
- P2 **New Relationship Trust** (86 items). created by the New Relationship Trust Act (2006); act listed in amrData. Action: institution subject.

### False positives (class d)

- British Columbia Ferry Services (1351) → collection `bc-ferries`. Link it: add bc-ferry-services-inc to the bc-ferries collection graphNodes and the alias 'British Columbia Ferry Services'.
- First Peoples' Heritage, Language & Culture Council (98) → `first-peoples-cultural-council`. alias: the council's statutory name.
- British Columbia-Alcan Northern Development Fund (52) → `nechako-kitamaat-development-fund`. alias on held nechako-kitamaat-development-fund; use the 1999-2000 annual reports as earlier-design leads (NKDF is tier A in older-designs.csv).
- B.C. Hydro. Power Smart (921) → `power-smart`. none (alias only).
- WelcomeBC (Initiative) (410) → `welcome-bc`. matcher fix: strip '(Initiative)'.
- British Columbia Treaty Commission (Canada) (193) → `bc-treaty-commission`. none (matcher: '(Canada)' qualifier).
- Provincial Archives of British Columbia (189) → `sub-bc-archives`. alias on sub-bc-archives.
- Northern Lights College (Dawson Creek, British Columbia) (80) → `northern-lights-college`. matcher fix: strip '(Place, British Columbia)'.
- British Columbia Railway (77) → `bc-railway-company`. alias.
- British Columbia Archives and Records Service (55) → `sub-bc-archives`. alias on sub-bc-archives.
- Wrong "maybe" pairings by the matcher: Emergency Management BC → Health Emergency Management BC; British Columbia Women's Institute → BC Women's Hospital; Information and Privacy Office → the OIPC (it is the government's Information and Privacy Branch).

## Caveats

- Everything in the 28 November caveats still applies. Library counts include decisions and serials.
  The Human Rights Tribunal, the Comptroller General, the Registrar of Regulations, the Superannuation
  Commission and the Central Statistics Bureau are inflated this way.
- "Office of the Speaker" and "Executive Council" collect reports tabled to, or agreements signed by,
  those offices. Their counts do not reflect publications of their own.
- The Merit Commissioner's site shows only the Government of B.C. mark, so the office is not
  priority 1.
- Professional regulators were left as a scope decision for the project. These are Engineers and
  Geoscientists BC, the College of Physicians and Surgeons, ASTTBC, the College of Applied Biology,
  the College of Social Workers and the College of Denturists. The repo holds no professional
  regulators today.
- `library_earliest` and `library_latest` in `triage-50plus.csv` come from the five earliest and
  five latest items by issue date. Undated items sort first, so a range can be narrower than the run.
  Serial headings can also carry a later continuation, as with the Superannuation Commission's plan
  reports to 2025.
- The logo checks only show that a body has a mark of its own today. They do not date the mark or
  show that it is a vector. Earlier designs still need the AGENTS.md process.
