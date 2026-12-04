"""Redraw the Wildfire Management and Fire Control cloth patches on the base Forest Service oval.

The supplied Forest Oval drawings of these two patches carry a narrow historic conifer over a
meadow (atlas F01). The sewn patches themselves (sightings R21-O01 and R11-O01) show the base
oval's scene instead: the full-branched tree, the mountain band, the small trees and the bowl at
the foot of the trunk. This keeps each drawing's frame, ribbon and lettering, swaps in the base
scene's own paths from FO-forest-service, and recolours scene and lettering to the photographed
threads. Nothing is redrawn: every path is the base oval's or the supplied drawing's.

Run from the repository root:  python3 artwork/patches/forest-oval-cloth/build.py
"""

import hashlib
import json
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
SUPPLIED = ROOT / 'vendor/patcher/library/supplied/pofbc-forest-ovals/forest-service'
OUT = ROOT / 'src/patches/overrides'

# Thread colours read from R11-O01 and R21-O01 and lifted for the photographs' dim light: the
# white ring there samples about 0.65 of white.
THREAD = {
    'sky': '#86b9df',        # pale-blue sky
    'tree': '#1f5a36',       # dark-green tree and the bowl below the water
    'trunk': '#4b3216',      # brown trunk, as the base oval
    'hills': '#4f9e48',      # bright-green band behind the trunk (the base oval's blue mountains)
    'shrubs': '#a9c23d',     # yellow-green foreground (the base oval's small trees)
    'water': '#2a48a6',      # blue water across the top of the bowl
    'line': '#1b5232',       # lettering, separators, ribbon edge and every outline
    'ring': '#ffffff',       # white ring and ribbon face
}

# The base scene, in the order FO-forest-service draws it (bc7-scene-tree): sky, sky outline,
# left small trees, mountains, trunk and bowl, tree with right small trees, six sky highlights.
ROLES = ['sky', 'outline', 'shrubs', 'hills', 'trunk-bowl', 'tree-shrubs'] + ['sky'] * 6

# The base scene's local frame, shared by every Forest Oval drawing.
SCENE_TRANSFORM = 'translate(-353.61901156 -234.70751182) scale(11.61682669)'
OFFSET, SCALE = 234.70751182, 11.61682669
local = lambda y: (y + OFFSET) / SCALE  # drawing y -> scene-local y

# Measured on the base drawing: the trunk meets its bowl at y 649, the right-hand small trees
# start below y 540 (the tree's lowest boughs end above it).
BOWL_TOP, WATER_DEPTH, SHRUB_TOP = 649, 19, 540


def base_scene():
    text = (SUPPLIED / 'colour.svg').read_text()
    body = re.search(r'<g id="bc7-scene-tree"[^>]*><g [^>]*>(.*?)</g></g>', text, re.S).group(1)
    paths = re.findall(r'<path[^>]*/>', body)
    assert len(paths) == len(ROLES), len(paths)
    return [re.sub(r'\s*xmlns="[^"]*"', '', p) for p in paths]


def paint(path, colour, *, stroke=False):
    path = re.sub(r'fill="#[0-9a-f]{6}"', f'fill="{colour}"' if not stroke else 'fill="none"', path)
    return re.sub(r'stroke="#[0-9a-f]{6}"', f'stroke="{colour}"', path)


def scene(prefix):
    clip = lambda name, y0, y1: (
        f'<clipPath id="{prefix}-{name}"><rect x="0" y="{local(y0):.4f}" width="100" height="{local(y1) - local(y0):.4f}"/></clipPath>')
    defs = ''.join([
        clip('above-bowl', -400, BOWL_TOP), clip('water', BOWL_TOP, BOWL_TOP + WATER_DEPTH),
        clip('below-water', BOWL_TOP + WATER_DEPTH, 1200),
        clip('above-shrubs', -400, SHRUB_TOP), clip('shrubs', SHRUB_TOP, 1200),
    ])
    out = []
    for role, path in zip(ROLES, base_scene()):
        if role == 'sky':
            out.append(paint(path, THREAD['sky']))
        elif role == 'outline':
            out.append(paint(path, THREAD['line'], stroke=True))
        elif role in ('shrubs', 'hills'):
            out.append(paint(path, THREAD[role]))
        elif role == 'trunk-bowl':
            out.append(f'<g clip-path="url(#{prefix}-above-bowl)">{paint(path, THREAD["trunk"])}</g>')
            out.append(f'<g clip-path="url(#{prefix}-water)">{paint(path, THREAD["water"])}</g>')
            out.append(f'<g clip-path="url(#{prefix}-below-water)">{paint(path, THREAD["tree"])}</g>')
        elif role == 'tree-shrubs':
            out.append(f'<g clip-path="url(#{prefix}-above-shrubs)">{paint(path, THREAD["tree"])}</g>')
            out.append(f'<g clip-path="url(#{prefix}-shrubs)">{paint(path, THREAD["shrubs"])}</g>')
    return (f'<g id="{prefix}-scene-tree" data-primitive="scene-tree" data-scene="base-oval-recoloured">'
            f'<defs>{defs}</defs><g transform="{SCENE_TRANSFORM}">{"".join(out)}</g></g>')


def build(name, prefix):
    text = (SUPPLIED / f'{name}.svg').read_text()
    start = text.index(f'<g id="{prefix}-scene-tree"')
    end = text.index('</defs><g data-layer="composition">')
    text = text[:start] + scene(prefix) + text[end:]
    text = text.replace('#231f20', THREAD['line']).replace('fill="#ffffff"', f'fill="{THREAD["ring"]}"')
    text = re.sub(r'(<desc id="[^"]*">)[^<]*', r'\1Reference-based reconstruction: the base Forest Service oval\'s scene in the '
                  r'colours of the sewn patch, with this patch\'s ribbon. Substitute fonts, outlined; not an authenticated official master.', text)
    leftover = set(re.findall(r'#[0-9a-f]{6}', text.lower())) - set(THREAD.values())
    assert not leftover, leftover
    return text


LIMITATIONS = (
    'Redrawn in PofBC from two Forest Oval drawings: the base Forest Service oval\'s scene (tree, mountain band, small trees '
    'and bowl, FO-forest-service) recoloured to the sewn patch, inside this design\'s supplied frame, {ribbon} ribbon and '
    'outlined lettering. The paths are unchanged; only colours were changed. The hills are thread green rather than the '
    'printed oval\'s blue, the small trees yellow-green, and the top of the bowl is blue water above dark green, as {sighting} '
    'shows. Thread colours are read from a dimly lit photograph and lifted; the merrowed edge, stitch direction and the '
    'patch\'s yellow streaks are not drawn. Ribbon proportions are approximate. Built by '
    'artwork/patches/forest-oval-cloth/build.py.'
)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    record = {}
    for name, prefix, patch, ribbon, sighting in [
        ('wildfire-management', 'bc13', 'FO-wildfire-management', 'Wildfire Management', 'R21-O01'),
        ('fire-control', 'bc15', 'FO-fire-control', 'Fire Control', 'R11-O01'),
    ]:
        svg = OUT / f'{patch}.svg'
        text = build(name, prefix)
        svg.write_text(text)
        data = text.encode()
        record[patch] = {
            'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data),
            'limitations': LIMITATIONS.format(ribbon=ribbon, sighting=sighting),
            'colours': THREAD,
        }
        with tempfile.TemporaryDirectory() as tmp:
            png = Path(tmp) / 'preview.png'
            subprocess.run(['inkscape', str(svg), '--export-width=440', '-o', str(png)], check=True, capture_output=True)
            Image.open(png).save(OUT / f'{patch}.webp', quality=90, method=6)
        print('wrote', svg.relative_to(ROOT))
    (OUT / 'overrides.json').write_text(json.dumps(record, indent=2) + '\n')


if __name__ == '__main__':
    main()
