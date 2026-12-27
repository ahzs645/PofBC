"""Recover publication geometry used in reconstructed marks.

Pass the 2015 Electoral Boundaries Commission preliminary report, the
2000/01 ITAC annual report, the MFA 2025 report and its mobile SVG in
that order. Each output identifies the exact input by SHA-256.
"""
from hashlib import sha256
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

import fitz

from import_guide_components import OUTPUT, SOURCES, TAG, extract, tint_mask


INPUTS = {
    'boundaries': '7ace95f3ce809f903397fec2e05bb5e2f97ef522f8815b93a5749af188da6ee6',
    'itac': 'b40f79339c75a20ea0ee74a0b71ea37dbc0b9b5a8c183c72c67f84158f282454',
    'mfa': 'fedb9705667475fbbbbb25bda2f4d7132b230b1a0ce8f2d5b76e9c24b41db9ef',
    'ribbon': 'c2bfd9b33c06ee8e375ca7c2243cc58688fe4bd7be2480501690776631d74906',
}


def save(name, key, elements):
    root = ET.Element(TAG('g'), {'id': name, 'data-source-sha256': INPUTS[key], 'fill-rule': 'nonzero'})
    root.extend(elements)
    ET.indent(root)
    (OUTPUT / (name + '.xml')).write_bytes(ET.tostring(root, encoding='utf-8') + b'\n')


def build(files):
    assert {k: sha256(f.read_bytes()).hexdigest() for k, f in files.items()} == INPUTS
    OUTPUT.mkdir(exist_ok=True)
    SOURCES.update(INPUTS)
    # The small inline bitmap on the back cover supplies the tint only.
    # The compass shadow has an independent, complete vector clipping path.
    with fitz.open(files['boundaries']) as doc:
        page = ET.fromstring(doc[153].get_svg_image(text_as_path=True))
        tint, shadow = tint_mask(page, 'clip_4', 'shadow-tone', 792, tolerance=2)
        assert shadow.get('d').startswith('M433.65 73.182')
        definitions = ET.Element(TAG('defs'))
        definitions.append(tint)
        save('compass-shadow', 'boundaries', [definitions, shadow])
    with fitz.open(files['itac']) as doc:
        extract('itac-cover', doc, 'itac', 2, [42, 521, 135, 699], (0, 44, 0, 0))
        extract('itac-right', doc, 'itac', 19, [123, 91, 289, 177], (0, 44, 0, 0))
    with fitz.open(files['mfa']) as doc:
        extract('mfa-name', doc, 'mfa', 1, [1360, 100, 1802, 256], (29, 0, 0, 0))

    # The report prints the ribbon using five bitmaps. The authority's
    # newer web signature has its six paths and five original gradients.
    svg = ET.parse(files['ribbon']).getroot()
    fields = list(svg.iter(TAG('linearGradient')))
    paths = list(svg.iter(TAG('path')))
    assert len(fields) == 5 and len(paths) == 50
    definitions = ET.Element(TAG('defs'))
    definitions.extend(fields)
    ribbon = paths[44:]
    colours = dict(st1='url(#linear-gradient2)', st2='url(#linear-gradient1)',
                   st3='url(#linear-gradient3)', st4='url(#linear-gradient4)',
                   st5='url(#linear-gradient)', st6='#ee6c4e')
    assert [p.get('class') for p in ribbon] == ['st5', 'st2', 'st1', 'st6', 'st3', 'st4']
    for path in ribbon:
        path.set('fill', colours[path.attrib.pop('class')])
    save('mfa-ribbon', 'ribbon', [definitions, *ribbon])


if __name__ == '__main__':
    build(dict(zip(INPUTS, map(Path, sys.argv[1:]), strict=True)))
