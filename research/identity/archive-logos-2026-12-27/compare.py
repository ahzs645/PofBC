"""Compare each extracted SVG (resvg) with its page as the PDF renders it (MuPDF).

    python3 …/extract.py PDF_DIR --review DIR && node …/compare.mjs DIR && python3 …/compare.py DIR

The SVG is laid over the page's own ground colour, and only the logo's own box is compared. Writes comparison.json (the share of pixels where
the two agree within 48 levels, and the same share for the ink alone, as intersection over union,
as drawn and flipped either way) and DIR/sheet.png: page left, SVG right.
"""
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
folder = Path(sys.argv[1])
results, rows = {}, []
for asset_id, record in json.loads((HERE / 'extraction.json').read_text()).items():
    if not record['file'].endswith('.svg'):
        continue
    page = Image.open(folder / f'{asset_id}.page.png').convert('RGB')
    drawn = Image.open(folder / f'{asset_id}.svg.png').convert('RGBA')
    size = (min(page.width, drawn.width), min(page.height, drawn.height))
    page, drawn = page.crop((0, 0, *size)), drawn.crop((0, 0, *size))
    pixels, alpha = np.asarray(page, float), np.asarray(drawn)[..., 3] > 127
    ground = np.median(pixels[~alpha], axis=0)
    back = Image.new('RGBA', size, tuple(int(v) for v in ground) + (255,))
    back.alpha_composite(drawn)
    shown = np.asarray(back.convert('RGB'), float)
    ink = lambda a: np.linalg.norm(a - ground, axis=2) > 48
    iou = lambda a, b: round(float((a & b).sum() / (a | b).sum()), 3)
    x, y, w, h = record['pdfBounds']
    left, top = math.floor(x) - 2, math.floor(y) - 2
    inside = (slice(round((y - top) * 8), round((y + h - top) * 8)), slice(round((x - left) * 8), round((x + w - left) * 8)))
    a, b = ink(shown)[inside], ink(pixels)[inside]
    results[asset_id] = {'agree': round(float((np.linalg.norm(shown - pixels, axis=2) <= 48)[inside].mean()), 3),
                         'overlap': iou(a, b), 'mirrored': iou(a[:, ::-1], b), 'upsideDown': iou(a[::-1], b)}
    print(asset_id, results[asset_id])
    row = Image.new('RGB', (size[0] * 2 + 20, size[1]), 'white')
    row.paste(page, (0, 0)), row.paste(back.convert('RGB'), (size[0] + 20, 0))
    row.thumbnail((900, 220))
    rows.append(row)
(HERE / 'comparison.json').write_text(json.dumps(results, indent=2) + '\n')
half = (len(rows) + 1) // 2
columns = [rows[:half], rows[half:]]
sheet = Image.new('RGB', (1840, max(sum(r.height + 14 for r in c) for c in columns)), '#cc00cc')
for n, column in enumerate(columns):
    y = 0
    for row in column:
        sheet.paste(row, (n * 930, y))
        y += row.height + 14
sheet.save(folder / 'sheet.png')
