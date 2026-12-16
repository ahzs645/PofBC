# British Columbia Women’s Institute

The record is in `src/government/bcWomensInstitute.js`. The related-body page shows it at
`?view=government&mode=related&node=bc-womens-institute`. Checked 16 December 2026.

## Starting point

A photograph of the **Acknowledgments page** of *Adventures in Cooking: British Columbia Women’s
Institutes Centennial Cook Book* (1958) was supplied to the project. It is kept at
`public/history-sources/bc-womens-institute/adventures-in-cooking-1958-acknowledgments.jpg`, re-encoded
without its metadata (sha256 `40824ddc…ca9687`, 1206 × 1200). The page reads, in order:

1. The B.C. Centennial Committee.
2. The Department of Agriculture.
3. B.C. Travel Bureau Photographic Dept.
4. Mr. Leonard Webb of the Evergreen Press.
5. The Provincial Board of B.C. Women’s Institutes and Superintendent.
6. The Provincial Convenors of B.C. Women’s Institutes and in particular Mrs. Clyde White, Home
   Economics Convenor, who has been named “Mrs. Cookbook”, and Mrs. Hazel Woodward, Publicity Convenor
   who assisted the Board; and all others who have contributed and helped with the compiling of
   “Adventures in Cooking”.

It is signed by Mildred I. Roylance, President, Provincial Board of B.C.W.I.’s.

Each line is a credit in `ADVENTURES_IN_COOKING.credits`. Each credit links to the body it names as
that body stood in 1958.

## Statutes (BC Laws historical statutes, read from the scans)

| Instrument | Assent | What it did | Source |
| --- | --- | --- | --- |
| Agricultural Act Amendment Act, 1924, S.B.C. 1924, c. 3 | 19 Dec 1924 | s. 2 adds ss. 10, 10A and 10B to the Agricultural Act (R.S.B.C. 1924, c. 8). Section 10B creates the Provincial Women’s Institute, with a board of five directors to advise the Minister | [hstats 621345697](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/621345697) |
| Farmers’ and Women’s Institutes Act, R.S.B.C. 1936, c. 94 | revision | s. 11 Provincial Women’s Institute (“1924, c. 3, s. 2 (part)”) | [hstats 1566943269](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1566943269) |
| Farmers’ and Women’s Institutes Act, R.S.B.C. 1948, c. 117 | revision | s. 7 Superintendent of *Farmers’* Institutes only; s. 11 Provincial Women’s Institute | [hstats 1113306207](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1113306207) |
| Farmers’ and Women’s Institutes Act, 1956, S.B.C. 1956, c. 17 | 2 Mar 1956 | s. 24 Superintendent of Women’s Institutes, a statutory office; s. 26 Provincial Women’s Institute; s. 29 repeals the 1948 Act | [hstats 1409255731](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1409255731) |
| Farmers’ and Women’s Institutes Act Amendment Act, 1961, S.B.C. 1961, c. 18 | 27 Mar 1961 | s. 4 removes the women’s superintendent from s. 24; s. 5 makes the institute an incorporated body, the British Columbia Provincial Women’s Institute, with eight directors and a ministerial grant | [hstats 636288449](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/636288449) |
| Farmers and Womens Institutes Act, R.S.B.C. 1979, c. 125 | revision | s. 27(1) “The corporation … shall continue” | [hstats 531046698](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/531046698) |
| Farmers and Womens Institutes Act, R.S.B.C. 1996, c. 133 | current | s. 27 continues the corporation; s. 28 sets its objects and allows a grant; s. 24 Superintendent of Farmers’ Institutes | [statreg 96133_01](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96133_01) |
| Centennial Celebration Act, S.B.C. 1956, c. 56 | 2 Mar 1956 | s. 2 creates the British Columbia Centennial Committee; s. 10(k) gives it sole custody and use of an emblem; s. 17 fines unauthorized use of the emblem; s. 19 provides for a centenary holiday; s. 20 provides for its dissolution | [hstatspsl 869902928](https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstatspsl/869902928) |

None of the 1924, 1956 or 1961 Acts has a commencement section, so each took effect on assent.
`research/legislation/instrument-decisions.json` records four relations for `bc-womens-institute`:
established by the 1924 Act, continued under the 1956 Act, reorganized by the 1961 Act, and the 1996
Act as its legal basis today. The 1956 Act is listed in `distinct`, because it is a separate enactment
from the revised Act of the same short title.

The instrument build used to read “[RSBC 1996] c. 133” as “SBC 1996”. It now keeps the R. The same fix
corrects the Public Trustee Act (RSBC 1996, c. 390) and the Workers Compensation Act (RSBC 1979, c. 437).

## Other sources

- UBC Okanagan Special Collections, *British Columbia Women’s Institute fonds* (OSC ARC 08), finding aid
  2021–2022 ([PDF](https://rbscarchives.library.ubc.ca/downloads/british-columbia-womens-institute-fonds.pdf)).
  - Administrative history (p. 3): founded in 1909 by Laura Rose at the Province’s invitation, with
    fifteen first institutes. An Advisory Board appointed by the Department of Agriculture first met
    14–15 August 1911. The hospital work dates from 1919–1929.
  - Cookbook files: BCWI 05-006 (p. 22), 04-036 (p. 21) and 07-017 (p. 25).
  - Gummow log book: BCWI 06-012 (p. 23).
  - Roylance presidency: ACWW 04-002d (p. 18).
- Ruth Fenner, “Stella Gummow Welch”, BCWI blog. Gummow was provincial president 1940–1944 and became
  Superintendent in 1946, for twelve years.
- BCWI, About: the dogwood documentation 1949–1958; headquarters in Barriere (the finding aid gives it
  as of 2023).
- Province of BC, Farmers’ and women’s institutes page (updated 13 May 2026): the Superintendent of
  Farmers’ Institutes is appointed by the Minister of Agriculture and Food to administer the Act.
- Department of Recreation and Conservation, Annual Report 1957: the Photographic Branch became a
  separate unit on 1 April 1957, having been part of the Government Travel Bureau.
- The Acts and Ministers’ Responsibilities data in `amrData.js`: Minister of Agriculture → OIC 602/2020
  (26 Nov 2020) → Agriculture, Food and Fisheries → Agriculture and Food (between 31 March and
  26 May 2022, candidate OIC 167/2022).
- A bookseller listing (Antiqbook 613h2072): 298 pages, colour map endpapers, a foreword credited to
  Ethel White and an introduction to Mildred I. Roylance.

## Cross-links

- **Reciprocal**: the BC Women’s Institute record is shown back on the panels of:
  - Department of Finance and Agriculture (1911)
  - Department of Agriculture (1958)
  - Department of Recreation and Conservation (1958)
  - Ministry of Agriculture and Food (2024)
  - BC Children’s Hospital (2024)
- **B.C. Centenary event** (`?view=events&event=bc-centenary-1958`):
  - a 2 March 1956 timeline entry for the Centennial Celebration Act;
  - a 1958 entry for the cookbook;
  - links to this record and to the 1956 Legislative Assembly.
- The Evergreen Press credit links to the centenary emblem in the gallery, whose colour version is on
  an Evergreen Press piece.

## Open leads

- **UFV catalogue record:** the University of the Fraser Valley’s Newman Western Canadian Cookbook
  Collection has a record of the book (`ufv-i2.arcabc.ca/…/adventures-cooking-0`). Its host could not be
  reached from this session, so its publisher statement (Evergreen Press Limited) and any scan are not
  confirmed.
- **Mrs. Clyde White and Ethel White:** whether these are one person is not confirmed.
- **The dogwood floral emblem:** the statute that adopted it, and the institutes’ part in it, are not yet
  linked.
- **The Centennial Committee:** it is held on the event page, not in the government chronology. The
  order dissolving it under s. 20 has not been found; the City of Vancouver Archives reports that it
  ceased operation in 1961. Its 1959 *Report of the British Columbia Centennial Committee* (Mitchell
  Press) is not digitized here.
- **The Minister today:** the Ministry of Agriculture formed on 20 November 2026 is not yet in the
  administration listing.
- **Other amendments:** Miscellaneous Statutes Amendment Act, 1978, c. 28 (board size) and
  2023-10-261 (s. 16) are not yet in the chain.
