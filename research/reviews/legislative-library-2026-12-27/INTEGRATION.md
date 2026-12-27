# What the Legislative Library findings changed, and what they left

`convert.py` reads `findings/*.json` and applies the decisions in `README.md`. Run it from the
repository root, after the Round 4, LLBC and 29 November converters: they rewrite
`bodies-round4.json` and `bodies-health-lineage.json`, which this one amends.

```sh
python3 -I research/reviews/legislative-library-2026-12-27/convert.py
npm run build:government
```

Running it twice changes nothing. A held value is corrected only while it still holds the old value
or already holds the new one. The salary and logo findings are not used here.

## Added

| File | Holds |
|---|---|
| `history/bodies-legislative-library-2026-12-27.json` | 3 bodies: Land Settlement Board, Law Reform Commission, Alcohol and Drug Commission. No end was found for any, so each is drawn to its last sighting |
| `history/responsible-legislative-library-2026-12-27.json` | 6 periods and 127 dated observations for 31 bodies |
| `atlas/events-legislative-library-2026-12-27.json` | 85 events, and the Nisga'a Valley Health Board conflict (A10) |
| `history/sub-agencies-researched.json` | 268 dated parents, 108 earlier first sightings, 5 starts |

The Land Title and Survey Authority is a related body, not a drawn one, so its dates (E5) are on its own
record in `src/government/relatedBodies.js`. The 1976 PRHC report that the November review could not
retrieve is now cited on its event in `atlas/events-prhc-2026-11-12.json` (E3).

60 held values were corrected. The converter prints each one when it changes it, and each corrected
record cites its new source.

## A ministry seen on one date

A report addressed to a minister shows who answered for a body when it was signed, not for how long.
A `responsible-*.json` row can now say that, as a sub-agency's `parents` row already could:
`coverage: "observation_only"` with `observed_on`. It is drawn in that year only, never carried to the
next, and gives way to a stated period. The Civil Service Commission's 27 yearly reports to the
Provincial Secretary, 1947 to 1973, are held as 27 observations: no source states the run as a period.

A fiscal year is held as its first year ("2001/2002" as 2001), because that December falls inside it.
The locator gives the fiscal year. Votes that moved during the year are left out, apart from a transfer
the volume itself describes.

## Deductions and conflicts

- **Seven rural health boards (A1)** end on 28 February 1999, stated on each record as a deduction.
  West Kootenay-Boundary also has a separate operational end in 1996. The other six have no sourced
  day on which they stopped working, so the diagram now draws all seven until 1998, in 1997 and 1998 beside
  the 52 bodies that replaced them.
  They stay drawn in 1997 and 1998 beside the bodies that replaced them (confirmed by the site's owner on
  27 December 2026): the legal end is the only one sourced for six of them, and each record's note says so.
- **W.L.C. Developments' rename:** 1 June 1998 from the company's own statements; BC Archives gives
  27 March 1998.
- **InBC's rename:** 17 September 2020; page 7 of the same report implies the 16th.
- **BC Pension Corporation:** 1 March 2000 from the order; its own statements say 1 April 2000.
- **BC Innovation Council:** its start stays 2004, when the name came into use. The law changed in 2006.
- **BC Harbours Board:** 1968 from its own accounts; BC Archives gives 1967.
- **Expo 86 Corporation:** 12 February 1981, when its Act came into force. BC Archives' 1979 has no
  instrument behind it.
- **BC Rail Ltd.'s purchase of the railway:** 19 June 1984 by its audited statements; the Environmental
  Appeal Board's later account gives 12 June.
- **Vancouver Wharves' price** is stated two ways, both on the event.
- **Royal BC Museum:** the October 1976 paper puts it under the Provincial Secretary, against a held
  period under Recreation and Conservation to December 1977. Settled from the public accounts: vote 242 of
  Recreation and Conservation for all of 1975/76, then vote 170 of the Provincial Secretary for all of
  1976/77. The change is drawn on 1 April 1976, the start of that fiscal year, as an assumption: the day of
  the move has not been found. OIC 3159/1977, the order behind the held December 1977, is dated 13 October 1977.
- **Ombudsman:** operating from 1 July 1979 (the 1994 report) and opened 1 October 1979 are both kept.

## Left out

- **165 parent rows for units that are not shown to be today's sub-agency** (F2). They name an older or
  wider unit, or only describe a function. Examples: Provincial Archives and Archives and Records
  Service, Rentalsman, Motor Carrier Branch, Superintendent of Motor Vehicles, Government Agents,
  Provincial Emergency Program (for Emergency Management BC), Heritage Conservation Branch, Protection
  Branch, Safety Engineering, Police Services, Assessment Appeal Board, Courts of Revision, Mineral
  Titles Branch, Mediation and Arbitration Board, Student Financial Assistance. Each needs a source
  saying it became the body drawn.
- **Lists that name something else:** the half-yearly lists name the Public Sector Employers' *Council*,
  not its secretariat, and a deputy minister for emergency management, not Emergency Management BC.
- **242 deputy-minister listings (D4).** They show who held a post on a date, not an appointment or an
  end, and there is no model for them yet. They stay in `findings/branches.json`.
- **Yearly staffing and department tables (H4) and the Auditor General's body lists (G2)** stay in
  `findings/legislature.json`; only dated summaries are events.
- **Money that is not accountability:** the Coal and Petroleum Control Board's costs in the Department
  of Finance vote, and the First Peoples' council's funding by Aboriginal Affairs, 1992/93 to 1994/95.
- **BC Housing, 1985:** the report is signed by the 1986 minister.
- **BC Place Ltd., May 1987, and BC Enterprise Corporation, August 1990:** both fall after the end of
  the record they would go on.
- **The by-election total (H1):** the source's own breakdown does not add up.
- **Franchise exclusions from 1874:** the 1872 Act and Journals support the held 1872.
- **FOIPPA local bodies from 2 November 1994:** 3 November is kept until OIC 1356/1994 is read again.
- **GPEB "established in 2002":** it is already named by 20 November 2001.
- **BCCDC's 1998 logo** is for the gallery, not the history.
