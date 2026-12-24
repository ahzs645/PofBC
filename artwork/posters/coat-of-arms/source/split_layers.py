"""Split the 1987 arms vector into the parts the fact sheet describes.

    python3 -I artwork/posters/coat-of-arms/source/split_layers.py \
        research/identity/arms-acquisition-2026-11-16/assets/provincial/bc-1987-leonid2.svg \
        src/posters/coat-of-arms/coat-of-arms.svg

Every subpath of every shape is assigned to one part by where it sits and its colour; a subpath that
lies inside another subpath of the same shape (a hole, or a detail cut into it) goes with that
outer subpath, so the even-odd holes survive the split. Each shape then becomes one path per part
it touches, in the original painting order, with the part as its class.
"""
import sys, json
from svgelements import SVG, Path, Shape, Move, Line, CubicBezier, QuadraticBezier, Close, Arc

import hashlib

SRC, OUT = sys.argv[1], sys.argv[2]
# The element overrides below are by painting order, so they hold for this one file only.
assert hashlib.sha256(open(SRC, 'rb').read()).hexdigest().startswith('a7ab4811'), 'not the 2022 Commons file'
svg = SVG.parse(SRC, reify=True)
K = 715 / 201.7889  # svgelements maps the viewBox onto the 715 px width; rules below are in viewBox units

GOLD = {'#ffcc00', '#d4aa00', '#ffbb00'}
BROWN = {'#cc9933', '#967126', '#e1d3c3'}
WHITE = {'#ffffff', '#e6e6e6', '#e5e5e5', '#b3b3b3', '#b2b2b2', '#cccccc'}
RED = {'#d40000', '#aa0000', '#ff0000'}
GREEN = {'#00cf00', '#008000'}
BLUE = {'#00247d'}

def inside(box, x0, y0, x1, y1):
    cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
    return x0 <= cx <= x1 and y0 <= cy <= y1

def part(bb, fill):
    x0, y0, x1, y1 = [v / K for v in bb]
    cx, cy, w, h = (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0
    # The crest: the lion on its crown, with the dogwood collar round the lion's neck.
    if 79 <= cx <= 117 and cy < 31:
        if (fill in GREEN or fill in WHITE) and 81 <= cx <= 95 and 14 <= cy <= 23 and w < 6:
            return 'collar'
        return 'lion'
    if 74 <= cx <= 118 and 31 <= cy < 58 and fill not in RED | WHITE | {'#000000'}:
        return 'crown'
    if 74 <= cx <= 118 and 31 <= cy < 58:
        if 75 <= x0 and x1 <= 116:
            return 'crown'
    if 76 <= cx <= 117 and 31 <= cy < 62 and fill == '#000000' and w < 3:
        return 'crown'  # the crown's pearls
    if 74 <= cx <= 118 and 54 <= cy < 63 and fill in WHITE and w > 20:
        return 'crown'  # the crown's ermine band
    # The helmet: its gold, and the red between the bars of its visor.
    if 70 <= cx <= 108 and 58 <= cy <= 98 and fill in GOLD and not (61 <= x0 and 92 <= y0):
        return 'helmet'
    if fill in RED and 78 <= x0 and x1 <= 98 and 60 <= y0 and y1 <= 82 and w < 8:
        return 'helmet'
    # The elk's tongue.
    if fill in RED and cx < 52 and 70 <= cy <= 82 and w < 14:
        return 'elk'
    # The hidden signature under the shield's silver field.
    if fill in {'#9000cc', '#ff0000'}:
        return 'signature'
    # The shield's frame.
    if fill == '#000000' and 60 <= x0 <= 64 and 92 <= y0 <= 95 and x1 >= 130 and y1 >= 169:
        return 'shield'
    # The shield (its frame drawn with it).
    if 61 <= x0 and x1 <= 133 and 92 <= y0 and y1 <= 170 and fill not in BROWN | {'#b3b3b3', '#cccccc', '#ffbb00'}:
        if cy < 118.5:
            return 'chief'
        if fill in GOLD:
            return 'sun'
        if fill == '#000000' and h > 50:
            return 'waves'
        if cy < 118.5:
            return 'chief'
        return 'waves'
    # The helmet, between the crown and the shield.
    if 72 <= x0 and x1 <= 104 and 58 <= y0 and y1 <= 97 and fill not in RED | WHITE:
        return 'helmet'
    # The dogwoods the supporters stand on, part of the garland.
    for bx0, by0, bx1, by1 in ((40, 154, 60.5, 175.5), (135, 154, 155.5, 175.5)):
        if bx0 <= x0 and x1 <= bx1 and by0 <= y0 and y1 <= by1 and fill not in BROWN and (fill not in GOLD or w < 4):
            return 'garland'
    # The motto: the scroll, its red underside and its blue lettering.
    if fill in BLUE:
        return 'motto'
    if 160 <= cy <= 200 and (fill in WHITE - {'#ffffff'} or fill in RED) and not (fill in WHITE and cx > 150 and cy < 172):
        return 'motto'
    # The garland of dogwood.
    if fill in GREEN or (cy > 148 and fill in WHITE and w < 30 and not (cx > 140 and cy < 186)):
        if not (fill == '#ffffff' and cx > 120 and cy < 190):
            return 'garland'
    if cy > 196:
        return 'garland'
    # The supporters.
    if fill in BROWN:
        return 'elk' if cx < 100 else 'ram'
    if cx < 70 and cy > 36 and not (fill in RED | WHITE and cy < 95 and cx > 38):
        return 'elk'
    if (cx > 122 and cy > 46 or cx > 108 and cy > 100) and not (fill in RED and cy < 95) and not (fill in WHITE and x1 < 156 and cy < 82):
        return 'ram'
    return 'mantling'

items = []
for e in svg.elements():
    if not isinstance(e, Shape):
        continue
    fill = str(e.fill).lower()
    rule = e.values.get('fill-rule', 'nonzero')
    subs = []
    for sp in Path(e).as_subpaths():
        sp = Path(sp)
        bb = sp.bbox()
        if bb is None:
            continue
        pts = [sp.point(t / 24) for t in range(25)]
        subs.append({'path': sp, 'bb': bb, 'pts': pts})
    items.append({'fill': fill, 'rule': rule, 'subs': subs})

def contains(outer, inner):
    a, b = outer['bb'], inner['bb']
    if not (a[0] <= b[0] and a[1] <= b[1] and a[2] >= b[2] and a[3] >= b[3]):
        return False
    poly = outer['pts_poly']
    x, y = inner['probe']
    hit = False
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            hit = not hit
    return hit

# Shapes the rules misread, by their place in the source's painting order (svgelements' order over
# the file whose SHA-256 begins a7ab4811): the dogwood stems behind the scroll, the highlights on the
# scroll's red ends, and the ram's shading and hooves where they cross the shield's foot.
ELEMENT_PARTS = {0: 'garland', 1: 'garland', 321: 'motto', 352: 'ram', 353: 'ram'}
for n, item in enumerate(items):
    for s in item['subs']:
        poly = list(s['path'].as_points()) if False else None
        sample = [s['path'].point(t / 120) for t in range(120)]
        s['pts_poly'] = [(p.x, p.y) for p in sample]
        s['probe'] = (s['pts_poly'][0][0], s['pts_poly'][0][1])
    subs = item['subs']
    for s in subs:
        s['parent'] = None
        best = None
        for o in subs:
            if o is s:
                continue
            if contains(o, s):
                area = (o['bb'][2] - o['bb'][0]) * (o['bb'][3] - o['bb'][1])
                if best is None or area > best[0]:
                    best = (area, o)
        s['parent'] = best[1] if best else None
    for j, s in enumerate(subs):
        s['part'] = (ELEMENT_PARTS.get(n) or part(s['bb'], item['fill'])) if s['parent'] is None else None

# An outline goes with what it outlines: the part holding most of the coloured area inside it.
coloured = [(s, it['fill']) for it in items if it['fill'] != '#000000' for s in it['subs'] if s['parent'] is None]
for n, item in enumerate(items):
    if item['fill'] != '#000000':
        continue
    for s in item['subs']:
        if s['parent'] is not None or s['part'] == 'shield':
            continue
        votes = {}
        for c, fill in coloured:
            if contains(s, c):
                b = c['bb']
                votes[c['part']] = votes.get(c['part'], 0) + (b[2] - b[0]) * (b[3] - b[1])
        votes.pop('signature', None)
        if votes:
            s['part'] = max(votes, key=votes.get)
for item in items:
    for s in item['subs']:
        if s['part'] is None:
            p = s['parent']
            while p['part'] is None:
                p = p['parent']
            s['part'] = p['part']

def fmt(v):
    t = f'{v:.2f}'.rstrip('0').rstrip('.')
    return '0' if t == '-0' else t

def pt(p):
    return f'{fmt(p.x)} {fmt(p.y)}'

def absolute(path):
    """The subpath's d, absolute throughout, arcs as cubics."""
    out = []
    for seg in path:
        if isinstance(seg, Move):
            out.append('M' + pt(seg.end))
        elif isinstance(seg, Close):
            out.append('Z')
        elif isinstance(seg, Line):
            out.append('L' + pt(seg.end))
        elif isinstance(seg, CubicBezier):
            out.append('C' + ' '.join(pt(q) for q in (seg.control1, seg.control2, seg.end)))
        elif isinstance(seg, QuadraticBezier):
            out.append('Q' + pt(seg.control) + ' ' + pt(seg.end))
        elif isinstance(seg, Arc):
            for c in seg.as_cubic_curves():
                out.append('C' + ' '.join(pt(q) for q in (c.control1, c.control2, c.end)))
        else:
            raise TypeError(type(seg))
    return ''.join(out)

paths = []
for n, item in enumerate(items):
    order = []
    for s in item['subs']:
        if s['part'] not in order:
            order.append(s['part'])
    for p in order:
        d = ''.join(absolute(s['path']) for s in item['subs'] if s['part'] == p)
        paths.append((p, item['fill'], item['rule'], d, n))

# The signature hidden under the shield's silver field moves up to sit just beneath that field, and
# the two are grouped, so dimming the field (which dims the group) never lets it show through.
sig = [q for q in paths if q[0] == 'signature']
rest = [q for q in paths if q[0] != 'signature']
def union(qs):
    bbs = [s['bb'] for q in qs for s in items[q[4]]['subs']]
    return [min(b[0] for b in bbs), min(b[1] for b in bbs), max(b[2] for b in bbs), max(b[3] for b in bbs)]
cover = None
if sig:
    sb = union(sig)
    last = max(q[4] for q in sig)
    for q in rest:
        if q[4] > last and q[1] == '#e5e5e5':
            b = union([q])
            if b[0] <= sb[0] and b[1] <= sb[1] and b[2] >= sb[2] and b[3] >= sb[3]:
                cover = q
                break
    assert cover, 'nothing covers the signature'

counts = {}
def line(q):
    p, fill, rule, d, n = q
    counts[p] = counts.get(p, 0) + 1
    return f'<path id="coa-{p}-{counts[p]}" class="coa-{p}" fill="{fill}"{"" if rule == "nonzero" else f" fill-rule=\"{rule}\""} d="{d}"/>'

with open(OUT, 'w') as fh:
    fh.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 715 800" width="715" height="800">\n'
             '<title>The Coat of Arms of British Columbia</title>\n'
             '<desc>The 1987 achievement as drawn by Leonid 2, corrected by Andrew Yong and optimized by '
             'HapHaxion (Wikimedia Commons, Coat_of_arms_of_British_Columbia.svg, CC BY-SA 3.0), and shared '
             'under the same licence. The shapes are the drawing\'s own, drawn in its order; each is split into the '
             'parts the Legislative Assembly\'s fact sheet describes (class coa-*), and the coordinates are '
             'scaled to a 715 by 800 viewBox. Built by artwork/posters/coat-of-arms/source/split_layers.py.</desc>\n')
    for q in rest:
        if q is cover:
            fh.write('<g>\n' + ''.join(line(t) + '\n' for t in sig) + line(q) + '\n</g>\n')
        else:
            fh.write(line(q) + '\n')
    fh.write('</svg>\n')
print(len(paths))
