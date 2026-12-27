# Research: how to add to the history

Everything the government atlas knows about the past comes from the files in this folder. The app
never reads them directly: three build scripts compile them into `src/government/historyData.js`,
`eventsData.js` and `atlasData.js`, which are committed. So adding to the history is always the same
three steps: **add sourced records here → rebuild → run the tests.**

What is still missing, and in what order to look for it, is in [`WANTED.md`](WANTED.md). The
sub-agency work is split into batches that can each be handed to one researcher or AI assistant, with
a self-contained guide: [`queue/README.md`](queue/README.md).

## The rules every record follows

These come from the atlas research package (`package/MODEL_NOTES.md`) and are checked by
`src/government/atlas.test.js`.

1. **One claim, one source.** Every date, name, parent and holder carries the URL it came from and,
   where you can, a locator (page, paragraph, clause, OIC number). Wikipedia is a lead, never the
   only source.
2. **Keep the precision the source gives.** A year stays `"1957"`, a month `"1957-03"`, a day
   `"1957-03-28"`. Never pad a year to 1 January.
3. **Unknown is not absent.** Leave a value `null` rather than guess, and say why in `note`. An
   undated body is hidden before today unless the viewer asks for undated bodies; it is not shown as
   never having existed.
4. **Say what a date dates.** An Act's Royal Assent, its coming into force, a body's legal
   establishment, its opening to the public and the first time its name appears are different
   events. Record each as its own event; choose one as the start only if a source calls it that.
5. **Stated, not inferred.** Record that a body was part of, or answered to, a ministry only where a
   source says so for that period. Funding, board appointments or a report tabled by a minister are
   other relations (`funded_by`, `appointed_by`, `reports_tabled_by`) and are not drawn as lines.
   Since 28 November 2026 these, with control, shareholdings, regulation and contracts between
   bodies, go in `history/links-*.json` (below): drawn on lines of their own (WANTED.md G1), never
   as accountability.
6. **A period is not an observation.** If a source shows a name or parent on one date only, record
   it with `"coverage": "observation_only"` and `observed_on`; the atlas uses it for that year alone.
7. **An end is exclusive.** `ended` is the day the successor began: the body stood until then, not
   through it.

## What each file holds

| File | Holds | Compiled by |
|---|---|---|
| `history/ministers-<era>.json` | Every cabinet appointment: `{portfolio, holder, from, to, premier, acting, party, source}` | `build:government-history` |
| `history/bodies.json` | Crown corporations and agencies since 1871: `{id, name, kind, established, ended, becameId, predecessorIds, responsible: [{ministry, from, to}], description, source}` | `build:government-history` |
| `history/bodies-*.json` | Further bodies in the same shape, one file per research round. Optional fields: `names: [{name, from, to, source, locator}]` for the names an order gave a body, period by period (drawn under the name of the year); `firstSeen: {date, source, locator}` for a body whose start is unknown (drawn from that day and marked as seen, not started), and `serviceSuccessorIds` for a body whose services passed to others without amalgamating (shown as "Its services passed to", never as `becameId`) | `build:government-history` |
| `history/responsible-*.json` | Which ministry answered for a body, by period: `{records: [{<body id>: [{ministry, from, to, source, note}]}], gaps}`. A source that shows it on one date only is `{ministry, observed_on, coverage: "observation_only", source, locator, note}`, with no `from` or `to` | `build:government-history` |
| `history/holders.json` | Speakers, officers of the Legislature, chief justices: `{offices: [{id, title, holders: [{name, from, to, acting, source}]}]}` | `build:government-history` |
| `history/sub-divisions.json`, `sub-tribunals.json`, `sub-subsidiaries.json` | Today's sub-agencies as collected: `{id, name, shortName, parent, kind, established, description, url, source}` | `build:government-history` |
| `history/sub-agencies-researched.json` | Reviewed sub-agency history (schema `sub-agencies-research/1`): dated claims, names and parents over time, succession, and bodies that are gone | `build:government-history`, `build:government-events` |
| `history/sub-agencies-sources.json` | The catalogue of sources the review cites, by `source_id` | `build:government-events` |
| `history/links-*.json` | Relationships between bodies that are not accountability (schema `body-links/1`): `{id, type, from, to, start, end, lastSeen \| observed, terms, note, evidence: [{kind, title, url, locator, quote, observedOn}]}` | `build:government-history` |
| `atlas/events-*.json` | Typed, dated events: `{id, subject_id, event_type, title, date: {start, end, precision}, temporal_status, evidence: {source_url, locator}}` | `build:government-events` |
| `atlas/responsibility-rail-wcb.json` | Typed relations for BC Rail and the WCB: `{subject_id, relation, office, holder, from, to, source_url, locator}` | `build:government-history` |
| `atlas/lieutenant-governors.json` | The Legislative Library's list: commission, effective date and swearing-in kept apart | `build:government-atlas` |
| `atlas/staffing.json` | FTEs by ministry and fiscal year from the Public Accounts | `build:government-atlas` |
| `atlas/parliament-43.json` | The 43rd Parliament's 93 seats and every dated caucus change | `build:government-atlas` |
| `package/` | The atlas research package of 2026-09-25: model notes, QA cases, event seeds, logo routes | `build:government-events` |
| `decisions.json` | Editorial choices between competing claims (below) | both history and events builds |
| `sub-agencies/BRIEF.md`, `TEMPLATE.json` | What is known and missing for each sub-agency, generated | `build:research-brief` |
| `reviews/round-<n>/` | Each research round's own notes, limits and unapplied proposals, kept as delivered | not read by the builds |

Ids are the atlas's own: a ministry episode is `ministry-of-forests-2022` (name and first year, from
`src/government/episodes.js`); a body is its slug (`bc-hydro`); a sub-agency is its slug without the
`sub-` prefix the build adds. Ministries may also be named as a source printed them
(`"ministry_as_printed": "Ministry of Forests"`); the build matches names to the ministry of that year.

## Adding something

**A sub-agency's history.** Add or complete its record in `history/sub-agencies-researched.json`
(the shape is the one `sub-agencies/TEMPLATE.json` gives every body, with `established`, `ended`,
`names`, `parents`, `relations`, `research_events`, `date_claims`, `legal_basis`, `evidence_status`
and `note`). A body that no longer exists goes in `gone`. Put each new source in
`history/sub-agencies-sources.json`.

**Which ministry answered for a body.** Add a period to one of the `history/responsible-*.json`
files, or start `responsible-4.json` — every `responsible-*.json` file is read. A report addressed to a
minister, or a list of a ministry's bodies, shows one date: record it as an observation (rule 6). It is
drawn in that year only, and a stated period comes before it. A run of yearly observations stays a run of
observations unless a source states the period.

**Events.** Add a file `atlas/events-<topic>.json` with an `events` array; every `events-*.json` file
is read. Use the event types in `src/government/events.js` where one fits, or a descriptive
snake_case type (`legislation_assented`, `operational_start`); unfamiliar types are sorted by their
words.

**A secondary timeline or chronology** (the BC Forest Service's, say). Keep only entries about a
body the atlas draws, cite the compilation and the source each entry credits in the locator, and
record disagreements with dates the atlas holds as notes and `conflicts` rather than changing them —
`atlas/events-bcfs-timeline.json` is the example.

**A minister, a Speaker, an officer.** Add the appointment to the era's `ministers-*.json` or to
`holders.json`. A portfolio that does not match a ministry is listed in the build's output.

**A new kind of data** (MLAs, deputy ministers, committees). Add a folder or file here with its own
schema and a short note at the top of the file, and a build step to compile it — the existing
scripts in `scripts/build-government-*.mjs` show the pattern.

## Recording a decision

When sources disagree — BC Timber Sales has three candidate start dates — the research records all
of them and marks the record `requires_reconciliation`. Choosing one is an editorial decision, and
goes in `decisions.json`, never into the research file:

```json
{
  "id": "bcts-established-2003-06-20",
  "subject": "sub-agencies/bc-timber-sales",
  "field": "established",
  "value": { "date": "2003-06-20", "precision": "day", "source": "https://…", "locator": "…", "meaning": "…" },
  "status": "documented_partial",
  "reason": "Why this reading, and why not the others.",
  "set_aside": [{ "date": "2003-04-01", "why": "…" }],
  "decided": "2026-09-26"
}
```

The builds apply it after reading the research, the competing claims stay as events, and the panel
shows the reason beside the date. Decisions can currently set a sub-agency's `established` or
`ended`.

## Rebuilding and checking

```sh
npm run build:government-history   # ministers, bodies, office holders, sub-agencies
npm run build:government-events    # dated events
npm run build:government-atlas     # Lieutenant Governors, staffing, the 43rd Parliament
npm run build:research-brief       # regenerate sub-agencies/BRIEF.md and TEMPLATE.json
npm run build:research-queue       # regenerate queue/INDEX.md, queue/sub-agencies.json and the batches
npm test
```

Each build prints what it could not match (a portfolio with no ministry, a staffing row with no
ministry, a duplicate whose dates disagree) — read that output. Then open the Government view at a
year the change affects, select the body, and check its **Evidence** card: every claim should show
its source.

Raw captures (PDFs, saved pages, OCR text) are not committed; keep them in `tmp/research/raw/`, and
cite the public URL in the record.

## Handing research back

If you research outside the repo (another tool, a spreadsheet), return JSON in the shapes above —
for sub-agencies, fill `sub-agencies/TEMPLATE.json` — with a note of what you checked and what you
could not resolve. The sub-agency review of 2026-09-26 is a good model: it kept every claim with its
locator, said what each date meant, and listed its limits rather than smoothing them over.

## Evidence preservation and historical censuses (30 September 2026)

Run `npm run build:government` for the entire government compilation chain. `npm run
check:government` rebuilds and compares the committed outputs byte-for-byte; CI runs this and the
government regression tests. `GOVERNMENT_AS_OF` selects the research brief's reference date (default
`2026-09-30`); it does not change the app's present-year dataset or certify that date's government.

`audit/events-import.json`, `history-import.json` and `atlas-import.json` retain input assertions,
processing dispositions and reasons for rejected/unmapped inputs. A compiler's **accepted** outcome
means processed, not historically verified. History rows include source objects, not one row per
individual scalar claim; these counts must not be presented as a research-completion percentage.
Conflicting sub-collection fields retain the existing selection and preserve the competing input in
the audit. Competing responsibility end bounds survive as separate rows. This does not yet provide
an editorial adjudication workflow for every conflict.

Identical event IDs with the same subject/type/date/status/title/interpretation merge independently located citations.
An ID with differing assertions produces stable variants marked `conflicting`, with each original
input retained. Semantic similarity under different IDs is not silently deduplicated, with one
exception: a sub-agency review's start or end on the same subject and day as an earlier event of the
same kind becomes further evidence on that event (`corroborating_duplicate` in the audit), with its
own wording, locator and review date shown, so one founding is not drawn twice. Review dates
come only from supplied review fields. Neither an import date nor a file generation date is used as
a claim's review date. Source URLs keep fragments; event source objects also retain a fragment-free
`documentUrl` for indexing. The event panel shows each evidence item's locator and review date.

`censuses/*.json` holds contemporary source rosters, with printed parent, locator, scope, matching
status and unresolved identities. `build:government-research` compiles these for the Government
page's Sources section. They have their own scope and denominator, separate from current-body
research coverage. A report year is not an establishment date. `audits/caws-reconciliation.json`
records disagreements between chart and narrative. `audits/executive-council-errata.json` records the
original-volume reading, erratum and corresponding stored rows for all eighteen corrections.

`discovery/marc-1995-1999.json` indexes a downloaded catalogue batch, not the documents themselves.
`discovery/roster-source-queue.json` attaches research questions to candidate publications. MARC-8
text is explicitly marked as not decoded; preserve the bytes and use a proper MARC-8 decoder before
relying on non-ASCII names. Extraction utilities live in `scripts/research/`; raw captures stay in
`tmp/research/raw/`. No catalogue date or publisher is promoted to an institutional date or parent.

Full findings and remaining work: `reviews/round-3/REPORT.md`.

## Institutional history (21 October 2026)

`reviews/institutional-history-2026-10-21/` is the research package as delivered (report, three
appendices, a 161-URL source register, the health lineage map and a backlog). Its `convert.py` writes
`history/bodies-health-lineage.json` (the 44 constituents of the 2001 amalgamation, the seven
community health services societies, the 43 councils the December 1996 orders folded into boards,
and three earlier boards), `atlas/events-health-lineage.json` and
`atlas/events-institutional-history.json`. What was applied, and what was left, is in its
`INTEGRATION.md`; the open questions are in its `research_backlog.md`.

`reviews/primary-evidence-2026-10-21/` is the follow-up that answered most of them from original
orders, Gazettes and registry records (the 159 MB of evidence files are not committed; their hashes
are in its `evidence_manifest.json`). Its `INTEGRATION.md` says what changed: designation dates for
every board and council, names over time, the 1997 roster of 52, stated ministries, the societies'
2002 dissolutions, the 1946 commencement, PHSA's registry identities, the sheriffs, HPO and PRHC.

## Round 4 (21 October 2026)

`reviews/round-4-2026-10-21/` answers the 59 items of `WANTED.md` in four modules (branches, crowns,
health, root), kept as delivered less its 898 MB of original downloads, which are listed with their
hashes in `excluded-evidence-manifest.json`. Each module was reviewed into a proposal
(`integration/<module>.json`, with notes) that says, claim by claim, what was applied and what was
set aside. Its `convert.py` writes `atlas/events-round4.json` and `history/bodies-round4.json`,
corrects hand-kept files in place, and writes `overrides.json`, which the institutional-history
converter applies to the files it owns; so run the two converters in that order, then
`npm run build:government`. Its `INTEGRATION.md` says what changed. `WANTED.md` was rewritten after
it, and `node scripts/measure-government.mjs` gives the measures at its top.

## Crown subsidiaries (22 November 2026)

`reviews/subsidiaries-2026-11-22/` holds the subsidiary research package (`package/`), its verified
follow-up (`verified/`) and a last follow-up (`followup/`), as delivered, with `INTEGRATION.md` saying which claims were re-read in the
original documents, what changed and what was held. It adds nine companies the Province owned outright,
or wholly through its own companies, to `history/bodies-subsidiaries-2026-11-22.json`; Dunhill's, Panco's
and T.S. Holdings' subsidiaries and Peace Power Constructors to the sub-agency `gone` list;
`atlas/events-subsidiaries-2026-11-22.json`; and `censuses/crown-subsidiaries-2026-11-22.json`, the
rosters as printed. Minority investments are census rows, not bodies; their events wait in the
review's `held-events.json`. A body's name row may carry `changedAfter` where a rename's day is unknown:
`from` is then the latest day it had happened, and the panel says the window.

## Relationships between bodies (28 November 2026)

A body can be controlled, regulated or bound by contract without answering to anyone for it. BC
Ferries since 2003 is the example: the B.C. Ferry Authority holds its one voting share, the Province
holds its non-voting preferred shares (which become voting control if the Authority ever sells), the
Province contracts for its routes, and the Ferries Commissioner regulates its fares. None of that is a
ministry answering for it, so none of it belongs in `responsible` or `parents`.

Each such relationship is a link in `history/links-<topic>.json`, with a `type` from
`src/government/bodyLinks.js`:

| Type | Drawn as | Example |
|---|---|---|
| `holds_voting_control` | Voting control | B.C. Ferry Authority → BC Ferries |
| `holds_non_voting_shares` | Non-voting shares | the Province → BC Ferries |
| `regulates` | Regulates | BCUC → BCTC; the Commissioner → BC Ferries |
| `contracts_with`, `leases_property_to`, `buys_service_from` | Contract or service | the Province → BC Ferries; Powerex → BCTC |
| `operates_assets_of` | Operates assets of | BCTC → BC Hydro |
| `appoints_directors`, `nominates_directors` | Board appointed by | the Province → the Authority's board |
| `funds_expenses` | Funded by | BC Ferries → the Authority |
| `separate_from` | listed only | BCTC and BC Hydro, 2003–2010 |

- **Parties** are atlas ids (a body, or a sub-agency's `sub-` id), `"province"` for the Crown in right
  of British Columbia (drawn at the Lieutenant Governor, listed as "the Province"), or `{"name": …}` for
  a party the atlas does not draw (the coastal appointment areas).
- **Dates** follow the rules above. A period has `start` and an exclusive `end`; with no source for
  the end, give `lastSeen` and it is drawn only that far. A link known only from sightings has
  `observed` dates and stands in those years alone (the Province's preferred shares, seen in the
  2024/25 and 2025/26 statements, are not drawn back to 2003 until their issue is traced).
- **Evidence** is a list, each with `kind` (statute, regulation, agreement, financial_statement,
  service_plan, report, web_page, proposal), `title`, `url`, `locator` and, where it helps, `quote`
  and `observedOn`. A `proposal` (the January 2003 ferry deck) shows intent and where the enacted
  arrangement differs; it can never carry a link on its own, and the build rejects one that tries.
- The build reports any link it leaves out and why. A drawn link appears as a line only for the body
  selected, and both ends must be on the diagram that year; the panel's **Control and relationships**
  card lists every link a body is party to, with its terms and sources, including the ones that hold
  in other years. `src/government/bodyLinks.test.js` checks the file and the ferry and BCTC cases.

Bodies outside government that the Province holds a stake in or a lever on take `kind:
"independent"` and are drawn in their own lane, **Outside government**, never under a ministry.

## Crown corporation timelines, committees and memberships (29 November 2026)

`reviews/llbc-crown-timelines-2026-11-29/` integrates the Legislative Library's *Timelines of Major
B.C. Crown Corporations* (2008). Its `convert.py` writes `atlas/events-llbc-crown-timelines-2008.json`,
`history/links-llbc-crown-timelines-2026-11-29.json` and `history/bodies-llbc-crown-timelines-2026-11-29.json`.
It also patches `holders.json` and `sub-agencies-researched.json`. Its README says what changed. Three
additions to the model can be reused:

- **`kind: "committee"`** is a committee of the Legislative Assembly (the Select Standing Committee on
  Crown Corporations). It is drawn in the Legislative sector beside the officers, appointed by the
  Assembly.
- **`member_of`** is a link for membership of a body the Province belongs to with others but does
  not own (the Western Canada Lottery Foundation, 1974–1985). It is drawn as *Member of*.
- **Inquiry and operations event types** are named in `src/government/events.js`:
  - `royal_commission`, `royal_commission_appointed`, `legislative_inquiry`, `inquiry_reported`,
    `audit_report`, `policy_review`, `regulatory_hearing` and `regulatory_decision`
  - `labour_dispute`, `incident`, `rate_change`, `rate_freeze`, `workforce_change`,
    `fleet_addition` and `infrastructure_completed`
  - `asset_sale`, `contract_awarded`, `agreement_announced` and `membership_ended`

  Use them for any body.

A historical body whose id is an office in `holders.json` now shows that year's holder as its head
(the Liquor Control Board's sole commissioners).

## Research package of 29 November 2026

`reviews/research-package-2026-11-29/` integrates a supplied research handoff: 111 records against
the WANTED.md items of that day, kept as delivered in `package/`. Its `convert.py` runs after the
Round 4 and LLBC converters. It writes:
- `atlas/events-research-package-2026-11-29.json` (65 events)
- `history/links-research-package-2026-11-29.json`
- `history/bodies-research-package-2026-11-29.json`

It also patches held files. Every BCTC, PCC, Pacific Carbon Trust, Land and Water BC, Expo 86, FPSC
and Catamaran Ferries date it moves rests on a source re-read on 29 November. Its README lists what
changed, six conflicts and what was left out. Two conventions are new:
- An **event's `evidence.package_record`** names the handoff record it came from. Its source and
  locator are that record's own.
- **`holds_minority_shares`** is a link for voting shares short of control (PHSA's 15% of the
  Abbotsford hospital company), drawn as a stake.


## Legislative Library findings of 27 December 2026

`reviews/legislative-library-2026-12-27/` holds a search of the Legislative Library's digital
collections against WANTED.md: the findings, the review decisions (`README.md`) and what was entered,
left out or conflicts (`INTEGRATION.md`). Its `convert.py` runs after the Round 4, LLBC and
29 November converters. It writes:
- `atlas/events-legislative-library-2026-12-27.json` (85 events)
- `history/responsible-legislative-library-2026-12-27.json`
- `history/bodies-legislative-library-2026-12-27.json`

It also corrects 60 held values and adds dated parents and first sightings to the sub-agencies. One
convention is new: a **ministry seen answering for a body on one date** (`coverage:
"observation_only"` in `responsible-*.json`), which was already the form for a sub-agency's parents.
