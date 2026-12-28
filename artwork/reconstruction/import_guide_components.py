"""Extract original components from mixed vector/raster artwork.

Use the same three PDFs as import_travel_guides.py and the Kootenay
Boundary brand refresh guide. Only the components are retained here.
The composited SVGs that use them are identified as reconstructions.
"""
from hashlib import sha256
import base64
import json
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

import fitz

from import_travel_guides import CHECKSUMS, TAG, select_artwork, vector_page
from pdf_vector_region import references


OUTPUT = Path(__file__).resolve().parent / 'gallery' / 'guide-parts'
SOURCES = {**CHECKSUMS, 'rdkb': '78fb09bb57a59cd422e0cbea7b9f321e5195340355765c2c603f7b875b840664'}


def tint_mask(root, clip_id, name, page_height, tolerance=0):
    """Recover a clipped vertical gradient at the original row centres."""
    clip, = [n for n in root.iter(TAG('clipPath')) if n.get('id') == clip_id]
    group, = [n for n in root.iter(TAG('g')) if n.get('clip-path') == f'url(#{clip_id})']
    path, = clip
    image, = group
    assert image.tag == TAG('image') and not image.get('transform')
    assert path.get('transform') == f'matrix(1,0,0,-1,0,{page_height})'
    data = image.get('{http://www.w3.org/1999/xlink}href')
    pix = fitz.Pixmap(base64.b64decode(data.split('base64,')[1]))
    assert (pix.width, pix.height, pix.n) == (int(image.get('width')), int(image.get('height')), 4)
    top = page_height - float(image.get('y')) - .5
    gradient = ET.Element(TAG('linearGradient'), id=name, gradientUnits='userSpaceOnUse',
                          x1='0', y1=str(top), x2='0', y2=str(top - pix.height + 1))
    samples = pix.samples
    for i in range(pix.height):
        row = samples[i * pix.stride:(i + 1) * pix.stride]
        assert min(row[3::4]) == 255
        channels = [row[c::4] for c in range(3)]
        assert all(max(c) - min(c) <= tolerance for c in channels)
        colour = '#' + bytes(round(sum(c) / pix.width) for c in channels).hex()
        ET.SubElement(gradient, TAG('stop'), {'offset': f'{i/(pix.height-1):.8g}', 'stop-color': colour})
    path.set('fill', f'url(#{name})')
    path.set('fill-rule', path.attrib.pop('clip-rule', 'nonzero'))
    return gradient, path


def shading_fields(root, key):
    """Substitute a named paint for images inside the PDF's own clipping outlines."""
    x, y, w, h = map(float, root.get('viewBox').split())
    rect = f'M{x-1} {y-1}h{w+2}v{h+2}h-{w+2}Z'
    fields = {'bulkley': ['fish'] * 3 + ['sun'] * 2, 'vqa-2007': ['gloss'], 'vqa-2008': ['gloss'], 'boundary': ['field'] * 3}[key]
    defs = root.find(TAG('defs'))
    clips = {f"url(#{n.get('id')})": n for n in defs.iter(TAG('clipPath'))}
    seen = {}
    for parent in root.iter():
        for node in list(parent):
            if node.tag != TAG('g') or not list(node.iter(TAG('image'))):
                continue
            if node.get('clip-path') not in clips:
                continue
            if any(child.get('clip-path') and list(child.iter(TAG('image'))) for child in node.iter() if child is not node):
                continue
            clip = clips[node.get('clip-path')]
            geom = [(p.get('d'), p.get('transform')) for p in clip]
            ink = fields.pop(0)
            if ink in seen and geom == seen[ink]:
                # The salmon and the sun each use a repeated mask for each colour.
                parent.remove(node)
                continue
            seen[ink] = geom
            node[:] = [ET.Element(TAG('path'), {'d': rect, 'fill': f'url(#{ink})'})]
    assert not fields
    used = set().union(*(references(n) for n in root if n is not defs))
    defs[:] = [n for n in defs if n.get('id') in used]


def extract(name, pdf, year, page, region, expected, shades=False, fields=False):
    root = vector_page(pdf, page, selected=shades if isinstance(shades, list) else None) if shades else ET.fromstring(pdf[page-1].get_svg_image(text_as_path=True))
    data, _, counts = select_artwork(dict(id=name, page=page, region=region, keepImages=fields), root)
    assert tuple(counts.values()) == expected, (name, counts)
    svg = ET.fromstring(data)
    if fields:
        shading_fields(svg, name)
    if name == 'burns-lake':
        # The lighter patch of the photograph behind "Discover..." uses
        # the complete letter shapes as its clipping path.
        clip, = [n for n in root.iter(TAG('clipPath')) if n.get('id') == 'clip_53']
        assert clip[0].get('d').startswith('M52.8 373.297')
        clip[0].attrib.update(id='discover', fill='#ffffff', opacity='.55')
        svg.append(clip[0])
    if name == 'stewart':
        # The centre and outline of the script use two slightly different
        # ramps. Every pixel in a given horizontal row has the same colour.
        for key, gradient in [('clip_84', 'centre'), ('clip_85', 'edge')]:
            ramp, path = tint_mask(root, key, gradient, 774)
            assert path.get('d').startswith('M360.081 25')
            svg.find(TAG('defs')).append(ramp)
            svg.append(path)
    if name == 'vanderhoof':
        # Drop just the two blurred shadows. Preserve the outlined district
        # name around the grey disk, including the tiny rotated glyphs.
        shadows = [n for n in svg.iter(TAG('g')) if n.get('mask')]
        assert len(shadows) == 2
        for group in shadows:
            group.clear()
        defs = svg.find(TAG('defs'))
        used = set().union(*(references(n) for n in svg if n is not defs))
        defs[:] = [n for n in defs if n.get('id') in used]
    assert not list(svg.iter(TAG('image')))
    assert not list(svg.iter(TAG('text')))
    # Keep page coordinates. Expand the local glyph references once.
    paths = {n.get('id'): n for n in svg.iter(TAG('path')) if n.get('id')}
    for node in svg.iter(TAG('use')):
        href = node.get('{http://www.w3.org/1999/xlink}href')
        source = paths[href[1:]]
        assert not source.get('transform') and not node.get('x') and not node.get('y')
        node.tag = TAG('path')
        del node.attrib['{http://www.w3.org/1999/xlink}href']
        node.set('d', source.get('d'))
    defs = svg.find(TAG('defs'))
    if defs is not None:
        defs[:] = [n for n in defs if n.get('id') not in paths]
    g = ET.Element(TAG('g'), {'id': name, 'fill-rule': 'nonzero', 'data-page': str(page),
                              'data-pdf': SOURCES[year], 'data-region': ' '.join(map(str, region))})
    if fields:
        for container in svg.iter():
            for child in list(container):
                if child.get("d") == "M0 0Z":
                    container.remove(child)
    g.extend(svg)
    ET.indent(g, space='  ')
    path = OUTPUT / (name + '.xml')
    path.write_bytes(ET.tostring(g, encoding='utf-8') + b'\n')
    print(name, counts, flush=True)


def stencil(pdf, year, page, xref, width, height):
    assert pdf.xref_get_key(xref, 'ImageMask') == ('bool', 'true')
    pix = fitz.Pixmap(pdf, xref)
    assert (pix.width, pix.height, pix.n) == (width, height, 1)
    assert set(pix.samples) == {0, 255}
    positions = pdf[page-1].get_image_rects(xref, transform=True)
    assert len(positions) == 1
    # Pack the one-bit stencil losslessly, MSB first, including its white margins.
    rows = pix.samples.translate(bytes(48 if i == 0 else 49 for i in range(256)))
    packed = b''.join(int(rows[i:i+width].ljust(8*((width+7)//8), b'0'), 2).to_bytes((width+7)//8, 'big')
                      for i in range(0, len(rows), width))
    import zlib
    return dict(sourceSha256=SOURCES[year], page=page, xref=xref, width=width, height=height,
                matrix=[round(n, 6) for n in positions[0][1]], sha256=sha256(pix.samples).hexdigest(),
                bits=base64.b64encode(zlib.compress(packed, 9)).decode())


# The first catalogue crops end inside the digits, rims or borders.
# Render the whole mark again, retaining the earlier framing as a sighting.
UNCUT = {
    'riverboat-days-2012': [45, 243, 157, 369],
    'riverboat-days-2013': [38, 246, 150, 372],
    'riverboat-days-2015': [17, 372, 145, 517],
    'go-chetwynd-2015': [351, 727, 546, 755],
    'chetwynd-carving-11th-2015': [14, 377, 457, 434],
    'visit-terrace-2015': [302, 63, 565, 182],
    'bulkley-nechako-seal-2015': [455, 659, 529, 732],
    'stewart-tourism-script-2015': [302, 517, 472, 584],
    'kitimat-pacific-inland-coast-2012': [221, 36, 561, 178],
}


def complete_impressions(files):
    original = json.loads(Path('src/gallery/northernTravelGuideArtwork.json').read_text())
    sources = {a['id']: (owner, a) for owner, assets in original.items() for a in assets}
    index = Path('src/gallery/sharedArtwork.json')
    package = json.loads(index.read_text())
    for design, box in UNCUT.items():
        owner, source = sources[design]
        year = source['sourceFile'][-4:]
        page = source['extraction']['pdfPage']
        with fitz.open(files[year]) as doc:
            pix = doc[page-1].get_pixmap(matrix=fitz.Matrix(3, 3), clip=fitz.Rect(box))
            data = pix.tobytes()
        key = design + '-uncut'
        file = 'identity-recovered/northern-travel-guides/' + key + '.png'
        path = Path('public', file)
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(data)
        method = 'Rendered the full design from the same PDF page at 216 dpi, including the edges outside the first crop.'
        variant = dict(source, id=key, file=file, variantOf=design, sha256=sha256(data).hexdigest(),
                       versionLabel='Full page detail', bytes=len(data), observedDate='2026-12-27',
                       extraction=dict(pdfPage=page, pdfBounds=box, width=pix.width, height=pix.height,
                                       sourceSha256=SOURCES[year], method=method),
                       fidelityNote=method)
        items = package['additions'].setdefault(owner, [])
        items[:] = [a for a in items if a['id'] != key] + [variant]
        package['assetPatches'].setdefault(design, {}).update(versionLabel='First crop')
    index.write_text(json.dumps(package, indent=2, ensure_ascii=False) + '\n')


def placed_image(files, design, year, page, ref, size, label, method, mask=None):
    original = json.loads(Path('src/gallery/northernTravelGuideArtwork.json').read_text())
    owner, source = next((owner, a) for owner, assets in original.items() for a in assets if a['id'] == design)
    index = Path('src/gallery/sharedArtwork.json')
    package = json.loads(index.read_text())
    with fitz.open(files[year]) as doc:
        assert source['extraction']['pdfPage'] == page
        pix = fitz.Pixmap(doc, ref)
        if pix.colorspace.name.startswith('Indexed'):
            pix = fitz.Pixmap(fitz.csRGB, pix)
        assert (pix.width, pix.height) == size
        bounds, = doc[page - 1].get_image_rects(ref)
        if pix.colorspace != fitz.csRGB:
            pix = fitz.Pixmap(fitz.csRGB, pix)
        if mask:
            assert doc.xref_get_key(ref, 'SMask') == ('xref', f'{mask} 0 R')
            pix = fitz.Pixmap(pix, fitz.Pixmap(doc, mask))
        data = pix.tobytes()
    key = design + '-uncut'
    file = 'identity-recovered/northern-travel-guides/' + key + '.png'
    path = Path('public', file)
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_bytes(data)
    variant = dict(source, id=key, file=file, variantOf=design, sha256=sha256(data).hexdigest(),
                   versionLabel=label, bytes=len(data), observedDate='2026-12-27',
                   extraction=dict(pdfPage=page, pdfBounds=[round(x, 4) for x in bounds], image=ref,
                                   width=pix.width, height=pix.height, sourceSha256=SOURCES[year], method=method),
                   fidelityNote=method)
    if mask:
        variant['extraction']['softMask'] = mask
        variant['darkBackground'] = True
    items = package['additions'].setdefault(owner, [])
    items[:] = [a for a in items if a['id'] != key] + [variant]
    package['assetPatches'].setdefault(design, {}).update(versionLabel='First crop', designLabel=source['label'])
    index.write_text(json.dumps(package, indent=2, ensure_ascii=False) + '\n')


def build(files):
    OUTPUT.mkdir(exist_ok=True)
    assert {k: sha256(path.read_bytes()).hexdigest() for k, path in files.items()} == SOURCES
    complete_impressions(files)
    placed_image(files, 'alaska-highway-house-blue-2015', '2015', 31, 1177, (133, 308),
                 'Complete blue signature', 'Converted the entire CMYK image at object 1177 to sRGB with MuPDF. The complete star and border are visible here.')
    placed_image(files, 'kitimat-white-flower-2012', '2012', 71, 2843, (91, 99),
                 'Original transparent emblem', 'Extracted the indexed image at object 2843 and its soft mask at 2842. The page photograph is a separate object.', mask=2842)
    masks = {}
    with fitz.open(files['2015']) as pdf:
        extract('burns-lake', pdf, '2015', 51, [32.832, 391.644, 281.664, 482.202], (11, 20, 0, 0))
        extract('vanderhoof', pdf, '2015', 45, [282.816, 530.964, 550.08, 664.866], (4, 40, 2, 0))
        extract('stewart', pdf, '2015', 62, [302, 520, 469, 585], (0, 16, 0, 0))
        extract('bulkley', pdf, '2015', 52, [457, 661, 527, 730], (196, 0, 10, 0), fields=True)
        extract('go-chetwynd', pdf, '2015', 23, [341, 724, 546, 755], (3, 18, 0, 0))
        extract('championship', pdf, '2015', 23, [16, 379, 464, 430], (54, 73, 0, 0))
        masks['pointer'] = stencil(pdf, '2015', 23, 756, 600, 600)
    with fitz.open(files['rdkb']) as pdf:
        extract('boundary', pdf, 'rdkb', 4, [54, 299, 136, 375], (20, 7, 3, 0), fields=True)
    with fitz.open(files['2012']) as pdf:
        extract('riverboat-2012', pdf, '2012', 68, [41, 230, 155, 368], (39, 0, 0, 0))
        masks['boat'] = stencil(pdf, '2012', 68, 2774, 797, 799)
    with fitz.open(files['2013']) as pdf:
        extract('museum-title', pdf, '2013', 31, [381, 480, 542, 518], (4, 20, 0, 0))
        extract('riverboat-2013', pdf, '2013', 68, [38, 246, 151, 372], (2, 51, 0, 0), shades=True)
        other = stencil(pdf, '2013', 68, 3258, 239, 240)
        masks['boat']['nextMatrix'] = other['matrix']
    (OUTPUT / 'stencils.json').write_text(json.dumps(masks, indent=2) + '\n')


if __name__ == '__main__':
    build(dict(zip(SOURCES, map(Path, sys.argv[1:]), strict=True)))
