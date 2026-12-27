#!/usr/bin/env python3
"""Measure a drawing of the South Cariboo logo against its source image, and draw the comparison sheet.

    python3 research/identity/south-cariboo-vector-2026-12-27/measure.py [sheet.png]     (from the repository root)

Each SVG is drawn at 8 times the source size and reduced to its 315 x 141 pixels. Overlap is the share of
pixels inked in either picture that are inked in both. Colour error is the mean RGB distance (0 to 441),
which includes the source JPEG's own noise. Needs numpy, Pillow and PyMuPDF.
"""
import json
import sys
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[2] / 'public/identity-collected/south-cariboo-community-health-council'
BEFORE, AFTER = HERE.parent / 'south-cariboo-vector-2026-11-22/South_Cariboo_Expanded.svg', PUBLIC / 'south-cariboo-chc-rebuilt.svg'
source = Image.open(PUBLIC / 'south-cariboo-community-health-council-1999-health-plan.png').convert('RGB')


def draw(svg, scale=8):
    page = pymupdf.open('pdf', pymupdf.open(svg).convert_to_pdf())[0]
    p = page.get_pixmap(matrix=pymupdf.Matrix(315 * scale / page.rect.width, 141 * scale / page.rect.height))
    return Image.frombytes('RGB', (p.width, p.height), p.samples).crop((0, 0, 315 * scale, 141 * scale))


def measure(svg):
    a, b = (np.asarray(i, float) for i in (source, draw(svg).resize((315, 141), Image.BOX)))
    ink = lambda p: (255 - p.mean(2)) / (255 - 81.7)  # 1 is the dark green, about 0.53 the pale
    s, d = ink(a), ink(b)
    y, x = np.mgrid[0:141, 0:315]
    left = x < 72 - (y - 90).clip(0) * .35  # a line down the gap between the two trees
    result = {}
    for name, where, least in (('dark tree', left, .5), ('pale tree', ~left & (x < 136) & (y > 18), .25), ('lettering', x >= 140, .5), ('whole logo', x >= 0, .25)):
        p, q = (s > least) & where, (d > least) & where
        if name == 'pale tree':  # only where neither picture has a letter in front
            front = (s > .8) | (d > .8)
            p, q = p & ~front, q & ~front
        result[name] = {'overlap': round((p & q).sum() / (p | q).sum(), 3), 'colour error': round(np.linalg.norm(a - b, axis=2)[where].mean(), 1)}
    return result


def sheet(out):
    k, pad, top = 5, 30, 46
    w, h = 315 * k, 141 * k
    font = lambda size: ImageFont.load_default(size)
    big = Image.new('RGB', (2 * w + 3 * pad, 3 * (h + top) + pad), 'white')
    d = ImageDraw.Draw(big)
    before, after = draw(BEFORE, k), draw(AFTER, k)
    enlarged = source.resize((w, h), Image.BICUBIC)

    def over(drawing):  # the drawing's edge in red on the source
        r = np.asarray(drawing).astype(int)
        part = (np.abs(r - [65, 122, 58]).sum(2) < 90) * 1 + (np.abs(r - [155, 188, 149]).sum(2) < 60) * 2
        edge = np.zeros(part.shape, bool)
        edge[1:] |= part[1:] != part[:-1]
        edge[:, 1:] |= part[:, 1:] != part[:, :-1]
        p = np.asarray(enlarged).copy()
        p[edge] = [230, 0, 40]
        return Image.fromarray(p)

    m = [measure(BEFORE), measure(AFTER)]
    say = lambda r: ', '.join(f"{n} {v['overlap'] * 100:.1f}%" for n, v in r.items())
    cells = [(before, 'Before: 22 November redraw'), (over(before), 'Before, outline over the source. Overlap: ' + say(m[0])),
             (enlarged, 'Source: the 315 by 141 image in the 1999 Health Plan, enlarged'), (Image.blend(enlarged, after, .5), 'Source and new redraw, half and half'),
             (after, 'After: 27 December redraw'), (over(after), 'After, outline over the source. Overlap: ' + say(m[1]))]
    for i, (image, label) in enumerate(cells):
        x, y = pad + (i % 2) * (w + pad), top + (i // 2) * (h + top)
        d.text((x, y - 32), label, fill='black', font=font(22))
        big.paste(image, (x, y))
        d.rectangle((x - 1, y - 1, x + w, y + h), outline='#ccc')
    big.save(out, optimize=True)


if __name__ == '__main__':
    print(json.dumps({'before': measure(BEFORE), 'after': measure(AFTER)}, indent=1))
    if len(sys.argv) > 1:
        sheet(sys.argv[1])
