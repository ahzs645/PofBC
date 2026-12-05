# School District No. 57: 2025/26 remuneration

Source: [district-issued final Statement of Financial Information](https://sd57.bc.ca/wp-content/uploads/2026/11/2025-26-Statement-of-Financial-Information.pdf), fiscal year ended June 30, 2026. The declaration on physical PDF page 3 records the original chair signature dated November 19, 2026 and the original superintendent and secretary-treasurer signatures dated November 13, 2026. This is evidence of the published declaration, not cryptographic authentication of the signatures.

The final is 77 pages, 1,460,814 bytes, SHA-256 `2ec7514c120ebcdbadb6e415ff87f07988cb2cc7094f8d8874a6c20488533564`. It was verified from the saved official source; this does not verify a Wayback capture. No unsigned draft or additional material from the source bundle is included.

| Published cohort | Named rows | Remuneration | Expenses |
|---|---:|---:|---:|
| Employees over $75,000 (physical PDF pages 57–72) | 862 | $92,268,461.47 | $899,207.61 |
| Elected officials (physical PDF page 57) | 7 | $175,255.92 | $30,639.59 |

The two cohorts reconcile exactly to the printed named subtotals. The under-threshold totals ($53,241,805.01 in remuneration and $440,683.02 in expenses) are excluded from the individual data. Adding them back reconciles to the printed employee-and-elected-official total ($145,685,522.40 and $1,370,530.22). This is a fiscal-year remuneration disclosure, not base salary or a complete staff roster. Published dash expense cells stay null. No new identity links are inferred.

Run with Poppler `pdftotext` and PyMuPDF 1.26.6:

```sh
python3 -I scripts/import_sd57_sofi_2025_26.py /path/to/signed-final.pdf \
  --out research/salaries/sd57-sofi-2025-26
npm run build:salaries
npm run check:salaries
```

The importer compares the physical page, cohort, name, position and literal money cells in Poppler's layout output against a separate MuPDF geometry read. Neither the full PDF nor unrelated disclosure schedules are copied here.
