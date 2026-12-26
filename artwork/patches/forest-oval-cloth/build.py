"""Redraw the Forest Oval cloth patches from their sewn specimens.

Wildfire Management goes on the base Forest Service oval (below). Airtanker
Operations is the Forest Oval package's decal drawing on the patch's navy backing, in the
patch's threads (airtanker(), further down).

Fire Control was built here too, until Patcher's library drew it from the patch itself
(library/supplied/measured-patches).

The supplied Forest Oval drawing of Wildfire Management carries a narrow historic conifer over a
meadow (atlas F01). The sewn patch itself (sighting R21-O01) shows the base
oval's scene instead: the full-branched tree, the mountain band, the small trees and the bowl at
the foot of the trunk. This keeps the drawing's frame, ribbon and lettering, swaps in the base
scene's own paths from FO-forest-service, and recolours scene and lettering to the photographed
threads. Nothing is redrawn: every path is the base oval's or the supplied drawing's.

Run from the repository root:  python3 artwork/patches/forest-oval-cloth/build.py
"""

import hashlib
import json
import re
import subprocess
import numpy as np
from scipy import ndimage as ndi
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


# ---------------------------------------------------------------- Airtanker Operations

# The cloth patch, photographed on a cork board (supplied by the site's author, December 2026).
AIRTANKER_PHOTO = Path(__file__).with_name('airtanker-cloth-photo.jpg')
# Where the photograph falls in the drawing's coordinates: fitted by hand to the oval's outer ring
# (both sides, top and bottom) and checked against the wing tips. The scale is the same both ways
# (3.83 and 3.82 units a pixel), so the photograph is square-on.
AIRTANKER_PHOTO_BOX = (-112.7, -118.0, 1697.0, 1318.0)
# The drawing is mirror-symmetric about this x.
AIRTANKER_AXIS = 724
# Threads read from the photograph, lifted for its light.
AIRTANKER_THREAD = {
    '#FFECC0': '#d8c483',   # cream wings and band -> metallic gold
    '#FFCA05': '#f1c232',   # yellow oval, lettering and tree
    '#002950': '#1f2645',   # navy ground and outlines
    'red': '#c4302a',       # AIRTANKER OPERATIONS
    'edge': '#363c5e',      # merrowed edge
}
AIRTANKER_VIEW = (-94, -93, 1636, 1270)


def airtanker_backing():
    """The patch's outline, traced from the photograph, made symmetric, as an SVG path group."""
    photo = np.asarray(Image.open(AIRTANKER_PHOTO).convert('RGB')).astype(float)
    r, g, b = photo[..., 0], photo[..., 1], photo[..., 2]
    brightest = photo.max(2)
    # The merrowed edge and the twill are navy; the cork around them is warm brown.
    navy = (b >= r - 8) & (brightest < 120) & (brightest > 20) & (b > g - 5)
    labels, count = ndi.label(ndi.binary_closing(navy, iterations=1))
    sizes = ndi.sum(navy, labels, range(1, count + 1))
    mask = labels == (int(np.argmax(sizes)) + 1)
    mask = ndi.binary_opening(ndi.binary_fill_holes(ndi.binary_closing(mask, iterations=4)), iterations=3)
    bx, by, bw, bh = AIRTANKER_PHOTO_BOX
    sx, sy = bw / photo.shape[1], bh / photo.shape[0]
    x0, y0, w, h = -200, -200, 1850, 1500
    ys, xs = np.mgrid[0:h, 0:w].astype(float)
    drawn = ndi.map_coordinates(mask.astype(float), [(ys + y0 - by) / sy, (xs + x0 - bx) / sx], order=1, cval=0)
    mirror = np.clip((2 * AIRTANKER_AXIS - (np.arange(w) + x0) - x0).astype(int), 0, w - 1)
    shape = ndi.gaussian_filter((drawn + drawn[:, mirror]) / 2, 4) > 0.5
    with tempfile.TemporaryDirectory() as tmp:
        pbm, out = Path(tmp) / 'backing.pbm', Path(tmp) / 'backing.svg'
        Image.fromarray(np.where(shape, 0, 255).astype('uint8')).convert('1').save(pbm)
        subprocess.run(['potrace', '-s', '--flat', '-a', '1.2', '-O', '0.4', '-t', '50', '-o', str(out), str(pbm)], check=True)
        traced = out.read_text()
    d = re.search(r'<path d="([^"]+)"', traced, re.S).group(1)
    d = ' '.join(d.split())
    edge, ground = AIRTANKER_THREAD['edge'], AIRTANKER_THREAD['#002950']
    return (f'<g id="airtanker-patch-backing" data-layer="backing" transform="translate({x0} {y0}) translate(0 {h}) scale(0.1 -0.1)">'
            f'<path d="{d}" fill="{ground}" stroke="{edge}" stroke-width="220" stroke-linejoin="round"/></g>')


def airtanker():
    text = (SUPPLIED / 'airtanker.svg').read_text()
    x, y, w, h = AIRTANKER_VIEW
    text = re.sub(r'viewBox="[^"]+" width="[^"]+" height="[^"]+"', f'viewBox="{x} {y} {w} {h}" width="1200" height="{1200 * h / w:.2f}"', text, count=1)
    # The two diamonds are yellow dots on the patch; the band's lettering stays red.
    text = text.replace('<g fill="#EB001B">', f'<g fill="{AIRTANKER_THREAD["#FFCA05"]}">', 2)
    text = text.replace('#EB001B', AIRTANKER_THREAD['red'])
    for drawn, thread in AIRTANKER_THREAD.items():
        if drawn.startswith('#'):
            text = text.replace(drawn, thread)
    text = text.replace('<g data-layer="composition">', '<g data-layer="composition">' + airtanker_backing(), 1)
    text = re.sub(r'(<desc id="[^"]*">)[^<]*', r'\1Airtanker Operations cloth patch: the Forest Oval package (shared tree oval, wings and band, '
                  r'outlined lettering) on the navy backing traced from the photographed patch, in its thread colours. '
                  r'Not an authenticated official master.', text, count=1)
    return text


def registered_photo(width=654):
    """The photograph resampled into the drawing's frame, so the overlay and the drawing coincide."""
    photo = Image.open(AIRTANKER_PHOTO).convert('RGB')
    x, y, w, h = AIRTANKER_VIEW
    bx, by, bw, bh = AIRTANKER_PHOTO_BOX
    height = round(width * h / w)
    sx, sy = photo.width / bw, photo.height / bh
    # Output pixel (i, j) is drawing point (x + i*w/width, y + j*h/height), which is photo pixel
    # ((X - bx)*sx, (Y - by)*sy): an affine map PIL applies directly.
    return photo.transform((width, height), Image.AFFINE,
                           (w / width * sx, 0, (x - bx) * sx, 0, h / height * sy, (y - by) * sy),
                           resample=Image.BICUBIC, fillcolor=(182, 137, 98))


AIRTANKER_LIMITATIONS = (
    'Redrawn in PofBC from a photograph of the sewn patch on a cork board. The Forest Oval package\'s drawing (shared tree '
    'oval, wings and band, outlined lettering) is unchanged in shape and recoloured to the threads: metallic gold wings and band, '
    'yellow oval, red lettering and yellow dots for the diamonds. The navy backing and its merrowed edge are traced from the '
    'photograph and made symmetric. The photograph is small and taken in room light, so thread colours are approximate; the '
    'drawing\'s wings and band follow the aircraft decal\'s layout, which the patch matches closely. The decal itself is in '
    'Stickers. Built by artwork/patches/forest-oval-cloth/build.py.'
)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    record = {}
    for name, prefix, patch, ribbon, sighting in [
        ('wildfire-management', 'bc13', 'FO-wildfire-management', 'Wildfire Management', 'R21-O01'),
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
    svg = OUT / 'FO-airtanker.svg'
    text = airtanker()
    svg.write_text(text)
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / 'preview.png'
        subprocess.run(['inkscape', str(svg), '--export-width=440', '-o', str(png)], check=True, capture_output=True)
        Image.open(png).save(OUT / 'FO-airtanker.webp', quality=90, method=6)
    data = text.encode()
    record['FO-airtanker'] = {
        'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data), 'medium': 'Cloth patch',
        'limitations': AIRTANKER_LIMITATIONS,
        'colours': AIRTANKER_THREAD,
    }
    print('wrote', svg.relative_to(ROOT))
    crops = ROOT / 'public/patch-review/crops'
    registered_photo().save(crops / 'airtanker-cloth-registered.webp', quality=88)
    Image.open(AIRTANKER_PHOTO).save(crops / 'airtanker-cloth.webp', quality=88)
    (OUT / 'overrides.json').write_text(json.dumps(record, indent=2) + '\n')


if __name__ == '__main__':
    main()
