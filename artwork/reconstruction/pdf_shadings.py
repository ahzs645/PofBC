"""Retain axial and concentric radial shadings when exporting the travel guides.

MuPDF normally rasterises PDF sh operators in SVG. Read their clipping
outlines and transforms through the same exporter, and the colour ramp
through MuPDF's own DeviceN / CMYK conversion. No source PDF is saved.
"""
import re
from collections import Counter
from xml.etree import ElementTree as ET

from pdf_vector_region import TAG, matrix_of, multiply


def inverse(m):
    a, b, c, d, x, y = m
    det = a*d - b*c
    return (d/det, -b/det, -c/det, a/det, (c*y-d*x)/det, (b*x-a*y)/det)


def reduce_ramp(samples, left=0, right=256):
    """Keep knots until all three channels interpolate within two sRGB levels."""
    if right - left < 2:
        return [left]
    first, last = samples[left], samples[right]

    def residual(i):
        t = (i-left) / (right-left)
        return max(abs(value - (a*(1-t) + b*t)) for value, a, b in zip(samples[i], first, last))

    j = max(range(left + 1, right), key=residual)
    if residual(j) <= 2:
        return [left]
    return reduce_ramp(samples, left, j) + reduce_ramp(samples, j, right)


def gradient(doc, xref, name):
    def read(key):
        return doc.xref_get_key(xref, key)[1]
    assert read('Domain') in ['null', '[0 1]']
    coords = read('Coords')
    assert (read('ShadingType'), coords) in [('2', '[0 0 1 0]'), ('3', '[0 0 0 0 0 1]')], coords
    # One-dimensional colour conversion. Keep the PDF function and colour
    # space intact, even for stitched functions with a non-linear exponent.
    ref = doc.get_new_xref()
    doc.update_object(ref, '<< /ShadingType 2 /ColorSpace ' + read('ColorSpace') +
                      ' /Function ' + read('Function') +
                      ' /Coords [0.5 0 256.5 0] /Extend [true true] >>')
    page = doc.new_page(width=257, height=2)
    doc.xref_set_key(page.xref, 'Resources', f'<</Shading<</Ramp {ref} 0 R>>>>')
    stream = doc.get_new_xref()
    doc.update_object(stream, '<<>>')
    doc.update_stream(stream, b'/Ramp sh')
    page.set_contents(stream)
    pix = page.get_pixmap()
    samples = [pix.pixel(x, 0) for x in range(257)]
    assert pix.n == 3
    if read('ShadingType') == '3':
        node = ET.Element(TAG('radialGradient'), cx='0', cy='0', r='1')
    else:
        node = ET.Element(TAG('linearGradient'), x1='0', y1='0', x2='1', y2='0')
    node.set('id', name)
    node.set('gradientUnits', 'userSpaceOnUse')
    for x in reduce_ramp(samples) + [256]:
        ET.SubElement(node, TAG('stop'), offset=f'{x/256:g}', **{'stop-color': '#%02x%02x%02x' % samples[x]})
    return node


def vector_page(doc, page, selected=None):
    """Use on a freshly opened working copy for one page only."""
    p = doc[page - 1]
    shades = {}
    keys = []
    def marker(match):
        key = match[1].decode('ascii')
        if selected and key not in selected:
            return match[0]
        resource = doc.xref_get_key(p.xref, 'Resources/Shading/' + key)
        assert resource[0] == 'xref'
        shades[key] = int(resource[1].split()[0])
        keys.append(key)
        # A unique rectangle inside the existing clipping group lets
        # MuPDF give us the matrix in the same space as the other paths.
        w = 10 + len(keys)
        return f'q 0.01569 0.9451 0.10981 rg -{w} -10 {w*2} 20 re f Q'.encode()
    for stream in p.get_contents():
        data = doc.xref_stream(stream)
        converted = re.sub(rb'/(\w+)\s+sh\b', marker, data)
        if data != converted:
            doc.update_stream(stream, converted)
    root = ET.fromstring(p.get_svg_image(text_as_path=True))
    elements = {n.get('id'): n for n in root.iter() if n.get('id')}
    parent = {c: n for n in root.iter() for c in n}
    found = Counter()
    for n in list(root.iter(TAG('path'))):
        if n.get('fill') != '#04f11c':
            continue
        number = int(re.match('M-([0-9]+)-10H', n.get('d'))[1]) - 11
        key = keys[number]
        index = str(number + 1)
        paint = gradient(doc, shades[key], 'paint-' + index)
        g = parent[n]
        clip = elements[g.get('clip-path')[5:-1]]
        assert len(g) == 1 and len(clip) == 1
        shape = clip[0]
        assert shape.tag == TAG('path')
        # The final paint matrix acts before the clip's own transform.
        fit = multiply(inverse(matrix_of(shape)), matrix_of(n))
        paint.set('gradientTransform', 'matrix(' + ' '.join(f'{v:.10g}' for v in fit) + ')')
        root.find(TAG('defs')).append(paint)
        n.attrib.clear()
        n.attrib.update(shape.attrib)
        n.set('fill', 'url(#paint-' + index + ')')
        if 'clip-rule' in n.attrib:
            n.set('fill-rule', n.attrib.pop('clip-rule'))
        g.attrib.pop('clip-path')
        found[key] += 1
    assert Counter(keys) == found, (keys, found)
    return root
