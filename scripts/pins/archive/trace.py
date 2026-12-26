#!/usr/bin/env python3
"""Square up a photograph of a pin and trace shapes from it, for artwork/pins/archive.

  trace.py find PHOTO OUT.png                       where the pin is: an outline, an ellipse and a box
  trace.py square PHOTO OUT.png --size W H  (--ellipse CX CY RX RY TURN | --corners X Y X Y X Y X Y | --box X Y W H [TURN])
           [--pin ID [--smooth 2.5]]          with --pin, also trace the die's own edge, as the shape called "cut"
  trace.py colours FLAT.png [-n 10]                 the main colours, with their share of the picture
  trace.py shape FLAT.png --pin ID --name NAME --pick '#hex' [--pick ...] [--apart 28] [--not '#hex' ...]
           [--region X Y W H] [--smooth 1.2] [--least 25] [--grow 0] [--solid] [--outer] [--inside 5]

FLAT.png is a squared picture at 4 pixels to a drawing unit. `shape` keeps the pixels nearer to the
picked colours than `--apart` (CIE Lab distance), and writes a smooth path in drawing units to
artwork/pins/archive/traces/ID.json. `--solid` fills holes, `--outer` keeps the largest piece only and
`--inside N` keeps what lies N units or more in from the die's edge (square it with --pin first).
Needs numpy, opencv-python-headless and potracer.
"""
import argparse, json, os, sys
import cv2
import numpy as np

K = 4
HERE = os.path.dirname(os.path.abspath(__file__))
TRACES = os.path.join(HERE, '../../../artwork/pins/archive/traces')

def lab(image):
    return cv2.cvtColor(image.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)

def lab_of(text):
    r, g, b = (int(text.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))
    return lab(np.uint8([[[b, g, r]]]))[0, 0]

def subject(image):
    """A mask of the pin: what differs from the picture's border, refined by GrabCut."""
    h, w = image.shape[:2]
    scale = min(1, 420 / max(h, w))
    small = cv2.resize(image, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    sh, sw = small.shape[:2]
    mask = np.zeros((sh, sw), np.uint8)
    m = max(2, int(0.03 * min(sh, sw)))
    cv2.grabCut(small, mask, (m, m, sw - 2 * m, sh - 2 * m), np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_RECT)
    found = np.where((mask == 1) | (mask == 3), 255, 0).astype(np.uint8)
    found = cv2.morphologyEx(found, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    count, labels, stats, _ = cv2.connectedComponentsWithStats(found)
    if count < 2:
        sys.exit('no pin found; read the corners off the photograph yourself')
    found = np.uint8(labels == 1 + stats[1:, cv2.CC_STAT_AREA].argmax()) * 255
    edges, _ = cv2.findContours(found, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    found = cv2.drawContours(np.zeros_like(found), edges, -1, 255, -1)
    return cv2.threshold(cv2.resize(found, (w, h), interpolation=cv2.INTER_CUBIC), 127, 255, cv2.THRESH_BINARY)[1]

def largest(mask):
    edges, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    return max(edges, key=cv2.contourArea)

def read(path):
    image = cv2.imdecode(np.fromfile(path, np.uint8), cv2.IMREAD_COLOR)
    if image is None:
        sys.exit('cannot read ' + path)
    return image

def path_of(mask, smooth, least, scale=1 / K):
    import potrace
    if smooth:
        big = cv2.GaussianBlur(mask, (0, 0), smooth * K / 2)
        mask = np.uint8(big > 127) * 255
    curves = potrace.Bitmap(mask == 0).trace(turdsize=int(least * K * K), alphamax=1.05, opttolerance=2)
    at = lambda p: f'{p.x * scale:.1f} {p.y * scale:.1f}'
    out = []
    for curve in curves:
        out.append('M' + at(curve.start_point))
        for part in curve.segments:
            out.append(f'L{at(part.c)}L{at(part.end_point)}' if part.is_corner else f'C{at(part.c1)} {at(part.c2)} {at(part.end_point)}')
        out.append('Z')
    return ''.join(out)

def edge_path(edge, m, w, h, smooth):
    """The die's edge, moved into the drawing with the picture and stretched to reach its four sides."""
    at = cv2.perspectiveTransform(edge.astype(np.float32), m).reshape(-1, 2) / K
    pad = 8
    mask = np.zeros((int((h + 2 * pad) * K), int((w + 2 * pad) * K)), np.uint8)
    cv2.fillPoly(mask, [np.int32((at + pad) * K)], 255)
    mask = np.uint8(cv2.GaussianBlur(mask, (0, 0), smooth * K / 2) > 127) * 255
    x, y, bw, bh = cv2.boundingRect(mask)
    print(f'the edge spans {bw / K:.0f} x {bh / K:.0f} of the {w:.0f} x {h:.0f} drawing')
    die = cv2.resize(mask[y:y + bh, x:x + bw], (int(round(w * K)), int(round(h * K))), interpolation=cv2.INTER_LINEAR)
    return path_of(die, 0, 200), die

def save(pin, name, d):
    os.makedirs(TRACES, exist_ok=True)
    file = os.path.join(TRACES, pin + '.json')
    traces = json.load(open(file)) if os.path.exists(file) else {}
    traces[name] = d
    with open(file, 'w') as out:
        json.dump(traces, out, indent=1)
        out.write('\n')
    print(f'{name}: {d.count("M")} pieces, {len(d)} characters')

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='do', required=True)
    s = sub.add_parser('find'); s.add_argument('photo'); s.add_argument('out')
    s = sub.add_parser('square'); s.add_argument('photo'); s.add_argument('out')
    s.add_argument('--size', nargs=2, type=float, required=True)
    s.add_argument('--ellipse', nargs=5, type=float); s.add_argument('--corners', nargs=8, type=float); s.add_argument('--box', nargs='+', type=float)
    s.add_argument('--pin'); s.add_argument('--smooth', type=float, default=2.5)
    s = sub.add_parser('colours'); s.add_argument('flat'); s.add_argument('-n', type=int, default=10)
    s = sub.add_parser('shape'); s.add_argument('flat'); s.add_argument('--pin', required=True); s.add_argument('--name', required=True)
    s.add_argument('--pick', action='append', required=True); s.add_argument('--not', dest='avoid', action='append', default=[])
    s.add_argument('--apart', type=float, default=28); s.add_argument('--region', nargs=4, type=float)
    s.add_argument('--smooth', type=float, default=1.2); s.add_argument('--least', type=float, default=25); s.add_argument('--grow', type=float, default=0)
    s.add_argument('--solid', action='store_true'); s.add_argument('--outer', action='store_true'); s.add_argument('--inside', type=float)
    a = ap.parse_args()

    if a.do == 'find':
        image = read(a.photo)
        edge = largest(subject(image))
        (cx, cy), (dx, dy), turn = cv2.fitEllipse(edge)
        x, y, w, h = cv2.boundingRect(edge)
        corners = cv2.boxPoints(cv2.minAreaRect(edge))
        show = cv2.drawContours(image.copy(), [edge], -1, (0, 0, 255), 2)
        cv2.ellipse(show, ((cx, cy), (dx, dy), turn), (255, 160, 0), 2)
        cv2.polylines(show, [np.int32(corners)], True, (0, 200, 0), 2)
        cv2.imwrite(a.out, show)
        fill = cv2.contourArea(edge) / (np.pi * dx * dy / 4)
        print(f'photo {image.shape[1]}x{image.shape[0]}')
        print(f'--ellipse {cx:.1f} {cy:.1f} {dx / 2:.1f} {dy / 2:.1f} {turn:.1f}   (blue; its area is {fill:.2f} of the pin\'s)')
        print(f'--box {x} {y} {w} {h}')
        by = sorted(corners.tolist(), key=lambda p: p[1])
        top, low = sorted(by[:2]), sorted(by[2:])
        print('--corners', ' '.join(f'{v:.1f}' for p in (top[0], top[1], low[1], low[0]) for v in p), '  (green; top left, top right, bottom right, bottom left)')
    elif a.do == 'square':
        image = read(a.photo)
        w, h = a.size
        if a.ellipse:
            cx, cy, rx, ry, turn = a.ellipse
            # Undo the tilt that made the circle an ellipse, without turning the picture round.
            t = np.radians(turn)
            r = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
            m = r @ np.diag([rx, ry]) @ r.T
            points = [np.array([cx, cy]) + m @ np.array(p) for p in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        elif a.corners:
            points = np.reshape(a.corners, (4, 2))
        elif a.box:
            x, y, bw, bh, turn = (a.box + [0])[:5]
            t = np.radians(turn)
            r = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
            points = [np.array([x + bw / 2, y + bh / 2]) + r @ np.array([u * bw / 2, v * bh / 2]) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        else:
            sys.exit('give --ellipse, --corners or --box')
        W, H = int(round(w * K)), int(round(h * K))
        m = cv2.getPerspectiveTransform(np.float32(points), np.float32([[0, 0], [W, 0], [W, H], [0, H]]))
        cv2.imwrite(a.out, cv2.warpPerspective(image, m, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE))
        print(f'{a.out} {W}x{H}, {K} pixels to a unit')
        if a.pin:
            d, die = edge_path(largest(subject(image)), m, w, h, a.smooth)
            cv2.imwrite(a.out + '.die.png', die)
            save(a.pin, 'cut', d)
    elif a.do == 'colours':
        image = cv2.bilateralFilter(read(a.flat), 9, 40, 9)
        small = cv2.resize(image, (200, max(1, int(200 * image.shape[0] / image.shape[1]))), interpolation=cv2.INTER_AREA)
        cv2.setRNGSeed(1)
        _, labels, centres = cv2.kmeans(lab(small).reshape(-1, 3), a.n, None, (3, 60, 0.3), 3, cv2.KMEANS_PP_CENTERS)
        counts = np.bincount(labels.ravel(), minlength=a.n)
        for i in counts.argsort()[::-1]:
            b, g, r = np.clip(cv2.cvtColor(centres[i].reshape(1, 1, 3), cv2.COLOR_LAB2BGR)[0, 0] * 255, 0, 255).astype(int)
            print(f'#{r:02x}{g:02x}{b:02x}  {100 * counts[i] / counts.sum():.0f}%')
    elif a.do == 'shape':
        image = lab(cv2.bilateralFilter(read(a.flat), 9, 30, 7))
        near = np.min([np.linalg.norm(image - lab_of(c), axis=2) for c in a.pick], axis=0)
        mask = near < a.apart
        for c in a.avoid:
            mask &= np.linalg.norm(image - lab_of(c), axis=2) > near
        mask = np.uint8(mask) * 255
        if a.region:
            x, y, w, h = (int(v * K) for v in a.region)
            keep = np.zeros_like(mask); keep[max(0, y):y + h, max(0, x):x + w] = 255
            mask &= keep
        if a.inside is not None:
            die = cv2.copyMakeBorder(cv2.imread(a.flat + '.die.png', 0), 1, 1, 1, 1, cv2.BORDER_CONSTANT)
            mask[cv2.distanceTransform(np.uint8(die > 127), cv2.DIST_L2, 5)[1:-1, 1:-1] < a.inside * K] = 0
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        if a.grow:
            n = int(abs(a.grow) * K) * 2 + 1
            mask = (cv2.dilate if a.grow > 0 else cv2.erode)(mask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)))
        if not mask.any():
            sys.exit('nothing in the picture is that colour')
        if a.outer or a.solid:
            edges, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
            if a.outer:
                one = max(edges, key=cv2.contourArea)
                keep = cv2.drawContours(np.zeros_like(mask), [one], -1, 255, -1)
                mask = keep if a.solid else mask & keep
            else:
                mask = cv2.drawContours(np.zeros_like(mask), edges, -1, 255, -1)
        save(a.pin, a.name, path_of(mask, a.smooth, a.least))

main()
