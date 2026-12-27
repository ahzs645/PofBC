#!/usr/bin/env python3
"""Draw the South Cariboo Community Health Council logo from its hand-placed points.

    python3 research/identity/south-cariboo-vector-2026-12-27/draw.py        (from the repository root)

trees.txt holds both trees as points placed by eye over the enlarged source. No tracing: this script
only joins those points with a smooth curve. The lettering is taken from the 22 November package, with
the corrections in LETTERS below. Writes the logo, a flat copy with one
path for each colour, the two trees alone and the PDF.
"""
import re
from pathlib import Path
from xml.etree import ElementTree as ET

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = ROOT / 'public/identity-collected/south-cariboo-community-health-council'
LETTERING = HERE.parent / 'south-cariboo-vector-2026-11-22/South_Cariboo_Expanded.svg'
DARK, PALE = '#417A3A', '#9BBC95'
SVG = '{http://www.w3.org/2000/svg}'
# Corrections to the lettering, measured against the source. Every copy of a letterform gets the same
# widening, so repeated letters stay alike; each is then moved sideways to where the source has it.
WIDEN = {'S': 1.06, 'C': 1.07, 'H': 1.07, 'b': 1.07, 'u': 1.04, 'm': 1.03}
MOVE = {'south-cariboo-3-u': -.09, 'south-cariboo-6-C': .16, 'south-cariboo-10-b': .11, 'community-1-C': -.37, 'community-3-m': .13,
        'community-4-m': -.06, 'community-5-u': -.09, 'health-1-H': -.38, 'council-1-C': -.13}
# The dots of the i's are lower and flatter in the source: wider by, taller by, moved down.
DOT = (1.03, .88, .45)

n = lambda v: f'{v:.2f}'.rstrip('0').rstrip('.').replace('-0.', '-.') or '0'


def curve(points):
    """A closed curve through every point. Handles follow the neighbours and are kept short, so
    a turn stays where it was placed and a tight one stays crisp, as a brush edge does."""
    size, out = len(points), []
    dist = lambda a, b: ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** .5
    def handle(i, way):
        before, here, after = points[i - 1], points[i], points[(i + 1) % size]
        span = dist(before, after) or 1
        reach = .34 * dist(here, after if way > 0 else before)
        turn = ((here[0] - before[0]) * (after[0] - here[0]) + (here[1] - before[1]) * (after[1] - here[1])) / ((dist(before, here) * dist(here, after)) or 1)
        reach *= max(.35, min(1, .75 + turn / 2))
        return here[0] + way * reach * (after[0] - before[0]) / span, here[1] + way * reach * (after[1] - before[1]) / span
    for i in range(size):
        a, b, end = handle(i, 1), handle((i + 1) % size, -1), points[(i + 1) % size]
        out.append('C' + ' '.join(n(v) for v in (*a, *b, *end)))
    return f'M{n(points[0][0])} {n(points[0][1])}' + ''.join(out) + 'Z'


def trees():
    found, tree = {}, None
    for line in (HERE / 'trees.txt').read_text().splitlines():
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        if line.startswith('['):
            tree = found.setdefault(line.strip('[]'), [])
        elif line[0].isalpha():
            kind, _, name = line.partition(' ')
            tree.append((kind, name, []))
        else:
            tree[-1][2].extend(tuple(map(float, p.split(','))) for p in line.split())
    return found


def tree_paths(shapes, indent):
    """The body with its openings as one path, then each loose mark as its own."""
    body = [s for s in shapes if s[0] == 'ink'][0]
    solid = ''.join(curve(p) for kind, _, p in shapes if kind == 'open')
    lines = [f'<path fill-rule="evenodd" d="{curve(body[2])}{solid}"/>']
    lines += [f'<path d="{curve(p)}"/>' for kind, _, p in shapes if kind == 'ink' and p is not body[2]]
    return ''.join(f'\n{indent}{line}' for line in lines)


def lettering():
    root = ET.parse(LETTERING).getroot()
    word = next(g for g in root.iter(f'{SVG}g') if g.get('id') == 'wordmark')
    lines = []
    for group in word.findall(f'{SVG}g'):
        assert not group.get('transform')
        lines.append(f'    <g id="{group.get("id")}" aria-label="{group.get("aria-label")}">')
        for path in group.iter(f'{SVG}path'):
            assert not path.get('transform')
            contours, letter = re.findall(r'M[^M]+', path.get('d')), path.get('id')[-1]
            if letter in WIDEN:
                contours = adjust(contours, WIDEN[letter], 1, MOVE.get(path.get('id'), 0), 0)
            if letter == 'i':
                dot = min(range(len(contours)), key=lambda i: float(contours[i].split()[2]))
                contours[dot:dot + 1] = adjust(contours[dot:dot + 1], DOT[0], DOT[1], 0, DOT[2])
            d = ''.join(re.sub(r'-?\d+(?:\.\d+)?(?:e-?\d+)?', lambda m: f'{float(m[0]):.3f}'.rstrip('0').rstrip('.'), c) for c in contours)
            d = re.sub(r'\s*([A-Za-z])\s*', r'\1', d).replace(', ', ' ')
            lines.append(f'      <path id="{path.get("id")}" d="{d}"/>')
        lines.append('    </g>')
    return '\n'.join(lines)


def adjust(contours, wider, taller, right, down):
    """Resize contours together about their shared middle, then move them. Absolute M L C A Z only."""
    size = {'M': 2, 'L': 2, 'C': 6, 'A': 7}
    parsed = []
    for contour in contours:
        for cmd, rest in re.findall(r'([A-Za-z])([^A-Za-z]*)', contour):
            v = [float(x) for x in rest.replace(',', ' ').split()]
            assert cmd in 'zZ' or len(v) % size[cmd] == 0, contour[:80]
            parsed.append((cmd, v))
    at = [(v[i], v[i + 1]) for cmd, v in parsed if cmd in 'MLC' for i in range(0, len(v), 2)]
    cx, cy = ((min(p[k] for p in at) + max(p[k] for p in at)) / 2 for k in (0, 1))
    X, Y = lambda x: (x - cx) * wider + cx + right, lambda y: (y - cy) * taller + cy + down
    out = []
    for cmd, v in parsed:
        if cmd == 'A':
            v = [w for i in range(0, len(v), 7) for w in (v[i] * wider, v[i + 1] * taller, *v[i + 2:i + 5], X(v[i + 5]), Y(v[i + 6]))]
        else:
            v = [Y(w) if i % 2 else X(w) for i, w in enumerate(v)]
        if cmd == 'M':
            out.append('')
        out[-1] += f'{cmd} ' + ' '.join(f'{w:.5f}' for w in v) + ' '
    return out


def main():
    shapes = trees()
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" width="{w}" height="141">\n  <title>South Cariboo Community Health Council{what} — reconstruction</title>\n  <desc>{desc}</desc>\n'
    how = 'Redrawn by hand in December 2026 from the 315 × 141 image in the council’s 1999 Health Plan. Not original artwork.'
    pale = lambda i: f'{i}<g id="pale-tree" fill="{PALE}">' + tree_paths(shapes['pale'], i + '  ') + f'\n{i}</g>\n'
    dark = lambda i: f'{i}<g id="dark-tree" fill="{DARK}">' + tree_paths(shapes['dark'], i + '  ') + f'\n{i}</g>\n'
    logo = (head.format(box='0 0 315 141', w=315, what='', desc=how + ' The two trees are separate drawings; the parts of the pale tree that the lettering covers are inferred.')
            + pale('  ') + dark('  ') + f'  <g id="wordmark" fill="{DARK}">\n{lettering()}\n  </g>\n</svg>\n')
    (OUT / 'south-cariboo-chc-rebuilt.svg').write_text(logo)
    both = (head.format(box='0 0 137 141', w=137, what=', the two trees', desc=how + ' The parts of the pale tree that the lettering covers in the logo are inferred.')
            + pale('  ') + dark('  ') + '</svg>\n')
    (OUT / 'south-cariboo-chc-tree-rebuilt.svg').write_text(both)
    flat = lambda svg, part: ''.join(re.findall(r' d="([^"]+)"', re.search(rf'<g id="{part}".*?(?=\n  </g>)', svg, re.S)[0]))
    (OUT / 'south-cariboo-chc-rebuilt-expanded.svg').write_text(
        head.format(box='0 0 315 141', w=315, what=', one path for each colour', desc=how + ' The same outlines as the main drawing, joined into one path for each green.')
        + f'  <path id="pale" fill="{PALE}" fill-rule="evenodd" d="{flat(logo, "pale-tree")}"/>\n'
        + f'  <path id="dark" fill="{DARK}" fill-rule="evenodd" d="{flat(logo, "dark-tree")}{flat(logo, "wordmark")}"/>\n</svg>\n')
    import pymupdf  # only the PDF needs it: PyMuPDF
    page = pymupdf.open('pdf', pymupdf.open('svg', logo.encode()).convert_to_pdf())
    page.set_metadata({'title': 'South Cariboo Community Health Council — reconstruction', 'subject': how})
    page.save(OUT / 'south-cariboo-chc-rebuilt.pdf', garbage=4, deflate=True, no_new_id=True)


if __name__ == '__main__':
    main()
