"""Match one schedule of payments to suppliers to site bodies and write its matched rows.

Usage (from the repository root):

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    node research/finance/scripts/dump_episodes.mjs research/finance/cache/episodes.json
    python3 -I research/finance/scripts/build_suppliers.py <payer_id> <schedule_key> \
        <cache rows.csv> research/finance/cache/bodies.json research/finance/suppliers \
        [--episodes research/finance/cache/episodes.json] [--check]

<schedule_key> names the schedule's file: its period_label for a schedule of payments to suppliers
(kind supplier-payment, "2024-25"), or the label with "-grants" for a schedule of grants and
contributions (kind grant, "2024-25-grants"), which a body may print beside its supplier schedule for
the same period. <cache rows.csv> is the full parse written by extract_supplier_schedule.py. The
schedule's row in suppliers/index.csv is written by hand first (the document, its URL and title, the
kind, the period, the threshold, the basis, the printed totals, the note); this script fills in the
columns it can count: pdf_page_first, pdf_page_last, rows, parsed_total, reconciled, matched_rows and
matched_total.

A supplier is matched by the same resolver as the Government Transfers and the Province's supplier
payments (finance_identity.py), in order:

  1. decision  suppliers/alias-decisions.csv, read by hand: a spelling and the body it is, or a blank
               body to keep it out. A decision with a blank payer_id holds for every payer; one with a
               payer_id holds for that payer's schedules and wins over a blank one; one with a payer_id
               and a period_label holds for that one schedule and wins over both. Only a decision
               can name a ministry: its body_id is then an atlas ministry episode (from --episodes,
               dumped by dump_episodes.mjs), which must have stood in the schedule's period. Ministry
               names are never matched by rule, since one name runs through several episodes. A
               decision can also name an entity in suppliers/entities.csv (a municipality that
               reports its own schedule). Then the shared identity-decisions.csv, which may be dated;
  2. school-district  "SCHOOL DISTRICT NO 57 …", "School District #57": the district by its number;
  3. name      the supplier's words equal one of a body's or entity's names, with "British Columbia" read as "BC"
               and a corporate suffix (Ltd., Inc., Corporation, Society) ignored. A spelling that names
               more than one body is kept out.

A body matched by rule 2 or 3 must have stood during the schedule's period (its established and ended
dates, where the site records them); otherwise the row is kept out and reported.

Writes:
  suppliers/<payer_id>/<schedule_key>.csv  the matched rows, in printed order:
                         supplier_as_printed, amount, pdf_page, source_row, body_id, match_rule
  suppliers/index.csv    the counted columns of this schedule's row
  <cache>/match-report.csv  beside rows.csv, never committed: every row with what the rules made of
                         it, for reading the unmatched list by eye

Every individual and every unmatched organization is kept out of the committed files. --check writes
nothing and exits 1 when a committed file differs from what would be written.
"""

import csv
import io
import json
import os
import re
import sys
from collections import defaultdict
from decimal import Decimal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import transfers_common as t  # noqa: E402
# The same identities and rules as build_transfers.py and build_crf_suppliers.py: one resolver.
from finance_identity import ENTITY_COLUMNS, Identities, stood  # noqa: E402

INDEX_COLUMNS = ['payer_id', 'payer_as_printed', 'kind', 'period_label', 'period_start', 'period_end', 'document_title',
                 'document_url', 'schedule_title', 'pdf_page_first', 'pdf_page_last', 'threshold', 'basis', 'basis_stated',
                 'basis_wording', 'unit',
                 'rows', 'listed_total_as_printed', 'under_threshold_total_as_printed', 'grand_total_as_printed',
                 'parsed_total', 'reconciled', 'matched_rows', 'matched_total', 'method', 'checked', 'note']
# What a schedule's amounts are (`basis`), whether the document says so (`basis_stated` yes) or it is read
# from the schedule's own words (no), and those words with their page (`basis_wording`). A schedule that
# says nothing on whether its amounts were paid is `unspecified`, never cash by default.
BASES = ('cash', 'accrual', 'payments-and-invoices', 'unspecified')
# What a schedule is: payments to suppliers for goods and services, or grants and contributions. The two
# are different relationships and never one schedule; a grants schedule's file key carries "-grants".
KINDS = {'supplier-payment': '', 'grant': '-grants'}
ROW_COLUMNS = ['supplier_as_printed', 'amount', 'pdf_page', 'source_row', 'body_id', 'match_rule']
DECISION_COLUMNS = ['supplier_as_printed', 'payer_id', 'period_label', 'body_id', 'note']


def money(value):
    """A Decimal as the schedules print it: whole dollars, or two decimals when there are cents."""
    return str(value.quantize(Decimal(1))) if value == value.to_integral_value() else f'{value:.2f}'


def csv_text(columns, rows):
    out = io.StringIO()
    w = csv.DictWriter(out, columns, lineterminator='\n')
    w.writeheader()
    w.writerows(rows)
    return out.getvalue()


def read_csv(path, columns):
    with open(path, newline='') as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != columns:
            raise SystemExit(f'{path}: the header must be {",".join(columns)}')
        return list(reader)


def schedule_key(entry):
    """The schedule's file name without .csv: its period label, with "-grants" for a grants schedule."""
    return entry['period_label'] + KINDS[entry['kind']]


def episode_stood(episode, start, end):
    """Whether a ministry episode stood at some point in [start, end]. Episodes are kept in whole
    years (the year the ministry took the name, the year it lost it), so the years are compared."""
    return episode['from'] <= int(end[:4]) and (episode['to'] is None or episode['to'] >= int(start[:4]))


def main():
    args = sys.argv[1:]
    check = '--check' in args
    args = [a for a in args if a != '--check']
    episodes = {}
    if '--episodes' in args:
        i = args.index('--episodes')
        episodes = {e['id']: e for e in json.load(open(args[i + 1]))}
        del args[i:i + 2]
    payer, period, rows_path, bodies_path, out_dir = args

    identities = Identities(bodies_path, os.path.dirname(os.path.normpath(out_dir)))
    bodies = identities.bodies

    index_path = os.path.join(out_dir, 'index.csv')
    index = read_csv(index_path, INDEX_COLUMNS)
    for r in index:
        if r['basis'] not in BASES or r['basis_stated'] not in ('yes', 'no') or not r['basis_wording']:
            raise SystemExit(f'index.csv: {r["payer_id"]} {r["period_label"]} basis {r["basis"]!r}, stated {r["basis_stated"]!r}, with its wording')
        if r['kind'] not in KINDS:
            raise SystemExit(f'index.csv: {r["payer_id"]} {r["period_label"]} has kind {r["kind"]!r}, not one of {", ".join(KINDS)}')
    entry = next((r for r in index if r['payer_id'] == payer and schedule_key(r) == period), None)
    if entry is None:
        raise SystemExit(f'index.csv: write the row for {payer} {period} by hand first (document, period, printed totals)')
    start, end = entry['period_start'], entry['period_end']
    entities = {r['entity_id'] for r in read_csv(os.path.join(out_dir, 'entities.csv'), ENTITY_COLUMNS)}
    if payer not in bodies and payer not in entities:
        raise SystemExit(f'{payer} is neither a site body nor in entities.csv')

    decisions = {}
    # A decision holds for every payer (blank payer_id), for one payer's schedules, or for one of its
    # schedules only (payer_id and period_label: a ministry printed under its old name after a rename
    # is a different episode each year). The narrowest wins.
    rank = lambda row: (2 if row['period_label'] else 1 if row['payer_id'] else 0)
    for row in read_csv(os.path.join(out_dir, 'alias-decisions.csv'), DECISION_COLUMNS):
        if row['payer_id'] not in ('', payer) or row['period_label'] not in ('', entry['period_label']):
            continue
        if row['period_label'] and not row['payer_id']:
            raise SystemExit(f'alias-decisions.csv: {row["supplier_as_printed"]} names a period but no payer')
        body_id = row['body_id']
        if body_id in entities:
            pass  # a reporting entity the atlas does not hold (suppliers/entities.csv): no dates to check
        elif body_id in episodes:
            if not episode_stood(episodes[body_id], start, end):
                e = episodes[body_id]
                raise SystemExit(f'alias-decisions.csv: {body_id} ({e["from"]} to {e["to"] or "today"}) did not stand in {start} to {end}')
        elif body_id and body_id not in bodies:
            raise SystemExit(f'alias-decisions.csv: {body_id} is not a site body, an entity or a ministry episode'
                             + ('' if episodes else ' (pass --episodes for a ministry)'))
        elif body_id and not stood(bodies[body_id], start, end):
            raise SystemExit(f'alias-decisions.csv: {body_id} did not stand in {start} to {end}')
        key = t.payee_key(row['supplier_as_printed'])
        if key not in decisions or rank(row) > rank(decisions[key]):
            decisions[key] = row

    def match(key):
        if key in decisions:
            row = decisions[key]
            return (row['body_id'] or None, 'decision', row['note'])
        body, rule, note = identities.resolve(key, start, end)
        return (body, rule or '', note)

    parsed = read_csv(rows_path, ['ordinal', 'supplier_as_printed', 'amount', 'pdf_page', 'column', 'line'])
    matched, report, used = [], [], set()
    for row in parsed:
        key = t.payee_key(row['supplier_as_printed'])
        body, rule, note = match(key)
        if rule == 'decision':
            used.add(key)
        report.append({'source_row': row['ordinal'], 'supplier_as_printed': row['supplier_as_printed'], 'amount': row['amount'],
                       'pdf_page': row['pdf_page'], 'body_id': body or '', 'rule': rule, 'note': note})
        if body:
            matched.append({'supplier_as_printed': row['supplier_as_printed'], 'amount': row['amount'], 'pdf_page': row['pdf_page'],
                            'source_row': row['ordinal'], 'body_id': body, 'match_rule': rule})

    parsed_total = sum(Decimal(r['amount']) for r in parsed)
    pages = [int(r['pdf_page']) for r in parsed]
    listed = entry['listed_total_as_printed']
    entry.update({
        'pdf_page_first': str(min(pages)), 'pdf_page_last': str(max(pages)), 'rows': str(len(parsed)),
        'parsed_total': money(parsed_total),
        'reconciled': 'yes' if listed and Decimal(listed) == parsed_total else 'no',
        'matched_rows': str(len(matched)), 'matched_total': money(sum((Decimal(r['amount']) for r in matched), Decimal(0))),
    })

    # The printed totals in index.csv are typed by hand: each must be one the extractor read.
    totals_path = os.path.join(os.path.dirname(rows_path), 'totals.csv')
    if os.path.exists(totals_path):
        printed = {Decimal(r['amount']) for r in read_csv(totals_path, ['label', 'count', 'amount', 'pdf_page'])}
        for column in ('listed_total_as_printed', 'under_threshold_total_as_printed', 'grand_total_as_printed'):
            if entry[column] and Decimal(entry[column]) not in printed:
                raise SystemExit(f'index.csv: {column} {entry[column]} is not a total printed in the schedule ({totals_path})')

    files = {
        os.path.join(out_dir, payer, f'{period}.csv'): csv_text(ROW_COLUMNS, matched),
        index_path: csv_text(INDEX_COLUMNS, index),
    }
    stale = []
    for path, text in files.items():
        current = open(path).read() if os.path.exists(path) else None
        if current != text:
            stale.append(path)
            if not check:
                os.makedirs(os.path.dirname(path), exist_ok=True)
                with open(path, 'w') as f:
                    f.write(text)
    if not check:
        with open(os.path.join(os.path.dirname(rows_path), 'match-report.csv'), 'w') as f:
            f.write(csv_text(['source_row', 'supplier_as_printed', 'amount', 'pdf_page', 'body_id', 'rule', 'note'], report))

    print(f'{payer} {period}: {len(parsed)} rows, {money(parsed_total)} parsed (printed listed total {listed or "none"}, '
          f'reconciled {entry["reconciled"]}); matched {len(matched)} rows, {entry["matched_total"]}, '
          f'{len({r["body_id"] for r in matched})} bodies', file=sys.stderr)
    for r in report:
        if r['rule'] in ('ambiguous', 'not-standing'):
            print(f'  kept out ({r["rule"]}): {r["supplier_as_printed"]}: {r["note"]}', file=sys.stderr)
    # A decision for every payer need not appear in each schedule; one made for this payer should.
    for key, row in decisions.items():
        if key not in used and row['payer_id']:
            print(f'  alias-decisions.csv: {key} (decided for {payer}) is not in this schedule', file=sys.stderr)
    if check and stale:
        for path in stale:
            print(f'  out of date: {path}', file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
