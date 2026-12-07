#!/usr/bin/env python3
"""Compose the SFU banner from existing native heraldic charge paths.

Only the flat flag field/border and charge placement are reconstructed. Every
charge path, source fill, outline and internal transform is retained verbatim.
No tracing, bitmap embedding, font substitution or image generation is used.
"""
from pathlib import Path
import copy
import hashlib
import json
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'src/arms/artwork/institution-sfu-full-arms-colour-existing.svg'
EXPECTED = '0df6bc90b0e2ae61bedf807b510531ad1047da102f25a3429c373ab97023b128'
OUT = ROOT / 'public/flags/reconstructed'
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
SOURCE_URL = 'https://web.archive.org/web/20151031032443id_/http://www.sfu.ca/content/sfu/clf/_jcr_content/main_content/download/file.res/SFU_brand_guidelines_May2015.pdf'
REGISTER_URL = 'https://www.gg.ca/en/heraldry/public-register/project/1393'
SHA = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
if SHA != EXPECTED:
    raise SystemExit('SFU source changed; recheck charge selections before rebuilding.')
source = ET.parse(SOURCE).getroot()
children = list(list(source.find(f'{{{NS}}}g'))[0])

# Bounding boxes are measured in the normalized coordinates of the held SVG.
# Native transforms remain attached to the source paths themselves.
PARTS = {
    'book-left': (list(range(37, 51)) + list(range(69, 75)), (28.1417, 16.4425, 76.9507, 59.94291)),
    'book-centre': (list(range(23, 37)) + list(range(75, 81)), (86.73161, 16.4425, 135.5406, 59.94291)),
    'book-right': (list(range(51, 65)) + list(range(81, 87)), (145.3222, 16.4425, 194.13121, 59.94291)),
    'strawberry-flower': (list(range(127, 139)), (39.62151, 72.42579, 68.53461, 99.94461)),
    'antique-crown': (list(range(111, 115)), (119.92728, 75.26601, 144.60228, 99.5715)),
}


def element(tag, attributes=None, **kw):
    return ET.Element(f'{{{NS}}}{tag}', {**(attributes or {}), **kw})


def append_text(root, tag, value):
    el = ET.SubElement(root, f'{{{NS}}}{tag}')
    el.text = value


def charge_group(name):
    group = element('g', transform='translate(-406.538 -142)')
    for index in PARTS[name][0]:
        group.append(copy.deepcopy(children[index]))
    return group


def serialize(root):
    return ET.tostring(root, encoding='unicode') + '\n'


def write(path, data):
    if '--check' in sys.argv:
        if not path.exists() or path.read_text() != data:
            raise SystemExit(f'{path.relative_to(ROOT)} is missing or out of date')
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(data)


for name, (indices, box) in PARTS.items():
    x0, y0, x1, y1 = box
    root = element('svg', viewBox=f'{x0-1.25:.5f} {y0-1.25:.5f} {x1-x0+2.5:.5f} {y1-y0+2.5:.5f}', role='img')
    append_text(root, 'title', 'Simon Fraser University heraldry — ' + name.replace('-', ' '))
    append_text(root, 'desc', f'Native charge paths retained from the official May 2015 SFU brand guidelines, printed page 5 / PDF page 7. Source: {SOURCE_URL} . PofBC isolates the charge without redrawing its paths, fills or outlines. Source artwork copyright Simon Fraser University; no new reuse licence asserted.')
    root.append(charge_group(name))
    write(OUT / f'sfu-{name}.svg', serialize(root))

flag = element('svg', viewBox='0 0 600 600', role='img')
append_text(flag, 'title', 'Simon Fraser University — banner reconstruction from source vector charges')
append_text(flag, 'desc', f'PofBC reconstruction of the square banner illustrated in the 20 April 2007 heraldic grant ({REGISTER_URL}). Field geometry and charge positions are composed for this reconstruction, using the source flag illustration as a reference rather than a manufacturing specification. Books, strawberry flowers and antique crowns retain unchanged native paths and colour values from the May 2015 SFU brand guidelines ({SOURCE_URL}). The source drawing and its square aspect ratio are preserved as research evidence; this SVG is not an official flag master. Copyright in source charges remains with Simon Fraser University.')

# The register illustration shows a square banner. Its lower field has a
# quarterly counterchanged border. Source-colour values come from the held SVG.
red, blue, white = '#b61f2a', '#034585', '#ffffff'
flag.append(element('rect', x='0', y='0', width='600', height='600', fill=white))
flag.append(element('rect', x='0', y='0', width='600', height='190', fill=red))
flag.append(element('rect', x='300', y='190', width='300', height='176.5', fill=red))
flag.append(element('rect', x='0', y='366.5', width='300', height='233.5', fill=red))
flag.append(element('rect', x='57', y='190', width='243', height='176.5', fill=blue))
flag.append(element('rect', x='300', y='190', width='243', height='176.5', fill=white))
flag.append(element('rect', x='57', y='366.5', width='243', height='176.5', fill=white))
flag.append(element('rect', x='300', y='366.5', width='243', height='176.5', fill=blue))

placements = []


def place(name, cx, cy, width):
    _, (x0, y0, x1, y1) = PARTS[name]
    scale = width / (x1 - x0)
    source_cx, source_cy = (x0+x1)/2, (y0+y1)/2
    transform = f'translate({cx:g} {cy:g}) scale({scale:.9f}) translate({-source_cx:.5f} {-source_cy:.5f})'
    group = element('g', {'data-part': name, 'transform': transform})
    group.append(charge_group(name))
    flag.append(group)
    placements.append({'part': name, 'centre': [cx, cy], 'width': width, 'uniformScale': scale})


for name, cx in [('book-left', 120), ('book-centre', 300), ('book-right', 480)]:
    place(name, cx, 95, 140)
for name, centres in [
    ('strawberry-flower', [(130, 237), (230, 237), (180, 313), (370, 413), (470, 413), (420, 489)]),
    ('antique-crown', [(370, 237), (470, 237), (420, 313), (130, 413), (230, 413), (180, 489)]),
]:
    for cx, cy in centres:
        place(name, cx, cy, 76 if name == 'strawberry-flower' else 76)

write(OUT / 'sfu-banner-reconstruction.svg', serialize(flag))
report = {
    'source': str(SOURCE.relative_to(ROOT)), 'sourceSha256': SHA,
    'sourceDocument': SOURCE_URL, 'sourceLocator': 'Printed page 5 / PDF page 7',
    'flagEvidence': REGISTER_URL, 'flagRecordDate': '2007-04-20',
    'method': 'Unchanged native source charge paths under new uniform placement transforms; field and border geometry composed from the register illustration.',
    'shapePreservation': 'Every selected path retains its original attributes, path data, source transform, fill, stroke and source paint order within each charge.',
    'notRecovered': ['Official flag master', 'Manufacturing dimensions', 'Official flag colour specification'],
    'parts': {name: {'sourceElementIndices': indices, 'sourceBounds': list(box), 'pathCount': len(indices)} for name, (indices, box) in PARTS.items()},
    'placements': placements,
    'embeddedImages': 0, 'liveTextElements': 0,
}
write(ROOT / 'research/flags/sfu-source-composition.json', json.dumps(report, ensure_ascii=False, indent=2) + '\n')
print('SFU banner reconstruction and 5 native vector charge files verified' if '--check' in sys.argv else 'Wrote SFU banner reconstruction and 5 native vector charge files')
