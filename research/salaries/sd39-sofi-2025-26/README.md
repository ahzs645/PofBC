# Vancouver School District (SD39), fiscal 2025/26

Source: [district-issued final Statement of Financial Information](https://media.vsb.bc.ca/media/Default/medialib/2025-2026-statement-of-financial-information.7838be94596.pdf), 121 physical pages. The declaration on [physical page 3](https://media.vsb.bc.ca/media/Default/medialib/2025-2026-statement-of-financial-information.7838be94596.pdf#page=3) states that the original was signed on December 2, 2026. The published copy does not authenticate the original signatures digitally. This collection does not include either PDF.

| Published schedule | Rows | Remuneration | Expenses |
|---|---:|---:|---:|
| Employees over C$75,000, excluding elected officials | 3,374 | C$364,455,412 | C$1,050,007 |
| Elected officials schedule, including student trustees | 11 | C$341,507 | C$14,322 |

Results match the printed whole-dollar controls on physical pages 55 and 109. Rows cite physical PDF pages. Poppler column text and MuPDF word coordinates independently agree on name fields, position, literal amounts, page, order and multiplicity. A comparison with pages 61–115 of the November 18 committee packet found no change in the normalized named rows; only the certified final is the import source.

The reported amounts are remuneration and expenses, not base salary. This is not an employee roster. Printed dashes stay null; negative expense adjustments are preserved. Aggregate-only amounts, supplier payments and statutory contributions are not imported.

Reproduce from the exact district PDF with Poppler and PyMuPDF installed:

```sh
python3 -I scripts/import_sd39_sofi_2025_26.py /path/to/final.pdf --out research/salaries/sd39-sofi-2025-26
npm run build:salaries
npm run check:salaries
```
