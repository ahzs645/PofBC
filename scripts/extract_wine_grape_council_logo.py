"""Extract the B.C. Wine Grape Council's logo from its Logo Usage Guide (March 2021, PDF page 4).

The guide draws the logo in native paths, which are kept as drawn. Its shading is not paths: the
sky is a stepped image, the bottle's label an axial shading, and the bottle's glass a set of
gradient meshes, none of which SVG can hold as such. Each is given its SVG equivalent inside the
guide's own clipping path: a linear gradient with the source's stops, or, for a mesh, the mesh
rendered alone and divided into bands of even colour. The result holds no bitmap.

Run: python3 scripts/extract_wine_grape_council_logo.py GUIDE.pdf   (PyMuPDF, numpy, scikit-image)
Source: https://bcwgc.org/wp-content/uploads/2025/01/BCGWC-Corporate-Logo-Usage-Guide.pdf
"""
import base64
import io
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image
from skimage import measure

sys.path.insert(0, str(Path(__file__).parent))
import pdf_vector_region as region

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/identity-collected/bc-wine-grape-council'
LAYOUTS = {'council-horizontal-guide-2021': [388, 155, 702, 282], 'council-stacked-guide-2021': [440, 362, 640, 545]}
BANDS, ZOOM = 28, 14
T = region.TAG
HREF = '{' + region.XLINK + '}href'


def meshes(document, page):
    """Every shading the page paints, in order, with its matrix."""
    names = dict(re.findall(r'/(Sh\d+) (\d+) 0 R', document.xref_get_key(page.xref, 'Resources/Shading')[1]))
    painted = re.findall(r'([\d.\- ]+) cm\s+BX /(Sh\d+) sh', page.read_contents().decode('latin1'))
    return [(int(names[name]), name, matrix.strip()) for matrix, name in painted]


def alone(path, number, name, matrix):
    """One shading, without its clip, rendered on an otherwise empty copy of the page."""
    document = pymupdf.open(path)
    page = document[number]
    page.clean_contents()
    document.update_stream(page.get_contents()[0], f'q {matrix} cm /{name} sh Q'.encode())
    return document[number]


def bands(page, box, ids):
    """A rendered mesh as stacked bands of even colour, darkest underneath."""
    clip = pymupdf.Rect(box) + (-1, -1, 1, 1)
    pix = page.get_pixmap(matrix=pymupdf.Matrix(ZOOM, ZOOM), clip=clip, alpha=True)
    data = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, 4).astype(float)
    solid = data[..., 3] > 250
    # Ground the mesh does not reach takes the nearest colour it does, so a band runs past the clip.
    from scipy import ndimage
    near = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    colour = data[..., :3][tuple(near)]
    light = ndimage.gaussian_filter(colour @ [0.299, 0.587, 0.114], ZOOM * 0.12)
    low, high = light.min(), light.max()
    edges = np.linspace(low, high, BANDS + 1)
    group = ET.Element(T('g'))
    for n in range(BANDS):
        inside = (light >= edges[n]) & (light <= edges[n + 1])
        if not inside.any():
            continue
        fill = '#%02x%02x%02x' % tuple(np.round(colour[inside].mean(0)).astype(int))
        if n == 0:
            ET.SubElement(group, T('rect'), {'x': f'{clip.x0:.2f}', 'y': f'{clip.y0:.2f}', 'width': f'{clip.width:.2f}',
                                             'height': f'{clip.height:.2f}', 'fill': fill})
            continue
        field = np.pad(light, 1, constant_values=low - 1)
        d = ''
        for line in measure.find_contours(field, edges[n]):
            line = measure.approximate_polygon(line, 0.6)
            if len(line) > 3:
                d += 'M' + 'L'.join(f'{(x - 1 + 0.5) / ZOOM + clip.x0:.2f} {(y - 1 + 0.5) / ZOOM + clip.y0:.2f}' for y, x in line[:-1]) + 'Z'
        if d:
            ET.SubElement(group, T('path'), {'d': d, 'fill': fill, 'fill-rule': 'evenodd'})
    return group


def linear(name, start, end, stops):
    node = ET.Element(T('linearGradient'), {'id': name, 'gradientUnits': 'userSpaceOnUse', 'x1': f'{start[0]:.3f}',
                                            'y1': f'{start[1]:.3f}', 'x2': f'{end[0]:.3f}', 'y2': f'{end[1]:.3f}'})
    for at, colour in stops:
        ET.SubElement(node, T('stop'), {'offset': f'{at:.4f}', 'stop-color': colour})
    return node


def extract(path, name, box):
    document = pymupdf.open(path)
    recipe = {'id': name, 'page': 4, 'region': box, 'keepImages': True}
    data, _, counts = region.produce(recipe, document)
    svg = ET.fromstring(data)
    parents = {child: parent for parent in svg.iter() for child in parent}
    page = document[3]
    painted = meshes(document, page)
    # The page draws its two layouts in turn, each with the same seven shadings.
    mine = painted[:len(painted) // 2] if name.startswith('council-horizontal') else painted[len(painted) // 2:]
    images = list(svg.iter(T('image')))
    defs = svg.find(T('defs'))
    at = 0
    for node in images:
        # The page places the sky a second time by reference: draw it where that reference stands.
        use = next((n for n in svg.iter(T('use')) if n.get(HREF) == '#' + (node.get('id') or '')), None)
        if use is not None:
            parents[node].remove(node)
        parent = parents[node if use is None else use]
        place = list(parent).index(node if use is None else use)
        parent.remove(node if use is None else use)
        if node.get('id'):  # the sky: an image whose rows are each one colour
            pixels = np.asarray(Image.open(io.BytesIO(base64.b64decode(node.get(HREF).split(',')[1]))).convert('RGB')).astype(int)
            if (pixels.max(1) - pixels.min(1)).max() > 1:
                raise SystemExit('The sky is no longer a vertical gradient')
            height, width = pixels.shape[:2]
            rows = np.unique(np.linspace(0, height - 1, 60).round().astype(int))
            defs.append(linear('sky', (0, 0), (0, height), [((y + 0.5) / height, '#%02x%02x%02x' % tuple(pixels[y, 0])) for y in rows]))
            new = ET.Element(T('rect'), {'width': str(width), 'height': str(height), 'fill': 'url(#sky)'})
            if (placed := node if use is None else use).get('transform'):
                new.set('transform', placed.get('transform'))
        else:
            x, y, w, h = (float(node.get(k)) for k in ('x', 'y', 'width', 'height'))
            xref, shading, matrix = mine[at]
            at += 1
            drawn = alone(path, 3, shading, matrix)
            if '/ShadingType 2' in document.xref_object(xref, compressed=True):
                strip = drawn.get_pixmap(matrix=pymupdf.Matrix(40, 4), clip=pymupdf.Rect(x, y + h / 2, x + w, y + h / 2 + 1))
                row = np.frombuffer(strip.samples, np.uint8).reshape(strip.height, strip.width, strip.n)[0]
                stops = [((k + 0.5) / len(row), '#%02x%02x%02x' % tuple(row[k][:3])) for k in np.linspace(0, len(row) - 1, 40).round().astype(int)]
                defs.append(linear('label', (x, 0), (x + w, 0), stops))
                new = ET.Element(T('rect'), {k: node.get(k) for k in ('x', 'y', 'width', 'height')} | {'fill': 'url(#label)'})
            else:
                new = bands(drawn, (x, y, x + w, y + h), at)
        parent.insert(place, new)
    if at != len(mine):
        raise SystemExit(f'{name}: {at} shadings placed of {len(mine)}')
    ET.indent(svg, space=' ')
    out = OUT / f'{name}.svg'
    out.write_bytes(ET.tostring(svg, encoding='utf-8', xml_declaration=True) + b'\n')
    left = len(list(svg.iter(T('image'))))
    print(out.name, svg.get('viewBox'), counts, 'bitmaps left', left, out.stat().st_size)


for layout, bounds in LAYOUTS.items():
    extract(sys.argv[1], layout, bounds)
