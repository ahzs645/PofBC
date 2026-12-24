"""Copy the two earlier-arms reconstructions into the Posters view, with their ids prefixed.

    python3 -I artwork/posters/coat-of-arms/source/prepare_eras.py

The drawings are research/identity/arms-variants-2026-11-14/reference/reconstruction-beanlands-colour.svg
(the 1895 arms) and reconstruction-colour-ornate.svg (the arms of 1906 to 1987). Nothing is redrawn:
every id, and every reference to one (url(#...), href="#...", aria-labelledby), gains the piece's
prefix, so no id is shared with another drawing on the site. The 1895 shield's white ground, an
unnamed <use>, is given an id so its part can light it, and its title loses an em dash.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
REF = ROOT / 'research/identity/arms-variants-2026-11-14/reference'
OUT = ROOT / 'src/posters/coat-of-arms'

def prefixed(svg, p):
    ids = set(re.findall(r'\sid="([^"]+)"', svg))
    svg = re.sub(r'(\sid=")([^"]+)"', lambda m: f'{m.group(1)}{p}{m.group(2)}"', svg)
    svg = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#{p}{m.group(1)})' if m.group(1) in ids else m.group(0), svg)
    svg = re.sub(r'((?:xlink:)?href=")#([^"]+)"', lambda m: f'{m.group(1)}#{p}{m.group(2)}"' if m.group(2) in ids else m.group(0), svg)
    svg = re.sub(r'aria-labelledby="([^"]+)"', lambda m: 'aria-labelledby="' + ' '.join(p + i for i in m.group(1).split()) + '"', svg)
    return svg

def build(source, prefix, out, fix=lambda s: s):
    svg = fix((REF / source).read_text())
    svg = prefixed(svg, prefix)
    (OUT / out).write_text(svg)
    print(out, len(svg) // 1024, 'KB')

def name_ground(svg):
    # The first child of the shield's fields is the white ground, drawn as a <use> without an id.
    new, n = re.subn(r'(<g id="shield-fields"[^>]*>\s*<use)(?![^>]*\sid=)', r'\1 id="shield-ground"', svg, count=1)
    assert n == 1, 'the 1895 shield ground was not found'
    # Its title names it with an em dash, which the Posters view keeps out of its pieces.
    new, n = re.subn(r'<title>Lion and stag heraldic emblem — reconstructed vector artwork</title>',
                     '<title>The arms of British Columbia, 1895: reconstructed vector artwork</title>', new, count=1)
    assert n == 1, 'the 1895 title was not found'
    return new

build('reconstruction-beanlands-colour.svg', 'b95-', 'coat-of-arms-1895.svg', name_ground)
build('reconstruction-colour-ornate.svg', 'a06-', 'coat-of-arms-1906.svg')
