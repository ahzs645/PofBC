# Salary disclosure and financial statements: what the Legislative Library archive holds

514 findings in `salaries.json`: 6 conflicts, 66 settles, 235 narrows, 1 corroborates, 206 leads. Page numbers are PDF pages; `h` numbers are item handles. No names or pay rows were copied.

How far the checks went:
- "Settles" on a compiled year means the compiled **amounts** agree with the official schedule. Names and titles were not compared.
- "Narrows" means the schedule was found and read on at least one page. The rows still have to be extracted.
- "Lead" means the filing is listed in the catalogue and was **not opened**.
- 175 of the 293 salary rows marked settles or narrows have a signed approval. The others say "signature not checked" or "not located". About 100 schedules are scans with no usable text; they were read by eye.

## Conflicts: compiled rows on the site that look wrong (fix these first)

| Employer, year | What is wrong | Official schedule |
|---|---|---|
| Columbia Basin Trust 2020/21 | All 306 compiled rows are identical to Community Living BC rows (27,063,316). True total over $75,000 is 4,613,120 | h302094, ends p50 |
| Camosun College 2023/24 | All 515 rows repeat 2022/23. True total 64,382,428 | h238899, p41-53 |
| Royal Roads University 2020/21 | 218 of 223 rows are 2021/22 pay; none match the true 2020/21 schedule | h239589, p34-38 |
| Innovate BC 2023/24 | None of the 12 rows match. True total 1,635,999 | h227055, p27-32 |
| Columbia Power 2020/21 | 8 compiled rows (943,948), but the filing says it had no employees | h296834, p46 (also check 2019/20, h296840) |
| College of the Rockies 2020/21 | Compiled total is $177,199 above the printed total | h239572, p37-41 |

## Settled

- **52 compiled employer-years agree with the official schedule.** Examples: UBC, SFU 2023/24, UVic 2020/21, TRU, UNBC, Douglas, KPU, Langara, VIU 2023/24, VCC, JIBC, Selkirk, BC Transit, Liquor Distribution Branch, Transportation Investment Corporation, Legal Aid BC, Destination BC. Filter on `status: settles` for the full list and any small difference.
- **UNBC 2025/26:** the final, signed filing (September 18, 2026) is h345112. It lifts the draft hold.
- **8 years officially nil:** Columbia Power 2025/26, BC Transportation Financing Authority 2025/26, Transportation Investment Corporation 2008/09, Silverton 2024, Jumbo Glacier 2019 and 2020, Fraser Region Interim Aboriginal Authority 2007/08, Menno 2025/26.
- **5 missing financial statements found:** Creston Valley Wildlife trust fund 2013/14 (h315471), Fisheries Renewal BC 2000/01 (h284594, p82-84), BC Securities Commission 2010/11 (h271436, p46-50) and 2019/20 (h271492, p25-31), Industry Training and Apprenticeship Commission 2000/01 (h284330, p19-24 on).

## Narrowed

- **232 employer-years** (233 filings; Selkirk 2024/25 was filed twice with the same totals) have their schedule located, with pages, printed totals and approval status:
  - *Universities and colleges:* 2020/21 to 2025/26, most institutions.
  - *Municipalities and regional districts:* mostly 2024, some 2019 to 2023.
  - *Crown bodies:* BC Hydro 2001/02, 2010/11, 2011/12, 2024/25 and 2025/26; 15 BC Transit years from 2004/05 to 2024/25; BC Assessment 1991, 2001 and 2025/26; TransLink 2007 and 2019; BC Transmission Corporation 2003/04 and 2010/11.
- **Public Accounts 1951/52 to 1960/61 are in the archive**, though the repo says 1951-52 to 1959-60 are not covered. The 1959/60 volume (h88901, 182 MB) was not opened.
- **Naming threshold:** $35,000 in 1991; $50,000 up to the year ended March 2002; $75,000 by the year ended March 2003 (B.C. Reg. 249/2002, OIC 813/2002).

## Cautions for extraction

- **Two year labels for one year.** Many Metro Vancouver bodies have compiled "2023/24" or "2020/21" rows that duplicate the official calendar 2023 or 2020 rows: Burnaby, Maple Ridge, both North Vancouvers, Pitt Meadows, Port Coquitlam, Port Moody, Surrey, Saanich, West Vancouver, Belcarra, Metro Vancouver, Transit Police, WorkSafeBC. Seen in the repo data, not in an archive item.
- **Royal BC Museum 2023/24:** 33 compiled rows duplicate official 2022/23 rows (repo data).
- **Columbia Basin Trust 2017/18** (h302089, p44): compiled rows mix salary with salary plus benefits. Re-extract.
- **TRU 2021/22** (h239669): the approval page, p75, is unsigned and undated.
- **Misprinted years:** Radium 2024 p31 is headed 2023; Coquitlam 2024 total lines say 2023; Jumbo 2019 is headed 2018; Forestry Innovation Investment 2006/07 running heads say 2008. The JSON notes say how each year was confirmed.
- **Board pay only:** Knowledge Network 2013 and Pacific Carbon Trust 2013/14.

## Misses (not found in the archive; they may exist elsewhere)

Searched by employer name and former names, by series title ("Financial Information Act", "statement of financial information", "schedule of remuneration") and by year.

- **School districts:** no remuneration schedules. The archive has only their audited statements (2018/19 to 2024/25) and executive compensation. SD57 2022/23 was not found.
- **Police boards:** no schedules.
- **No Financial Information Act filing found:** BC Securities Commission, BC Utilities Commission, BC Pension Corporation, BCI, ICBC, Technical Safety BC, BC Ferries, Okanagan Falls.
- **Financial statements series only, not opened for schedules:** WorkSafeBC, BC Lottery Corporation, BC Housing.
- **Colleges and universities before 2020/21:** their filings start in 2020/21, so North Island College 2019/20 and BCIT 2013/14 were not found.
- **Filings opened that contain no remuneration schedule:** PavCo 2004/05, Lillooet 2024.
- **Financial statements still missing:** Discovery Enterprises, Vancouver Trade and Convention Centre and Forest Renewal BC 2000/01; BC Arts Council 2001/02 (none in the text of h273599); Provincial Rental Housing 2002/03; Leading Edge Endowment Fund and BC Enterprise Corporation 2010/11; Pacific Carbon Trust 2007/08 (none located in h329700); Bella Coola and R.W. Large hospitals; Mount St. Mary 2010/11 and 2019/20.
- **Restricted (HTTP 401):** Coast Mountain College 2017/18 (h42831), 2020/21 (h42835; open copy at h239719) and 2025/26 (h345437); Fraser Valley RD 2016 (h21643); Kootenay Boundary RD 2005 (h21366) and 2024 (h21358).

## Best next leads

1. Replace the six conflicting cohorts from the schedules above.
2. Extract the located filings that have a text layer and a signed approval (`readable` and `approval` fields).
3. Work through the unopened filings: 1,049 for 202 employers, grouped as year:handle in the lead rows. Most are earlier or later years of employers already checked.
4. Executive compensation series: 2,181 items, 2007/08 to 2024/25 (control key 443013).
5. Scans to read by eye: BC Hydro 2011/12 employee lists (h274840, p47 on) and Royal BC Museum 2017/18 (h309424).
6. Columbia Basin Trust 2009/10 filing, not opened.
