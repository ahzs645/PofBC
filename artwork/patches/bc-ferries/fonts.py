"""Which face letters the BC Ferries patches most like their photographs.

    node artwork/patches/bc-ferries/fonts.mjs <fonts-dir>     (the candidates' outline tables, once)
    python3 artwork/patches/bc-ferries/fonts.py               (after measure.py has registered the drawings)

Every candidate face in glyphs/ (fonts.mjs) is set in each patch at three weights (the embroidered
letters' extra outline, `heavy`, 0.3 to 1.2 drawing units), at the patch's measured sizes, spans
and baselines, so only the letterforms change. Each drawing is laid on its photograph at the
registration measure.py found (metrics.json) and scored as measure.py scores it, over the lettering
only (on the roundels, the ring outside the flower): edges (correlation of colour-gradient images) and
thread (overlap of the light thread). The ranking is by their sum.

The scores go to fonts.json. They rank faces by weight more than by letterform (every face does best
heavy, the thread's glow filling the photograph's letters out), so lettering.json is chosen by eye from
the leaders, set side by side with the photograph at matched weight:

- the Ferry Corporation arch: Jost Medium, a Futura-like geometric sans, first by score too. The
  photograph's C and O are circles, its A pointed and its R's leg straight from the bowl. S56-O37's crop
  is too small to tell faces apart and takes the arch's face, a little lighter, as its best Jost scored.
- the green roundel: Roboto Condensed Medium. FERRY CORPORATION is narrow, the letters spaced well apart,
  with oval O's; BRITISH COLUMBIA, wider on the jacket's curve, sits between it and a regular width. It
  is also the condensed caption face Patcher's library letters with. The dark roundel's screenshot
  follows the green one.
"""
import json
import math
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

import measure as M

HERE = M.HERE
ROOT = M.ROOT
HEAVY = [0.3, 0.6, 0.9, 1.2]
DESIGN = """
import { readFileSync } from 'node:fs'
import { designs, LETTERING } from './artwork/patches/bc-ferries/build.mjs'
const jobs = JSON.parse(readFileSync(0, 'utf8'))
const key = { 'S56-O37': 'ferries', 'BCF-corporation-arch': 'corporation', 'BCF-dogwood-roundel': 'green', 'BCF-dogwood-roundel-dark': 'dark' }
process.stdout.write(JSON.stringify(jobs.map(({ id, face, heavy }) => designs({ ...LETTERING, [id]: { face, heavy } })[key[id]].svg)))
"""
SCORED = ['BCF-corporation-arch', 'BCF-dogwood-roundel', 'S56-O37', 'BCF-dogwood-roundel-dark']


def lettering_score(case, drawing, photo, params):
    """measure.score over the lettering: on a roundel, outside the flower (radius 25)."""
    size = photo.size
    w = M.warp(drawing, size, params, case['anchor'])
    grey = Image.new('RGBA', size, (128, 128, 128, 255))
    dr = np.asarray(Image.alpha_composite(grey, w).convert('RGB')).astype(float)
    pr = np.asarray(photo.convert('RGB')).astype(float)
    letters = np.ones(size[::-1], bool)
    if case['size'] == M.ROUND:
        x, y, s, turn = params
        yy, xx = np.mgrid[0:size[1], 0:size[0]]
        letters = np.hypot(xx - x, yy - y) / s / 5 > 25
    region = M.field_mask(case, size, params, -2) & letters
    g = M.ncc(M.gradient(dr)[region], M.gradient(pr)[region])
    inside = M.field_mask(case, size, params, 3.5) & letters
    ld = (dr @ [.299, .587, .114])[inside]
    lp = (pr @ [.299, .587, .114])[inside]
    td, tp = ld > M.otsu(ld), lp > M.otsu(lp)
    return g, float((td & tp).sum() / max((td | tp).sum(), 1))


def main():
    faces = sorted(p.stem for p in (HERE / 'glyphs').glob('*.json'))
    metrics = json.loads((HERE / 'metrics.json').read_text())
    cases = {c['id']: c for c in M.CASES}
    jobs = [{'id': i, 'face': f, 'heavy': h} for i in SCORED for f in faces for h in HEAVY]
    svgs = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', DESIGN], input=json.dumps(jobs).encode(), cwd=ROOT))
    results = {i: [] for i in SCORED}
    with tempfile.TemporaryDirectory() as tmp:
        files = []
        for k, svg in enumerate(svgs):
            path = Path(tmp) / f'{k}.svg'
            path.write_text(svg)
            files.append((str(path), cases[jobs[k]['id']]['size'][0] * M.Q))
        renders = M.render(files)
    photos = {i: Image.open(ROOT / cases[i]['photo']).convert('RGB') for i in SCORED}
    for job, drawing in zip(jobs, renders):
        r = metrics[job['id']]['registration']
        edges, thread = lettering_score(cases[job['id']], drawing, photos[job['id']], [r['x'], r['y'], r['pxPerUnit'], r['turn']])
        results[job['id']].append({'face': job['face'], 'heavy': job['heavy'], 'edges': round(edges, 3), 'thread': round(thread, 3),
                                   'sum': round(edges + thread, 3)})
    for i in SCORED:
        results[i].sort(key=lambda r: -r['sum'])
        print(f'\n{i}')
        for r in results[i][:8]:
            print(f"  {r['face']:28} heavy {r['heavy']:.1f}  edges {r['edges']:.3f}  thread {r['thread']:.3f}  sum {r['sum']:.3f}")
    # Per face, its best weight: the table fonts.json keeps.
    table = {}
    for i in SCORED:
        best = {}
        for r in results[i]:
            if r['face'] not in best:
                best[r['face']] = r
        table[i] = sorted(best.values(), key=lambda r: -r['sum'])
    (HERE / 'fonts.json').write_text(json.dumps(table, indent=1) + '\n')


if __name__ == '__main__':
    main()
