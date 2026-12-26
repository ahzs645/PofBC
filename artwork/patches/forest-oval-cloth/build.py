"""Build the Airtanker Operations cloth patch from the Forest Oval package's drawing.

The package's decal drawing goes on the patch's navy backing, in the patch's threads.

The other cloth editions of the oval, Fire Control and Wildfire Management, need no build here: they
are versions in src/internal/forestLogos.js, captured into Patcher's library.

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
    records = OUT / 'overrides.json'
    record = json.loads(records.read_text())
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
    records.write_text(json.dumps(record, indent=2, ensure_ascii=False) + '\n')


if __name__ == '__main__':
    main()
