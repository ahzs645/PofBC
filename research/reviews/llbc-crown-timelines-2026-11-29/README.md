# LLBC Crown corporation timelines (2008): integration

**Source.** Legislative Library of British Columbia, *Timelines of Major B.C. Crown Corporations*,
Background Paper 2007:01 by Emily Yearwood-Lee (April 2007, updated May 2008), 30 pp.
Item: <https://digitalcollections.llbc.leg.bc.ca/handle/123456789/323848> (found through the
Library's DSpace API by its author facet). The copy read was supplied by the user and is not
committed. Printed page = PDF page − 1.

It gives timelines for BC Rail, BC Hydro, BC Ferries, ICBC, the Liquor Distribution Branch, BCLC and
Crown corporation governance (pp. 3–16), then the sources for each entry (pp. 17–29). It is a
secondary compilation, so it is integrated the way the BC Forest Service timeline was
(`atlas/events-bcfs-timeline.json`).

`convert.py` writes everything below. Run it from the repository root, then `npm run build:government`.
It is idempotent.

## What it added

| Where | What |
|---|---|
| `atlas/events-llbc-crown-timelines-2008.json` | 122 events: 120 from the paper and 2 read in primary sources. Also 5 recorded conflicts, 13 held events the paper corroborates (not repeated), and 7 leads |
| `history/links-llbc-crown-timelines-2026-11-29.json` | 6 links: BCUC regulates BC Hydro (from 11 Sept. 1980) and ICBC's basic insurance (from 12 Aug. 2003); BC Railway Company leases the railway to CN (from 14 July 2004); BC Hydro buys service from Accenture (2003); Alcan's contract with BC Hydro (1995); the Province is a member of the Western Canada Lottery Foundation (1974 to 1 April 1985) |
| `history/bodies-llbc-crown-timelines-2026-11-29.json` | The Select Standing Committee on Crown Corporations twice: the statutory committee of 1977–1985 and the one appointed from 2001 (last seen 2007). Also the Western Canada Lottery Foundation, drawn outside government while B.C. was a member |
| `history/holders.json` | The Liquor Control Board's sole commissioners: W.F. Kennedy (1932–1951) and Donald McGugan (1951–1969) |
| `history/sub-agencies-researched.json` | **Crown Agencies Secretariat**: established 1992 as the Crown Corporations Secretariat, renamed by December 2001, seen under Finance and Corporate Relations in 1993. **Liquor Control and Licensing Branch** (now LCRB): established 31 Dec. 1976 by s. 2(1) of the 1975 Act on its commencement, and named so until 2018. **Powerex**: a 1995 sighting as Hydro's subsidiary. Five gone bodies, each seen once: Gaming Policy Secretariat, BC Gaming Commission, Gaming Audit and Investigation Office (2001), Motor Vehicle Branch (1996), Catamaran Ferries International (2000) |
| `history/bodies.json` | The Western Canada Lottery Foundation removed from the "not included" gap note |

## How the model was extended

- **Committees of the Legislature** are a new body kind, `committee`. They are drawn in the
  Legislative sector on the oversight ring, beside the officers, with the Assembly's *appoints* line.
  The glyph is a diamond with a bar (Legend: "Committees of the Legislature").
- **Membership** is a new link type, `member_of`, drawn as *Member of*. It covers a body the Province
  belongs to with others but does not own.
- **Inquiries and operations** have their own event types in `src/government/events.js`:
  - royal commissions, legislative inquiries, Auditor General reports, policy reviews and regulatory
    hearings (kind `inquiry`)
  - strikes, incidents, rates, workforce, fleet and infrastructure (kind `operations`)
  - asset sales, contracts and membership (kind `relationship`)

  "Royal commission" used to fall through to the *people* kind because it contains "commission".
- **A historical body's head** is now looked up in `holders.json` by its id, as current bodies' heads
  already were.
- **A body outside government** (the outside lane) no longer inherits a ministry through the body its
  services passed to. Without this, the Lottery Foundation was being drawn under Finance through BCLC.

## Rules followed

- **Precision.** Dates keep the precision of the paper's own text ("In August", "on June 15").
- **News dates.** A credited newspaper's date is the day it reported, so it stays in the locator,
  not in the date. The exception is when the credited item is the announcement itself (a body's own
  news release, or a Hansard sitting for a motion); then it dates the announcement.
- **Repeats.** An entry the atlas already held on the same subject, kind and date is not repeated. It
  is listed under `corroborates`. A paper event that shares a held event's subject, kind and year is
  kept only if it adds something, and it names that held event in `related_event_ids`:
  - a finer date: first sailings on 15 June 1960; PlayNow in October 2004
  - one side of a disagreement: table games in 1998 against the held slots-and-tables event

  `atlas.test.js` checks this.
- **Primary sources.** Two claims were read in primary sources and cite them instead of the paper:
  - OIC 3490/1976 and the 1975 Liquor Control and Licensing Act, s. 2(1), for the branch's
    statutory start
  - BCUC's decision of 12 Nov. 2003, s. 1.3, for the 12 Aug. 2003 commencement of BCUC's regulation
    of ICBC (OIC 0805/2003)

## Conflicts recorded, not resolved by moving held dates

1. **BCLC:** slot machines in 1997 (policy of 13 March 1997) against the held 1998 event for slots
   and table games together. Both are kept. They are not marked as competing claims, because that
   would mean editing the held event, and both may be true.
2. **BC Rail:** the May 2003 request for expressions of interest (release of 15 May) against the
   Premier's announcement held on 13 May. Kept as possibly separate steps.
3. **Liquor:** the paper's 1975 split into two branches. 1975 is the Acts' assent. Both branches
   were established on 31 Dec. 1976. The LDB keeps its 1973 start.
4. **BC Hydro:** the paper's "1962 merger" simplifies the 1962 Act, the 1963 ruling and the 1964
   reconstitution, which are all held.
5. **ICBC:** the paper calls it the "Insurance Non-Discrimination Act". The credited chapter is the
   *Automobile* Insurance Non-Discrimination Act.

The paper's "British Columbia Ferry Commission" is the atlas's own `sub-bc-ferry-commission`. No
conflict there.

## Left open

See the file's `leads`, and WANTED.md E12. The main open items:
- the Crown Corporation Reporting Act's assent, and the day it was repealed
- when the Motor Vehicle Branch's functions passed to ICBC
- the starts and ends of the three gaming agencies, and GPEB's own start
- the Accenture and Alcan agreements' terms and ends
- two related LLBC papers: *Transit in BC* (2007) and *The Site C Dam* (2008)
