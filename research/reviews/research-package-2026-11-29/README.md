# Research package of 29 November 2026: integration

**Source.** A research handoff supplied by the user on 29 November 2026 (`package/`, kept as
delivered: report, 111 evidence records, backlog triage, manifest). It reviewed the 62 WANTED.md items
of that day and found evidence for 22. Each record names one public source, a locator, what its date
means and its limits. The package changed nothing in the repository; this integration did.

`convert.py` writes everything below. Run it from the repository root **after** the Round 4 and LLBC
converters, because it patches files they write:

```
python3 -I research/reviews/round-4-2026-10-21/convert.py        # only if re-running Round 4
python3 -I research/reviews/llbc-crown-timelines-2026-11-29/convert.py
python3 -I research/reviews/research-package-2026-11-29/convert.py
npm run build:government && npm run build:budget && npm run build:collecting
```

It is idempotent.

## Re-read

Seventeen records were checked against their sources again before any held date moved (`re_read_on`
in the events file). Every one said what the record says:
- the Corporate Registry notices for Pacific Carbon Trust, Land and Water BC and Catamaran Ferries
- the commencement regulations for the PCC Dissolution Act, the SIDIT Act and the BCER rename
- the Expo 86 Act's consolidation note
- BC Hydro's 2004/05 service plan (BCTC's 1 August 2003 start, Accenture's 1 April 2003 takeover)
- BC Hydro's 2024/25 report (Powerex's incorporation and operating start; BCTC and BC Hydro
  International among the dormant subsidiaries)
- the 1999 and 2000 releases (the MVB merger phases, CFI's March 1996 incorporation)
- the 2001 gaming release

One thing the re-reading added: BC Hydro's service plan says the Transmission Corporation Act "came
into effect on July 24, 2003", against the bulletin's 25 July (conflict 1).

## What it changed

| Where | What |
|---|---|
| `atlas/events-research-package-2026-11-29.json` | 65 events, one per record, each citing that record's source and keeping its limits as notes. Also 10 corroborations of held events (not repeated), 6 conflicts and 9 leads |
| `history/links-research-package-2026-11-29.json` | BC Hydro's five Key Agreements with BCTC (12 Nov. 2003 to 5 July 2010). Fraser Health's 85% and PHSA's 15% of the Abbotsford hospital company (from 6 May 2008) |
| `history/bodies-research-package-2026-11-29.json` | Day-level starts for four current Crown bodies: FII (31 Mar. 2003), FESBC (16 Feb. 2016), BCFMA (17 June 2019), BCIB (16 July 2018). The **Southern Interior Development Initiative Trust** from 27 Feb. 2006, drawn outside government because its Act says it is not an agent of the government |
| `history/bodies.json` | See the list below |
| `history/bodies-public-accounts-2026-11-27.json` | The Forensic Psychiatric Services Commission starts in 1974, not November 1998 |
| `history/bodies-round4.json` | Later sightings of five rural health boards (WANTED A1) |
| `history/links-2026-11-28.json` | See the list below |
| `history/sub-agencies-researched.json` | See the list below |
| `history/links-llbc-crown-timelines-2026-11-29.json` (via the LLBC converter) | Accenture's service runs from 1 April 2003 and is last seen 2018 |
| `legislation/instrument-decisions.json` | Catamaran Ferries' registry dissolution is read as under the Business Corporations Act |

Changes in `history/bodies.json`:
- **BCTC** ends 5 July 2010, when the Clean Energy Act moved its shares, staff and property to BC
  Hydro. Its end meaning says the company survives as a dormant subsidiary.
- **PCC** ends 25 March 2014.
- **Pacific Carbon Trust** ends 13 November 2014 (was 2013).
- **Land and Water BC** ends 31 March 2006 (was 2005).
- **Expo 86** ends in 1987 (was 1986).
- **EHSC's** start meaning now gives the 1974 statute and appointments.
- The gap notes are updated.

Changes in `history/links-2026-11-28.json`:
- The Province's preferred shares are drawn from their issue on 2 April 2003, not only when seen.
- The terminal leases run from 1 April 2003 for 60 years, drawn to the 2004 prospectus.
- BCTC operates BC Hydro's transmission from 1 August 2003 to 5 July 2010.
- Powerex is also seen as a BCTC customer in September 2009.

Changes in `history/sub-agencies-researched.json`:
- **Powerex** is incorporated 13 Dec. 1988.
- **Catamaran Ferries** runs from March 1996 to its dissolution on 1 April 2006.
- **GPEB** is first seen 20 Nov. 2001.
- **Perinatal Services BC** is created in 2010.
- **BC Parks** gains seven name and six parent sightings for 1948-1987, as printed. Its 1977 and 1987
  parents are now placed.
- The **Conservation Officer Service** gains its April 1987 parent.

The model gained one link type, `holds_minority_shares` ("Holds a minority of the shares of"), drawn
as a stake.

## Rules followed

- **One record, one event.** The event cites the record's own source and locator, not the package.
  The package record is named in `evidence.package_record`.
- **Date meanings kept apart.**
  - Assent, an order's approval, commencement and an operating start are separate events (BCTC,
    FPSC, EHSC, MSC).
  - Planned or scheduled steps are titled as such and dated by their own day: the bingo transfer,
    PCT's staff, LWBC's ministries.
  - A registry row's date is kept over a notice page's header.
- **Ends.**
  - A company that lingers dormant is drawn to its operational end, with the legal status said
    (BCTC).
  - A company dissolved soon after its functions went is drawn to its registered dissolution
    (PCT, LWBC).
- **Act administration is not a ministry period.** The 1972 and 1974 assignments of the Medical
  Services, EHS and FPSC Acts are events naming the department, not `responsible` rows.
- **Sightings stay sightings.** The rural boards' 1995-96 orders are attestations, not continuations.
  Parks' names and parents are observations. The 1987 "BC Parks" is a name sighting, not a rename.

## Conflicts recorded

1. **Transmission Corporation Act:** in force 25 July 2003 (regulation bulletin) against 24 July
   (BC Hydro's 2004/05 service plan). The bulletin is kept.
2. **Expo 86's dissolution:** OIC 1989/1987, approved 9 October 1987, against 30 June 1987 (the
   agreement's effective date, and the Auditor General). The two are marked as competing claims, and
   the end is drawn at year precision.
3. **Parks:** the Forest Service's own 1948 report against the archives' 1949 for the Parks and
   Recreation Division. Both are kept; the held period is not moved.
4. **Expo 86's start:** BC Archives' 1979 against the Act's proclamation on 12 February 1981. Kept
   until traced; 1979 may be Transpo 86.
5. **EHSC's Act:** the held event `atlas:ehsc-created-1974` calls it the "Health Emergency Act". The
   statute is the Emergency Health Services Act, SBC 1974, c. 30.
6. **FPSC:** its own statements say OIC 1424/1998 established it. The 1974 Act and orders show
   otherwise, so the 1974 start is used.

## Not integrated, and why

- **British Columbia Hydro International:** dormant in 2025, but its formation is not traced (a lead).
- **Four branches on the April 1987 chart:** Wildlife, Recreational Fisheries, Waste Management and
  Water Management are not matched to an atlas identity.
- **Martin Crilly as Ferries Commissioner:** an appointment event only. His term's end is not traced,
  so he is not an office holder.
- **Registry and dissolution questions:** PRHC's acquisition (a research-status row), M432/1996 (A2)
  and M96/1997's ambiguous day (A4) are notes in WANTED.md, with no change to the data.
- **The package's 551 unplaced body-years and 657 order clauses** were not re-measured. The build's
  own counts are in `research/audit/`.
