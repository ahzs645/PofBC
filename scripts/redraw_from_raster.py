"""Redraw a flat-colour logo as SVG from a published raster, and measure the redraw against it.

For designs with no source vector. Each printed colour becomes one layer: the raster is enlarged
with a Lanczos filter (so the anti-aliased edge gives the outline's position to a fraction of a
pixel), every pixel goes to its nearest palette colour, and potrace fits curves to each layer.
Nothing is typeset, and no shape is added that the raster does not show. Enlarging cannot recover
detail the raster lost, so the result is a reconstruction and is labelled as one.

Recipes and the measurements are in research/identity/artwork-repairs-2026-12-27/recipes.json.
Run: python3 scripts/redraw_from_raster.py [recipe id...]
Needs numpy, scipy, Pillow, scikit-image and potracer; the check renders with rasterize-collected-svg.mjs.

A recipe: { source, out, colours: [{ fill, match?: [hex...], gradient?: "x" }], ground: hex,
crop?: [x0, y0, x1, y1], alphaInk?: true (a one-ink file whose alpha is the drawing), blur?: px,
speckle?: source pixels, reach?: farthest colour distance that counts as ink, mix?: true (inks on
one ground, told apart by their mixtures with it) }. A colour's `within` box limits where it is used.
"""
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
RECIPES = ROOT / 'research/identity/artwork-repairs-2026-12-27/recipes.json'
TRACE_WIDTH = 2600


def rgb(value):
    return np.array([int(value[i:i + 2], 16) for i in (1, 3, 5)], np.float32)


def opened(recipe):
    """The part of the source a recipe redraws, no wider than the trace."""
    image = Image.open(ROOT / recipe['source']).convert('RGBA')
    if recipe.get('crop'):
        image = image.crop(recipe['crop'])
    wide = recipe.get('traceWidth', TRACE_WIDTH)
    if image.width > wide:  # larger than the trace: premultiplied, so edges keep their colour
        image = image.convert('RGBa').resize((wide, round(image.height * wide / image.width)), Image.LANCZOS).convert('RGBA')
    return image


def load(recipe):
    """The source over its ground, as floats, with its size in source pixels."""
    image = opened(recipe)
    if recipe.get('alphaInk'):
        cover = np.asarray(image.getchannel('A'), np.float32)[..., None] / 255
        flat = rgb(recipe['ground']) * (1 - cover) + rgb(recipe['colours'][0]['fill']) * cover
    else:
        pixels = np.asarray(image, np.float32)
        cover = pixels[..., 3:] / 255
        flat = pixels[..., :3] * cover + rgb(recipe['ground']) * (1 - cover)
    return flat


def resize(flat, size, method=Image.LANCZOS):
    return np.stack([np.asarray(Image.fromarray(flat[..., c].astype(np.float32), 'F').resize(size, method))
                     for c in range(3)], axis=2)


def classify(big, recipe, scale, margin):
    """The palette entry of every pixel: 0 is the ground, then the recipe's colours in order."""
    ground = rgb(recipe['ground'])
    allowed = []
    for colour in recipe['colours']:
        where = np.ones(big.shape[:2], bool)
        if colour.get('within'):
            x0, y0, x1, y1 = (round((v + margin) * scale) for v in colour['within'])
            where[:] = False
            where[y0:y1, x0:x1] = True
        allowed.append(where)
    if recipe.get('mix'):
        # Inks printed on one ground: a pixel is some share of one ink over the ground, so its ink
        # is the one whose mixtures with the ground pass nearest, and its share says how much of the
        # pixel is covered. A line thinner than a pixel never reaches half cover, so the outline is
        # drawn where cover falls to half of what it reaches beside it.
        misses, shares = [], []
        for colour, where in zip(recipe['colours'], allowed):
            step = rgb((colour.get('match') or [colour['fill']])[0]) - ground
            share = np.clip(((big - ground) @ step) / (step @ step), 0, 1)
            miss = np.linalg.norm(big - (ground + share[..., None] * step), axis=2)
            misses.append(np.where(where, miss, 1e6))
            shares.append(share)
        ink = np.argmin(misses, 0)
        share = np.take_along_axis(np.stack(shares), ink[None], 0)[0]
        share[np.min(misses, 0) > 1e5] = 0
        peak = ndimage.maximum_filter(share, size=2 * round(scale * 1.2) + 1)
        return np.where(share > np.maximum(0.5 * peak, recipe.get('faintest', 0.3)), ink + 1, 0)
    entries = [[recipe['ground'], *recipe.get('groundMatch', [])]] + [c.get('match') or [c['fill']] for c in recipe['colours']]
    distance = np.stack([np.min([np.linalg.norm(big - rgb(m), axis=2) for m in matches], axis=0) for matches in entries])
    for k, where in enumerate(allowed, 1):
        distance[k][~where] = 1e6
    if recipe.get('reach'):
        distance[1:][distance[1:] > recipe['reach']] = 1e6
        distance[0] = np.minimum(distance[0], recipe['reach'])
    label = distance.argmin(0)
    # An edge between two colours can pass near a third. A patch of a colour that nowhere comes
    # close to that colour is such an edge, and goes to whichever of its neighbours is nearer.
    for k in range(1, len(entries)):
        parts, count = ndimage.label(label == k)
        if not count:
            continue
        closest = ndimage.minimum(distance[k], parts, range(1, count + 1))
        core = ndimage.binary_erosion(label == k, iterations=max(1, round(scale * 0.7)))
        kept = ndimage.maximum(core, parts, range(1, count + 1))
        fringe = np.concatenate([[False], (np.array(closest) > 40) | ((np.array(kept) == 0) & (len(entries) > 2) & (np.array(closest) > 14))])
        where = fringe[parts]
        rest = distance.copy()
        rest[k] = 1e6
        label[where] = rest.argmin(0)[where]
    return label


def outline(bits, shape, corner, scale, speckle):
    mask = np.unpackbits(bits, axis=1, count=shape[1]).astype(bool)
    import potrace  # its Bitmap reads True as paper
    path = potrace.Bitmap(~mask).trace(turdsize=max(2, round(speckle * scale * scale)), alphamax=1.0, opticurve=True, opttolerance=0.25)
    n = lambda p: f'{(p.x + corner[0]) / scale:.2f}'.rstrip('0').rstrip('.') + ' ' + f'{(p.y + corner[1]) / scale:.2f}'.rstrip('0').rstrip('.')
    out = []
    for curve in path:
        out.append('M' + n(curve.start_point))
        for piece in curve.segments:
            out.append(f'L{n(piece.c)}L{n(piece.end_point)}' if piece.is_corner else f'C{n(piece.c1)} {n(piece.c2)} {n(piece.end_point)}')
        out.append('Z')
    return ''.join(out)


def opaque_white(recipe, label, size, margin):
    """Where the published artwork is itself white, not open to the page behind it. `alpha` reads it
    from the source's own transparency; `panels` fills the box of each colour, for lettering that
    another copy of the same artwork shows as solid white."""
    if recipe['opaqueWhite'] == 'panels':
        solid = np.zeros(label.shape, bool)
        for k in range(1, len(recipe['colours']) + 1):
            rows, columns = np.where((label == k).any(1))[0], np.where((label == k).any(0))[0]
            solid[rows[0]:rows[-1] + 1, columns[0]:columns[-1] + 1] = True
    else:
        cover = np.pad(np.asarray(opened(recipe).getchannel('A'), np.float32), margin)
        solid = np.asarray(Image.fromarray(cover).resize(size, Image.LANCZOS)) > 127
    return solid & (label == 0)


def redraw(recipe, pool):
    flat = load(recipe)
    height, width = flat.shape[:2]
    # An edge is only traced where there is something beyond it, so give the canvas a margin.
    margin = recipe.get('margin', 2)
    flat = np.pad(flat, ((margin, margin), (margin, margin), (0, 0)), constant_values=0)
    ground = rgb(recipe['ground'])
    for part in (flat[:margin], flat[-margin:], flat[:, :margin], flat[:, -margin:]):
        part[...] = ground
    if recipe.get('blur'):
        flat = np.stack([ndimage.gaussian_filter(flat[..., c], recipe['blur']) for c in range(3)], axis=2)
    scale = min(recipe.get('maxScale', 10), recipe.get('traceWidth', TRACE_WIDTH) / flat.shape[1])
    size = (round(flat.shape[1] * scale), round(flat.shape[0] * scale))
    big = np.clip(resize(flat, size), 0, 255)
    label = classify(big, recipe, scale, margin)
    reach = max(2, round(scale * 1.5))
    defs, paths = [], []
    if recipe.get('opaqueWhite'):
        white = opaque_white(recipe, label, size, margin)
        core = ndimage.binary_opening(white, iterations=max(1, round(scale * 0.6)))  # not the soft edge of a colour
        white = ndimage.binary_dilation(core, iterations=reach) & (white | (label > 0))
        paths.append(('#ffffff', pool.submit(outline, np.packbits(white, axis=1), white.shape, (0, 0), scale, recipe.get('speckle', 0.5))))
    for k, colour in enumerate(recipe['colours'], 1):
        mask = label == k
        if not mask.any():
            raise SystemExit(f"{recipe['id']}: nothing is drawn in {colour['fill']}")
        fill = colour['fill']
        if colour.get('gradient'):
            core = ndimage.binary_erosion(mask, iterations=reach)
            columns = np.where(core.any(0))[0]
            stops = []
            for x in np.linspace(columns[0], columns[-1], 9).round().astype(int):
                near = core[:, max(0, x - 4):x + 5]
                r, g, b = np.median(big[:, max(0, x - 4):x + 5][near], axis=0).round().astype(int)
                stops.append(f'<stop offset="{(x - columns[0]) / (columns[-1] - columns[0]):.3f}" stop-color="#{r:02x}{g:02x}{b:02x}"/>')
            defs.append(f'<linearGradient id="g{k}" gradientUnits="userSpaceOnUse" x1="{columns[0] / scale - margin:.2f}" y1="0" '
                        f'x2="{columns[-1] / scale - margin:.2f}" y2="0">{"".join(stops)}</linearGradient>')
            fill = f'url(#g{k})'
        # Later colours lie over earlier ones: run each layer a little under its neighbours above,
        # so that no hairline of ground shows between two colours that touch.
        above = label > k
        mask = mask | (ndimage.binary_dilation(mask, iterations=reach) & above)
        rows, columns = np.where(mask.any(1))[0], np.where(mask.any(0))[0]
        x, y = max(0, columns[0] - 2), max(0, rows[0] - 2)
        layer = np.packbits(mask[y:rows[-1] + 3, x:columns[-1] + 3], axis=1), mask[y:rows[-1] + 3, x:columns[-1] + 3].shape
        paths.append((fill, pool.submit(outline, *layer, (x, y), scale, recipe.get('speckle', 0.5))))
    return width, height, margin, defs, paths


def write(recipe, width, height, margin, defs, paths):
    paths = [f'<path fill="{fill}" fill-rule="evenodd" d="{job.result()}"/>' for fill, job in paths]
    title = recipe['title'].replace('&', '&amp;')
    # The margin moves out of the coordinates with one translation, so units are source pixels.
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}">'
           f'<title>{title}</title>' + (f'<defs>{"".join(defs)}</defs>' if defs else '') +
           f'<g transform="translate({-margin} {-margin})">' + '\n'.join(paths) + '</g></svg>\n')
    if defs:  # gradients are given in the drawing's own coordinates, inside the translated group
        for k in range(1, len(recipe['colours']) + 1):
            svg = svg.replace(f'id="g{k}" gradientUnits="userSpaceOnUse"', f'id="g{k}" gradientUnits="userSpaceOnUse" gradientTransform="translate({margin} {margin})"')
    out = ROOT / recipe['out']
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(svg)
    return recipe['id']


def measure(recipe, drawn):
    """How far the redraw, drawn at the source's own size, is from the source."""
    flat = load(recipe)
    pixels = np.asarray(Image.open(drawn).convert('RGBA').resize((flat.shape[1], flat.shape[0]), Image.BOX), float)
    cover = pixels[..., 3:] / 255
    shown = pixels[..., :3] * cover + rgb(recipe['ground']) * (1 - cover)
    far = lambda image: np.linalg.norm(image - rgb(recipe['ground']), axis=2) > 60
    if recipe.get('reach'):  # a mark printed over a photograph: compare the ink alone
        far = lambda image: np.min([np.linalg.norm(image - rgb(c['fill']), axis=2) for c in recipe['colours']], axis=0) < recipe['reach']
    a, b = far(flat), far(shown)
    difference = np.linalg.norm(flat - shown, axis=2)
    ink = a | b
    return {'overlap': round(float((a & b).sum() / ink.sum()), 4),
            'meanColourError': round(float(difference[ink].mean()), 1),
            'pixelsOff': round(float((difference[ink] > 90).mean()), 4)}


def main():
    register = json.loads(RECIPES.read_text())
    wanted = set(sys.argv[1:])
    chosen = [r for r in register['redraws'] if not wanted or r['id'] in wanted]
    if wanted - {r['id'] for r in chosen}:
        raise SystemExit(f"No recipe: {sorted(wanted - {r['id'] for r in chosen})}")
    with ProcessPoolExecutor(3) as pool:
        for recipe in chosen:
            write(recipe, *redraw(recipe, pool))
            print('redrew', recipe['id'], flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        jobs = []
        for r in chosen:
            height, width = load(r).shape[:2]
            times = 3 if width < 1000 else 1
            jobs.append({'src': str(ROOT / r['out']), 'out': f"{tmp}/{r['id']}.png", 'height': height * times,
                         'maxWidth': width * times, 'aspect': width / height})
        subprocess.run(['node', str(ROOT / 'scripts/rasterize-collected-svg.mjs')], input=json.dumps(jobs), text=True,
                       check=True, stdout=subprocess.DEVNULL)
        for r in chosen:
            r['measured'] = measure(r, f"{tmp}/{r['id']}.png")
            print(r['id'], r['measured'])
    RECIPES.write_text(json.dumps(register, indent=2, ensure_ascii=False) + '\n')


if __name__ == '__main__':
    main()
