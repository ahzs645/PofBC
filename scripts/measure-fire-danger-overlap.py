"""Overlap of each fire-danger drawing with its registered photograph.

For every sign and every named part (records.json), the drawing is rendered at the size of the
flattened photograph (<id>.reference.webp) and compared with it on edges:

- corr: correlation of the two colour-gradient images, as registered (no threshold to choose);
- best, offset: the drawing slid by up to 10 photograph pixels, where its edges agree best, and that
  shift in photograph pixels and in drawing units: how far the part sits from the photographed one;
- edgeF1, P, R: thinned edges of each agreeing within 1 photograph pixel; P is the share of the
  drawing's edges the photograph has, R the share of the photograph's edges the drawing has.

The photographs are small (400 pixels wide) and registered by hand, to about 1-2 pixels by their
notes, so offsets under about 2 pixels are within registration. Repeating lettering can give a
false best shift; a large gain from corr to best is the sign of a real one.

Writes a table to stdout, and <out>/overlap.json and an edge overlay per sign (<id>.overlap.png:
white where edges agree, magenta drawing only, green photograph only).

Run: python3 scripts/measure-fire-danger-overlap.py <out dir>   (needs numpy, Pillow, node)
"""
from base64 import b64decode
from io import BytesIO
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
DIR = ROOT / 'src/signs/fire-danger'
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else 'fire-danger-overlap')
OUT.mkdir(parents=True, exist_ok=True)
RENDER = """
import { readFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const jobs = JSON.parse(readFileSync(0, 'utf8'))
process.stdout.write(JSON.stringify(jobs.map(({ file, width }) =>
  new Resvg(readFileSync(file, 'utf8'), { fitTo: { mode: 'width', value: width } }).render().asPng().toString('base64'))))
"""
SS = 4      # render supersampling
SHIFT = 10  # search radius, photo pixels
TOL = 1     # edge tolerance, photo pixels

records = json.loads((DIR / 'records.json').read_text())


def render(files_widths):
    jobs = [{'file': str(f), 'width': w} for f, w in files_widths]
    out = subprocess.check_output(['node', '--input-type=module', '-e', RENDER], input=json.dumps(jobs).encode(), cwd=ROOT)
    return [Image.open(BytesIO(b64decode(p))).convert('RGBA') for p in json.loads(out)]


def blur(a, r=1):
    # box blur of radius r, edge-padded
    k = 2 * r + 1
    p = np.pad(a, [(r, r), (r, r)] + [(0, 0)] * (a.ndim - 2), mode='edge')
    c = np.cumsum(np.cumsum(p, 0), 1)
    c = np.pad(c, [(1, 0), (1, 0)] + [(0, 0)] * (a.ndim - 2))
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)


def gradient(rgb):
    a = blur(rgb.astype(float), 1)
    gx = np.zeros(a.shape[:2])
    gy = np.zeros(a.shape[:2])
    p = np.pad(a, [(1, 1), (1, 1), (0, 0)], mode='edge')
    sx = (p[:-2, 2:] + 2 * p[1:-1, 2:] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[1:-1, :-2] + p[2:, :-2])
    sy = (p[2:, :-2] + 2 * p[2:, 1:-1] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[:-2, 1:-1] + p[:-2, 2:])
    mag = np.sqrt(sx ** 2 + sy ** 2)  # per channel
    return mag.max(axis=2)


def thin(g, t):
    """Edge pixels: above t and a local maximum across at least one axis."""
    p = np.pad(g, 1, mode='edge')
    mx = (g >= p[1:-1, :-2]) & (g >= p[1:-1, 2:])
    my = (g >= p[:-2, 1:-1]) & (g >= p[2:, 1:-1])
    return (g > t) & (mx | my)


def dilate(m, r):
    out = m.copy()
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            out |= np.roll(np.roll(m, dy, 0), dx, 1)
    return out


def luminance(rgb):
    return rgb[..., 0] * .299 + rgb[..., 1] * .587 + rgb[..., 2] * .114


def ncc(a, b):
    a = a - a.mean()
    b = b - b.mean()
    d = np.sqrt((a * a).sum() * (b * b).sum())
    return float((a * b).sum() / d) if d else 0.0


def shifted(img, dx, dy):
    return np.roll(np.roll(img, dy, 0), dx, 1)


def analyse(region, valid, gd, gp, ed, ep):
    x0, y0, x1, y1 = region
    sl = (slice(y0, y1), slice(x0, x1))
    v = valid[sl]
    if v.sum() < 50:
        return None
    base = ncc(gd[sl][v], gp[sl][v])
    best = (base, 0, 0)
    grid = {}
    for dy in range(-SHIFT, SHIFT + 1):
        for dx in range(-SHIFT, SHIFT + 1):
            s = ncc(shifted(gd, dx, dy)[sl][v], gp[sl][v])
            grid[(dx, dy)] = s
            if s > best[0]:
                best = (s, dx, dy)
    # sub-pixel refinement by parabola on each axis
    s0, bx, by = best
    def para(m, c, p):
        den = m - 2 * c + p
        return 0.0 if den == 0 else 0.5 * (m - p) / den
    fx = bx + (para(grid.get((bx - 1, by), s0), s0, grid.get((bx + 1, by), s0)) if abs(bx) < SHIFT else 0)
    fy = by + (para(grid.get((bx, by - 1), s0), s0, grid.get((bx, by + 1), s0)) if abs(by) < SHIFT else 0)
    # edge agreement within TOL px
    e_d, e_p = ed[sl] & v, ep[sl] & v
    near_p = dilate(ep, TOL)[sl]
    near_d = dilate(ed, TOL)[sl]
    precision = (e_d & near_p).sum() / max(e_d.sum(), 1)
    recall = (e_p & near_d).sum() / max(e_p.sum(), 1)
    f1 = 2 * precision * recall / max(precision + recall, 1e-9)
    return {'edgeCorrelation': round(base, 3), 'bestCorrelation': round(s0, 3),
            'offsetPx': [round(fx, 2), round(fy, 2)],
            'edgePrecision': round(float(precision), 3), 'edgeRecall': round(float(recall), 3), 'edgeF1': round(float(f1), 3),
            'pixels': int(v.sum())}


ids = [i for i in records if (DIR / f'{i}.reference.webp').exists()]
photos = {i: Image.open(DIR / f'{i}.reference.webp').convert('RGBA') for i in ids}
drawings = dict(zip(ids, render([(DIR / f'{i}.svg', photos[i].width * SS) for i in ids])))
results = {}
for i in ids:
    photo = photos[i]
    W, H = photo.size
    vb = records[i]['viewBox']
    scale = W / vb[2]
    d = drawings[i].resize((W, H), Image.Resampling.BOX)
    grey = Image.new('RGBA', (W, H), (128, 128, 128, 255))
    dr = np.asarray(Image.alpha_composite(grey, d).convert('RGB')).astype(float)
    pa = np.asarray(photo)
    pr = pa[..., :3].astype(float)
    valid = (pa[..., 3] > 200) & (np.asarray(d)[..., 3] > 200)
    gd, gp = gradient(dr), gradient(pr)
    # Edges: drawing at a fixed contrast; photograph at the same share of its gradient distribution
    ed = thin(gd, 60)
    share = ed[valid].mean()
    tp = np.quantile(gp[valid], 1 - share) if share > 0 else gp.max()
    ep = thin(gp, max(tp, 20))
    ld, lp = luminance(dr), luminance(pr)
    regions = {'whole sign': (0, 0, W, H)}
    for name, part in records[i]['parts'].items():
        b = part['box']
        x0 = int(np.floor((b['x'] - vb[0]) * scale)); y0 = int(np.floor((b['y'] - vb[1]) * scale))
        x1 = int(np.ceil((b['x'] + b['w'] - vb[0]) * scale)); y1 = int(np.ceil((b['y'] + b['h'] - vb[1]) * scale))
        regions[name] = (max(x0, 0), max(y0, 0), min(x1, W), min(y1, H))
    res = {}
    for name, r in regions.items():
        m = analyse(r, valid, gd, gp, ed, ep)
        if m:
            m['offsetUnits'] = [round(m['offsetPx'][0] / scale, 1), round(m['offsetPx'][1] / scale, 1)]
            m['box'] = list(r)
        res[name] = m
    results[i] = {'size': [W, H], 'unitsPerPx': round(1 / scale, 2), 'coverage': round(float(valid.mean()), 3), 'regions': res}
    # Overlay: photo in grey, photo edges green, drawing edges magenta, agreement white.
    g = np.repeat(lp[..., None], 3, 2) * .55
    g[~valid] = g[~valid] * .35
    near_p, near_d = dilate(ep, TOL), dilate(ed, TOL)
    g[ep & ~near_d] = (60, 220, 90)
    g[ed & ~near_p] = (255, 40, 170)
    g[ed & near_p] = (255, 255, 255)
    ov = Image.fromarray(g.clip(0, 255).astype('uint8')).resize((W * 2, H * 2), Image.Resampling.NEAREST)
    dd = ImageDraw.Draw(ov)
    for name, m in res.items():
        if name == 'whole sign' or not m:
            continue
        x0, y0, x1, y1 = [c * 2 for c in m['box']]
        dd.rectangle([x0, y0, x1 - 1, y1 - 1], outline=(255, 200, 0))
        dd.text((x0 + 3, y0 + 2), name, fill=(255, 200, 0))
    ov.save(OUT / f'{i}.overlap.png')

(OUT / 'overlap.json').write_text(json.dumps(results, indent=1) + '\n')
for i, r in results.items():
    print(f"\n{i}  ({r['unitsPerPx']} units/px, {r['coverage']:.0%} of frame scored)")
    print(f"  {'region':14} {'corr':>5} {'best':>5} {'offset px':>12} {'offset units':>14} {'edgeF1':>6} {'P':>5} {'R':>5}")
    for name, m in r['regions'].items():
        if not m:
            print(f'  {name:14} (no photo)')
            continue
        print(f"  {name:14} {m['edgeCorrelation']:5.2f} {m['bestCorrelation']:5.2f} {str(m['offsetPx']):>12} {str(m['offsetUnits']):>14} {m['edgeF1']:6.2f} {m['edgePrecision']:5.2f} {m['edgeRecall']:5.2f}")
