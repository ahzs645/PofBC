"""Write the README's table of collected schedules (section D) from suppliers/index.csv.

Usage (from the repository root):

    python3 -I research/finance/scripts/readme_schedules.py research/finance           # write
    python3 -I research/finance/scripts/readme_schedules.py research/finance --check   # verify

The table sits between the markers <!-- collected-schedules:start --> and <!-- collected-schedules:end -->
in research/finance/README.md, so its rows, totals, matches and measures are always index.csv's,
never a hand copy that drifts (the counts it used to give fell behind each re-match). --check writes
nothing and exits 1 when the README's table is not what index.csv gives.
"""

import csv
import os
import sys
from decimal import Decimal

START = '<!-- collected-schedules:start -->'
END = '<!-- collected-schedules:end -->'
BASIS = {'cash': 'cash', 'accrual': 'accrual', 'payments-and-invoices': 'payments and invoices', 'unspecified': 'not stated'}


def money(text):
    if text == '':
        return '–'
    value = Decimal(text)
    return f'{value:,.2f}' if value != value.to_integral_value() or '.' in text else f'{value:,.0f}'


def table(rows):
    out = ['| Payer (`payer_id`) | Kind | Period | Document | PDF pages | Rows | Printed totals (listed / at or under / all) | Parsed | Reconciled | Matched | Measure |',
           '|---|---|---|---|---|---:|---|---:|---|---|---|']
    seen = set()
    for r in rows:
        first = r['document_url'] not in seen
        seen.add(r['document_url'])
        document = f'[{r["document_title"]}]({r["document_url"]})' if first else 'the same document'
        period = f'{r["period_label"]} ({r["period_start"]} to {r["period_end"]})'
        pages = r['pdf_page_first'] if r['pdf_page_first'] == r['pdf_page_last'] else f'{r["pdf_page_first"]}–{r["pdf_page_last"]}'
        totals = ' / '.join(money(r[k]) for k in ('listed_total_as_printed', 'under_threshold_total_as_printed', 'grand_total_as_printed'))
        matched = f'{int(r["matched_rows"]):,} rows, ${money(r["matched_total"])}'
        measure = f'{BASIS.get(r["basis"], r["basis"])} ({"stated" if r["basis_stated"] == "yes" else "read from its words"})'
        out.append(f'| {r["payer_as_printed"]} (`{r["payer_id"]}`) | {r["kind"]} | {period} | {document} | {pages} | {int(r["rows"]):,} | {totals} | {money(r["parsed_total"])} | {r["reconciled"]} | {matched} | {measure} |')
    kinds = {k: sum(1 for r in rows if r['kind'] == k) for k in ('supplier-payment', 'grant')}
    lead = (f'{len(rows)} schedules from {len({r["document_url"] for r in rows})} documents: {kinds["supplier-payment"]} of payments to suppliers '
            f'(`kind` `supplier-payment`) and {kinds["grant"]} of grants and contributions (`kind` `grant`). Generated from `suppliers/index.csv` '
            f'by `scripts/readme_schedules.py`.')
    return '\n'.join([START, '', lead, '', *out, '', END])


def main():
    finance = sys.argv[1]
    check = '--check' in sys.argv
    with open(os.path.join(finance, 'suppliers', 'index.csv'), newline='') as f:
        rows = list(csv.DictReader(f))
    path = os.path.join(finance, 'README.md')
    text = open(path).read()
    if START not in text or END not in text:
        raise SystemExit(f'{path}: the markers {START} and {END} are missing')
    before, rest = text.split(START, 1)
    _, after = rest.split(END, 1)
    new = before + table(rows) + after
    if check:
        if new != text:
            print(f'{path}: the collected-schedules table is not what suppliers/index.csv gives (run without --check)', file=sys.stderr)
            sys.exit(1)
        return
    open(path, 'w').write(new)


if __name__ == '__main__':
    main()
