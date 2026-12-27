# Compiled rows filed under the wrong employer or year, 27 December 2026

Six employer-years in the compiled snapshot (`pssdb-2026-10-22`) carried another employer's or
another year's pay. The official filings replace them. Another reported case did not hold and is
unchanged. Files here give counts and totals only, apart from the extracted schedules themselves.

## What changed

| Employer and year | Compiled rows withdrawn | What those rows were | Now published |
| --- | ---: | --- | --- |
| Columbia Basin Trust 2020/21 | 306 | Community Living BC's 2020/21 schedule | 44 official rows |
| Camosun College 2023/24 | 515 | The college's 2022/23 schedule | 594 official rows |
| Royal Roads University 2020/21 | 223 | A misread copy of its 2021/22 schedule | 205 official rows |
| Innovate BC 2023/24 | 12 | Its 2022/23 schedule | 14 official rows |
| Royal BC Museum 2023/24 | 33 | Its 2022/23 schedule | 55 official rows, already published |
| Columbia Power 2020/21 | 8 | Its 2019/20 schedule | No employees reported; the 8 rows are published from the 2019/20 filing under 2019/20 |

[`comparison.json`](comparison.json) records the match counts. None of the withdrawn pay belongs to
the year and employer it was shown under. Royal Roads is the only inexact copy: 218 of 223 amounts
are identical and the other five differ by one misread digit. The museum's match is in whole dollars,
because its filing prints cents.

## Reconciliation

| Schedule | PDF pages | Rows | Remuneration | Difference | Expenses | Difference |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Columbia Basin Trust 2020/21 | 50 | 44 | 4,853,605 | 0 | 62,823 | 0 |
| Columbia Power 2019/20 | 51 | 8 | 943,948 | 0 | 3,648 | 0 |
| Innovate BC 2023/24 | 28 | 14 | 1,635,999 | 0 | 100,637 | 0 |
| Royal Roads University 2020/21 | 34–38 | 205 | 23,538,962 | −8 | 262,154 | +1 |
| Camosun College 2023/24 | 41–53 | 594 | 64,382,424 | −4 | 1,445,305 | 0 |

- Differences are row sum minus printed total. All rows are whole dollars, and an unexplained
  difference fails the importer once it exceeds what rounding that many rows can produce
  (three standard deviations, `3 × √(rows ÷ 12)`).
- Royal Roads prints no total for the named employees. The control is its printed total for all
  employees minus its printed total for those under $75,000.
- Columbia Basin Trust prints salaries (4,613,120) and an allowance in lieu of benefits separately.
  Remuneration here is the schedule's Total Remuneration column, which is what its $75,000 threshold
  applies to.
- Camosun's schedule leaves out employees who are board members, and severance, so it is not marked
  as a complete employee schedule. An earlier extraction was held over an unexplained $506 in
  expenses. It had skipped an employee printed with $0 pay and $506 in expenses.
- A second reader, macOS PDFKit, found every name, title and amount
  ([`second-reader.json`](second-reader.json)). The Trust and Innovate BC pages read column by column
  there, so their row alignment was checked by eye against the page.

## Reported but not changed

**College of the Rockies 2020/21.** The compiled rows were reported to total $177,199 more than the
[filing](https://digitalcollections.llbc.leg.bc.ca/handle/123456789/239572). All 129 amounts are in
that filing: 127 in the list of employees over $75,000 and two, together 177,184, in the governors'
schedule on page 37. The remaining $15 is in the filing, whose rows sum to 12,669,194 against a
printed 12,669,179. The rows are the right people, year and pay. They still have eight missing
expense amounts (34,803 in total) and about ten misread spellings, and stay labelled as compiled.

**Community Living BC 2020/21.** It keeps 612 rows: 306 official and the same 306 from the compiled
snapshot. That is an approved retention
(`retainCompiledPartition` in
[`source-qualifications.json`](../source-follow-through-2026-11-02/source-qualifications.json)), so it
was left alone. The two sets match on every name, amount and expense.

## Counting each payment once

28 employer-years hold both an official schedule and a compiled copy of it. Both stay in the exports
and the name search. Since this date the counts, totals, medians, rankings and title averages leave
out a compiled row that repeats a payment in the employer's own report for the same year: 78,680 of
the 78,762 compiled rows in those years. The other 82 have no counterpart, such as board members the
report lists elsewhere, and are still counted. The rule is in `src/salaries/repeats.js`;
`scripts/check-salary-exports.mjs` recounts from the exports.

A compiled list labelled 2023/24 can also repeat a municipality's calendar-year report for 2023.
Those are in separate year columns, so no year is counted twice, and they are unchanged.

## Open lead

Innovate BC's [2022/23 filing](https://digitalcollections.llbc.leg.bc.ca/handle/123456789/227051)
(pages 28–29, 12 employees, 1,414,046 and 143,070) is verified in `comparison.json` but not imported.

## How the withdrawal works

`retiredPublishedCompiledGroups` in [`sources.json`](sources.json) names each group by row count and
hash. The build refuses a retirement that does not match the published baseline, lacks a reason, or
leaves any of its rows published. The snapshot itself is unchanged. Name reviews made before this
date pinned whole cohorts, so they are checked against the rows as they then stood
(`scripts/lib/retired-compiled-rows.mjs`), and a reviewed link is published only while both spellings are.

## Reproduce

```sh
python3 -I scripts/import_compiled_corrections_2026_12_27.py PDF_DIR --second-reader READER --check
node --test scripts/compiled-corrections.test.mjs
npm run build:salaries && npm run check:salaries
```

The importer needs PyMuPDF. `PDF_DIR` holds the archive files named by bitstream ID, whose hashes it
checks. `READER` is `scripts/pdfkit_page_text.swift` compiled with `swiftc`.
