#!/usr/bin/env python3
"""Lay a book's back, spine and front SVGs side by side as its flattened wrap.svg.

    python3 scripts/build-publication-wrap.py src/publications/books/<id>

Each cover is nested as its own <svg> at its offset, clipped to its panel. Ids in the back and
front are prefixed (back-, front-) so the three drawings' clip paths cannot collide; the spine's
are kept. The wrap's title and description are kept from the existing wrap.svg, so edit the
covers and rebuild instead of editing wrap.svg by hand.
"""
import json
import re
import sys
from pathlib import Path

INKSCAPE = 'xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"'


def number(svg, name):
    match = re.search(rf'<svg\b[^>]*\b{name}="([\d.]+)"', svg)
    if not match:
        raise SystemExit(f'no {name} on the root <svg>')
    return float(match.group(1))


def inner(svg):
    svg = re.sub(r'<\?xml[^>]*\?>\s*', '', svg)
    body = svg[svg.index('>', svg.index('<svg')) + 1:svg.rindex('</svg>')]
    body = re.sub(r'<title>.*?</title>', '', body, count=1, flags=re.S)
    return re.sub(r'<desc>.*?</desc>', '', body, count=1, flags=re.S)


def prefixed(body, prefix):
    if not prefix:
        return body
    body = re.sub(r'\bid="([^"]+)"', rf'id="{prefix}-\1"', body)
    body = re.sub(r'url\(#([^)]+)\)', rf'url(#{prefix}-\1)', body)
    return re.sub(r'href="#([^"]+)"', rf'href="#{prefix}-\1"', body)


def fmt(value):
    return f'{value:g}'


def main(folder):
    folder = Path(folder)
    book = json.loads((folder / 'book.json').read_text())
    files = {side: folder / book['surfaces'][side]['file'] for side in ('back', 'spine', 'front')}
    sources = {side: path.read_text() for side, path in files.items()}
    sizes = {side: (number(svg, 'width'), number(svg, 'height')) for side, svg in sources.items()}
    height = sizes['front'][1]

    wrap_path = folder / book['wrap']['file']
    old = wrap_path.read_text() if wrap_path.exists() else ''
    title = re.search(r'<title>.*?</title>', old, re.S)
    desc = re.search(r'<desc>.*?</desc>', old, re.S)
    title = title.group(0) if title else f'<title>{book["title"]} — flattened cover (back, spine, front)</title>'
    desc = desc.group(0) if desc else ''

    total = sum(width for width, _ in sizes.values())
    parts = []
    x = 0.0
    for side, prefix in (('back', 'back'), ('spine', ''), ('front', 'front')):
        width, h = sizes[side]
        body = prefixed(inner(sources[side]), prefix)
        parts.append(
            f'<svg id="wrap-{side}" x="{fmt(x)}" y="0" width="{fmt(width)}" height="{fmt(h)}" '
            f'viewBox="0 0 {fmt(width)} {fmt(h)}" overflow="hidden">{body.strip()}</svg>'
        )
        x += width

    out = (
        f'<svg xmlns="http://www.w3.org/2000/svg" {INKSCAPE} viewBox="0 0 {fmt(total)} {fmt(height)}" '
        f'width="{fmt(total)}" height="{fmt(height)}" role="img">{title}{desc}\n' + '\n'.join(parts) + '\n</svg>\n'
    )
    wrap_path.write_text(out)
    print(f'wrote {wrap_path} ({fmt(total)} × {fmt(height)})')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
