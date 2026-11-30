"""Read a supplier schedule printed as page images (no text layer) by OCR, into the extractor's files.

Usage (from the repository root):

    python3 -I research/finance/scripts/ocr_supplier_schedule_bc_housing.py <schedule.pdf> <out-dir> \
        --pages FIRST-LAST [--dpi 300] [--split 0.72] [--dollar 0.75] [--fixes fixes.csv]

Some Statements of Financial Information are page images with no fonts (BC Housing's 2024/25 SOFI is a
"Microsoft: Print To PDF" of scanned pages), so `extract_supplier_schedule.py` has nothing to read. This
script reads the same kind of schedule, one name and one amount a line, by OCR, and writes the same
files:

  rows.csv      ordinal (printed order, from 1), supplier_as_printed, amount, pdf_page, column (always
                1: one name-and-amount column a page), line (the OCR line's number on the page, from 1)
  totals.csv    label, count (blank: none is printed), amount, pdf_page: every figure printed after the
                last row (an unlabelled line of figures is "(no label)")
  warnings.txt  what a person must look at: every amount the two readings disagree on or that one
                reading gives out of format, every hand fix, a "total" read back as a row, text joined
                to a row as a wrapped name, and text not used
  ocr-lines.csv every OCR line of the pages read, with its y position (pixels at --dpi), both readings
                of its amount and the lowest word confidence, to check rows against the page images

How it reads, and why:
  - Each page is rendered with pdftoppm at --dpi (default 300, grey) and read by tesseract 5 with
    --psm 6 (one uniform block, so each printed line stays one OCR line), as TSV word boxes.
  - Reading A (the whole page): a line's words are split by x. Words ending left of --split (a fraction
    of the page width) are the name; words right of it are the amount column. Words ending left of
    --dollar are the "$" printed before every amount, however it is read ("$", "S", "8"); a word that
    starts there and runs on is the "$" read together with the figure, and its first character is
    dropped. (BC Housing 2024/25 at 300 dpi: names from x 309 to under 1,700 of 2,550, the "$" at
    1,879 to 1,898, amounts right-aligned at about 2,202, so 0.72 and 0.75.)
  - Reading B (the amount column alone): the page cropped at --dollar, so the "$" is not in it, read
    again with tesseract restricted to "0123456789,.$"; each of its lines is paired with the
    reading-A line at the same height.
  - An amount must be in the printed format (whole dollars with thousands separators: "1,234,567"; a
    trailing "," or "." left by the rule under the column is dropped). Both readings agreeing in format:
    taken. Only one in format: that one, noted. Both in format but different: reading B (the cropped,
    restricted reading), noted to be read against the page image.
  - Lines above the page's column heading ("Supplier  Amount") are the title block; "Page n" is a
    footer. A line with no name and a figure, or whose name says "total", "or less" or begins "Less",
    is a printed total, but only after the last row of the schedule: one with rows after it is a
    supplier whose name holds the word ("PACIFIC TOTAL DEVELOPMENT LTD") and is read back as a row.
  - A line with a name and no figure, followed on the same page by a row, is the first part of a
    wrapped name: joined to the row below and noted. After the last row such text (a signature) is
    not used.
  - --fixes applies hand corrections made by reading the page images: a CSV with columns pdf_page,
    line, field (supplier_as_printed or amount), ocr (the value as read: either reading or the value
    taken, for an amount; the name as read, for a name), corrected, note. A fix is applied only on that
    page and line and only if the OCR gave exactly `ocr`; a fix that matches nothing stops the script,
    so a re-run with other settings cannot apply a fix to the wrong row.

It prints the number of rows, their sum and the printed totals, to reconcile the reading to the printed
listed total. Its files list individuals: they belong in the cache, not the repository.
"""

import csv
import os
import re
import subprocess
import sys
import tempfile
from collections import defaultdict
from decimal import Decimal

AMOUNT = re.compile(r'^\d{1,3}(?:,\d{3})*$')
COLUMN_HEAD = re.compile(r'^\W*(?:supplier|vendor)s?(?: name)?\W*$', re.I)
FOOTER = re.compile(r'^page\s*\d+$', re.I)
SUMMARY = re.compile(r'\btotal\b|\bor less\b|^less\b', re.I)


def render(pdf, page, dpi, tmp):
    stem = os.path.join(tmp, f'p{page}')
    subprocess.run(['pdftoppm', '-r', str(dpi), '-gray', '-png', '-singlefile', '-f', str(page), '-l', str(page), pdf, stem], check=True)
    return stem + '.png'


def tesseract_lines(image, extra=()):
    """Word boxes from tesseract --psm 6, by line: [(top, bottom, [(left, right, text, conf)])], top to bottom."""
    env = dict(os.environ, OMP_THREAD_LIMIT='1')
    out = subprocess.run(['tesseract', image, '-', '--psm', '6', *extra, 'tsv'], capture_output=True, text=True, check=True, env=env).stdout
    lines = defaultdict(list)
    for r in csv.DictReader(out.splitlines(), delimiter='\t', quoting=csv.QUOTE_NONE):
        if r['level'] != '5' or not (r['text'] or '').strip():
            continue
        left, top, width, height = (int(r[k]) for k in ('left', 'top', 'width', 'height'))
        lines[(int(r['block_num']), int(r['par_num']), int(r['line_num']))].append((left, left + width, top, top + height, r['text'].strip(), float(r['conf'])))
    result = []
    for words in lines.values():
        words.sort()
        result.append((min(w[2] for w in words), max(w[3] for w in words), [(w[0], w[1], w[4], w[5]) for w in words]))
    result.sort(key=lambda line: line[0])
    return result


def amount_text(tokens):
    """The amount column's tokens as one figure, a trailing mark from the rule under the column dropped."""
    return ''.join(tokens).lstrip('$').rstrip('.,_')


def normalize(text):
    return text.replace(',', '')


def read_page(pdf, page, dpi, split, dollar, tmp):
    from PIL import Image
    image = render(pdf, page, dpi, tmp)
    a_lines = tesseract_lines(image)
    im = Image.open(image)
    width = im.size[0]
    cut, dollar_edge = width * split, width * dollar
    amounts = os.path.join(tmp, f'p{page}-amounts.png')
    im.crop((int(dollar_edge), 0, width, im.size[1])).save(amounts)
    b_lines = tesseract_lines(amounts, ['-c', 'tessedit_char_whitelist=0123456789,.$'])
    out = []
    for number, (top, bottom, words) in enumerate(a_lines, 1):
        name = ' '.join(w[2] for w in words if w[1] <= cut)
        tokens = []
        for left, right, text, _ in words:
            if right <= cut or right <= dollar_edge:
                continue  # the name, or the "$" column however it is read
            if left < dollar_edge and len(text) > 1:
                text = text[1:]  # the "$" read as one word with the figure
            tokens.append(text)
        mid = (top + bottom) / 2
        b = [line for line in b_lines if line[0] - 8 <= mid <= line[1] + 8]
        out.append({'pdf_page': page, 'line': number, 'top': top, 'bottom': bottom, 'name': name,
                    'a': amount_text(tokens), 'b': amount_text([w[2] for w in b[0][2]]) if b else '',
                    'min_conf': round(min((w[3] for w in words), default=0), 1)})
    return out


def main():
    args = sys.argv[1:]
    opts = {'--pages': None, '--dpi': '300', '--split': '0.72', '--dollar': '0.75', '--fixes': None}
    for key in list(opts):
        if key in args:
            i = args.index(key)
            opts[key] = args[i + 1]
            del args[i:i + 2]
    pdf, out_dir = args
    if not opts['--pages']:
        raise SystemExit('--pages FIRST-LAST is required: read only the supplier schedule')
    first, last = (int(x) for x in opts['--pages'].split('-'))
    dpi, split, dollar = int(opts['--dpi']), float(opts['--split']), float(opts['--dollar'])
    os.makedirs(out_dir, exist_ok=True)

    fixes = []
    if opts['--fixes']:
        with open(opts['--fixes'], newline='') as f:
            fixes = list(csv.DictReader(f))
    used = set()

    items, warnings, all_lines = [], [], []
    with tempfile.TemporaryDirectory() as tmp:
        for page in range(first, last + 1):
            lines = read_page(pdf, page, dpi, split, dollar, tmp)
            all_lines += lines
            in_body = not any(COLUMN_HEAD.match(l['name']) for l in lines)
            for l in lines:
                name, a, b = l['name'].strip(), l['a'], l['b']
                if not in_body:
                    in_body = bool(COLUMN_HEAD.match(name))
                    continue
                if FOOTER.match(name) or FOOTER.match(a) or FOOTER.match(f'{name} {a}'.strip()):
                    continue
                if not a and not b:
                    if name:
                        items.append({'kind': 'text', 'page': page, 'line': l['line'], 'name': name})
                    continue
                a_ok, b_ok = bool(AMOUNT.match(a)), bool(AMOUNT.match(b))
                note = None
                if a_ok and b_ok and normalize(a) == normalize(b):
                    value = normalize(a)
                elif a_ok and b_ok:
                    value = normalize(b)
                    note = f'the readings disagree, {a!r} (page) and {b!r} (amount column); took {b!r}'
                elif b_ok:
                    value = normalize(b)
                    note = f'page reading {a!r} not in format; took the amount column\'s {b!r}'
                elif a_ok:
                    value = normalize(a)
                    note = f'amount-column reading {b!r} not in format; took the page\'s {a!r}'
                else:
                    value = ''
                    note = f'no reading of the amount is in format ({a!r}, {b!r})'
                for fix in fixes:
                    here = int(fix['pdf_page']) == page and int(fix['line']) == l['line']
                    if here and fix['field'] == 'amount' and fix['ocr'] in (a, b, value):
                        note = (note + '; ' if note else '') + f'fixed by hand to {fix["corrected"]!r} ({fix["note"]})'
                        value = normalize(fix['corrected'])
                        used.add(id(fix))
                    elif here and fix['field'] == 'supplier_as_printed' and fix['ocr'] == name:
                        warnings.append(f'p{page} l{l["line"]}: name fixed by hand, {name!r} to {fix["corrected"]!r} ({fix["note"]})')
                        name = fix['corrected']
                        used.add(id(fix))
                if note:
                    warnings.append(f'p{page} l{l["line"]}: {note}: {name!r}')
                kind = 'row' if name and not SUMMARY.search(name) else 'total'
                items.append({'kind': kind, 'page': page, 'line': l['line'], 'name': name, 'amount': value})

    unused = [f for f in fixes if id(f) not in used]
    if unused:
        raise SystemExit('fixes that match no OCR line (re-check them against the page): ' +
                         '; '.join(f'p{f["pdf_page"]} l{f["line"]} {f["field"]} {f["ocr"]!r}' for f in unused))

    # A "total" with rows after it is a supplier whose name holds the word: read back as a row.
    # Everything after the last row is the printed totals and the text under them.
    last_row = max(i for i, it in enumerate(items) if it['kind'] == 'row')
    rows, totals, pending = [], [], []
    for i, it in enumerate(items):
        if it['kind'] == 'total' and i < last_row:
            if not it['name']:
                warnings.append(f'p{it["page"]} l{it["line"]}: a figure with no name among the rows, not used: {it["amount"]!r}')
                continue
            warnings.append(f'p{it["page"]} l{it["line"]}: {it["name"]!r} names a total but rows follow it: read as a row')
            it['kind'] = 'row'
        if it['kind'] == 'text':
            if i < last_row:
                pending.append(it)
            else:
                warnings.append(f'p{it["page"]} l{it["line"]}: text after the last row, not used: {it["name"]!r}')
            continue
        if it['kind'] == 'total':
            totals.append({'label': it['name'] or '(no label)', 'count': '', 'amount': it['amount'], 'pdf_page': it['page']})
            continue
        name = it['name']
        for p in pending:
            if p['page'] != it['page']:
                warnings.append(f'p{p["page"]} l{p["line"]}: wrapped text with no row below it, not used: {p["name"]!r}')
        same_page = [p for p in pending if p['page'] == it['page']]
        if same_page:
            joined = ' '.join(p['name'] for p in same_page)
            warnings.append(f'p{it["page"]} l{same_page[0]["line"]}: text with no amount joined to the row below as a wrapped name: {joined!r} + {name!r}')
            name = f'{joined} {name}'
        pending = []
        rows.append({'ordinal': len(rows) + 1, 'supplier_as_printed': name, 'amount': it['amount'], 'pdf_page': it['page'], 'column': 1, 'line': it['line']})

    with open(os.path.join(out_dir, 'rows.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['ordinal', 'supplier_as_printed', 'amount', 'pdf_page', 'column', 'line'], lineterminator='\n')
        w.writeheader()
        w.writerows(rows)
    with open(os.path.join(out_dir, 'totals.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['label', 'count', 'amount', 'pdf_page'], lineterminator='\n')
        w.writeheader()
        w.writerows(totals)
    with open(os.path.join(out_dir, 'warnings.txt'), 'w') as f:
        f.write(''.join(x + '\n' for x in warnings))
    with open(os.path.join(out_dir, 'ocr-lines.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['pdf_page', 'line', 'top', 'bottom', 'name', 'a', 'b', 'min_conf'], lineterminator='\n')
        w.writeheader()
        w.writerows(all_lines)

    parsed = sum(Decimal(r['amount']) for r in rows if r['amount'])
    print(f'{len(rows)} rows, parsed total {parsed:,}; {sum(1 for r in rows if not r["amount"])} rows with no amount; '
          f'{len(used)} hand fixes applied', file=sys.stderr)
    for t in totals:
        print(f'  printed: {t["label"]!r} {t["amount"]} (page {t["pdf_page"]})', file=sys.stderr)
    print(f'  {len(warnings)} warnings', file=sys.stderr)


if __name__ == '__main__':
    main()
