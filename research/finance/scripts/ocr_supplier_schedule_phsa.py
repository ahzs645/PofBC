"""Read a supplier schedule printed as page images (no text layer) by OCR, into the extractor's files.

Usage (from the repository root):

    OMP_THREAD_LIMIT=1 python3 -I research/finance/scripts/ocr_supplier_schedule_phsa.py \
        <schedule.pdf> <out-dir> [--pages FIRST-LAST] [--jobs N] [--fix FIXES.csv]

Some bodies publish their schedule of payments to suppliers as scanned or printed-to-image pages with
no fonts (PHSA's "Supplier payments greater than $25,000"), so `extract_supplier_schedule.py` has no
text to read. This script reads such a schedule with tesseract (5.x, LSTM, `eng`) and writes the same
files the extractor writes, in <out-dir>:

  rows.csv     ordinal, supplier_as_printed, amount, pdf_page, column, line (as the extractor)
  totals.csv   label, count, amount, pdf_page: every printed total, never a row
  warnings.txt every row whose readings disagree or fail a check, for a person to look at on the page
  ocr-votes.csv every row's readings, pass by pass, and the checks (an audit trail, cache only)

It is written for one-column schedules: a "Supplier Name ... Amount" heading, one supplier per line
with its amount right-aligned in a column at the right, a footer, and the total on the last page.

How a page is read, and why:
  - The page is rendered at 300 dpi in grey (PyMuPDF) and OCR'd whole with `--psm 6` (a uniform
    block of text, which keeps each printed line a line) as TSV, so every word has a box. The column
    heading ("Supplier ... Amount") and the footer are found from those words; the rows lie between.
  - Rows are cut from the image itself, not from tesseract's line grouping: the horizontal ink
    profile between the heading and the footer splits the table into bands, one per printed line.
    Every reading below is assigned to a band by the vertical centre of its word box, so the passes
    cannot drift apart by a line. A band with text and no amount is a wrapped name (joined, warned).
  - The amount column is cropped right of a fraction of the page width (--split, 0.62). In each band
    the amount itself is the rightmost run of ink with no gap of 30 pixels or more (an amount's
    characters are a few pixels apart; the gap before it is a hundred or more), so a name too long
    for its column, running past the split, stays a name (warned). Words over that ink are the
    amount; words left of it are the name. Full-width rules (under the total) are left out of the ink.
    Amounts are read three times, independently: (A) the whole-page pass, (B) the amount column
    alone at 300 dpi, (C) the amount column alone at 400 dpi with a digits-and-comma whitelist.
    Each reading must be a well-formed amount (digits in comma groups of three, cents if printed).
  - Ink width check: the amount is right-aligned, so its inked width says how many characters were
    printed. Digit and comma widths are fitted (least squares) over the rows whose three readings
    agree; a reading whose expected width is off by more than half a digit is rejected (it has
    dropped or added a character). The total, set in bold, is not width-checked.
  - A row is accepted when all three readings are well formed, of the inked width and the same.
    Otherwise the band is read twice more on its own (`--psm 7`, 300 and 450 dpi), the majority of
    the valid readings is taken, and the row is warned with every reading, to be looked at on the
    page image. A correction read from the page image goes in --fix (CSV: pdf_page, line, field
    [supplier_as_printed or amount], value, note) and is applied last, recorded in warnings.txt.
    (PHSA 2024-25: 3,116 of 3,168 lines read the same three times; in the other 52, pass B read an
    8 as a 3 and was outvoted four to one. The fixes file, which names individuals, is kept in the
    cache.)
  - A line whose name says "Total" after the last row is a printed total (the PHSA schedule prints
    "Total Supplier Payments Exceeding $25,000" once, on its last page).

The sum of the rows must equal the printed listed total; the script prints both.
"""

import argparse
import csv
import io
import os
import re
import subprocess
import sys
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from decimal import Decimal

import numpy as np
import pymupdf
from PIL import Image

AMOUNT = re.compile(r'^\d{1,3}(?:,\d{3})*(?:\.\d{2})?$')
TOTAL = re.compile(r'\btotal\b', re.I)
DPI = 300


def tesseract(image, psm, extra=()):
    """Run tesseract on a PIL image; return its TSV word rows (level 5, non-empty)."""
    buf = io.BytesIO()
    image.save(buf, format='PNG')
    out = subprocess.run(['tesseract', 'stdin', 'stdout', '--psm', str(psm), *extra, 'tsv'],
                         input=buf.getvalue(), capture_output=True, check=True).stdout.decode('utf-8')
    words = []
    for r in csv.DictReader(io.StringIO(out), delimiter='\t', quoting=csv.QUOTE_NONE):
        if r['level'] == '5' and (r['text'] or '').strip():
            words.append({'text': r['text'].strip(), 'left': int(r['left']), 'top': int(r['top']),
                          'width': int(r['width']), 'height': int(r['height']), 'conf': float(r['conf'])})
    return words


def render(doc_path, page_no, dpi):
    doc = pymupdf.open(doc_path)
    pix = doc[page_no - 1].get_pixmap(dpi=dpi, colorspace=pymupdf.csGRAY)
    return Image.frombytes('L', (pix.width, pix.height), pix.samples)


def clean_amount(text):
    """An OCR'd amount token, with stray punctuation tesseract adds at its ends taken off."""
    t = text.replace('$', '').strip(' .;:\'"`|')
    t = t.replace('.', ',') if re.fullmatch(r'\d{1,3}(?:[.,]\d{3})+', t) else t
    return t


def joined_amount(words):
    """The amount words of a band, joined ("1, 234" -> "1,234"), cleaned."""
    return clean_amount(''.join(w['text'] for w in sorted(words, key=lambda w: w['left'])))


def bands_of(ink, y0, y1, x0, x1):
    """Row bands: runs of lines with ink between y0 and y1, in columns x0..x1 (300 dpi pixels)."""
    rows = ink[y0:y1, x0:x1].sum(axis=1) > 0
    bands, start = [], None
    for i, on in enumerate(rows):
        if on and start is None:
            start = i
        elif not on and start is not None:
            bands.append([y0 + start, y0 + i])
            start = None
    if start is not None:
        bands.append([y0 + start, y1])
    merged = []
    for b in bands:  # a gap of a few pixels inside a line (accents, commas) is not a new line
        if merged and b[0] - merged[-1][1] < 6:
            merged[-1][1] = b[1]
        else:
            merged.append(b)
    return [b for b in merged if b[1] - b[0] >= 12]  # rules and specks are not lines


def to_page(words, dx, dy, scale):
    """Word boxes from a crop (rendered at `scale` times 300 dpi) into 300 dpi page pixels."""
    return [{**w, 'left': int(w['left'] / scale) + dx, 'top': int(w['top'] / scale) + dy,
             'width': int(w['width'] / scale), 'height': int(w['height'] / scale)} for w in words]


def amount_ink(band_ink, sx, x1, gap=30):
    """The amount's ink in a band: the rightmost run of inked columns right of the split, with no
    gap of `gap` pixels or more (an amount's characters are a few pixels apart; the gap before it is
    a hundred or more, even after a name too long for its column). Full-width rules are left out."""
    rows = band_ink[:, sx:x1]
    rows = rows[rows.mean(axis=1) < 0.5]
    cols = np.nonzero(rows.any(axis=0))[0] if len(rows) else []
    if not len(cols):
        return None, None
    right = left = cols[-1]
    for c in cols[::-1]:
        if left - c >= gap:
            break
        left = c
    return int(sx + left), int(sx + right)


def assign(words, bands):
    """Words to bands by the vertical centre of each word box (in 300 dpi page pixels)."""
    out = [[] for _ in bands]
    for w in words:
        c = w['top'] + w['height'] / 2
        for i, (a, b) in enumerate(bands):
            if a - 4 <= c <= b + 4:
                out[i].append(w)
                break
    return out


def read_page(args):
    pdf, page_no, split = args
    img = render(pdf, page_no, DPI)
    W, H = img.size
    arr = np.asarray(img)
    ink = arr < 140
    words = tesseract(img, 6)
    # The heading line ("Supplier Name ... Amount") and the footer ("This statement is prepared ...").
    head = [w for w in words if w['text'].lower().startswith('amount') and w['left'] > split * W]
    head_y = max(w['top'] + w['height'] for w in head) + 8 if head else None
    foot = [w for w in words if w['text'].lower() in ('statement', 'prepared', 'pursuant') and w['top'] > H * 0.8]
    foot_y = min(w['top'] for w in foot) - 8 if foot else H - int(0.1 * H)
    if head_y is None:
        return {'page': page_no, 'error': 'no column heading found', 'rows': []}
    x0, x1 = int(0.06 * W), int(0.86 * W)
    bands = bands_of(ink, head_y, foot_y, x0, x1)
    sx = int(split * W)
    a_words = assign([w for w in words if head_y - 10 < w['top'] < foot_y + 10], bands)
    # Pass B: the amount column alone, 300 dpi.
    col = img.crop((sx, head_y, x1, foot_y))
    b_words = assign(to_page(tesseract(col, 6), sx, head_y, 1.0), bands)
    # Pass C: the amount column alone, 400 dpi, digits and comma only.
    img4 = render(pdf, page_no, 400)
    k = 400 / DPI
    col4 = img4.crop((int(sx * k), int(head_y * k), int(x1 * k), int(foot_y * k)))
    c_words = assign(to_page(tesseract(col4, 6, ['-c', 'tessedit_char_whitelist=0123456789,.']), sx, head_y, k), bands)
    rows = []
    for i, (a, b) in enumerate(bands):
        left, right = amount_ink(ink[a:b], sx, x1)

        def amount_words(ws):
            # The words over the amount's ink; a long name can run past the split, never into it.
            return [w for w in ws if left is not None and w['left'] + w['width'] / 2 >= left - 4]
        name_words = [w for w in a_words[i] if left is None or w['left'] + w['width'] / 2 < left - 4]
        amt_a, amt_b, amt_c = amount_words(a_words[i]), amount_words(b_words[i]), amount_words(c_words[i])
        long_name = [w['text'] for w in name_words if w['left'] + w['width'] > sx]
        rows.append({
            'page': page_no, 'line': i + 1, 'y0': a, 'y1': b,
            'name': ' '.join(w['text'] for w in sorted(name_words, key=lambda w: w['left'])),
            'name_conf': min((w['conf'] for w in name_words), default=-1),
            'A': joined_amount(amt_a) if amt_a else '',
            'B': joined_amount(amt_b) if amt_b else '',
            'C': joined_amount(amt_c) if amt_c else '',
            'ink_left': left,
            'ink_right': right,
            'straddle': ' '.join(long_name),
        })
    return {'page': page_no, 'rows': rows, 'W': W}


def reread_band(pdf, page_no, row, split):
    """A fourth and fifth reading of one band's amount, on its own (--psm 7), at 300 and 450 dpi."""
    out = []
    for dpi in (300, 450):
        img = render(pdf, page_no, dpi)
        k = dpi / DPI
        W = img.size[0]
        x0 = row['ink_left'] - 12 if row['ink_left'] is not None else split * W / k
        box = (int(x0 * k), int((row['y0'] - 6) * k), int(0.86 * W), int((row['y1'] + 6) * k))
        ws = tesseract(img.crop(box), 7)
        out.append(joined_amount(ws) if ws else '')
    return out


def expected_width(text, digit, comma):
    return sum(digit if ch.isdigit() else comma for ch in text)


def fit_widths(rows):
    """Least-squares digit and comma widths from agreed rows: ink width = d*digits + c*commas."""
    X, y = [], []
    for r in rows:
        if r['ink_left'] is not None and r['agree'] and AMOUNT.match(r['agree']):
            t = r['agree']
            X.append([sum(ch.isdigit() for ch in t), sum(not ch.isdigit() for ch in t)])
            y.append(r['ink_right'] - r['ink_left'] + 1)
    if len(X) < 10:
        return None
    sol, *_ = np.linalg.lstsq(np.array(X, float), np.array(y, float), rcond=None)
    return float(sol[0]), float(sol[1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf')
    ap.add_argument('out_dir')
    ap.add_argument('--pages')
    ap.add_argument('--jobs', type=int, default=2)
    ap.add_argument('--split', type=float, default=0.62)
    ap.add_argument('--fix', help='CSV of corrections read from the page images: pdf_page,line,field,value,note')
    opts = ap.parse_args()
    os.makedirs(opts.out_dir, exist_ok=True)
    n = pymupdf.open(opts.pdf).page_count
    first, last = (int(x) for x in opts.pages.split('-')) if opts.pages else (1, n)
    pages = list(range(first, last + 1))
    with ProcessPoolExecutor(max_workers=opts.jobs) as ex:
        results = list(ex.map(read_page, [(opts.pdf, p, opts.split) for p in pages]))
    warnings = []
    lines = []
    for res in results:
        if res.get('error'):
            warnings.append(f'p{res["page"]}: {res["error"]}')
        lines.extend(res['rows'])

    # First agreement: every well-formed reading the same.
    for r in lines:
        reads = [r[k] for k in 'ABC' if AMOUNT.match(r[k])]
        r['agree'] = reads[0] if len(reads) == 3 and len(set(reads)) == 1 else ''
    widths = fit_widths(lines)
    print(f'amount widths fitted: digit {widths[0]:.2f}px, comma {widths[1]:.2f}px', file=sys.stderr)
    digit, comma = widths

    def width_ok(t, r):
        if r['ink_left'] is None:
            return False
        if TOTAL.match(r['name']):
            return True  # the total is set in bold: another font, not fitted
        return abs(expected_width(t, digit, comma) - (r['ink_right'] - r['ink_left'] + 1)) <= digit / 2

    fixes = {}
    if opts.fix:
        with open(opts.fix, newline='') as f:
            for fx in csv.DictReader(f):
                fixes[(int(fx['pdf_page']), int(fx['line']), fx['field'])] = fx

    rows, totals, pending = [], [], None
    for r in lines:
        page, line = r['page'], r['line']
        name = r['name']
        fx_name = fixes.get((page, line, 'supplier_as_printed'))
        if fx_name:
            warnings.append(f'p{page} l{line}: name fixed from the page image: {name!r} -> {fx_name["value"]!r} ({fx_name["note"]})')
            name = fx_name['value']
        reads = {k: r[k] for k in 'ABC'}
        valid = {k: v for k, v in reads.items() if AMOUNT.match(v) and width_ok(v, r)}
        note = ''
        if not any(reads.values()):
            # Text with no amount: the first part of a wrapped name, joined to the next row.
            pending = (pending + ' ' if pending else '') + name
            warnings.append(f'p{page} l{line}: text with no amount, joined to the next row: {name!r}')
            continue
        counts = Counter(valid.values())
        if len(counts) == 1 and len(valid) == 3:
            amount = next(iter(counts))
        else:
            extra = reread_band(opts.pdf, page, r, opts.split)
            r['D'], r['E'] = extra
            for k, v in zip('DE', extra):
                if AMOUNT.match(v) and width_ok(v, r):
                    valid[k] = v
            counts = Counter(valid.values())
            top = counts.most_common(2)
            amount = top[0][0] if top and (len(top) == 1 or top[0][1] > top[1][1]) else ''
            note = f'readings {reads} + {dict(zip("DE", extra))}; well-formed and of the inked width: {dict(valid)}; taken: {amount or "none"}'
            warnings.append(f'p{page} l{line}: {name!r}: {note}')
        fx_amt = fixes.get((page, line, 'amount'))
        if fx_amt:
            warnings.append(f'p{page} l{line}: amount fixed from the page image: {amount!r} -> {fx_amt["value"]!r} ({fx_amt["note"]})')
            amount = fx_amt['value']
        if r['straddle']:
            warnings.append(f'p{page} l{line}: the name runs past the split ({r["straddle"]!r}); its amount read from the ink right of it')
        if pending:
            name = pending + ' ' + name
            pending = None
        r['taken'] = amount
        r['note'] = note
        if TOTAL.match(name) and line == max(x['line'] for x in lines if x['page'] == page) and page == pages[-1]:
            totals.append({'label': name, 'count': '', 'amount': amount.replace(',', ''), 'pdf_page': page})
            continue
        rows.append({'ordinal': len(rows) + 1, 'supplier_as_printed': name, 'amount': amount.replace(',', ''),
                     'pdf_page': page, 'column': 1, 'line': line})

    with open(os.path.join(opts.out_dir, 'rows.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['ordinal', 'supplier_as_printed', 'amount', 'pdf_page', 'column', 'line'], lineterminator='\n')
        w.writeheader()
        w.writerows(rows)
    with open(os.path.join(opts.out_dir, 'totals.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, ['label', 'count', 'amount', 'pdf_page'], lineterminator='\n')
        w.writeheader()
        w.writerows(totals)
    with open(os.path.join(opts.out_dir, 'warnings.txt'), 'w') as f:
        f.write(''.join(x + '\n' for x in warnings))
    with open(os.path.join(opts.out_dir, 'ocr-votes.csv'), 'w', newline='') as f:
        cols = ['page', 'line', 'y0', 'y1', 'name', 'name_conf', 'A', 'B', 'C', 'D', 'E', 'ink_left', 'ink_right', 'taken', 'note']
        w = csv.DictWriter(f, cols, extrasaction='ignore', lineterminator='\n')
        w.writeheader()
        w.writerows(lines)

    bad = [r for r in rows if not AMOUNT.match(f'{int(r["amount"]):,}' if r['amount'].isdigit() else 'x')]
    total = sum(Decimal(r['amount']) for r in rows if r['amount'])
    print(f'{len(rows)} rows on pdf pages {first}-{last}, sum {total:,}; {len(bad)} rows with no amount', file=sys.stderr)
    for t in totals:
        print(f'  printed p{t["pdf_page"]}: {t["label"]}: {Decimal(t["amount"] or 0):,}', file=sys.stderr)
    print(f'  {len(warnings)} warnings', file=sys.stderr)


if __name__ == '__main__':
    main()
