#!/usr/bin/env python3
"""Small copies of the publications' photographed and scanned covers, for the index and the shelf.

A cover scan can be several megabytes; the index shows dozens at a time. For every raster surface
of every book in src/publications/books/<id>/book.json this writes `<surface>.thumb.webp` beside it
(or `<surface>.<variant-id>.thumb.webp` for a separately documented alternative):
cut to the surface (its `crop`, or its slice of a flattened `wrap`), a spine turned upright where it
was photographed lying down, and scaled to 480 px tall. Vector surfaces need no small copy and get
none. The site falls back to the full file while a small copy is missing, and the tests fail.

    python3 scripts/build_publication_thumbs.py            # every book
    python3 scripts/build_publication_thumbs.py <id> ...   # only these books
    python3 scripts/build_publication_thumbs.py --check    # report missing or stale copies; write nothing

It also warns where a cut surface's shape is more than 3% off the record's size, which usually
means a crop or a size needs correcting.
"""

import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOKS = ROOT / 'src' / 'publications' / 'books'
SURFACES = ('front', 'spine', 'back')
RASTER = ('.webp', '.png', '.jpg', '.jpeg')
HEIGHT = 480


def source_of(record, name, variant=None):
    """The surface's file and how to cut it, as catalogue.js surfacesOf reads it, or None."""
    own = variant if variant is not None else (record.get('surfaces') or {}).get(name) or {}
    if own.get('file'):
        return {'file': own['file'], 'crop': own.get('crop'), 'orientation': own.get('orientation'), 'wrap': False}
    wrap = record.get('wrap') or {}
    if wrap.get('file'):
        return {'file': wrap['file'], 'crop': wrap.get('crop'), 'orientation': None, 'wrap': True}
    return None


def wrap_part(record, name):
    size = record['size']
    whole = size['width'] * 2 + size['thickness']
    starts = {'back': 0, 'spine': size['width'], 'front': size['width'] + size['thickness']}
    widths = {'back': size['width'], 'spine': size['thickness'], 'front': size['width']}
    return starts[name] / whole, widths[name] / whole


def cut(record, name, source, image):
    crop = source['crop'] or {'x': 0, 'y': 0, 'w': image.width, 'h': image.height}
    x, y, w, h = crop['x'], crop['y'], crop['w'], crop['h']
    if source['wrap']:
        start, share = wrap_part(record, name)
        x, w = x + start * w, share * w
    piece = image.crop((round(x), round(y), round(x + w), round(y + h)))
    if source['orientation'] == 'horizontal':
        # Lying down, read left to right; on the book it reads top to bottom: a quarter turn clockwise.
        piece = piece.transpose(Image.Transpose.ROTATE_270)
    return piece


def expected_ratio(record, name):
    size = record['size']
    across = size['thickness'] if name == 'spine' else size['width']
    return across / size['height']


def main(argv):
    check = '--check' in argv
    only = {arg for arg in argv if not arg.startswith('--')}
    problems = []
    written = 0
    for path in sorted(BOOKS.glob('*/book.json')):
        folder = path.parent
        if only and folder.name not in only:
            continue
        record = json.loads(path.read_text())
        # A member of a series takes the size it does not give from series/<id>.json (catalogue.js withSeries).
        series_id = (record.get('series') or {}).get('id')
        series_file = BOOKS.parent / 'series' / f'{series_id}.json'
        if 'size' not in record and series_id and series_file.exists():
            record['size'] = (json.loads(series_file.read_text()).get('defaults') or {}).get('size')
        surfaces = record.get('surfaces') or {}
        versions = [(name, variant) for name in SURFACES
                    for variant in [None, *(surfaces.get(name) or {}).get('variants', [])]]
        for name, variant in versions:
            label = f'{name}.{variant["id"]}' if variant is not None else name
            thumb = folder / f'{label}.thumb.webp'
            source = source_of(record, name, variant)
            if not source or not source['file'].lower().endswith(RASTER):
                if thumb.exists():
                    problems.append(f'{folder.name}: {thumb.name} is left over from a raster that is gone')
                    if not check:
                        thumb.unlink()
                continue
            original = folder / source['file']
            if not original.exists():
                problems.append(f'{folder.name}: {source["file"]} is missing')
                continue
            if check:
                if not thumb.exists():
                    problems.append(f'{folder.name}: {thumb.name} has not been made')
                elif thumb.stat().st_mtime < original.stat().st_mtime or thumb.stat().st_mtime < path.stat().st_mtime:
                    problems.append(f'{folder.name}: {thumb.name} is older than its source or book.json')
                continue
            with Image.open(original) as image:
                piece = cut(record, name, source, image.convert('RGB'))
            ratio = piece.width / piece.height
            want = expected_ratio(record, name)
            if abs(ratio / want - 1) > 0.03:
                print(f'warning: {folder.name} {name} is {ratio:.3f} wide for its height; the record says {want:.3f}', file=sys.stderr)
            scale = HEIGHT / piece.height
            small = piece.resize((max(1, round(piece.width * scale)), HEIGHT), Image.Resampling.LANCZOS)
            small.save(thumb, 'WEBP', quality=82, method=6)
            written += 1
            print(f'{folder.name}: {thumb.name} {small.width}×{small.height}')
    for problem in problems:
        print(problem, file=sys.stderr)
    if check and problems:
        return 1
    if not check:
        print(f'{written} small {"copy" if written == 1 else "copies"} written')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
