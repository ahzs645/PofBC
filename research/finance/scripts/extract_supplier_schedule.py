"""Read a published schedule of payments to suppliers into a full row list (kept in the cache).

Usage (from the repository root):

    python3 -I research/finance/scripts/extract_supplier_schedule.py \
        <schedule.pdf> <out-dir> [--pages FIRST-LAST] [--vendor-codes] [--totals-pages FIRST-LAST]

A Statement of Financial Information under the Financial Information Act prints one line per supplier
paid more than the threshold (usually $25,000): the supplier's name and the amount paid in the year,
then the totals (suppliers listed, suppliers at or under the threshold, total paid). The schedule is
read from the PDF's text layer (`pdftotext -layout`, page by page, so every row keeps its PDF page).

Writes, in <out-dir>:
  rows.csv     every listed supplier row: ordinal (printed order, from 1), supplier as printed,
               amount, pdf page, column and line on the page
  totals.csv   every summary line (see below), with its label, the count of suppliers where one is
               printed, the amount and page: these are the printed totals, never rows
  warnings.txt lines the reader could not place (a stray figure, text outside a header), for a person
               to look at; an empty file means every line was a row, a total, a header or a note

Both files list individuals (sole proprietors, physicians, landlords): they belong in the cache, which
is not committed.

How lines are read, and why:
  - A row is a name, two or more spaces, and an amount at the end of the line. `-layout` keeps the
    printed columns apart with runs of spaces, so a name's own single spaces never split it.
  - An amount may carry a dollar sign (often set apart: "$      1,216,581,498"), cents, a leading or
    trailing minus, or brackets for a negative. Cents are kept only when printed.
  - Two or more name-and-amount pairs on one line are a page printed in columns. Printed order runs
    down the first column and then the next, so rows are ordered by page, column, then line.
  - A text line with no amount inside the listing, followed by a row, is the first part of a wrapped
    name: it is joined to the row below and noted in warnings.txt to be checked. Followed instead by
    a line holding one figure alone, it is a name too long for its line whose amount -layout has set
    below it: the two are one row (also noted).
  - Page headers and footers (column titles, "Page n of m", the document's title lines) are skipped.
  - Once a total has been read, text lines are the notes under the schedule, not wrapped names.
  - Where a page prints a column heading ("Vendor name  Amount", "Supplier  Amount"), every text line
    above it is the page's title block, however the body words it.
  - A line alone with a page number ("38", "Page | 23") is a footer.
  - A summary line is a printed total, never a row: its label says "total", or states the threshold
    ("Suppliers greater than $25,000:"). It may print a count of suppliers before the amount
    ("380 $ 214,327,827.06"), kept as the total's count. A line of figures with no label at all after
    the rows ("$ 214,327,827.06", "1934 $ 220,385,302.09") is an unlabelled printed total: kept with
    the label "(no label)" and noted in warnings.txt, to be read against the page.
  - --vendor-codes: the schedule prints the payer's own vendor number in a column before each name
    ("BCHY001  BC HYDRO AND POWER AUTHORITY  351,999", the Regional District of Fraser-Fort George).
    The number is the payer's account key, not part of the supplier's name: it is taken off the name,
    and a row with no such number is noted in warnings.txt. Without the option nothing is taken off.
  - --totals-pages FIRST-LAST: pages outside --pages that print the schedule's totals beside another
    schedule's rows (the Regional District of Fraser-Fort George prints its suppliers at or under the
    threshold in a summary under its grants list). Only the labelled summary lines of those pages are
    read, as printed totals; nothing on them is read as a row.
"""

import csv
import os
import re
import subprocess
import sys
from decimal import Decimal

AMOUNT = re.compile(r'^\(?-?\$?\s*\d{1,3}(?:,\d{3})*(?:\.\d{2})?\)?-?$|^\(?-?\$?\s*\d+(?:\.\d{2})?\)?-?$')
DOLLAR = re.compile(r'^\$$')
TOTAL = re.compile(r'\btotal\b', re.I)
# Header and footer lines: column titles, page numbers and the title block every page may repeat.
HEADER = re.compile(
    r'^(?:(?:vendor|supplier|payee)s?(?: name)?(?:\s+amount)?|amount|page \d+(?: of \d+)?|\d+ of \d+|'
    r'.*statement of financial information.*|.*schedule of (?:payments|suppliers|vendors).*|'
    r'.*fiscal year ended.*|.*year ended .*\d{4}|.*(?:vendors|suppliers) (?:who|which) received.*|'
    r'.*\bauthority\s*$|\(?continued\)?|\$|dollars)$', re.I)
# A page's column heading: the name column's title, then the amount column's.
COLUMN_HEAD = re.compile(r'^(?:vendor|supplier|payee|recipient|name)s?(?: name)?$', re.I)
AMOUNT_HEAD = re.compile(r'^(?:total )?amounts?(?: paid)?$', re.I)
PAGE_NUMBER = re.compile(r'^(?:\d{1,4}|page\s*\|?\s*\d+(?:\s+of\s+\d+)?)$', re.I)
# A label that states the disclosure threshold: "greater than $25,000", "> $25,000", "or less".
THRESHOLD = re.compile(r'\b(?:greater|less|more|fewer) than\b|\bexceed|\bor less\b|\bor under\b|[<>]|\b(?:under|over) \$', re.I)
COUNT = re.compile(r'^\d{1,6}$')
# A payer's vendor number before the name (--vendor-codes): letters (and a hyphen), then digits, set
# apart from the name: "ACME001", "E-CO001", "TRUE08".
VENDOR_CODE = re.compile(r'^([A-Za-z][A-Za-z0-9-]*\d{2,})\s+(\S.*)$')
SUBTOTAL = re.compile(r'\b(?:sub-?total|page total|carried forward|balance forward)\b', re.I)


def amount_of(text):
    """The amount as printed, normalized: "1,234" -> "1234", "(1,234.50)" -> "-1234.50"."""
    t = text.replace('$', '').replace(',', '').replace(' ', '')
    neg = t.startswith('(') or t.startswith('-') or t.endswith('-')
    t = t.strip('()-')
    return ('-' if neg and t.strip('0.') else '') + t


def pages_of(pdf):
    n = int(re.search(r'^Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True, check=True).stdout, re.M).group(1))
    for page in range(1, n + 1):
        text = subprocess.run(['pdftotext', '-layout', '-f', str(page), '-l', str(page), pdf, '-'], capture_output=True, text=True, check=True).stdout
        # Control characters in the text layer ("$\x08" in ICBC's totals) are not text.
        yield page, re.sub(r'[\x00-\x08\x0b-\x1f]', '', text)


# A long name set against its amount with one space ("... LAW CORP) 3,326,175"): only a figure with
# thousands separators is split off, so a name ending in a number ("School District 57") is kept whole.
GLUED = re.compile(r'^(.*\S)\s(\d{1,3}(?:,\d{3})+(?:\.\d{2})?)$')


def pairs_of(line):
    """A line's name-and-amount pairs: [(start offset, name, amount)], and any figure left over."""
    tokens = []
    for m in re.finditer(r'\S(?:.*?\S)?(?=\s{2,}|\s*$)', line):
        glued = GLUED.match(m.group())
        if glued and not AMOUNT.match(m.group()) and not re.fullmatch(r'[\d$,.()\s-]+', m.group()):
            tokens += [(m.start(), glued.group(1)), (m.start() + glued.start(2), glued.group(2))]
        else:
            tokens.append((m.start(), m.group()))
    pairs, name, stray = [], [], []
    for start, token in tokens:
        if DOLLAR.match(token):
            continue
        if AMOUNT.match(token) and name:
            pairs.append((name[0][0], ' '.join(t for _, t in name), amount_of(token)))
            name = []
        elif AMOUNT.match(token):
            stray.append(token)
        else:
            name.append((start, token))
    return pairs, [t for _, t in name], stray


def tokens_of(line):
    return [(m.start(), m.group()) for m in re.finditer(r'\S(?:.*?\S)?(?=\s{2,}|\s*$)', line)]


def is_summary_label(label):
    """A label that names a printed total: it says "total", or states the threshold with a dollar
    figure ("Suppliers greater than $25,000:", "OTHERS UNDER $25,000")."""
    return bool(TOTAL.search(label) or (THRESHOLD.search(label) and re.search(r'\$\s*\d', label)))


def summary_of(line):
    """A printed total's (label, count, amount, start) when the line is one, else None: a label that
    says "total" or states the threshold, or no label at all, followed only by figures. A line that
    holds another name and amount before the label is a page in columns, read pair by pair instead."""
    tokens, start = [], None
    for at, token in tokens_of(line):
        start = at if start is None else start
        tokens.extend(token.split() if re.fullmatch(r'[\d$,.()\s-]+', token) else [token])
    figures = []
    while tokens and (AMOUNT.match(tokens[-1]) or DOLLAR.match(tokens[-1])):
        token = tokens.pop()
        if not DOLLAR.match(token):
            figures.insert(0, token)
    if not figures:
        return None
    label = ' '.join(tokens)
    if label and not is_summary_label(label):
        return None
    if any(AMOUNT.match(t) for t in tokens[:-1]):
        return None
    if not label and len(figures) == 1 and '$' not in line and not re.search(r'[,.]', figures[0]):
        return None  # a bare number alone: a page number, not a total
    count = figures[-2] if len(figures) > 1 and COUNT.match(figures[-2]) else ''
    if len(figures) > (2 if count else 1):
        return None
    return label or '(no label)', count, amount_of(figures[-1]), start


def main():
    args = sys.argv[1:]
    first, last = 1, 10 ** 6
    if '--pages' in args:
        i = args.index('--pages')
        first, last = (int(x) for x in args[i + 1].split('-'))
        del args[i:i + 2]
    totals_first, totals_last = 0, -1
    if '--totals-pages' in args:
        i = args.index('--totals-pages')
        totals_first, totals_last = (int(x) for x in args[i + 1].split('-'))
        del args[i:i + 2]
    vendor_codes = '--vendor-codes' in args
    args = [a for a in args if a != '--vendor-codes']
    pdf, out_dir = args
    os.makedirs(out_dir, exist_ok=True)

    # Every row and total in printed order: (page, column, line, kind, fields). A "total" is checked
    # once the whole schedule is read: a supplier whose name holds the word ("Total Hydraulics Inc.")
    # is followed by more rows, and is read back as a row.
    items, warnings, notes, outside = [], [], [], []
    for page, text in pages_of(pdf):
        if not first <= page <= last:
            if totals_first <= page <= totals_last:
                # Another schedule's page: only its labelled summary lines, as this schedule's printed totals.
                for line in text.split('\n'):
                    summary = summary_of(line)
                    if summary and summary[0] != '(no label)':
                        label, count, value, _ = summary
                        outside.append({'label': label, 'count': count, 'amount': value, 'pdf_page': page})
            continue
        found = []
        lines = text.split('\n')
        parsed = [pairs_of(line) for line in lines]
        # A page in columns: where the second pair of a two-pair line starts marks the next column.
        starts = sorted({p[1][0] for p, _, _ in parsed if len(p) > 1})
        # The last column heading on the page: the text above it is the title block.
        heading = max((n for n, line in enumerate(lines, 1)
                       if (lambda tk: len(tk) >= 2 and COLUMN_HEAD.match(tk[0]) and AMOUNT_HEAD.match(tk[-1]))([t for _, t in tokens_of(line)])),
                      default=0)
        pending = []  # [(line, words)]: text that may be the first part of a wrapped name
        after_total = any(kind == 'total' for *_, kind, _ in items)
        listed = bool(items)
        for number, (line, (pairs, text_only, stray)) in enumerate(zip(lines, parsed), 1):
            if not line.strip():
                # A wrapped name sits directly above its row: text set apart by a blank line is a
                # title or a note, not part of a name.
                if pending and found:
                    warnings.append(f'p{page} l{pending[0][0]}: text set apart from the rows, not used: {" ".join(w for _, w in pending)!r}')
                pending = []
                continue
            if number <= heading or PAGE_NUMBER.match(line.strip()):
                continue
            figures = [t for _, t in tokens_of(line) if not DOLLAR.match(t)]
            if pending and len(figures) == 1 and AMOUNT.match(figures[0]):
                # A name too long for its line pushes its amount onto the next (pdftotext -layout sets
                # the amount below the name it shares a line with): the text above and this figure
                # are one row.
                name = ' '.join(w for _, w in pending)
                warnings.append(f'p{page} l{pending[0][0]}: a name with its amount on the line below, read as one row: {name!r} {figures[0]!r}')
                found.append((0, number, 'row', {'supplier_as_printed': name, 'amount': amount_of(figures[0]), 'pdf_page': page, 'column': 0, 'line': number}))
                pending = []
                continue
            summary = summary_of(line) if (listed or found) else None
            if summary:
                label, count, value, start = summary
                column = sum(1 for s in starts if start >= s - 2)
                if pending and label != '(no label)':
                    # A total's label wrapped onto two lines ("Consolidated total of other suppliers /
                    # with payments of $25,000 or less  70,428,589").
                    label = ' '.join([w for _, w in pending] + [label])
                    pending = []
                found.append((column, number, 'total', {'label': label, 'count': count, 'amount': value, 'pdf_page': page}))
                if label == '(no label)':
                    warnings.append(f'p{page} l{number}: figures with no label after the rows, read as a printed total: {line.strip()!r}')
                after_total = True
                continue
            if pending and len(stray) == 1 and line.strip().startswith(stray[0]) and (not pairs or line.index(stray[0]) < pairs[0][0]):
                # The same on a page in columns: the first column's long name pushed its amount to
                # the start of the next line, beside the second column's row.
                name = ' '.join(w for _, w in pending)
                warnings.append(f'p{page} l{pending[0][0]}: a name with its amount on the line below, read as one row: {name!r} {stray[0]!r}')
                found.append((0, number, 'row', {'supplier_as_printed': name, 'amount': amount_of(stray[0]), 'pdf_page': page, 'column': 0, 'line': number}))
                pending, stray = [], []
            for value in stray:
                warnings.append(f'p{page} l{number}: a figure with no name: {value!r} in {line.strip()!r}')
            if not pairs:
                words = ' '.join(text_only)
                if HEADER.match(words) or not (listed or found):
                    continue
                if after_total:
                    notes.append((page, number, words))
                    continue
                pending.append((number, words))
                continue
            for start, name, value in pairs:
                column = sum(1 for s in starts if start >= s - 2)
                if is_summary_label(name):
                    found.append((column, number, 'total', {'label': name, 'count': '', 'amount': value, 'pdf_page': page}))
                    after_total = True
                    continue
                if pending and column == 0:
                    warnings.append(f'p{page} l{pending[0][0]}: text with no amount joined to the row below as a wrapped name: '
                                    f'{" ".join(w for _, w in pending)!r} + {name!r}')
                    name = ' '.join([w for _, w in pending] + [name])
                    pending = []
                found.append((column, number, 'row', {'supplier_as_printed': name, 'amount': value, 'pdf_page': page, 'column': column, 'line': number}))
        for number, words in pending:
            warnings.append(f'p{page} l{number}: wrapped text with no row below it, not used: {words!r}')
        items.extend((page, column, number, kind, fields) for column, number, kind, fields in sorted(found, key=lambda f: (f[0], f[1])))

    last_row = max((i for i, item in enumerate(items) if item[3] == 'row'), default=-1)
    rows, totals = [], []
    for i, (page, column, number, kind, fields) in enumerate(items):
        if kind == 'total' and i < last_row:
            if fields['label'] != '(no label)' and not SUBTOTAL.search(fields['label']) and not fields['count']:
                warnings.append(f'p{page} l{number}: {fields["label"]!r} names a total but rows follow it: read as a row')
                kind, fields = 'row', {'supplier_as_printed': fields['label'], 'amount': fields['amount'], 'pdf_page': page, 'column': column, 'line': number}
            else:
                warnings.append(f'p{page} l{number}: a printed total with rows after it: {fields["label"]!r}')
        if kind == 'row' and vendor_codes:
            code = VENDOR_CODE.match(fields['supplier_as_printed'])
            if code:
                fields = {**fields, 'supplier_as_printed': code.group(2)}
            else:
                warnings.append(f'p{page} l{number}: a row with no vendor number before its name: {fields["supplier_as_printed"]!r}')
        if kind == 'row':
            rows.append({'ordinal': len(rows) + 1, **fields})
        else:
            totals.append(fields)
    totals.extend(outside)
    last_at = (items[last_row][0], items[last_row][2]) if last_row >= 0 else (0, 0)
    for page, number, words in notes:
        if (page, number) < last_at:
            warnings.append(f'p{page} l{number}: text after a total but before the last row, not used: {words!r}')

    with open(os.path.join(out_dir, 'rows.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['ordinal', 'supplier_as_printed', 'amount', 'pdf_page', 'column', 'line'], lineterminator='\n')
        w.writeheader()
        w.writerows(rows)
    with open(os.path.join(out_dir, 'totals.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['label', 'count', 'amount', 'pdf_page'], lineterminator='\n')
        w.writeheader()
        w.writerows(totals)
    with open(os.path.join(out_dir, 'warnings.txt'), 'w') as f:
        f.write(''.join(w + '\n' for w in warnings))

    total = sum(Decimal(r['amount']) for r in rows)
    pages = sorted({r['pdf_page'] for r in rows})
    print(f'{len(rows)} rows on pdf pages {pages[0]}-{pages[-1]} ({len(pages)} pages), sum {total:,}', file=sys.stderr)
    for t in totals:
        print(f'  printed p{t["pdf_page"]}: {t["label"]}: {Decimal(t["amount"]):,}' + (f' ({t["count"]} suppliers)' if t['count'] else ''), file=sys.stderr)
    print(f'  {len(warnings)} warnings', file=sys.stderr)


if __name__ == '__main__':
    main()
