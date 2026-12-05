"""Register each BC Ferries patch drawing to its photograph and measure how well they overlap.

    python3 artwork/patches/bc-ferries/measure.py      (after node artwork/patches/bc-ferries/build.mjs)

For each photograph the drawing is placed by a similarity transform (scale, turn and shift) that is
refined (except on the tiny collector-board crop, which keeps its hand registration), from a
hand-measured start, to the one at which the drawing's edges agree best with the
photograph's (correlation of colour-gradient images, inside the patch). Then, over the patch's
field (inside its border):

- edges: that correlation (1 would be identical edges, 0 none in common);
- thread: intersection over union of the light thread (lettering, flower, dots) in the drawing and in
  the photograph, each split from its field at its own Otsu threshold.

S56-O37 is measured twice, the library's drawing and PofBC's redraw, on the same registration.

Writes: metrics.json here; previews (440 px webp) beside each drawing; for the supplied photographs, a
copy resampled into the drawing's frame (public/patch-review/crops/<source>.webp) so the patch page's
overlay lines up; for the collector-board crop, the overlay's fit; and both into the designs' records
in src/patches/sourceCrops.json.
"""
from base64 import b64decode
from io import BytesIO
import json
import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CROPS = ROOT / 'public/patch-review/crops'
SOURCE_CROPS = ROOT / 'src/patches/sourceCrops.json'
SOURCE = 'https://github.com/ahzs645/PofBC/blob/main/'
RENDER = """
import { readFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const jobs = JSON.parse(readFileSync(0, 'utf8'))
process.stdout.write(JSON.stringify(jobs.map(({ file, width }) =>
  new Resvg(readFileSync(file, 'utf8'), { fitTo: { mode: 'width', value: width } }).render().asPng().toString('base64'))))
"""

# id, drawing, its viewBox size, the photograph, the anchor in the drawing (viewBox units) and the
# hand-measured start: that anchor's place in the photograph, pixels per viewBox unit, turn (degrees).
ARCH = (480, 240)
ROUND = (500, 500)
CASES = [
    # S56-O37 is a low arch, 96 × 40 units (viewBox 480 × 200); the library's drawing is a semicircle
    # in a 480 × 240 viewBox, anchored at its base's middle too.
    {'id': 'S56-O37', 'source': 'S56-O37', 'drawing': 'src/patches/overrides/S56-O37.svg', 'before': 'vendor/patcher/library/bc-ferries/S56-O37.svg',
     'size': (480, 200), 'height': 40, 'beforeSize': ARCH, 'photo': 'public/patch-review/crops/S56-O37.webp', 'anchor': (240, 200), 'beforeAnchor': (240, 240),
     'at': (35.4, 27.3), 'scale': 65 / 480, 'turn': 1, 'board': True},
    {'id': 'BCF-corporation-arch', 'source': 'PofBC-bcf-corporation-arch', 'drawing': 'src/patches/additions/BCF-corporation-arch.svg',
     'size': ARCH, 'photo': 'artwork/patches/bc-ferries/source/patch-pile.jpg', 'anchor': (240, 240), 'at': (281.5, 377), 'scale': 161.5 / 240, 'turn': 0},
    {'id': 'BCF-dogwood-roundel', 'source': 'PofBC-bcf-dogwood-roundel', 'drawing': 'src/patches/additions/BCF-dogwood-roundel.svg',
     'size': ROUND, 'photo': 'artwork/patches/bc-ferries/source/dogwood-round-jacket.jpg', 'anchor': (250, 250), 'at': (188.3, 246.8), 'scale': 122 / 250, 'turn': 8},
    {'id': 'BCF-dogwood-roundel-dark', 'source': 'PofBC-bcf-dogwood-roundel-dark', 'drawing': 'src/patches/additions/BCF-dogwood-roundel-dark.svg',
     'size': ROUND, 'photo': 'artwork/patches/bc-ferries/source/dogwood-round-dark.png', 'anchor': (250, 250), 'at': None, 'scale': None, 'turn': 0},
]
Q = 4  # render pixels per viewBox unit


def render(files):
    out = subprocess.check_output(['node', '--input-type=module', '-e', RENDER],
                                  input=json.dumps([{'file': str(ROOT / f), 'width': w} for f, w in files]).encode(), cwd=ROOT)
    return [Image.open(BytesIO(b64decode(p))).convert('RGBA') for p in json.loads(out)]


def gradient(rgb):
    p = np.pad(rgb, [(1, 1), (1, 1), (0, 0)], mode='edge')
    sx = (p[:-2, 2:] + 2 * p[1:-1, 2:] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[1:-1, :-2] + p[2:, :-2])
    sy = (p[2:, :-2] + 2 * p[2:, 1:-1] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[:-2, 1:-1] + p[:-2, 2:])
    return np.sqrt(sx ** 2 + sy ** 2).max(axis=2)


def ncc(a, b):
    a = a - a.mean()
    b = b - b.mean()
    d = math.sqrt((a * a).sum() * (b * b).sum())
    return float((a * b).sum() / d) if d else 0.0


def otsu(v):
    h, _ = np.histogram(v, 256, (0, 256))
    w = np.cumsum(h).astype(float)
    m = np.cumsum(h * np.arange(256)).astype(float)
    with np.errstate(divide='ignore', invalid='ignore'):
        between = (m[-1] * w - m * w[-1]) ** 2 / (w * (w[-1] - w))
    return int(np.nanargmax(between))


def warp(drawing, size, params, anchor):
    """The drawing (rendered at Q px per unit) in the photograph's pixels, for params (x, y, s, turn)."""
    x, y, s, turn = params
    t = math.radians(turn)
    c, si = math.cos(t), math.sin(t)
    # photo p -> unit v = R(-t)(p - at)/s + anchor -> render px Q·v
    a, b = c / s * Q, si / s * Q
    d, e = -si / s * Q, c / s * Q
    off_x = Q * anchor[0] - (a * x + b * y)
    off_y = Q * anchor[1] - (d * x + e * y)
    return drawing.transform(size, Image.Transform.AFFINE, (a, b, off_x, d, e, off_y), Image.Resampling.BILINEAR)


def field_mask(case, size, params, inset):
    """Pixels inside the drawing's field, `inset` units in from its edge."""
    x, y, s, turn = params
    yy, xx = np.mgrid[0:size[1], 0:size[0]]
    t = math.radians(turn)
    u = (math.cos(t) * (xx - x) + math.sin(t) * (yy - y)) / s / 5
    v = (-math.sin(t) * (xx - x) + math.cos(t) * (yy - y)) / s / 5
    if case['size'][0] == 480:
        # the superellipse arch of build.mjs, P = 2.55, 96 wide and `height` tall
        a, b = 48 - inset, case.get('height', 48) - 2 * inset
        return ((np.abs(u) / a) ** 2.55 + (np.abs(v + inset) / b) ** 2.55 < 1) & (v < -inset)
    return np.hypot(u, v) < 50 - inset


def score(case, drawing, photo, params, anchor=None):
    size = photo.size
    w = warp(drawing, size, params, anchor or case['anchor'])
    grey = Image.new('RGBA', size, (128, 128, 128, 255))
    dr = np.asarray(Image.alpha_composite(grey, w).convert('RGB')).astype(float)
    pr = np.asarray(photo.convert('RGB')).astype(float)
    region = field_mask(case, size, params, -2)
    g = ncc(gradient(dr)[region], gradient(pr)[region])
    inside = field_mask(case, size, params, 3.5)
    ld = (dr @ [.299, .587, .114])[inside]
    lp = (pr @ [.299, .587, .114])[inside]
    td, tp = ld > otsu(ld), lp > otsu(lp)
    iou = float((td & tp).sum() / max((td | tp).sum(), 1))
    return g, iou


def refine(case, drawing, photo, params):
    best = list(params)
    best_s = score(case, drawing, photo, best)[0]
    steps = [2.0, 2.0, 0.02 * best[2], 1.5]
    for _ in range(4):
        for i in range(4):
            for sign in (-1, 1):
                while True:
                    trial = list(best)
                    trial[i] += sign * steps[i]
                    s = score(case, drawing, photo, trial)[0]
                    if s <= best_s:
                        break
                    best, best_s = trial, s
        steps = [v / 2 for v in steps]
    return best


def start_from_mask(photo):
    a = np.asarray(photo.convert('RGB')).astype(int)
    lum = a @ [.299, .587, .114]
    m = (a[..., 1] > a[..., 0] + 12) & (lum < 150)
    ys, xs = np.nonzero(m)
    r = math.sqrt(m.sum() / math.pi)
    return xs.mean(), ys.mean(), r / 250


def registered(photo, case, params):
    """The photograph resampled into the drawing's frame, at 1 px per viewBox unit."""
    x, y, s, turn = params
    t = math.radians(turn)
    c, si = math.cos(t), math.sin(t)
    ax, ay = case['anchor']
    # drawing unit v -> photo p = at + s R(t)(v - anchor)
    a, b = s * c, -s * si
    d, e = s * si, s * c
    return photo.convert('RGB').transform(case['size'], Image.Transform.AFFINE,
                                          (a, b, x - a * ax - b * ay, d, e, y - d * ax - e * ay), Image.Resampling.BICUBIC)


def main():
    files = []
    for case in CASES:
        files.append((case['drawing'], case['size'][0] * Q))
        if case.get('before'):
            files.append((case['before'], case.get('beforeSize', case['size'])[0] * Q))
    renders = iter(render(files))
    metrics = {}
    crops = json.loads(SOURCE_CROPS.read_text())
    for case in CASES:
        drawing = next(renders)
        before = next(renders) if case.get('before') else None
        photo = Image.open(ROOT / case['photo']).convert('RGB')
        if case['at'] is None:
            x, y, s = start_from_mask(photo)
            start = [x, y, s, case['turn']]
        else:
            start = [*case['at'], case['scale'], case['turn']]
        # The 72 × 33 collector-board crop is too blurred for refinement to hold: it keeps the hand
        # registration.
        params = start if case.get('board') else refine(case, drawing, photo, start)
        edges, thread = score(case, drawing, photo, params)
        entry = {'source': case['source'], 'registration': {'x': round(params[0], 2), 'y': round(params[1], 2),
                 'pxPerUnit': round(params[2], 4), 'turn': round(params[3], 2)},
                 'edges': round(edges, 3), 'thread': round(thread, 3)}
        if before is not None:
            # Scored over the same region, the new drawing's outline.
            b_edges, b_thread = score(case, before, photo, params, case.get('beforeAnchor'))
            entry['before'] = {'edges': round(b_edges, 3), 'thread': round(b_thread, 3)}
        if case.get('board'):
            # The overlay contains the drawing in the crop's frame; the fit moves it onto the registered place.
            W, H = photo.size
            k = min(W / case['size'][0], H / case['size'][1])
            shown = (case['size'][0] * k, case['size'][1] * k)
            want_scale = params[2] / k
            centre_v = (case['size'][0] / 2, case['size'][1] / 2)
            t = math.radians(params[3])
            dx, dy = centre_v[0] - case['anchor'][0], centre_v[1] - case['anchor'][1]
            cx = params[0] + params[2] * (math.cos(t) * dx - math.sin(t) * dy)
            cy = params[1] + params[2] * (math.sin(t) * dx + math.cos(t) * dy)
            entry['fit'] = {'angle': round(params[3], 1), 'scale': round(want_scale, 3),
                            'x': round((cx - W / 2) / W * 100, 2), 'y': round((cy - H / 2) / H * 100, 2)}
            for source in crops[case['id']]['sources']:
                if source['id'] == case['source']:
                    source['fit'] = entry['fit']
        else:
            registered(photo, case, params).save(CROPS / f"{case['source']}.webp", quality=88)
            # The crop is the whole photograph resampled into the drawing's frame: bbox is the frame's
            # corners in the photograph, before the turn.
            x0, y0 = params[0] - params[2] * case['anchor'][0], params[1] - params[2] * case['anchor'][1]
            crops[case['id']] = {'sources': [{
                'id': case['source'], 'crop': f"patch-review/crops/{case['source']}.webp", 'size': list(case['size']),
                'kind': 'photo', 'medium': 'Cloth patch',
                'bbox': [round(x0), round(y0), round(x0 + params[2] * case['size'][0]), round(y0 + params[2] * case['size'][1])],
                'url': SOURCE + case['photo']}]}
        metrics[case['id']] = entry
        preview = drawing.resize((440, round(440 * drawing.height / drawing.width)), Image.Resampling.LANCZOS)
        preview.save(ROOT / Path(case['drawing']).with_suffix('.webp'), quality=90, method=6)
        print(case['id'], json.dumps(entry))
    (HERE / 'metrics.json').write_text(json.dumps(metrics, indent=2) + '\n')
    # One design per line, as the file is kept.
    SOURCE_CROPS.write_text('{\n' + ',\n'.join(f'  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, separators=(",", ":"), ensure_ascii=False)}'
                                                for k, v in crops.items()) + '\n}\n')


if __name__ == '__main__':
    main()
