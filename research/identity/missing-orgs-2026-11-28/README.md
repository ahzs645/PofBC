# Finding organizations and designs the gallery is missing (28 November 2026)

Every earlier identity pass started from artwork already held: a website logo, then a vector for it,
then a review of the held designs. None asked which organizations or earlier designs were absent.
This sweep asks from the other side. It uses the Legislative Library's catalogue of British Columbia
publications as the list of who has published, and compares it with every name the repo knows.

## Method

1. `scripts/fetch_authors.py <authors.json> <min>` pages through the Library's author facet
   (`/server/api/discover/facets/author`, sorted by item count) down to `min` items. With 5, that
   gives about 5,200 authors.
2. `scripts/dump_known.mjs <known.json>` (run from the repo root, read-only) dumps 6,498 names the
   repo knows. It covers:
   - gallery subjects, their aliases and labels
   - collections, including the "formerly …" names in their subtitles
   - related bodies and the history graph
   - current bodies, ministries and their ids
3. `scripts/match_authors.py <authors.json> <known.json> <matched.csv>` normalises names. It strips
   "British Columbia.", "(Firm)", place qualifiers, punctuation and generic words. It then matches by
   exact name, 80% word overlap, or a 4+ letter acronym. "X. Y" labels count as a sub-unit when the
   parent matches, and a loose one-word containment is only a "maybe".
4. `scripts/triage_absent.py <matched.csv> absent-orgs.csv` keeps the unmatched authors, drops
   people, federal and other jurisdictions, and rates the rest for scope.
5. `scripts/dump_subjects.mjs <subjects.json>` and
   `scripts/older_designs.py <subjects.json> <matched.csv> <cache.json> older-designs.csv [queries]`
   rank active subjects whose earliest held design is long after their start. The start comes from
   the subject, else the graph, else the first Library item, and eras held in other collections
   count. For the bodies with the largest Library runs, the script counts Library items dated before
   the earliest held design, and the report-like titles among them.

## Results

- **Absent organizations** (`absent-orgs.csv`): 838 Library authors are rated in scope and match
  nothing in the gallery. 683 are unknown to the project entirely and 109 are in the graph with no
  gallery subject. 156 of the 838 have 50 or more Library items. Leading examples:
  - LiveSmart BC
  - BC Milk Marketing Board
  - Central Statistics Bureau
  - BC Centre on Substance Use
  - Provincial Board of Health
  - Registrar of Lobbyists
  - WelcomeBC
  - BC Centre for Excellence in HIV/AIDS
  - Motor Vehicle Department
  - Public Affairs Bureau
  - Fire Marshal
  - Vital Statistics Agency
  - in the graph only: Environmental Assessment Office, Passenger Transportation Board, Independent
    Investigations Office, Environmental Appeal Board, Public Guardian and Trustee
- **Missing earlier designs** (`older-designs.csv`): 349 of 596 active subjects with artwork have a
  date gap. For 88 of them (tier A), the Library holds report-like items older than our earliest
  design. The top of tier A includes:
  - BC Pension Corporation, done 28 Nov
  - Nechako-Kitamaat Development Fund
  - Vancouver Coastal Health
  - Columbia Basin Trust, colour logo added 28 Nov
  - PavCo, BC Games, Columbia Power, BC Arts Council
  - B.C. Ferry Authority, Auditor General, BC Securities Commission
  - Homeowner Protection Office, BC Utilities Commission, FPCC, BCI
  - Legal Services Society, Partnerships BC, Elections BC, BCLC

  227 subjects (tier C) were not queried. Raise the last argument to query them.

## Caveats

- **Name matching** misses bodies held under another name or inside another collection, such as the
  Forest Service, which appears only inside other entries. "Maybe" rows include wrong pairings.
- **Library counts** include decisions and serials, which inflate tribunals and the Comptroller
  General. "Reports" shows that publications exist, not that they carry a different logo.
- **"Undated"** means no held entry has a usable year, so an old design may already be held.
- **Start years** taken from the Library run are the first catalogued item, not the founding date.

The Library's raw responses (about 4 MB) are not committed. Rerunning the scripts fetches them again.
Space the requests out: the scripts pause between calls.
