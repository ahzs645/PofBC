"""Match the Province's "Other Supplier Payments" payees to site bodies and write the matched rows.

Usage (from the repository root):

    node research/finance/scripts/dump_bodies.mjs research/finance/cache/bodies.json
    python3 -I research/finance/scripts/build_crf_suppliers.py \
        research/finance/cache/crf-suppliers  research/finance/cache/bodies.json  research/finance
    # the same with --check writes nothing and exits 1 if a committed file is out of date

The catalogue dataset *CRF Detailed Schedules of Payments – Other Supplier Payments*
(https://catalogue.data.gov.bc.ca/dataset/f6bad1d5-d1dc-4fdd-a076-650f55cc3fbc, Open Government
Licence – British Columbia) holds one file per fiscal year, FYE 2007 to FYE 2026: the supplier's name
and the amount the Consolidated Revenue Fund paid it in the year, for every supplier paid $25,000 or
more. **No row names a paying ministry**: the payer is the Consolidated Revenue Fund as a whole, and
nothing here attributes a payment to a ministry.

The files are read by their content, not their catalogue label: FYE 2025 is labelled CSV but is an
Excel workbook (XLSX), read with the standard library (zipfile and ElementTree). The CSV files differ
in small ways: title lines above the header (FYE 2020 on), header spellings ("Name", "NAME",
"Reported Supplier Name"), amounts with stray spaces and ".00", trailing empty columns, editing notes
in a third column (FYE 2011, FYE 2017), a printed grand total on a line with no name (FYE 2010), and
two encodings (UTF-8 to FYE 2014, Windows-1252 from FYE 2015, where the only non-ASCII character is
an en dash).

A supplier is matched to a body exactly as the Government Transfers are (build_transfers.py, through
transfers_common.payee_key): the hand decisions in crf-suppliers/alias-decisions.csv; school districts
by number; then a name whose words equal one of a body's names, a spelling naming more than one body
being kept out. One rule is added: a body matched by school district or name must have stood during
the fiscal year (its atlas dates), or the row is kept out and reported; a decision whose body did not
stand fails the run.

Lines that are not one supplier (the Province's debt servicing, revenue refunds, juror and witness
payments, "MISCELLANEOUS UNDER 25K" and the like) are listed by hand in
crf-suppliers/aggregate-lines.csv. They stay in the file's rows and total, are never matched, and
are counted apart in totals.csv so their share can be shown.

Thousands of payees are individuals. Nothing here writes a payee that is not matched to a site body:
the raw files stay in the cache, which is not committed. The review list of unmatched spellings
(cache/crf-suppliers/unmatched.csv) is written to the cache only.

Writes (under <out>/crf-suppliers/):
  fye<YYYY>.csv   the matched rows of each year, as printed: supplier, amount, body, rule, and
                  source_row, the row of the catalogue file as a spreadsheet shows it (title lines
                  count; for the XLSX, the sheet's own row number)
  totals.csv      each file's format, header row, rows and total, aggregate and matched rows, and the
                  Public Accounts' printed total for the schedule (summary.csv) it reconciles to
  aliases.csv     every spelling matched to a body, or kept out by decision, with the years seen
"""

import csv
import io
import json
import os
import re
import sys
import urllib.request
import zipfile
from collections import defaultdict
from xml.etree import ElementTree as ET

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import transfers_common as t  # noqa: E402
from build_transfers import NOT_A_BOARD, SCHOOL, strip  # noqa: E402

DATASET = 'https://catalogue.data.gov.bc.ca/dataset/f6bad1d5-d1dc-4fdd-a076-650f55cc3fbc'
FILES = {
    2007: 'resource/2fc03679-a285-4591-8711-25a7c7354e7c/download/fye-2007-suppliers-to-bc-government.csv',
    2008: 'resource/2459640c-4460-4efd-a1da-d79e4c5c89b2/download/fye-2008-suppliers-to-bc-government.csv',
    2009: 'resource/ed153614-7667-46d7-9a85-bcfab9eb72d4/download/fye-2009-suppliers-to-bc-government.csv',
    2010: 'resource/a04a46f7-d43b-4253-953c-f0adf33b6bff/download/fye-2010-suppliers-to-bc-government.csv',
    2011: 'resource/1b317a29-0939-4d70-a91f-b37be0ee2a43/download/fye-2011-suppliers-to-bc-government.csv',
    2012: 'resource/2fba344c-edec-4c9b-ba8f-ca3da98ceeb4/download/fye-2012-suppliers-to-bc-government.csv',
    2013: 'resource/fcc7b84e-3a1e-498b-949b-802a93f5347c/download/fye-2013-suppliers-to-bc-government.csv',
    2014: 'resource/9f638387-cf51-48d1-bf67-5adb31ac88b4/download/fye-2014-suppliers-to-bc-government.csv',
    2015: 'resource/8d16a181-ffa7-405f-99c7-aa8d12777fc4/download/fye-2015-suppliers-to-bc-government.csv',
    2016: 'resource/01c5de3f-0993-49c1-9cdd-91f2e768202a/download/fye-2016-suppliers-to-bc-government.csv',
    2017: 'resource/237a7c70-7acb-4e89-be64-23c2fec61f0d/download/fye17-other-suppliers.csv',
    2018: 'resource/aacac7d2-52f6-427b-aab5-87eb5635185d/download/fye-18-other-suppliers.csv',
    2019: 'resource/54473f32-6ba5-4075-984a-745fef3c5806/download/fye19-other-suppliers.csv',
    2020: 'resource/0b246d63-3d96-49d7-a249-655c39dc4c7d/download/fye20-other-suppliers.csv',
    2021: 'resource/14fd1505-45d1-42cc-93d2-f630b85f3f61/download/fye21-other-suppliers.csv',
    2022: 'resource/35ae9c10-43ad-49cd-bf90-124cd2f47d3a/download/fye22-other-suppliers.csv',
    2023: 'resource/31c862f8-d17c-4b8a-aba3-830fcc62eb6c/download/fye23-other-suppliers.csv',
    2024: 'resource/24ec8890-5d43-4115-998d-46481dec3971/download/fye24-other-suppliers.csv',
    2025: 'resource/96785db7-9278-4bca-a864-c97b80332c32/download/fye25-other-suppliers.xlsx',
    2026: 'resource/5345a4b9-a68c-4f80-b6f6-a6d01fe4db27/download/fye26-other-suppliers.csv',
}
HEADER = re.compile(r'\s*(name|reported supplier name)\s*', re.I)
NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
REL = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'


def url_of(fye):
    return f'{DATASET}/{FILES[fye]}'


def fetch(cache, fye):
    path = os.path.join(cache, os.path.basename(FILES[fye]))
    if not os.path.exists(path):
        os.makedirs(cache, exist_ok=True)
        urllib.request.urlretrieve(url_of(fye), path)
    return path


def column(ref):
    return re.match(r'[A-Z]+', ref).group(0)


def xlsx_rows(path):
    """The first sheet of a workbook as [(spreadsheet row number, [column A text, column B text])]."""
    with zipfile.ZipFile(path) as z:
        strings = []
        if 'xl/sharedStrings.xml' in z.namelist():
            for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', NS):
                strings.append(''.join(node.text or '' for node in si.iter(f'{{{NS["m"]}}}t')))
        book = ET.fromstring(z.read('xl/workbook.xml'))
        first = book.find('m:sheets/m:sheet', NS).get(REL)
        rels = ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))
        target = next(r.get('Target') for r in rels if r.get('Id') == first)
        sheet = ET.fromstring(z.read('xl/' + target.lstrip('/').removeprefix('xl/')))
    out = []
    for row in sheet.iter(f'{{{NS["m"]}}}row'):
        cells = {}
        for c in row.findall('m:c', NS):
            kind = c.get('t')
            v = c.find('m:v', NS)
            if kind == 's':
                text = strings[int(v.text)]
            elif kind == 'inlineStr':
                text = ''.join(node.text or '' for node in c.iter(f'{{{NS["m"]}}}t'))
            else:
                text = v.text if v is not None and v.text is not None else ''
            if c.find('m:f', NS) is not None:
                raise SystemExit(f'{path}: cell {c.get("r")} is a formula; read it by hand')
            cells[column(c.get('r'))] = text
        out.append((int(row.get('r')), [cells.get('A', ''), cells.get('B', ''), cells.get('C', '')]))
    return out


def read(path):
    """Every row of a year's file, whatever its real format.

    Returns {format, encoding, title, header_row, header, rows: [(supplier, whole dollars, source
    row)], printed_total, notes} where printed_total is an amount on a line with no name (FYE 2010)
    and notes counts the editing notes found in a third column.
    """
    raw = open(path, 'rb').read()
    if raw.startswith(b'PK\x03\x04'):
        fmt, encoding = 'xlsx', 'xml (utf-8)'
        lines = xlsx_rows(path)
    else:
        fmt = 'csv'
        try:
            text = raw.decode('utf-8-sig')
            encoding = 'utf-8 with byte-order mark' if raw.startswith(b'\xef\xbb\xbf') else 'utf-8'
        except UnicodeDecodeError:
            text = raw.decode('cp1252')
            encoding = 'windows-1252'
        records = list(csv.reader(io.StringIO(text)))
        if len(records) != len(text.rstrip('\r\n').split('\r\n')):
            raise SystemExit(f'{path}: a record spans lines; source rows would not be line numbers')
        lines = list(enumerate(records, 1))
    at = next(i for i, (_, cells) in enumerate(lines) if cells and HEADER.fullmatch(cells[0]))
    header_row, header = lines[at][0], [c.strip() for c in lines[at][1] if c.strip()]
    title = [c[0].strip() for _, c in lines[:at] if c and c[0].strip()]
    rows, printed_total, notes = [], None, 0
    for number, cells in lines[at + 1:]:
        cells = list(cells) + ['', '']
        name = re.sub(r'\s+', ' ', cells[0]).strip()
        value = t.amount(cells[1])
        if any(c.strip() for c in cells[2:]):
            notes += 1
        if not name:
            if value is not None:
                if printed_total is not None:
                    raise SystemExit(f'{path}: two nameless amounts (row {number})')
                printed_total = value
            continue
        if value is None:
            raise SystemExit(f'{path}: row {number} ({name[:20]}…) has no amount')
        rows.append((name, value, number))
    return {'format': fmt, 'encoding': encoding, 'title': title, 'header_row': header_row, 'header': header,
            'rows': rows, 'printed_total': printed_total, 'notes': notes}


def pad(day):
    day = str(day)
    return day + '-01-01' if len(day) == 4 else day + '-01' if len(day) == 7 else day


def stands_during(body, first, last):
    """As scripts/lib/finance-ids.mjs standsDuring: a body with no dates stands."""
    start = pad(body['established']) if body.get('established') else None
    end = pad(body['ended']) if body.get('ended') else None
    return (not start or start <= last) and (not end or end > first)


def table(path):
    with open(path, newline='') as f:
        return list(csv.DictReader(f))


def write(path, fields, rows, check, stale):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fields, lineterminator='\n')
    w.writeheader()
    w.writerows(rows)
    text = buf.getvalue()
    if check:
        if not os.path.exists(path) or open(path, newline='').read() != text:
            stale.append(path)
    else:
        with open(path, 'w', newline='') as f:
            f.write(text)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    check = '--check' in sys.argv
    cache, bodies_path, out_dir = args[:3]
    folder = os.path.join(out_dir, 'crf-suppliers')
    bodies = {b['id']: b for b in json.load(open(bodies_path))}
    by_name = defaultdict(set)
    for body in bodies.values():
        for name in body['names']:
            by_name[strip(t.payee_key(name))].add(body['id'])

    decisions = {}
    for row in table(os.path.join(folder, 'alias-decisions.csv')):
        key = t.payee_key(row['payee_key'])
        if key != row['payee_key']:
            raise SystemExit(f'alias-decisions.csv: write {row["payee_key"]!r} as its key {key!r}')
        if row['body_id'] and row['body_id'] not in bodies:
            raise SystemExit(f'alias-decisions.csv: {row["body_id"]} is not a site body')
        if not row['note'] and not row['body_id']:
            raise SystemExit(f'alias-decisions.csv: {key} is kept out with no note')
        if key in decisions:
            raise SystemExit(f'alias-decisions.csv: {key} twice')
        decisions[key] = row
    aggregates = {}
    for row in table(os.path.join(folder, 'aggregate-lines.csv')):
        key = t.payee_key(row['payee_key'])
        if key != row['payee_key'] or key in decisions or not row['note']:
            raise SystemExit(f'aggregate-lines.csv: {row["payee_key"]}')
        aggregates[key] = row
    summary = {int(row['fye']): row for row in table(os.path.join(folder, 'summary.csv'))}

    def match(key, fye):
        first, last = f'{fye - 1}-04-01', f'{fye}-03-31'
        if key in aggregates:
            return (None, 'aggregate', '')
        if key in decisions:
            row = decisions[key]
            if row['body_id'] and not stands_during(bodies[row['body_id']], first, last):
                raise SystemExit(f'alias-decisions.csv: {key} → {row["body_id"]}, which did not stand in FYE {fye}')
            return (row['body_id'] or None, 'decision', row['note'])
        m = SCHOOL.match(key)
        found, rule = set(), None
        if m and not NOT_A_BOARD.search(m.group(2)) and f'school-district-{int(m.group(1))}' in bodies:
            found, rule = {f'school-district-{int(m.group(1))}'}, 'school-district'
        else:
            found, rule = by_name.get(strip(key), set()), 'name'
        if len(found) > 1:
            return (None, 'ambiguous', 'Names more than one site body: ' + ', '.join(sorted(found)))
        if len(found) == 1:
            body = next(iter(found))
            if not stands_during(bodies[body], first, last):
                return (None, 'out-of-period', f'{body} did not stand in FYE {fye}')
            return (body, rule, '')
        return (None, None, '')

    aliases, totals, unmatched, out_of_period = {}, [], defaultdict(lambda: [0, 0, set(), set()]), []
    stale, seen_aggregates = [], set()
    if not check:
        os.makedirs(folder, exist_ok=True)
    for fye in sorted(FILES):
        got = read(fetch(cache, fye))
        rows = got['rows']
        matched = []
        aggregate_rows = aggregate_total = 0
        for supplier, amount, source_row in rows:
            key = t.payee_key(supplier)
            body, rule, note = match(key, fye)
            if rule == 'aggregate':
                seen_aggregates.add(key)
                aggregate_rows += 1
                aggregate_total += amount
                continue
            if rule == 'out-of-period':
                out_of_period.append((fye, supplier, amount, note))
            if rule in ('decision', 'ambiguous') or body:
                entry = aliases.setdefault(key, {'payee_key': key, 'body_id': body or '', 'rule': rule, 'first_fye': fye, 'last_fye': fye, 'rows': 0, 'spellings': set(), 'note': note})
                entry['last_fye'] = fye
                entry['rows'] += 1
                entry['spellings'].add(supplier)
            if body:
                matched.append({'fye': fye, 'supplier_as_printed': supplier, 'amount': amount, 'body_id': body, 'match_rule': rule, 'source_row': source_row})
            elif rule != 'decision':
                u = unmatched[key]
                u[0] += 1
                u[1] += amount
                u[2].add(fye)
                u[3].add(supplier)
        write(os.path.join(folder, f'fye{fye}.csv'), ['fye', 'supplier_as_printed', 'amount', 'body_id', 'match_rule', 'source_row'],
              sorted(matched, key=lambda r: (r['body_id'], r['supplier_as_printed'], -r['amount'], r['source_row'])), check, stale)
        total = sum(r[1] for r in rows)
        if got['printed_total'] is not None and got['printed_total'] != total:
            raise SystemExit(f'FYE {fye}: the file prints a total of {got["printed_total"]:,}; its rows add to {total:,}')
        printed = summary.get(fye)
        if not printed:
            raise SystemExit(f'summary.csv: no row for FYE {fye}')
        listed = int(printed['listed_thousands'])
        # The Public Accounts print the schedule's total in thousands: the file reconciles when its
        # rows, rounded to the thousand, are that figure.
        reconciled = 'yes' if round(total / 1000) == listed else 'no'
        if reconciled == 'no' and not printed['note']:
            raise SystemExit(f'summary.csv: FYE {fye} does not reconcile ({total:,} against {listed:,} thousand) and no note says why')
        if reconciled == 'yes' and printed['note']:
            raise SystemExit(f'summary.csv: FYE {fye} reconciles; its note says otherwise')
        totals.append({
            'fye': fye, 'rows': len(rows), 'total': total, 'matched_rows': len(matched), 'matched_total': sum(r['amount'] for r in matched),
            'bodies': len({r['body_id'] for r in matched}), 'source_url': url_of(fye), 'format': got['format'], 'encoding': got['encoding'],
            'title_lines': len(got['title']), 'header_row': got['header_row'], 'header': ' | '.join(got['header']),
            'printed_total': '' if got['printed_total'] is None else got['printed_total'], 'notes_column': got['notes'],
            'aggregate_rows': aggregate_rows, 'aggregate_total': aggregate_total,
            'pa_listed_thousands': listed, 'reconciled': reconciled,
        })
        print(f'FYE {fye} ({got["format"]}, {got["encoding"]}, header row {got["header_row"]}): {len(rows)} rows, ${total:,}'
              f' (Public Accounts {listed:,} thousand: {reconciled}); aggregate lines {aggregate_rows}, ${aggregate_total:,};'
              f' matched {len(matched)} rows, ${totals[-1]["matched_total"]:,}, {totals[-1]["bodies"]} bodies', file=sys.stderr)

    write(os.path.join(folder, 'totals.csv'), list(totals[0].keys()), totals, check, stale)
    for key in decisions:
        if key not in aliases:
            print(f'alias-decisions.csv: {key} is in no file', file=sys.stderr)
    for key in aggregates:
        if key not in seen_aggregates:
            print(f'aggregate-lines.csv: {key} is in no file', file=sys.stderr)
    write(os.path.join(folder, 'aliases.csv'), ['payee_key', 'body_id', 'rule', 'first_fye', 'last_fye', 'rows', 'spellings', 'note'],
          [{**e, 'spellings': ' | '.join(sorted(e['spellings']))} for e in sorted(aliases.values(), key=lambda e: (e['body_id'] == '', e['body_id'], e['payee_key']))],
          check, stale)
    for fye, supplier, amount, note in out_of_period:
        print(f'kept out, out of period: FYE {fye} {supplier} ${amount:,} ({note})', file=sys.stderr)
    if not check:
        # For review by hand only: the cache is not committed (it names individuals).
        with open(os.path.join(cache, 'unmatched.csv'), 'w', newline='') as f:
            w = csv.writer(f, lineterminator='\n')
            w.writerow(['payee_key', 'rows', 'total', 'first_fye', 'last_fye', 'spellings'])
            for key, (n, total, years, spellings) in sorted(unmatched.items(), key=lambda kv: -kv[1][1]):
                w.writerow([key, n, total, min(years), max(years), ' | '.join(sorted(spellings))])
    if stale:
        print('Out of date (rerun without --check):\n' + '\n'.join(stale), file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
