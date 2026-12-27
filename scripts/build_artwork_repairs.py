"""Rebuild the artwork corrected on 27 December 2026 that is drawn from cited PDFs.

`python3 scripts/build_artwork_repairs.py PDF_DIR` extracts the native vectors, renders the two
complete Northern B.C. guide badges and joins the Riverboat Days badge's native lettering to its
bitmap boat. `python3 scripts/build_artwork_repairs.py --compose` sets the redrawn
emblems of school districts 50 and 92 at the size and position their small published files give them.
The redraws themselves come from redraw_from_raster.py; the sources, file names in PDF_DIR and
what was wrong are in research/identity/artwork-repairs-2026-12-27/README.md.
Needs PyMuPDF, numpy, scipy and Pillow, and for the boat scikit-image and potracer.
"""
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).parent))
ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
REDRAWS = PUBLIC / 'identity-collected/reconstructions'
GUIDES = 'identity-collected/northern-bc-travel-guides'

NATIVE = [
    ('identity-collected/tourism-partners/vancouver-island-north-tourism-lockup-2023.svg', 'vin.pdf',
     {'page': 12, 'region': [44, 230, 300, 325]}),
    (f'{GUIDES}/smithers-im-there-2014.svg', 'northern-guide-2014.pdf',
     {'page': 55, 'region': [380, 262, 535, 348], 'excludeFills': ['#e2dfca', '#bcc8a7'], 'excludeBoxes': [[482.9, 340.9, 483.1, 341.1]]}),
    (f'{GUIDES}/vanderhoof-riverside-2012.svg', 'northern-guide-2012.pdf', {'page': 46, 'region': [300, 505, 510, 600]}),
    ('identity-regional-districts/metro-vancouver/metro-2009.svg', 'metro.pdf', {'page': 22, 'region': [168, 355, 266, 437]}),
    ('identity-regional-districts/central-coast/mountains-2010.svg', 'ccrd.pdf', {'page': 1, 'region': [183, 126, 415, 373]}),
]
RENDERED = [
    (f'{GUIDES}/alaska-highway-house-blue-2015.png', 'northern-guide-2015.pdf', 31, (213.5, 249.34, 269.83, 379.5)),
    (f'{GUIDES}/riverboat-days-2013.png', 'northern-guide-2013.pdf', 68, (38.32, 246.88, 149.92, 371.337)),
]


def outlined(svg):
    """Every letter drawn as its own path, in place of <use> references to a shared glyph."""
    glyphs = dict(re.findall(r'<path id="(font_[^"]+)" d="([^"]+)" ?/>', svg))
    svg = re.sub(r'\s*<path id="font_[^>]*/>', '', svg)

    def place(match):
        rest = re.sub(r'\s(?:xlink:href|data-text)="[^"]*"', '', match[1])
        return f'<path d="{glyphs[re.search(chr(35) + "([^" + chr(34) + "]+)", match[1])[1]]}"{rest}/>'
    svg = re.sub(r'<use((?:\s[\w:-]+="[^"]*")*)\s*/>', place, svg)
    return re.sub(r'<defs>\s*</defs>', '', svg).replace(' xmlns:xlink="http://www.w3.org/1999/xlink"', '')


def riverboat(folder):
    """The badge's border and lettering as the guide draws them, its panel shading as a gradient
    with the page's own colours, and its boat, a 239 × 240 one-bit image, traced."""
    import pymupdf
    import pdf_vector_region as region
    from redraw_from_raster import outline
    document = pymupdf.open(folder / 'northern-guide-2013.pdf')
    page = document[67]
    data, box, _ = region.produce({'id': 'riverboat', 'page': 68, 'region': [38, 246, 150.2, 372]}, document)
    left, top, right, bottom = 42.32, 250.88, 145.92, 367.336
    shade = page.get_pixmap(clip=(left + 1, top, left + 3, bottom), matrix=pymupdf.Matrix(3, 3))
    column = np.frombuffer(shade.samples, np.uint8).reshape(shade.height, shade.width, 3)[:, 3]
    stops = ''.join(f'<stop offset="{(y + 0.5) / len(column):.3f}" stop-color="#{r:02x}{g:02x}{b:02x}"/>'
                    for y in np.linspace(3, len(column) - 4, 24).round().astype(int) for r, g, b in [column[y]])
    bits = pymupdf.Pixmap(document, 3258)
    ink = np.frombuffer(bits.samples, np.uint8).reshape(bits.height, bits.width) > 127
    scale = 10
    big = np.kron(ink, np.ones((scale, scale)))
    mask = ndimage.gaussian_filter(big.astype(float), scale * 0.55) > 0.5
    place = next(i['bbox'] for i in page.get_image_info(xrefs=True) if i['xref'] == 3258)
    path = outline(np.packbits(mask, axis=1), mask.shape, (0, 0), scale, 0.5)
    fit = ((place[2] - place[0]) / bits.width, (place[3] - place[1]) / bits.height)
    svg = data.decode()
    if '<defs>' not in svg:
        raise SystemExit('The badge lettering has no glyph definitions')
    svg = svg.replace('<defs>', f'<title>Riverboat Days 2013</title><defs><linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">{stops}</linearGradient>', 1)
    panel = (f'<rect x="{left}" y="{top}" width="{right - left:.2f}" height="{bottom - top:.3f}" fill="url(#panel)"/>'
             f'<path transform="translate({place[0]:.3f} {place[1]:.3f}) scale({fit[0]:.6f} {fit[1]:.6f})" fill="#231f20" fill-rule="evenodd" d="{path}"/>')
    svg = svg.replace('</defs>', '</defs>' + panel, 1)
    (REDRAWS / 'riverboat-days-2013.svg').write_text(outlined(svg))


def from_pdfs(folder):
    import pymupdf
    import pdf_vector_region as region
    for out, name, recipe in NATIVE:
        data, box, counts = region.produce({'id': out, **recipe}, pymupdf.open(folder / name))
        (PUBLIC / out).write_bytes(data)
        print(out, box, counts)
    for out, name, page, bounds in RENDERED:
        pix = pymupdf.open(folder / name)[page - 1].get_pixmap(clip=bounds, dpi=432)
        pix.save(PUBLIC / out)
        print(out, pix.width, pix.height)
    riverboat(folder)


def body(name):
    """The drawing inside a redraw's <svg>, and its size."""
    text = (REDRAWS / name).read_text()  # an absolute path stands for itself
    width, height = map(float, re.search(r'viewBox="0 0 (\S+) (\S+)"', text).groups())
    return re.search(r'</title>(.*)</svg>', text, re.S).group(1), width, height


def write(name, title, width, height, content):
    (REDRAWS / name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}">'
                                f'<title>{title}</title>{content}</svg>\n')


def ink_box(image, limit=60):
    """The extent of an image's ink to a fraction of a pixel: where cover beside the edge falls to half."""
    image = image.convert('RGBA')
    ground = Image.new('RGBA', image.size, '#ffffff')
    ground.alpha_composite(image)
    dark = 255 - np.asarray(ground.convert('L'), float)
    rows, columns = dark.max(1), dark.max(0)
    def ends(line):
        at = np.where(line > limit)[0]
        first, last = at[0], at[-1]
        return first + 1 - min(1, line[first] / 200), last + min(1, line[last] / 200)
    return *ends(columns), *ends(rows)


def terms(u, v):
    return np.stack([u ** i * v ** j for i in range(4) for j in range(4 - i)], -1)


def fit_emblem(emblem, width, height, large, small):
    """Redrawn paths moved to a small image of the same emblem. The map is a cubic polynomial, so it
    bends the whole drawing smoothly and cannot add or reshape a detail."""
    from scipy.optimize import least_squares
    from scipy.spatial import cKDTree
    size = 320
    flat = Image.alpha_composite(Image.new('RGBA', large.size, '#fff'), large).convert('L').resize((size, round(size * height / width)), Image.LANCZOS)
    points = np.argwhere(255 - np.asarray(flat, float) > 60)
    weight = (255 - np.asarray(flat, float))[tuple(points.T)]
    basis = terms((points[:, 1] + .5) / size, (points[:, 0] + .5) / flat.height)
    target = 255 - np.asarray(small.convert('L'), float)
    away = ndimage.zoom(target, 4, order=1, grid_mode=True, mode='nearest') < 90
    distance = ndimage.distance_transform_edt(away) / 4
    drawn = np.argwhere(~away)[::7]
    names = [(i, j) for i in range(4) for j in range(4 - i)]
    start = np.zeros((len(names), 2))
    start[names.index((0, 0))] = 16.8, 13.4
    start[names.index((1, 0)), 0], start[names.index((0, 1)), 1] = 122.9, 148.7

    def error(flat_map):
        x, y = (basis @ flat_map.reshape(-1, 2)).T
        out = ndimage.map_coordinates(distance, [y * 4 - .5, x * 4 - .5], order=1, mode='nearest')
        # and the other way: ink of the small image that the moved emblem leaves bare
        back = cKDTree(np.c_[y, x] * 4).query(drawn, distance_upper_bound=24)[0].clip(0, 24) / 4
        return np.r_[out * np.sqrt(weight.mean() / 255), np.maximum(0, back - .25)]
    before = error(start.ravel()).mean()
    found = least_squares(error, start.ravel(), loss='soft_l1', f_scale=.5, max_nfev=25, diff_step=1e-3, x_scale=10)
    move = found.x.reshape(-1, 2)
    margin = -float(re.match(r'<g transform="translate\((\S+) ', emblem)[1])

    def shift(match):
        x, y = terms((float(match[1]) - margin) / width, (float(match[2]) - margin) / height) @ move
        return f'{x:.3f} {y:.3f}'
    paths = re.sub(r'(?<= d=")[^"]+', lambda d: re.sub(r'(-?[\d.]+)[ ,]+(-?[\d.]+)', shift, d[0]), re.sub(r'^<g [^>]*>|</g>$', '', emblem))
    return paths, (round(float(before), 3), round(float(error(found.x).mean()), 3))


def compose():
    logos = PUBLIC / 'education/school-districts/logos'
    # SD92: the 240 × 75 website banner sets the emblem beside the name; the lettering is the earlier
    # redraw's, whose fit was good, and the emblem is redrawn from the district's 1500 × 1650 file.
    emblem, width, height = body('sd92-emblem-from-policy.svg')
    x0, x1, y0, y1 = ink_box(Image.open(logos / 'sd092.png').crop((0, 0, 80, 75)))
    lettering = (ROOT / 'research/identity/artwork-repairs-2026-12-27/sd92-lettering.svgfrag').read_text()
    write('school-district-92-logo-current.svg', "Nisga'a School District No. 92", 240, 75,
          f'<g transform="translate({x0:.3f} {y0:.3f}) scale({(x1 - x0) / width:.6f} {(y1 - y0) / height:.6f})">{emblem}</g>{lettering}')
    # SD50: the 160 × 171 image prints the emblem of the district's 6566-pixel logo in slightly
    # different proportions. Fit the redrawn emblem to it with one smooth cubic map.
    folder = ROOT / 'research/identity/artwork-repairs-2026-12-27'
    emblem, width, height = body(folder / 'sd50-emblem.svg')
    large = Image.open(logos / 'recovered/sd50-primary-large.png').convert('RGBA').crop((0, 0, 2500, 2810))
    fitted, miss = fit_emblem(emblem, width, height, large, Image.open(logos / 'sd050.jpg'))
    write('school-district-50-logo-current.svg', 'School District No. 50 Haida Gwaii emblem', 160, 171, fitted)
    print('SD50 emblem fitted, mean distance in pixels before and after', miss)
    print('SD92 emblem at', [round(float(v), 2) for v in (x0, x1, y0, y1)])


if __name__ == '__main__':
    if sys.argv[1:] == ['--compose']:
        compose()
    elif len(sys.argv) == 2:
        from_pdfs(Path(sys.argv[1]))
    else:
        raise SystemExit(__doc__)
