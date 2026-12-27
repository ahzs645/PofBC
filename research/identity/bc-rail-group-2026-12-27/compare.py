"""Compare each extracted SVG (resvg) with its page as the PDF renders it (MuPDF).

    python3 …/extract.py PDF_DIR --review DIR && node …/compare.mjs DIR && python3 …/compare.py DIR

A page pixel is the mark's where it is nearer the mark's fill than the ground round it. Writes
comparison.json (intersection over union, and the same with the SVG mirrored either way, to rule
out a flipped extraction) and DIR/sheet.png: page left, SVG right.
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
folder = Path(sys.argv[1])
results, rows = {}, []
for asset_id, record in json.loads((HERE / 'extraction.json').read_text()).items():
    page = Image.open(folder / f'{asset_id}.page.png').convert('RGB')
    drawn = Image.open(folder / f'{asset_id}.svg.png').convert('RGBA')
    size = (min(page.width, drawn.width), min(page.height, drawn.height))
    page, drawn = page.crop((0, 0, *size)), drawn.crop((0, 0, *size))
    fills = set(re.findall(r'fill="(#[0-9a-f]{6})"', (ROOT / 'public' / record['file']).read_text()))
    fill = np.array([int(next(iter(fills))[i:i + 2], 16) for i in (1, 3, 5)], float)
    pixels = np.asarray(page, float)
    alpha = np.asarray(drawn)[..., 3] > 127
    ground = np.median(pixels[~alpha], axis=0)
    mask = np.linalg.norm(pixels - fill, axis=2) < np.linalg.norm(pixels - ground, axis=2)
    iou = lambda a: round(float((a & mask).sum() / (a | mask).sum()), 3)
    results[asset_id] = {'fills': sorted(fills), 'overlap': iou(alpha), 'mirrored': iou(alpha[:, ::-1]), 'upsideDown': iou(alpha[::-1])}
    print(asset_id, results[asset_id])
    back = Image.new('RGBA', size, tuple(int(v) for v in ground) + (255,))
    back.alpha_composite(drawn)
    row = Image.new('RGB', (size[0] * 2 + 20, size[1]), 'white')
    row.paste(page, (0, 0)), row.paste(back.convert('RGB'), (size[0] + 20, 0))
    row.thumbnail((900, 200))
    rows.append(row)
(HERE / 'comparison.json').write_text(json.dumps(results, indent=2) + '\n')
half = (len(rows) + 1) // 2
columns = [rows[:half], rows[half:]]
sheet = Image.new('RGB', (1840, max(sum(r.height + 14 for r in c) for c in columns)), 'white')
for n, column in enumerate(columns):
    y = 0
    for row in column:
        sheet.paste(row, (n * 930, y))
        y += row.height + 14
sheet.save(folder / 'sheet.png')
