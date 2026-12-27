# What to research next

The research backlog, with measured checkpoints to **27 December 2026**. The dated Round 4
history of **21 October 2026** (`reviews/round-4-2026-10-21/`) is retained below. Each item says
what is missing, what is already known, the document that would settle it, where to look, and what
to hand back. An item Round 4 closed is ticked and says what closed it; later changes are dated.
How to add an answer is in [`README.md`](README.md). The November reconciliation's sources,
decisions and remaining limits are in
[`audits/evidence-reconciliation-2026-11-12/README.md`](audits/evidence-reconciliation-2026-11-12/README.md).

**27 December 2026:** the Legislative Library's digital collections were searched against this list
([findings, decisions and what was entered](reviews/legislative-library-2026-12-27/INTEGRATION.md)).
"Not in the Library" below means those searches did not find it there, not that no record exists.
Handles are written h12345, for `digitalcollections.llbc.leg.bc.ca/handle/123456789/12345`.

Rules for every hand-back are the same as before: one claim, one source with a locator; keep the
precision the source gives; say what each date dates (signed, deposited, in force, registered,
opened, observed); unknown stays `null`; a relationship is recorded only where a source states it
for that period. Two more, from Round 4: **give every source a public URL** (claims whose register
was not handed back could not be applied), and **say what kind of thing a record is** (a legal body,
a program, a statutory account, a web resource and a brand are dated differently).

Since the integration review of 21 October 2026 (`reviews/integration-review-2026-10-21/`), each open part says which of
four kinds of work it is: **evidence not recovered** (research), **supplied, not integrated** (the
review's complete handoff has it: integrate it, do not research it again), **model support needed**
(our side), or **editorial decision needed**.

**Where the atlas stands** (counted across 1871-2026 by `node scripts/measure-government.mjs`):

| Measure | Before Round 4 | After Round 4 | Earlier integration checkpoint | 12 November 2026 | 27 December 2026 |
|---|---|---|---|---|---|
| Body-years with a stated responsible ministry | 2,610 | 2,741 | 2,754 | 2,755 | 2,992 |
| Body-years placed beside a ministry by inference | 98 | 99 | 106 | 106 | 76 |
| Body-years with no ministry (sub-agencies, partnerships and courts aside) | 498 | 496 | 496 | 551 | 1,058 |
| Sub-agencies with an established start / a dated sighting / neither (of 251) | 43 / 50 / 158 | 48 / 65 / 138 | 51 / 176 / 24 | 52 / 175 / 24 | 74 / 198 / 12 (of 284) |
| Past sub-agency-years whose parent is inferred from today's | 1,609 of 1,641 | 1,879 of 1,940 | 2,950 of 3,047 | 2,956 of 3,073 | 3,342 of 3,899 |
| Ministry-years with no minister matched | 17 | 0 | 0 of 2,015 | 0 of 2,015 | 0 of 2,012 |
| Bodies whose main source is Wikipedia | 22 | 22 | 22 | 22 | 11 |
| Bodies whose start is a year only | 63 | 59 | 59 | 58 | 52 |
| Historical bodies with no start at all (listed in lineage only) | 52 | 5 | 5 | 5 | 2 |

The earlier columns preserve their recorded checkpoints; they have not been recalculated against
today's register. Their differences from November are not a measure of this reconciliation alone.
In particular, the older 496 unplaced body-years is not the current count. The November checkpoint
still has 551 unplaced body-years and 96.2% of historical sub-agency-years with an inferred parent.
A dated sighting establishes presence on that date, not an establishment date or a continuous
parent relationship.

The December column is not only the Library's work: bodies added since November (33 sub-agencies among
them) are counted too. On 27 December, just before the findings went in, the register stood at 2,848
stated, 111 inferred and 1,117 unplaced body-years, 69 / 191 / 24 sub-agencies, 2,979 of 3,274
inferred sub-agency-years, 18 bodies resting on Wikipedia and 69 dated to a year. The findings left
94 fewer body-years unplaced or inferred and 144 more stated. The inferred sub-agency-years
rose because 108 sub-agencies are now drawn from an earlier sighting; the share fell from 91% to 86%.

At the earlier integration checkpoint, more sub-agency-years were drawn because more sub-agencies
were shown to exist earlier (the earlier branch batch the review found unmerged dated 114 of them);
nearly all of those years still
place the body under today's parent (F2). The ministry-year count is of annual snapshots, not a
day-by-day audit of tenures. The inferred body-years rose by seven because MTOC is now drawn as a
legal shell from 1985 to its last sighting in 1991, beside the ministry that answers for its
successor's services.

Priority: **P1** changes what the diagram draws; **P2** corrects or deepens what a panel says;
**P3** completes the record.

---

## A. The regional health system, 1990-2002

Drawn from original orders since the primary-evidence follow-up; Round 4 added the original
designation days of 51 more councils and corrected the Capital Health Board's start to 8 September
1994. What is left:

- [x] **A1 (P1) How the seven rural boards ended.** *Evidence not recovered.* The seven boards are
  now drawn from their designation days (M306, M328, M339, M366, M422, M448/1994, M74/1995) to their
  last sighting in the twenty-board set of M597/1995 (6 December 1995), with their later legal
  status **untraced**: after 1995 they are on the layer for bodies not confirmed that year, never
  drawn as surviving to today. Wanted, for each: the order rescinding or amending its designation
  regulation, December 1995 to February 1999, and whether the same-named 1997 society succeeded it
  in law or only replaced it in operation. Do not give all seven the 28 February 1999 repeal of Reg.
  521/95. *Where:* BC Laws ministerial-order archive for 1996-1998 (`mo/hmo/m####_1996` to `_1998`);
  the 1996-1998 cumulative regulation bulletins. *Hand back:* `ended` with the order and its effective
  day, or a later dated `attestations` row.
  **29 November 2026 (research package):** later sightings are now attestations: North West
  23 Jan. 1996 (M55/1996), East Kootenay and Upper Island/Central Coast 1 April 1996 (M143, M151/1996),
  West Kootenay-Boundary 16 Oct. 1996 (M376/1996), Cariboo 18 Dec. 1995 (M646/1995), and an Upper Island
  board delegation in the Legislature on 15 Aug. 1996. All are membership orders or appearances: none
  ends a board. The seven legal ends are still open.
  **27 December 2026:** closed for the legal end: **28 February 1999**, by deduction. M597/1995
  designated twenty boards by number; M432, M441 and M444/1996 and M7/1997 provide for the repeal of thirteen, which
  leaves exactly these seven; M45/1999 repealed the regulation. This replaces the caution above: the
  orders between have now been read, and each record says it is a deduction. No instrument found passes
  a board's rights to a 1997 society, and the ministry called the societies new bodies. When each board
  stopped working is sourced only for West Kootenay-Boundary (late 1996), kept apart from its legal end.
- [ ] **A2 (P1) The day each folded council was amalgamated.** *Evidence not recovered.* 43 councils
  reconcile (42 dated in Round 4, Prince George before). Each ends in 1997 by year only; the diagram
  reads a year-only end as its first day for drawing, which is not a claim that the amalgamation was
  executed on 1 January. Wanted: the minister's specification under Reg. 338/96 s. 4, or each board's
  1997 resolution or completion letter. *Where:* Executive Records schedule 102906 and ORCS 122352 at
  BC Archives or the Ministry of Health records office. The 442-order sweep of 2001-2002 found none.
  **29 November 2026:** M432/1996 makes the New Westminster, Tri-Cities, Ridge Meadows and six Okanagan
  councils' rescissions conditional on amalgamation; its 16 December 1996 clause dates only the attached
  regulation. Still open. **27 December 2026:** still open, no execution day in the Library. December 1996 looks
  likelier than 1997 (the orders apply Reg. 338/96 s. 4 to eight boards, and no 1997 order names a folded
  council), but the wording is conditional and the ministry's timetable ran to 15 March 1997.
- [x] **A3 The 82-council plan.** Closed by Round 4: 30 continuing, 43 folded into boards and 9
  merged into four new 1997 councils, 86 council identities 1994-97, all now dated. A contemporary
  1995 roster would only confirm it.
- [ ] **A4 (P3) One handwritten day.** M96/1997 is read as March 1997. *Where:* its deposited copy, or
  its B.C. Reg. entry in the 1997 cumulative regulation bulletin or Gazette Part II. (Sea to Sky's day
  is settled: 16 December 1994, M441/1994, whose archived annex is swapped with M444's.)
  **29 November 2026:** the scan has both a 4 before the day and an 11 after March; visual review does
  not settle it. Still open. **27 December 2026:** 4 March fits the neighbouring orders; the 11 is
  unexplained. Still open: the Library's regulation bulletins start on 12 January 1998.
- [ ] **A5 (P3) When the renamings took effect.** Twenty-three renaming orders of 1995-1999 are dated
  by the day they were made. *Where:* the Gazette Part II annual indexes 1995-1999 (Courthouse
  Libraries, KP36.5, print) for each order's B.C. Reg. number and deposit day.
  **27 December 2026:** eight are now dated by deposit, the day a regulation takes effect (h277040, p. 21;
  Upper Skeena h276978, p. 21): M17, M149, M161, M170, M192 and M223/1998, M356/1997 and M426/1999.
  Thompson Health Region moves most, from 20 October 1997 to 14 April 1998. Open: the other fifteen;
  the Library's bulletins do not cover 1995-1997.
- [ ] **A6 (P2) The societies' assets.** All seven dissolved on 15 February 2002 (S0036593-S0036599).
  Round 4 found the records series that should say to whom and when their assets, staff and contracts
  passed: ORCS 122352, secondary 25440-40, three binders of society-amalgamation consents and
  agreements, kept permanently. *Wanted:* those binders (BC Archives accession number, or the
  ministry records officer) and the seven registry files. **27 December 2026:** the Library gives only the 1997
  intention, that assets would return to the Province. Unread leads: Labour Relations Board B197/2003,
  B232/2002 and B263/2002, for how the staff passed.
- [ ] **A7 (P2) What the councils, boards and societies took over in 1997.** Per community: which
  hospital society, union board or health unit transferred, by which mechanism, and when. One later
  transfer is dated (Oak Bay Lodge, 1 April 2004). *Where:* the same ORCS 25440-40 binders, and the
  eleven boards' 1997/98 statements (Public Accounts 1997/98, supplement E) for notes naming the
  societies they absorbed. *Hand back:* bodies for the union boards and health units, events for each
  transfer. **27 December 2026:** Richmond is dated: its hospital joined Vancouver/Richmond on 1 May 1997 and
  its health department on 1 June (now events). The lists of hospital bodies filing at 31 March 1997 and
  1998 show which stopped, not when or into what. The rest is open.
- [ ] **A8 (P3) The regional hospital districts.** Round 4 recovered the letters patent of 43
  district identities (1967-1998) and 25 hospital improvement districts (1951-1964), and their
  dissolutions; the provincial orders are now events. Open: the 1968 Cariboo district's legal end
  (a rescission OIC, BC Laws `arc_oic` 1996-2026, or the Cariboo Regional District's hospital
  bylaws); improvement districts beyond the 25 (the Comptroller of Water Rights' register; BC
  Gazette Part I, 1946-1972); the executed 1998 transfer agreements. The districts themselves need a
  register before they are drawn (below, our side). **27 December 2026:** the Peace River-Liard name was already settled:
  8 October 1970, OIC 3377/1970 (`history/local-hospital-districts.json`). The rest was not searched.
- [ ] **A9 (P3) Health service delivery areas.** *Supplied, not integrated:* the Statistics Canada URLs are recovered in the review's catalogue; the areas need an area model (our side), at month precision. Fifteen were planned in December 2001; Statistics
  Canada shows sixteen by June 2002. When and why the sixteenth came. Schedule B was replaced by
  B.C. Reg. 8/2003 (deposited 17 January 2003) and the Burnaby parcel moved by M158/2008. *Where:* the
  Ministry of Health Services' 2002 definition document, or Statistics Canada's 2002 health-region
  release (cat. 82-402), with URLs. **27 December 2026:** a second source for sixteen areas, nothing on
  why fifteen became sixteen.
- [ ] **A10 (P2) Nisga'a health governance.** *Supplied, not integrated:* the source mappings are recovered; keep government, society, health service and treaty identities apart. The registry has the Nisga'a Valley Health Board from
  16 October 1984 (S0019586), renamed Authority on 31 August 2004. Open: the Nisga'a enactment and
  the health delivery agreement of 2000, and whether the atlas draws the board at all (see G7).
  *Where:* the Nisga'a Lisims Government registry of laws; the 2002 treaty implementation report.
  **27 December 2026:** *editorial decision needed, and recorded as a conflict:* the board's audited
  statements say it was established under the Health Authorities Act and still use the old name at
  31 March 2005 (h295694, p. 7); the registry has the 1984 society renamed in August 2004; a third
  source has it running health care since 1989 (h229149, p. 41). Neither side is preferred. The
  Library restricts the Nisga'a reports h42942, h42944 and h42958.
- [x] **A11 (P2) FNHA's governance bodies.** *Supplied, not integrated:* the FNHC and FNHDA source mappings are recovered. FNHA's registry line (2009-2012) and the Health
  Directors Association (2010) are now events. Open: the First Nations Health Council's founding
  (February 2007) and the signed 2007 Tripartite First Nations Health Plan and 2011 Framework
  Agreement, with URLs. *Where:* FNHA's archive; First Nations Summit, UBCIC and BCAFN records. **27 December 2026:**
  closed, now events: the Council in February 2007 (month only), the Tripartite Plan signed 11 June 2007
  and the Framework Agreement of 13 October 2011.

## B. PHSA and its agencies

- [ ] **B1 (P2) BC Renal.** It is among the entities PHSA's statements combine for the year to
  31 March 2002. Wanted: the transfer instrument and day: PHSA's 2001/02 audited statements in full,
  or the ministry's transfer letter. **27 December 2026:** the ministry reports setting it up in 1997/98, and
  PHSA's first agreement (2002/03) gives PHSA its governance and funding, now an event. No instrument or
  day; the 2001/02 statements are not in the Library except as comparatives (h304726).
- [ ] **B2 (P2) BC Transplant before 1986.** PORT was a program of the Transplant Society, not a
  registered name (now events). Open: whether any society was registered before 1 April 1986 (a 1987
  Hansard passage names a "B.C. Heart Transplant Society"), and the program's start day. *Where:* BC
  Registry search for "Heart Transplant", 1984-1987; the S0021154 registration file. **27 December 2026:**
  searched in the Library by both societies' names and by organ retrieval, 1983-1995: nothing.
- [ ] **B3 (P2) Children's and Women's.** The three predecessors' registry histories and their
  15 July 1997 dissolutions are now events. Open: the certified list of parties to S0037131, and
  Sunny Hill's joining (1997 or 2000). *Where:* the S0037131 amalgamation application and certificate
  (BC Registries). **29 November 2026:** M249/1997 (24 June 1997) names Sunny Hill among the three
  hospital corporations of the planned amalgamation (now an event), which points to 1997; the
  certified parties are still wanted. **27 December 2026:** PHSA's agreement of 24 October 2003 lists BC Children's (with
  Sunny Hill) and BC Women's as separate agencies. The parties are not in the Library.
- [ ] **B4 (P2) BCCDC:** the parties to the 2 April 2001 amalgamation (S0042940), and why a second
  society (S0042656) was registered in January 2001. *Where:* the certified amalgamation application,
  with the S0037212 and S0042656 files (BC Registries, a paid search). **27 December 2026:** its funding came
  through PHSA from 1 April 2002 (now an event). The parties are not in the Library.
- [ ] **B5 (P2) The December 2001 branch societies:** which numbered society (S0044073-78) continued
  which agency. *Where:* the five 31 December 2001 amalgamation filings (BC Registries). **27 December 2026:** PHSA's
  statements note the amalgamations without society numbers.
- [ ] **B6 (P2) Forensic Psychiatric Services and Riverview.** *Supplied, not integrated:* the 2002/03 statements URL is recovered (R3H-086). OIC 1424/1998 reconstitutes the
  Commission's board; it did not create it. **29 November 2026:** the statute is the Forensic
  Psychiatric Services Commission Act, SBC 1974, c. 35 (assent 30 May 1974; members appointed 11 July,
  OIC 2307/1974; ss. 1-12 in force 31 October, OIC 3334/1974; administration to the Minister of Health,
  OIC 3335/1974). The Commission now starts in 1974, and the 1 April 1999 resource transfer is an event.
  Open: which of the 1974 days began the corporation (the anticipatory-appointment rule of the
  Interpretation Act of the day); the proclamation itself; Riverview's site,
  hospital, society and service kept apart. **27 December 2026:** the 2002/03 funding is found ($49.865 million
  in PHSA grants, none the year before), and the Riverside Unit passed to the Commission in December 1975.
  Both are events.
- [ ] **B7 (P2) BCEHS and PHSA.** EHSC's finances passed to PHSA on 1 April 2011 (now an event).
  **29 November 2026:** the statute is the Emergency Health Services Act, SBC 1974, c. 30 (assent
  30 May 1974), with no deferred commencement, so there may be no commencement order to find. Members
  appointed 12 June 1974 (OIC 1927/1974), ambulance costs from 1 July (B.C. Reg. 471/74), administration
  to the Minister of Health 23 Dec. 1974 (OIC 4041/1974): now events. Open: whether it took effect on
  assent (Interpretation Act, RSBC 1960, c. 199, s. 6, and any amendments). **27 December 2026:** the 2010
  commitment was announced on 11 March 2010. The 1975 Health report has the Commission established
  "effective July 1, 1974": kept as an event beside the assent, not in place of it.
- [ ] **B8 (P3) Shared services.** Now events: the society's 15 October 2008 registration, its
  operating start on 1 April 2009 and the transfer of its net assets to PHSA's Health Shared Services
  BC division on 17 September 2010 (the 2010/11 statements, recovered by the review); the members'
  and PHSA's approvals are separate. *Model support needed:* the society and the division as
  identities of their own, before succession is drawn. Open: BCSHS's 2026 transfer waves.
- [ ] **B9 (P3) Other PHSA programs.** PHSA's 2004/05 list of the ten agencies and programs it
  manages is known. Open: Cardiac Services BC, Perinatal Services BC and Provincial Language Services'
  starts (PHSA annual reports 2002/03-2004/05); Correctional Health Services (1 October 2017); the
  Abbotsford hospital company's 2008 share transfer, with URLs. **29 November 2026:** now events or
  links: Provincial Language Services (2003, year only); the Reproductive Care Program (June 1988), its
  move into PHSA (2001), the BC Perinatal Health Program (2007) and Perinatal Services BC (2010, a new
  identity, so the 2002/03-2004/05 reports can only date its predecessors); correctional health (board
  approval 23 Feb. 2017; BCMHSUS operating it from 1 Oct. 2017); the Abbotsford company (Fraser Health
  85% and PHSA 15% from 6 May 2008). Open: Cardiac Services BC; Provincial Language Services' day.
  **27 December 2026:** correctional health passed under an operational agreement and a ministry direction.
  Cardiac services were funded from April 2002, being set up by August 2003 and still off PHSA's roster
  at 31 March 2004; the language service was still being created in August 2003. Unread: Fraser Health's
  *In focus*, h300842 and h300850.

## C. The health ministry and its direct programs

- [ ] **C1 (P2) Every reorganization's transfer schedule.** Which functions moved in 2001, 2005,
  2008, 2011, 2017 and 2024; the orders in council with their appendices. Resolve each clause to a
  legal body, program or Act before it is drawn.
- [ ] **C2 (P3) The 1977 statutory titles.** OIC 3240/1977 (21 October 1977) ordered the proclamation,
  and the 1994 Table of Statutes gives that day for the Hospital Corporations Act amendments (both
  now events). Open: the proclamation itself, and an entry for the Department of Health Act
  retitling. *Where:* BC Gazette Part I, October-November 1977 (Legislative Library, UBC or
  archive.org scans); the 1978 or 1979 Table of Statutes. **27 December 2026:** not in the Library, whose Gazettes
  are the colonial issues; the Ministerial Titles Acts are not there by title either.
- [ ] **C3 (P2) The Provincial Health Officer.** Now dated: the 9 July 1892 appointment, its
  22 August repeal and 30 September reappointment; the 1893 Health Act in force 27 September 1895;
  the Board's first meeting, 30-31 October 1895; OIC 1164/1994 (approved 10 September 1994). Open:
  that order's deposit day (the 1994 cumulative regulation bulletin) and the statutory chain
  1911-2008. **27 December 2026:** in 1943 the Provincial Board of Health's services were a branch of the
  Provincial Secretary's Department (that year only, now an event). The Library has no 1994 bulletin.
  Unread there: Board of Health reports 1895-1946, from h343180.
- [ ] **C4 (P3) Programs.** *Supplied, not integrated:* the Health Insurance BC annual-report source is recovered (R3H-100), an administrative contract, not an incorporation. The Medical Services Commission is now apart from the Plan (constituted
  24 March 1967; 1 July 1968 is Medicare's start). **29 November 2026:** OIC 965/1967 (members, from
  24 March), OIC 966/1967 (s. 9 from 25 March), OIC 4085/1972 (Minister of Health Services and Hospital
  Insurance, replacing the Provincial Secretary) and OIC 4080/1974 (Minister of Health) are events.
  Open: the 1967 proclamations themselves and the 1967 designation of the Provincial Secretary (BC Gazette and `arc_oic`, March-April 1967); whether the 1968
  Medical Service Act re-constituted the Commission; BC Hospital Insurance Service (1949);
  PharmaCare's 1974 and 1987 orders; Health Insurance BC (1 April 2005), with a URL.
  **27 December 2026:** PharmaCare began on 1 January 1974; Health Insurance BC took over administration on
  1 April 2005, now with a URL; provincial hospital insurance began on 1 January 1949, with the Hospital
  Act's administration moved in 1948 and merged in 1949 (all events or dates). The Commission's own
  1974 and 1975 reports give 1 July 1968 for the Plan; its later statements say the Commission itself
  was established then, against the 1967 orders held. Open: PharmaCare's two orders (unread: h272936,
  h271135), the 1967 proclamations, the 1968 Act question.
- [ ] **C5 (P2) Health profession regulators.** *Supplied, not integrated:* all 25 distinct sources
  the 32 held claims cite resolve in the review's catalogue (the earlier "30" was a count error).
  *Model support needed:* a regulators layer, and each college's identity and event meanings
  (designation, merger, the 2026 framework's commencement) before they are drawn.
## D. Other ministries and their functions

- [ ] **D1 (P1) Reorganization schedules for all ministries.** *Supplied, not integrated:* the
  review's handoff has 657 extracted clauses from 17 orders (`reviews/integration-review-2026-10-21/``datasets/root/ministry_transfer_clauses.json`).
  Each clause must be resolved to a legal body, program or Act before it becomes a relationship: they
  are not 657 ready parent edges, and they do not cover every cabinet change. Still to find: the
  schedules for the cabinet changes those 17 orders do not cover.
  **27 December 2026:** the Public Accounts and Estimates tables show which votes moved in 1986/87, 1988/89,
  1991/92, 1993/94 and 2001/02. Those for a body the atlas draws are now events or parents, dated to the
  fiscal year, not a day. The schedules themselves are still wanted.
- [x] **D2 The Treasury Department's ministers.** Closed by Round 4: until June 1916 the Executive
  Council styled the portfolio "Minister of Finance and Agriculture", which the Treasury's alias did
  not match. With 18 Public Accounts transmittals (1899-1916) tying the department to that
  minister, every ministry-year now has a minister; the signatures corroborate the terms, they are
  not tenures. Left as a modelling question: whether the Department of Finance and Agriculture and
  the Treasury Department should be drawn as two concurrent episodes, 1899-1916, as BC Archives has
  them.
- [x] **D3 The Ministry of Transportation, Communications and Highways (1978).** Closed by Round 4:
  OIC 3018/1978 (approved 5 December 1978) names it in the plural and OIC 3019/1978 designates
  Alexander Vaughan Fraser; the ministry is drawn under that title.
- [ ] **D4 (P3) Deputy ministers, ministers of state and parliamentary secretaries.** *Supplied, not
  integrated:* deputy-minister checkpoints and their sources are in the review's handoff. Each tenure's
  end remains open; a later handwritten annotation is not an ending instrument.
  **27 December 2026:** *model support needed:* 242 dated listings of deputy ministers, 2002 to January 2023,
  are in `reviews/legislative-library-2026-12-27/findings/branches.json`. They are listings, not
  appointments or ends. 42 of the Library's 215 half-yearly lists were fetched.
## E. Crown corporations, agencies and their relations

- [ ] **E1 (P1) Which ministry answered for these bodies, by period.** Round 4 added express
  assignments for the Urban Transit Authority and the Liquor Distribution Branch (Consumer and
  Corporate Affairs from 31 December 1976). Still open, with the body-years they leave unplaced: PRHC
  (from 1973), the Workmen's Compensation Board 1917-1973, the Emergency Health Services Commission,
  the Civil Service Commission, the Royal BC Museum, the BC Games Society, the Employment Standards
  Tribunal, the BC Film Commission, BC Steamship (1975-1992), BC Housing, BC Railway 1972-2003, the
  First Peoples' Cultural Council, the **Liquor Distribution Branch from 1986 to 2025**, the BC
  Pavilion Corporation, WLC Developments, the Labour Relations Board, the Open Learning Agency, the
  Coal and Petroleum Control Board, the Science Council, the Homeowner Protection Office after June
  2001, MTOC (1980-1985), the WCB review bodies and BC Cancer and BC Transplant before PHSA. *Where:*
  the statute-assignment orders in council at each cabinet change (BC Laws `arc_oic`, searching the
  order texts for each Act's title in the weeks after a swearing-in), then the Estimates and annual
  reports. *Hand back:* `responsible-*.json`. **12 November 2026:** PRHC's responsibility to
  Employment and Investment is now documented only for 18 February 1998 to 21 July 1999, bounded by
  OICs 177/1998 and 897/1999 and corroborated by the contemporary Auditor General report. Earlier
  and later gaps remain; see the [source register](audits/evidence-reconciliation-2026-11-12/prhc-sources.json).
  **27 December 2026:** narrowed for 31 bodies by dated letters, audit addresses and lists, held as
  observations (one year each) unless a source gives the day of a move.
  - *Closed:* the **Civil Service Commission** (Provincial Secretary, every report 1947-1973).
  - *Nearly closed:* the **Homeowner Protection Office** (all but 2005) and the **Liquor Distribution
    Branch from 2000** (gaps at 31 December 2004, 2017, 2022 and 2024), with its moves of 5 June 2001,
    27 April 2003, 30 July 2015 and 17 July 2025.
  - *Years still with no stated ministry:* PRHC 1973-1975, 1978, 1986, 1989-1997 and from 2003; BC Housing
    1967-1974, 1985, 1990 and 1993; the Liquor Distribution Branch 1973-1975 and 1986-1999; the Emergency
    Health Services Commission 1977-2000 and 2002-2004; BC Railway 1972-1975, 1977 and 1979-1984; BC
    Steamship 1977 and 1979-1994; the Science Council 1978-1996 and 1999-2000; the BC Games Society
    1977-1999; the BC Film Commission 1978-1985, 1991-1996 and 2000-2003; the First Peoples' council
    1993-2000; the BC Pavilion Corporation 1991-2000; WLC Developments apart from 1990; the Open Learning
    Agency most years before 2001; the Motor Carrier Commission most years; MTOC throughout.
  - *The Workmen's Compensation Board, 1917-1973:* no minister is named in the Sloan reports (1942, 1952),
    the 1952 Handbook, the 1974 law reform report, the 1937 Cassidy paper, the 1939 checklist or nine
    Public Accounts volumes. The Cassidy paper and the checklist list the Board apart from the departments.
  - *The Coal and Petroleum Control Board* reported to the Lieutenant-Governor; its costs in the Finance
    vote are not accountability.
  - *Not in the Library:* Estimates before 2000; a minister for the Employment Standards Tribunal except as
    the one who appoints; BC Cancer or BC Transplant before PHSA. *Next:* the orders assigning Acts to
    ministers, Hansard before 2000, and auditors' addresses in the Public Accounts volumes not yet read.
- [ ] **E2 (P1) Ownership, administration and control, typed.** Round 4 dated Dunhill's 1974 ownership
  stages, Pemco's shareholding (1975, 1976), BC Steamship's provincial ownership and subsidiary, and
  the board-appointment and Crown-agent clauses of the UTA, MTOC, BC Transit and the 1964 Hydro (as
  events). Open: the Vancouver Wharves identity chain (BC Rail's 1993 annual report; registry files
  44407, 59694, 176504, 1282745 and 284435) and Dunhill's end. Needs the line types in G1 to draw.
  **27 December 2026:** now events: BC Rail Ltd. bought all of Vancouver Wharves' common shares on 25 March 1993,
  and they passed to British Columbia Railway Company on 31 December 1993; the railway went to BC Rail Ltd.
  and the land to BCR Properties on 19 June 1984 (another account says 12 June); Dunhill was wound up
  effective 1 February 1989 and struck off on 12 June. The price of Vancouver Wharves is stated two ways.
  Open: the earlier registry chain.
- [ ] **E3 (P2) PRHC.** Open: the 1973 acquisition (day and instrument), the 1961 certificate, and
  its minister from 1973 outside the bounded period described in E1. *Where:* the Public Accounts
  1973/74 Housing Fund investment schedule; 1973 orders under the Housing Act (`arc_oic`); company
  52129's file at the BC Registry. **12 November 2026:** three event URLs were recovered, but the
  reported 1976 ministry annual report page was not retrieved. **27 December 2026:** that page is found and read
  (h77178, PDF p. 73; the event now cites it), and p. 52 puts PRHC under the Department of Housing. Its
  ministers are stated for most years 1976-1988 and for 1998-2002 (E1). The 1973 acquisition and the 1961
  certificate are not in the Library: the 1974 and 1975 Housing reports do not mention the company.
- [ ] **E4 (P2) The modern ferry structure.** The coastal ferry services contract is recovered: it
  starts 1 April 2003 for an initial term of 60 years, with performance terms of five years first and
  four years after; 18 amendments are catalogued, and amendments 17 and 18 take effect on 1 April 2024
  (original contract ss. 1.01, 3.01-3.04; amendments cl. 3.11). Open: other clause-level effective
  dates, BC Ferry Services' executed 2 April 2003 memorandum and share registers, and the first BC
  Ferries Commissioner's appointment and first report (the office apart from the person).
  **28 November 2026:** BC Ferry Services Inc. and the B.C. Ferry Authority are now drawn (outside
  government, from 2 and 1 April 2003), with the control structure as links
  (`history/links-2026-11-28.json`): the Authority's one Class B voting share, the Province's 75,477
  Class C preferred shares convertible to voting control on a sale, the contract, the Commissioner,
  the BCTFA terminal leases, board appointments (2 of 9 until 22 May 2019, 4 since) and expenses. The
  Commissioner's office is dated from the Act's force (1 April 2003). **29 November 2026:** the
  2004 prospectus dates the share issue (one Class B share and 75,477 Class C preferred shares,
  2 April 2003) and the terminal leases (dated and effective 1 April 2003, 60 years plus a conditional
  20; the Master Agreement 31 March 2003, amended 1 April); the links now run from those days. Martin
  Crilly's appointment as Commissioner (OIC 784/2003, effective 11 August 2003) is an event. Still
  open: the executed memorandum and share register, the lease originals, Crilly's term's end; the
  Item URLs of the two Legislative
  Library PDFs cited (the January 2003 BC Ferries deck and Powerex's 2004 note on BCTC), which the
  repository search did not surface. **27 December 2026:** the earliest Commissioner's order found is 03-01,
  31 October 2003 (now an event). The memorandum, share register and end of Crilly's term are not there.
- [x] **E5 (P2) Pensions and land titles.** The Public Sector Pension Plans Act's 1999/2000
  commencement orders for its corporate provisions; LTSA's 2005 establishment and operating agreement.
  **27 December 2026:** closed. The investment corporation was established on 1 November 1999 (OIC 1441/1999, B.C.
  Reg. 345/99), not 15 July; the Pension Corporation on 1 March 2000 (OIC 190/2000, B.C. Reg. 66/2000),
  though its own statements say 1 April. The LTSA's Act came into force on 5 November 2004 and 20 January
  2005, and it began operating that day under a 60-year agreement.
- [ ] **E6 (P2) The 2026 service-plan exemption list and the Public Accounts' reporting entities.**
  Match each entry to a legal identity and observation date, not by name. Round 4 identified BC
  Enterprise Corporation as BC Place Ltd.'s company (BC0207097), with a 25 March 1980 registration,
  a 20 August 1987 BCEC name entry, a 1993 restoration and a 27 March 2023 dissolution-status entry.
  **12 November 2026:** the statute establishes the BC Place-to-BCEC rename with effect from
  31 March 1987. Audited accounts establish cessation and transfers of certain assets and
  liabilities on 30 September 1989, with the Province and PavCo as recipients. PavCo was a separate
  corporation, incorporated 3 May 1984; a later amalgamation formed the present corporation on
  1 April 2008. BCEC's legal dissolution took effect on 13 March 2023 under the commencement order;
  the later registry entry remains separately dated. The false BCEC-to-PavCo continuation is
  removed. Open: the reasons for the legal/registry date differences and the remaining identities
  in the exemption and reporting lists. See the [history source register](audits/evidence-reconciliation-2026-11-12/history-sources.json).
  **27 December 2026:** the 2026 exemption list is not in the Library.
- [ ] **E7 (P2) Primary sources for the 22 bodies that rest on Wikipedia.** One body, one enabling Act
  and its commencement (or its incorporation), each. Round 4 found the BC Games Society's registry
  line (registered 26 June 1987, with its names) and Creative BC's (the Film Development Society of
  1987, renamed 25 February 2013). Open for them: what ran the Games from 1977 (a 1977-78 order or
  Estimates vote), and the 2013 merger instrument.
  **27 December 2026:** 11 remain: the Liquor Distribution Branch, BC Games Society, BC Film Commission, Columbia
  Basin Trust, BC Arts Council, Tourism BC, Partnerships BC, BC Transmission Corporation, Royal BC Museum,
  Community Living BC and Creative BC. Some of them have a start with a primary source of its own.
- [ ] **E8 (P3) Day-level starts for the 58 bodies dated to a year.** Round 4 dated the UTA, MTOC, BC
  Transit, BC Steamship and BC Hydro. **12 November 2026:** PavCo's former corporation is now dated
  to 3 May 1984 from its service plan, reducing the earlier count of 59 by one. For each remaining
  body, recover the enabling Act's commencement order or the incorporation day.
  **27 December 2026:** 52 remain, from 69 (the register had grown). Now dated to the day: the Civil Service
  Commission (1 July 1918, when its Act came into force, not 1917), BCUC (11 September 1980), the Open
  Learning Agency (1 April 1988), Columbia Power (18 April 1994), the 1997 Human Rights Commission, the
  1974 Human Rights Commission (1 January 1974), BC Safety Authority (8 May 2003, incorporated), the
  Transportation Investment Corporation (25 June 2008), both northern and island trusts, InBC
  (17 September 2020), Expo 86, W.L.C. Developments and others.
  Partnerships BC (May 2002) and the Science Council (June 1978) are now dated to a month.
- [ ] **E9 (P2) Open questions in `history/bodies.json`.** Settled by Round 4: BC Transit's start (the
  1982 rename), MTOC's operational end (1 June 1985), BC Hydro (30 March 1962). Open: when the Liquor
  Administration Branch began to be called the Liquor Distribution Branch, 1973-1976 (the Public
  Accounts and Estimates of 1973/74-1975/76, under the Attorney General's and then Consumer
  Services' votes; **29 November 2026:** its companion, the Liquor Control and Licensing Branch, is
  now dated by statute to 31 December 1976, OIC 3490/1976); MTOC's legal end (the table of repealed statutes for its Act);
  Legal Aid BC's operating name. **29 November 2026, settled:** OGC's
  rename (assent 24 Nov. 2022, in force 17 Feb. 2023); the PCC's dissolution (25 March 2014); Pacific
  Carbon Trust (dissolved 13 Nov. 2014); Land and Water BC (dissolved 31 March 2006; its registry page
  header says 30 March, so its corporate history would confirm it). **27 December 2026:** Expo 86
  Corporation runs from 12 February 1981, when its Act came into force, to 30 June 1987, the day the order of
  9 October 1987 gives. The Merit Commissioner's sections were repealed on 30 June 2026. Ocean Falls
  Corporation was dissolved effective 1 April 1986 by the accounts. The Liquor Distribution Branch's
  first name, MTOC's legal end and Legal Aid BC's operating name are not in the Library.
- [ ] **E10 (P3) Bodies left out for want of a date.** The BC Harbours Board is drawn from 1968 to its
  30 May 1985 dissolution: wanted, the Harbour Board Act's commencement (BC Archives says 1967).
  Still out: the BC Housing Corporation, **Dunhill Development Corporation** (wound up 1 February 1989;
  whether the 1976 company of that name is the same), BC Film + Media, BC Council for International Education. **29 November 2026:** the
  Southern Interior Development Initiative Trust is drawn from 27 Feb. 2006, outside government (its
  Act, s. 5(3): not an agent of the government); FII, FESBC, BCFMA and BCIB (already drawn as current
  bodies) have their incorporation days. Open: whether the Northern Development Initiative Trust and
  Island Coastal Economic Trust Acts say the same as SIDIT's, since both are drawn as agencies.
  **27 December 2026:** the Harbours Board's own accounts give 1968, and its assets passed on 31 October 1983 (OIC
  1703/1983). The **Land Settlement Board** (1917), **Law Reform Commission** (1969) and **Alcohol and Drug
  Commission** (seen December 1975) are now drawn, each to its last sighting: 1921, 1982 and 1975. Their
  ends are not in the Library. The Environmental Assessment Office's origin is put in winter 1994-95, and
  its Act was proclaimed on 30 June 1995.
- [ ] **E11 (P3) Older Crown histories.** Vancouver Wharves: bought by BC Rail on or before 30 March
  1993; its 75% partnership interest approved for transfer on 30 December 2003. **27 December 2026:** the purchase, its
  buyer and the 1984 division are dated (E2). Open: the incorporations of BC Rail Ltd. and BCR Properties.
  Closed: **Forest Renewal BC's statutory end is 27 June 2002**, when B.C. Reg. 158/2002 was deposited
  (OIC 517/2002, approved 26 June; the Act's ss. 8 and 28): now events. The BC Forest Service
  timeline's 14 June is kept as that compilation reports it; an operational step that day would need
  its own source. **12 November 2026:** BC Rail's transaction closing is dated 14 July 2004 from
  contemporary releases and audited accounts; the TSB's retrospective 15 July date is retained as
  an attributed claim. A separate next-day operational handover has not been established. The
  operating business, statutory Crown corporation and public railway infrastructure remain distinct.

- [ ] **E12 (P2) Leads from the LLBC Crown corporation timelines.** *Evidence not recovered.*
  **29 November 2026:** the paper (`reviews/llbc-crown-timelines-2026-11-29/`) added 122 events, 6
  links, the two Crown corporations committees, the Western Canada Lottery Foundation, the LCB's
  commissioners, the LCLB's statutory start (31 Dec. 1976) and the Crown Corporations Secretariat's
  1992 start. Still open:
  - the Crown Corporation Reporting Act (S.B.C. 1977, c. 49): its assent and the day of its repeal
    (S.B.C. 1985, c. 11). **27 December 2026:** the House established the committee on 25 August 1977 and named
    its members on 21 October
  - when the Select Standing Committee on Crown Corporations was last appointed. **27 December 2026:** revived
    27 August 2001; terms of reference still being set on 27 November 2018 and 21 February 2019
  - **the Motor Vehicle Branch:** its start and its ministries (**29 Nov. 2026:** the merger's first
    phase was in place 18 Nov. 1996 and its second completed in December 1997, now events; what
    remained after is open)
  - **the Gaming Policy Secretariat, BC Gaming Commission and Gaming Audit and Investigation
    Office:** the days they were folded in (**29 Nov. 2026:** the restructuring was
    announced 14 Sept. 2001; GPEB is named by 20 Nov. 2001; specified Gaming Control Act provisions
    took effect 19 Aug. 2002; bingo was scheduled to pass to BCLC on 15 Jan. 2002. **27 December 2026:** starts:
    April 1998, 1 April 1987 (OIC 612/1987, by a later account) and November 1995. BCLC took over bingo
    within 2001/02)
  - **the Accenture agreement (2003):** its end (**29 Nov. 2026:** services passed on 1 April 2003 and
    came back on 1 May 2018; whether every contract ended then is open)
  - **Alcan's 1990 contract:** its parties and its end
  - when B.C. Hydro International was formed (dormant in 2025). **29 Nov. 2026, settled:** Powerex
    was incorporated 13 Dec. 1988 and operating from 1 April 1989; Catamaran Ferries was incorporated
    in March 1996 and dissolved 1 April 2006. **27 December 2026:** B.C. Hydro International existed by the 1988/89
    accounts

  *Where:* the Public Accounts, volume 1, 1979/80 to 1983/84, for the Reporting Act (one is h271767); the
  LLBC paper *Transit in BC* (h322238). **27 December 2026:** not in the Library: the Secretariat's annual reports,
  the committee's 1978-1983 reviews, and ICBC's 1996 and 1997 reports. *The Site C Dam* paper (h323136) has
  nothing on Alcan or Accenture.

## F. Branches and sub-agencies

- [ ] **F1 (P1) Sub-agency starts and sightings.** By November, 24 of 251 had neither (138 before the review's
  earlier branch batch was merged, 158 before Round 4): 10 marked gone and 14 others, listed in the
  review's `audit/branch-atlas-impact.json`. **12 November 2026:** 52 have an established start and
  175 are dated by a sighting; those sightings do not establish a start.
  Two specific ones: the IRR and EMCR divisions (the ministries' 2025/26 organisation charts or
  FOI-released transition binders on docs.openinfo.gov.bc.ca), and Safe Campuses BC (a Wayback
  Machine capture whose page title prints the name, with its date). *Editorial decision needed:* the
  Compliance and Enforcement Collaborative is an inter-agency working group, not its secretariat's
  ministry unit.
  **27 December 2026:** 12 of 284 have neither: Agriculture Insurance and Income Protection, Children and Youth
  with Support Needs, Foster Caregiving and Kinship Care, the Disaster Resilience Division, the Government
  Chief Risk Office, three Indigenous Relations divisions (government-to-government and community
  relations; policy, intergovernmental relations and legislation; programs and partnerships), Safe Campuses
  BC, Water Licensing and Rights, Planning in Partnership and Pacific Marine Leasing. New starts: the BC
  Gaming Commission, the Gaming Audit and Investigation Office, the Gaming Policy Secretariat, Duke Point
  Development and PharmaCare. 108 others are now seen earlier than before. Safe Campuses BC was searched
  for and not found; the support-needs and risk-office names gave leads only.
- [ ] **F2 (P1) Sub-agency parents over time.** **12 November 2026:** 2,956 of 3,073 past
  sub-agency-years place a body under today's parent by inference (2,950 of 3,047 at the earlier
  integration checkpoint). The 47 parent rows the earlier batch brought are observations on a
  day, not periods, and are drawn only in their year. *Where:* ministry annual reports' organisation
  charts for 2001, 2005, 2017, 2020, 2022 and 2024; the D1 schedules once integrated.
  **27 December 2026:** 3,342 of 3,899. 268 dated parents were added from the Public Accounts and Estimates of
  1978/79, 1981/82, 1984/85, 1986/87, 1988/89, 1990/91, 1991/92, 1993/94, 1996/97, 2000/01 and 2001/02 and
  the half-yearly lists of 2002 to 2023. They are observations, so the years between stay inferred.
  165 more rows name an older or wider unit (Rentalsman, Motor Carrier Branch, Provincial Archives) and
  need a source for the succession first (`INTEGRATION.md` lists examples). *Next:* the volumes not yet
  read, about 380 MB each (h88921, h88875, h88922, h88891, h88924, h88909, h271135, h271172, h271174,
  h271217, h271133, h271202, h271134), and the other half-yearly lists. The Library has no government
  telephone directories or organization charts by title.
- [ ] **F3 (P2) The sheriffs.** The statutory chain 1860-1920 is now events, and the 1974 Police Act
  is ruled out as the instrument that combined the nine offices. Open: that instrument and its day;
  the first appointment to each county office; the pre-1873 colonial line from 1857. *Where:* the
  Attorney General's 1974/75 annual report; the 1977 Task Force on Sheriff Services (Hodgson) and
  Sheriff Services Program Inventory (Dogherty), at BC Archives or the Legislative Library; the July
  sheriffs' rosters in the BC Gazette from 1890. **27 December 2026:** the 1974 change was an
  "administrative decision", not legislation, and the last sheriffs paid by fees became public servants in
  April 1973 (now an event), both second-hand. Neither the 1974/75 report nor the 1977 task force's is in
  the Library.
- [ ] **F4 (P2) Enforcement and lands branches.** BC Parks: the transfer took effect 1 April 1957.
  The COS was separated from Fish and Wildlife by April-May 1980 and is named in OIC 2085/1980.
  The 1957 implementing instrument is OIC 736/1957 (approved 29 March, effective 1 April 1957; now an
  event). Open: the 1980 separation
  directive (Ministry of Environment GR series at BC Archives; 1980 news releases); the 1905, 1961
  and 2002 COS instruments; the 1965 Park Act; the order renaming the Wildfire Management Branch (a plan's amendment log
  has the new name on 6 June 2015, between bulletins of 28 June and 2 July: an event, not the order); the
  Surveyor General's 2019 division. **27 December 2026:** in 1978/79 enforcement was still in the
  Fish and Wildlife vote, and by 1984/85 conservation officers sat in the ministry's central
  administration: consistent with 1980, but not a date. The directive and the ministry's 1976-1992 reports
  are not in the Library. *Next:* Public Accounts 1979/80 (h88922) and 1980/81 (h88891).
- [ ] **F4a (P2) Parks' ministries and names over time.** Drawn now from BC Archives' two
  authority records (`reviews/parks-lineage-2026-10-22`): the Parks Section of the Forest Branch from
  1939 (Department of Lands), Parks Division (May 1948), Parks and Recreation Division (1949, in Lands
  and Forests; the 1957 report and a Forest Service timeline say 1948), Provincial Parks Branch
  (1 April 1957, Recreation and Conservation), Parks and Outdoor Recreation Department and Division
  (1979), in Lands, Parks and Housing from 5 December 1978. Open, and drawn as gaps: its ministry
  1945-1949, 1975-1978 (the archives say unknown, not absent) and from 1986 (the Ministry of
  Environment and Parks, the Ministry of Parks, Environment, Lands and Parks and Water, Land and Air
  Protection are all plausible, none stated); its name from 1979 until "BC Parks" (seen 2015); whether
  the 1991 Parks Division is this division renamed; the receiving branch of the 2007 transfer of
  duties. *Where:* the Estimates' vote structure and ministry annual reports, 1980-2005; BC Archives'
  ministry hierarchy records once its search is back (it returned 503 on 22 October 2026).
  **29 November 2026 (research package):**
  - The Forest Service's own 1948 report has the separate division formed during 1948. It is kept
    beside the archives' 1949 as a conflict.
  - Parent and name sightings: 1948 and 1956 (Lands and Forests, by orders); 1976, 1977 and March 1978
    (Recreation and Conservation, by annual reports); April 1987 (Environment and Parks, by an
    organization chart). 1977 and 1987 are now placed.
  - "BC Parks" is printed as the division's parenthetical name in 1986/87.
  - The 1986, 1988 and April and November 1991 function transfers are events (OIC 1496/1986,
    1307/1988, 497/1991, 1374/1991).

  **27 December 2026:** its ministry is now stated for 1981, 1984, 1988, 1990, March 1992, 1993, 1995, 1996,
  1998, 2000 and 2001: Lands, Parks and Housing; Environment; Parks; Environment, Lands and Parks; Water, Land and Air
  Protection. The separate ministers for Crown Lands and for Parks ended on 15 April 1991 (an event).

  Still open: the ministry 1945-1947, and 1988-2005 as a period and not single years; and whether the 1991
  Parks Division is this division.
- [ ] **F5 (P2) Bodies that are gone, with a successor still drawn.** The Game Commission now ends
  1 April 1957, as the Fish and Game Branch. The Liquor Control and Licensing Branch's statutory start
  (31 December 1976) is known: wanted, the order or Act that renamed or ended it (the 2018 Cannabis
  Control and Licensing Act period). Settled since: the **Liquor and Cannabis Regulation Branch is the
  former Liquor Control and Licensing Branch, renamed by 5 July 2018** (the provincial bulletin; now on
  its record), and the **Industry Training Appeal Board continues as the Skilled Trades BC Appeal Board**
  from 1 December 2022 (Skilled Trades BC Act s. 42; OIC 650/2022), a continuation, not a new board.
  Settled 29 November 2026: **Emergency Management BC** was established within the public safety
  ministry in 2006 (year only: the Coroners Service's 2006 report and the ministry's 2006/07 report) as
  an umbrella over PEP, the Fire Commissioner and the Coroners Service, not PEP renamed; OIC 658/2022
  created the Ministry of Emergency Management and Climate Readiness on 7 December 2022, which EMBC's
  divisions and staff formed (`sub-emergency-management-bc`, a reorganization). Open: the LCLB's exact
  renaming day, EMBC's day in 2006, the Industry Training Appeal Board, BC Ambulance Service, the old
  Forest Service divisions, the 2002-03 core-review tribunals. **27 December 2026:** the Library gives no day for the
  LCLB's renaming: *Liquor Line* of Spring 2018 has the old name, a guide updated 28 September 2018 the new.
- [ ] **F6 (P3) Powertech's operating start.** Settled by decisions in Round 4: the Environmental
  Appeal Board was established on 1 January 1982 (OIC 2603/1981), and Powertech's company was
  incorporated on 29 September 1988 and named on 6 January 1989. Open: when it began operating (BC
  Hydro says both 1979 and 1989) and when BC Hydro acquired it. *Where:* BC Hydro's 1988/89 and
  1989/90 annual reports (subsidiaries note), and the order consenting to the subsidiary under the
  Hydro and Power Authority Act. **27 December 2026:** BC Hydro's 1997 report says it was formed in 1989 from
  the research and development unit, and it was a wholly owned subsidiary in the accounts to 31 March 1989.
  The first operating day and the acquisition day are still open; the 1988/89 and 1989/90 annual reports are
  not in the Library.

## G. Accountability, services and the people (model work, and the evidence it needs)

- [ ] **G1 (P1, our side) New line types.** Started: a subsidiary is now drawn as ownership ("Owned
  by"), and ownership is not a step on the path to the people (Powertech no longer answers to the
  people through BC Hydro). **28 November 2026:** the model now has relationships between bodies
  (`history/links-*.json`, `src/government/bodyLinks.js`; see `README.md`), drawn on their own lines
  and kept off the accountability path: voting control, non-voting shares, regulated by, contract or
  service, operates assets of, board appointed by, funded by. First uses: the coastal ferry
  structure and BCTC, BC Hydro, the BCUC and Powerex (2003–2010). Still needed: administered by,
  member of, inspects, oversees, and filling these in for the other bodies the review's crowns,
  branches and hospital-district evidence covers.
- [ ] **G1a (P2) BCTC's agreements and periods.** BCTC's links rest on its 2005 service plan and
  Powerex's 2004 note: operations from August 2003 and the Act's force in July 2003 are months, not
  days.
  **29 November 2026, settled:**
  - the Act's assent (29 May 2003) and force (25 July 2003, B.C. Reg. 306/2003; BC Hydro's plan says
    24 July)
  - operations from 1 August 2003
  - the five Key Agreements (dated as of 12 Nov. 2003, designated by OIC 1083/2003 on 20 Nov., ceased
    5 July 2010, now a link)
  - the 5 July 2010 transfer to BC Hydro, the body's end
  - Powerex seen as a customer in September 2009

  BCTC is still a dormant BC Hydro subsidiary (31 March 2025), so its legal end is open. **27 December 2026:** it was
  incorporated on 2 May 2003, before its Act's assent: its start, instead of the year.
- [ ] **G2 (P1) Scrutiny and remedy routes, body by body.** *Supplied, not integrated:* the review's
  handoff has the earlier scrutiny, remedy, Ombudsperson, Auditor General and FOIPPA datasets
  (`datasets/root/`); keep their dated coverage, and do not backfill present law into the past. FOIPPA's local-public-body classes are in
  force from 3 November 1994 (OIC 1356/1994), with health boards and councils joining on 13 July
  1995. Open: when each drawn body came under FOIPPA, the Ombudsperson and the Auditor General,
  matched to its legal identity. *Where:* the Ombudsperson Act schedule and its amending Acts in the
  BC Laws historical tables; FOIPPA Schedule 2 point-in-time versions, 1993-2026.
  **27 December 2026:** now events: the Ombudsman's jurisdiction over schools (1 November 1992), hospitals,
  universities and colleges (April 1993), professional bodies (October 1993) and local governments (15 June
  1995); the FOIPP Act proclaimed 4 October 1993 and extended to professional bodies on 6 November 1995. The
  Auditor General's lists of the bodies audited (1978, 1979, 1988/89, 1993, and a plan for 2004/05 to
  2006/07) show coverage on those dates, not when it began; they stay in the findings until the data has a
  place for them. *To re-read:* the commencement clause of OIC 1356/1994, since the Commissioner says
  2 November 1994. The office's two starts (operating 1 July 1979, opened 1 October 1979) are both kept.
- [ ] **G3 (P2) Who appoints each board.** Now known for the Medical Services Commission (1967), the
  UTA (1978), MTOC (1980) and BC Hydro (1964). *Where:* each other body's enabling Act, its board
  section, point in time. **27 December 2026:** the Workers' Compensation Board's governors
  (Lieutenant Governor in Council, 3 June 1991) and the Provincial Apprenticeship Board (the minister,
  1980) are events. The findings also have BC Housing, PRHC, the BC Games Society, the First Peoples'
  council and the Employment Standards Tribunal, for a link type that holds appointments.
- [ ] **G4 (P2) Who each body serves.** The population a body serves, from service plans and annual
  reports.
- [ ] **G5 (P2) The franchise in detail.** The 1988 changes are dated (SBC 1988 c. 2, in force
  28 March 1988: probation and parole, residence, age on polling day). Open: the colonial
  qualifications (the voting Acts and Ordinances, 1859-1871; the 1872 amendment is known to be proclaimed on
  26 October 1872, and the 1939 Provincial Elections Act in force on 1 April 1940), the 2003 repeal of the prisoner
  disqualification, and the exclusions before 1949 year by year. Needs a franchise data file (below).
  **27 December 2026:** now events: Vancouver Island's registration and franchise Acts (7 October and 3 November
  1859) and their repeal (27 March 1871); the united colony's qualifications of 9 August 1870 and the
  three-month residence of 13 October 1870; the prisoners' disqualification removed by S.B.C. 2003, c. 37
  (assent 29 May 2003). The 1872 exclusions stand: the Electoral History's table says 1874, but the Act and
  Journals of 1872 are primary. Open: the property thresholds of the 1871 Qualification Act (Revised Laws
  1871, no. 156), which the Library does not have.
- [ ] **G6 (P3, our side) Ministers as their own points**, so a path runs through the minister.
- [ ] **G7 (P3) First Nations governments and treaties.** Modern-treaty governments (Nisga'a 2000,
  Tsawwassen 2009, Maa-nulth 2011 and later), as governments in their own right. Round 4 found one
  treaty membership in a regional hospital district (Alberni-Clayoquot, 1 April 2012). The First
  Nations view now records the eight modern-treaty governments and their effective dates; the Government
  view still leaves them out.

## H. The Legislature, the early province, scale and marks (carried over)

- [ ] **H1 (P2) MLAs, ridings and by-elections** (*supplied, not integrated:* the review's earlier
  election and session tables, with identity and date checks still to do; recovering a file does not
  approve a roster) for every Parliament before the 43rd, reconciled
  person by person; party at election apart from later caucus changes. **12 November 2026:** the
  separate [2026 final-count register](atlas/election-2026-final-count.json) now records Elections
  BC's 9 November declaration of 93 elected candidates, with two judicial-recount flags. It does
  not establish sworn membership, current caucus, the Speaker or a new cabinet. The older
  officeholder snapshot keeps its own review date; the historical roster work remains open. **27 December 2026:** the
  Electoral History (1871-1986) counts 176 by-elections, but its own breakdown does not add up: count the
  entries, do not cite the total.
- [ ] **H2 (P3) Sessions and committees** (the Assembly's Journals); 140 older session ends need the
  original Journals before they are called prorogations. **27 December 2026:** the Library has no Journals by title,
  and its Hansard starts in 1992. Committees were not searched.
- [ ] **H3 (P3) Before 1905:** the agencies of the Provincial Secretary and of Lands and Works, from the
  Sessional Papers (UBC Open Collections), with the statute or order creating each office. The
  Provincial Museum is now dated (opened 2 December 1886, moved May 1889). **27 December 2026:** the Legislative
  Library was established by an Act of 11 April 1894 (now an event). No founding orders for Lands and Works
  offices turned up in a short search.
- [ ] **H4 (P3) Staffing and spending before 2000/01** from earlier Public Accounts, budget and actual
  kept apart. Round 3 extracted 82 departmental actuals (1958-1970), the 1889 asylum estimates and
  headcounts 1889-1980, which mix measures; they need a historical scale file with explicit measures
  (in `reviews/round-4-2026-10-21/health/prior/`). **27 December 2026:** the Civil Service Commission's yearly
  totals, 1933/34 to 1963, with department tables for 1948 and 1963, are in the findings for that file; the
  1968 and 1970 totals use a wider measure and must not be joined to them. Three totals are events. Public
  Accounts from 1874/75 are in the Library (from h88883), unread.
- [ ] **H5 (P3) Education families:** the Gazette deposit of Reg. 14/88 and the executed 2005 transfer
  agreement (Open Learning Agency to Thompson Rivers University). **27 December 2026:** the transfer is dated
  1 April 2005 by the Agency's audited statements (the ministry's letter had said 31 March), and its other
  divisions left in May and August 2004: all events. The executed agreement and the Regulation's deposit are
  not in the Library; an unopened search result points to B.C. Reg. 168/88, deposited 19 April 1988.
- [ ] **H6 (P3) Logos:** masters, first-use dates and permission for the ICBC, BCLC, BC Ferries, BC
  Transit and WorkSafeBC marks; WorkSafeBC's 1968 design and BC Transit's flag lockups.
  **12 November 2026:** prose referring to events in a particular year no longer dates an otherwise
  undated specimen. Two BC Housing records mentioning April 2019 are now undated. Narrative-only
  report dates need reviewed `specimenDate` metadata; a specimen date still does not establish
  adoption. BC Cancer's 2017 year and 15 November announcement are explicitly reconciled for that
  event, preserving both original assertions and their precision.

## Not research: fixes on our side

Done after the integration review: a body's end is now **known**, **untraced** or **known to have
occurred on a day not found**, read the same way by the diagram, search, navigation, the timeline and
the panel (`lifespanOf`); an untraced body is drawn only as far as a source shows it standing. An
operational end is kept apart from a legal one (MTOC). The **local-body register** is built
(`history/local-hospital-districts.json`, 68 districts, by `reviews/round-4-2026-10-21/local_register.py`)
and shown on a layer of its own, searchable, with its governance from each instrument and events
indexed to it. Events keep every body they name. Sub-agency ends are typed by what they were. The
1978 ministry's old id still opens it.

**12 November 2026:** the [record-link audit](audits/evidence-reconciliation-2026-11-12/link-check.json)
separates organization links, event links and legal references. Its current 970 materialized events
have no malformed links; it still reports the unmatched 2007 Emergency Management B.C. reference
and the unretrieved PRHC source. The [event import ledger](audit/events-import.json) separately
retains 26 unresolved/unmapped inputs. Existing salary observations now connect to BC Rail,
BC Family Maintenance Agency and JIBC without changing their source scope. Shared gallery shelves
now link their own organization's designs; the BC Cancer Foundation retains its separate ownership.
These corrections do not fill the remaining source and model gaps below.

What is left on our side:

- **Local electorates.** A local body's line to the people runs through its own electors (a hospital
  improvement district's landowners), which the atlas does not draw yet.
- **Field-level provenance** for every date, not only a body's start (done for BC Hydro).
- **A year-end snapshot and a sighting earlier that year.** The panel says "shown standing during the
  year, not at its end"; the diagram still draws the body that year.
- **Entity kinds for sub-agencies.** Trans Care BC and four PHSA service nodes are services; Safe
  Campuses BC and Connectivity in B.C. are web resources; Let's Go BC is a brand.
- **A franchise data file**, so the 1988 dates and the earlier exclusions are data, not code.
- Two Administrators of the Government dated only to the month (Macdonald, 1915 and 1917) are
  dropped by the Lieutenant Governor build.
- Staffing rows for "Officers of the Legislature" and "Other Appropriations" (35 each) and three
  one-off ministry spellings are not matched.
- Some division events have no subject id and are skipped.
