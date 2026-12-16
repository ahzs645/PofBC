# Association of BC Forest Professionals (Forest Professionals BC)

Checked 2026-12-16. The records are in `src/government/forestProfessionals.js` (the related body,
its Acts, timeline, people, members and ballots) and `src/gallery/forestProfessionals.js` (the identity
register entry and its two logos). The Acts' relationships to the association are in
`research/legislation/instrument-decisions.json` (`relations`, body `forest-professionals-bc`).

## Source read

**ABCFP Historical Summary**, Association of BC Forest Professionals:
<https://www.fpbc.ca/wp-content/uploads/2022/10/ABCFP_Historical_Summary.pdf>

- The PDF has 17 pages. It is PDF/X-1:2001, made with InDesign CS5 on June 9, 2015.
- SHA-256: `d8b1e79f20eef4f1d092d29efbdabc92e3200bcb4f7e372f167dd9daf6c8c57e`.
- Page numbers below and in the records are the PDF's own pages, which are the numbers its footers print.

| Section | Pages |
|---|---|
| Contents | 2 |
| Prior to Incorporation | 3 |
| 1947 to 1959 | 4–5 |
| 1970 to 1979 | 6–7 |
| 1980 to 1989 | 8–11 |
| 1990 to 1999 | 11–14 |
| 2000 to Present | 14–16 |
| Back cover | 17 |

The summary has no section on the 1960s.

Each paragraph became one or more of the following, each keeping its page:

- a dated timeline item, with a theme and the summary's own precision (a day, a month, a year, or "early/mid/late 1970s");
- an office holder;
- a membership count;
- a ballot.

Where the summary gives no date, the item carries the decade it is filed under. No year was inferred.

## Statutes read (BC Laws historical statutes and consolidations)

| Act | Citation | Assent | In force | Read for |
|---|---|---|---|---|
| British Columbia Foresters Act | S.B.C. 1947, c. 37 ([hstats 347400131](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/347400131)) | 1947-04-03 | on assent (no commencement section) | s. 3(1) incorporation and first council; s. 4 head office; s. 15 title "forester" |
| British Columbia Foresters Act Amendment Act, 1955 | S.B.C. 1955, c. 26 ([532484622](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/532484622)) | 1955-03-15 | on assent | bylaw powers; two-thirds ratification; disallowance by the Lieutenant Governor in Council; amends R.S.B.C. 1948, c. 127 |
| British Columbia Foresters Act | R.S.B.C. 1960, c. 37 ([255091659](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/255091659)) | — | — | repealed by the 1970 Act, s. 27 |
| British Columbia Professional Foresters Act | S.B.C. 1970, c. 4 ([1231031622](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1231031622)) | 1970-04-03 | on assent | s. 3(1) continued as the Association of British Columbia Professional Foresters; s. 13(6) R.P.F.; s. 14 board of examiners |
| Foresters Act | R.S.B.C. 1979, c. 141 ([557676447](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/557676447)) | — | — | revision |
| Foresters Amendment Act, 1993 | S.B.C. 1993, c. 17 ([873263078](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/873263078)) | 1993-06-18 | by regulation (s. 12): OIC 127/1994, approved 1994-01-27 ([arc_oic 0127_1994](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0127_1994)); day of effect not stated | s. 5(1) lay councillors; s. 21 unauthorized practice |
| Foresters Act | R.S.B.C. 1996, c. 162 ([tlc96162](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/tlc96162)) | — | repealed 2003-06-20 | revision |
| Foresters Act | S.B.C. 2003, c. 19 ([tlc03019](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/tlc03019), [point in time](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/03019_pit)) | 2003-04-10 | 2003-06-20 (B.C. Reg. 239/03); s. 35 rename 2003-11-05 (B.C. Reg. 389/03) | repealed 2021-02-05 by 2018-47-134 (B.C. Reg. 11/2021) |
| Professional Governance Act | S.B.C. 2018, c. 47 ([18047](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/18047), [e3tlc18047](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/e3tlc18047)) | 2018-11-27 | in parts from 2019-06-01; s. 84 and Schedules 1–3 on 2021-02-05 | s. 84(5) continuation; Schedule 1 |

The scanned statutes were read from their text layer (pdftotext). OCR slips in names were checked
against the page images where they mattered.

## Where the summary and the record differ

Both readings are kept, the record's in the item's `check`, so nothing is silently corrected.

- **Fulton Royal Commission.** The summary says "Fulton Royal Commission of 1912". The commission was
  appointed on 1909-07-09 and reported on 1910-11-15 (atlas events `bcfs:70`, `bcfs:71`). The Forest
  Act followed on 1912-02-27.
- **First council.**
  - The summary prints "John D. Bilmour"; the Act reads John D. Gilmour.
  - The summary places Elwyn E. Gregg in Victoria; the Act gives Vancouver.
  - The summary prints "Marc W. Gormely"; the Act reads Marcus W. Gormely.
- **Name change.** The summary says December 2003. In law, s. 35 of the 2003 Act made the change on
  November 5, 2003 (B.C. Reg. 389/2003). December may be when the association announced it.
- **2003 Act.** The summary says it was "passed in June 2003". It was assented to on April 10 and came
  into force on June 20, 2003.
- **1993 amendment.** The summary calls it Bill 34, "proclaimed law in January 1994". The Act brings
  itself into force by regulation. That regulation is Order in Council 127/1994, held in BC Laws'
  historical OIC archive: <https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/0127_1994>.
  - The order reads: "Approved and Ordered JAN. 27 1994"; "Executive Council Chambers, Victoria JAN.
    26 1994"; it "orders that the *Foresters Amendment Act, 1993*, S.B.C. 1993, c. 17, is brought into
    force by this regulation". It is signed by the Administrator, and its authority is s. 12.
  - This was read from the scan's text layer and checked against the page image.
  - The order names no in-force day and carries no B.C. Reg. number, so the record keeps `inForce: null`
    and cites the order. January 27 is the approval date, not a stated commencement.
  - The archive's 1994 orders 1–199 were searched for "forester". Only 127 and 168 (the Silviculture
    Regulation) matched.
  - The R.S.B.C. 1979 c. 141 consolidations 17 and 18 annotate the amendments only as "1993-17-x",
    with no effective date.

## Connections made

- **Government nodes.** Each connection carries the year in which its node stands. Connections marked
  `reciprocal` are listed back on that node's panel under "Connected organizations outside
  government":
  - the BC Forest Service;
  - the Department of Lands (the Fulton and Sloan commissions);
  - the Department of Lands and Forests (the second Sloan commission);
  - the Ministry of Forests (1976 and 1988 episodes);
  - the Ministry of Environment, Lands and Parks;
  - the ministries charged with administering the Foresters Act and the Professional Governance Act
    (from the Acts and Ministers' Responsibilities data and OICs 213/2017, 253/2019 and 658/2022);
  - the Ombudsperson (2020/21 authority statistics).
- **Legislative Assembly.** Each Act links to the Assembly in the year it was passed.
- **Act pages.** Four Acts have catalogue pages that state what each did for the association
  (`established_by`, `continued_under`, `reorganized_by`). Those pages also show who BC Laws lists as
  administering them.
- **University of British Columbia** (related body): the 1918 commission, the 1957 Sopron
  affiliation and continuing education.
- **Order in Council 68/2024**: lay board appointments under s. 27 of the Professional Governance
  Act. The OIC resumé is already held at
  `research/legislation/amr/oic-resumes/2024/2024resume7.htm`.

## Logos

- **Arched tree with the association's name.** Native vectors on the summary's cover (p. 1): 36
  filled paths, no bitmap. Extracted with `scripts/pdf_vector_region.py`, region [414, 15, 590, 86].
  The back cover (p. 17) reprints it as a small bitmap. Seen 2015 (the PDF's creation date). This is
  not an adoption date.
- **Forest Professionals British Columbia.** The website's 425 × 140 PNG, served from
  `wp-content/uploads/2022/08/`. The gallery shows the source vector in its place, with the PNG kept
  as a version (`preferredVector`).
  - **Source vector:** FPBC, *Competence Standards: Prescribed Fire*, dated October 31, 2025 on its cover:
    <https://www.fpbc.ca/wp-content/uploads/2026/06/2025-FPBC-Prescribed-Fire-Competence-Standards.pdf>
    (Acrobat PDFMaker for Word, created 2026-06-30; SHA-256
    `89397037d372ccd441c2bb148f73deb8316bb0d57ea8173cc4ade528fcff33d0`; held as
    `fpbc-prescribed-fire-standards-2025.pdf`). The PDF contains no images.
  - **Full colour:** the page footer, which repeats on pp. 2–9. Extracted from p. 2, box [55.19, 742.94,
    163.38, 776.67] in points. It has 36 filled paths: blue #1c465d (the arch and "Forest Professionals"),
    green #478b41 (the tree) and grey #646b69 ("BRITISH COLUMBIA").
    - The colours are within one step per channel of the website PNG's #1c465d, #468a41 and #636b68.
    - Scaled to the PNG's ink box, the render overlaps it at IoU 0.95. The differences are only
      antialiased edges.
  - **White:** the p. 1 cover, on navy #284252. Box [38.35, 93.66, 313.15, 179.34]. It has 36 filled
    paths, all #ffffff.
  - Both were exported with MuPDF via `scripts/pdf_vector_region.py`, with no paths changed.
  - Other colourways seen only as rasters:
    - full colour, `wp-content/uploads/2023/01/Forest-Professionals-BC-logo-horizontal-colour@1x.png`;
    - white, `wp-content/uploads/2026/09/Forest-Professionals-BC-logo-horizontal-white@1x.png`.
  - The WordPress media library holds no SVG, EPS or AI files.
  - Fourteen other recent FPBC PDFs carry the logo only as a bitmap, or have no logo. These include
    the 2025 Annual Report, the 2026 bylaws, board governance and the sponsorship prospectus.

## Open leads

- The B.C. Reg. number and deposit date of OIC 127/1994, which would fix the day the 1993 amendments
  took effect. They are in the 1994 *British Columbia Gazette*, Part II, held in print at UBC, UVic or
  the Legislative Library. Gazette Part II is online only from 2001.
- A dated announcement of the Forest Professionals BC business name and logo. FPBC's news centre
  uses the name by February 2023.
- The summary's own 1980s history ("publishing the ABCPF history") and the Professional Forester and
  FORUM magazines, as further dated sources and logo specimens.
- Other bodies continued under the Professional Governance Act could use the same record shape and
  history cards:
  - the BC Institute of Agrologists;
  - the Applied Science Technologists and Technicians of BC;
  - the College of Applied Biology;
  - Engineers and Geoscientists BC.
