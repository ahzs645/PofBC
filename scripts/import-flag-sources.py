#!/usr/bin/env python3
"""Verify the frozen imported flag set, or restore missing assets from recorded URLs.

No network calls are made by the default/check command. Restores must match the
original-source digest and the accepted output digest; changed upstream files are
held for source review rather than silently replacing the catalogue.

  python3 scripts/import-flag-sources.py --check
  python3 scripts/import-flag-sources.py --restore-missing

Restoring JPEG delivery copies requires Pillow; restoring the FFCB PDF extraction
requires PyMuPDF. Different converter versions can change output serialization:
such changes require review and a deliberate receipt update, not automatic trust.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import tempfile
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
CATALOGUE = ROOT / 'src/flags/data/imported.json'
RECEIPTS = ROOT / 'research/flags/imported-sources.json'


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def vector_audit(data: bytes, name: str) -> None:
    root = ET.fromstring(data)
    tags = [element.tag.split('}')[-1] for element in root.iter()]
    if tags[0] != 'svg' or any(tag in tags for tag in ('script', 'image', 'foreignObject')):
        raise ValueError(f'{name}: not an image-free, passive SVG')
    if not any(tag in tags for tag in ('path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon')):
        raise ValueError(f'{name}: no native vector geometry')
    for element in root.iter():
        for key, value in element.attrib.items():
            local = key.split('}')[-1].lower()
            if local.startswith('on') or (local in ('href', 'src') and not value.startswith('#')):
                raise ValueError(f'{name}: active attribute or external drawing reference')
    if re.search(rb'@import|url\(\s*[\'"]?\s*(?:https?:|data:|//)', data, re.I):
        raise ValueError(f'{name}: external CSS reference')


def restore(receipt: dict, destination: Path) -> None:
    request = Request(receipt['originalUrl'], headers={
        'User-Agent': 'PofBC flag catalogue source recovery (https://github.com/ahzs645/PofBC)'
    })
    with urlopen(request, timeout=45) as response:
        original = response.read()
    if digest(original) != receipt['originalSha256']:
        raise ValueError(f"{receipt['id']}: source bytes have changed; review upstream history")
    output = original
    normal = receipt.get('normalization') or {}
    if receipt['id'] == 'ffcb-franco-columbian-pride':
        import fitz
        with fitz.open(stream=original, filetype='pdf') as document:
            page = document[0]
            if len(document) != 1 or page.get_images() or len(page.get_drawings()) != 116:
                raise ValueError('FFCB PDF no longer has the reviewed vector-only structure')
            svg = page.get_svg_image(text_as_path=True)
        output = re.sub(r'(<svg[^>]*>)', r'\1\n<rect x="0" y="0" width="4320" height="2592" fill="#ffffff"/>', svg, count=1).encode()
    elif normal:
        root = ET.fromstring(original)
        parents = {child: parent for parent in root.iter() for child in parent}
        for element in list(root.iter()):
            if element.tag.split('}')[-1] == 'image':
                parents[element].remove(element)
        ET.register_namespace('', 'http://www.w3.org/2000/svg')
        ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')
        output = ET.tostring(root, encoding='utf-8', xml_declaration=True)
    elif destination.suffix == '.webp':
        from PIL import Image
        import io
        image = Image.open(io.BytesIO(original)).convert('RGB')
        buffer = io.BytesIO()
        image.save(buffer, format='WEBP', lossless=True)
        output = buffer.getvalue()
    if digest(output) != receipt['localSha256']:
        raise ValueError(f"{receipt['id']}: converter output differs from the reviewed artifact; held")
    if destination.suffix == '.svg':
        vector_audit(output, destination.name)
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=destination.parent, delete=False) as temporary:
        temporary.write(output)
        temporary_path = Path(temporary.name)
    temporary_path.replace(destination)
    if receipt.get('pdfFile'):
        pdf_destination = ROOT / receipt['pdfFile']
        if not pdf_destination.exists():
            pdf_destination.write_bytes(original)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify local files; default action.')
    parser.add_argument('--restore-missing', action='store_true', help='Fetch only missing files from frozen sources.')
    args = parser.parse_args()
    records = json.loads(CATALOGUE.read_text())
    receipt_list = json.loads(RECEIPTS.read_text())['records']
    receipts = {row['id']: row for row in receipt_list}
    if len(receipts) != len(receipt_list) or len({row['id'] for row in records}) != len(records):
        raise ValueError('Duplicate catalogue or receipt ID')
    if set(receipts) != {row['id'] for row in records}:
        raise ValueError('Catalogue and receipt IDs differ')
    vectors = 0
    for record in records:
        artwork = record['artwork']
        receipt = receipts[record['id']]
        path = ROOT / receipt['localFile']
        expected = ROOT / 'public' / artwork['file']
        if path != expected or not path.is_relative_to(ROOT / 'public/flags/imported'):
            raise ValueError(f"{record['id']}: unexpected artifact path")
        if args.restore_missing and not path.exists():
            restore(receipt, path)
        actual = digest(path.read_bytes())
        if actual != receipt['localSha256'] or actual != artwork['sha256']:
            raise ValueError(f"{record['id']}: artifact checksum differs from catalogue and receipt")
        if artwork['format'] == 'svg':
            vector_audit(path.read_bytes(), path.name)
            if artwork.get('containsRaster') is not False:
                raise ValueError(f"{record['id']}: native vector audit is missing")
            vectors += 1
        if receipt.get('pdfFile'):
            pdf = ROOT / receipt['pdfFile']
            if digest(pdf.read_bytes()) != receipt['originalSha256']:
                raise ValueError(f"{record['id']}: source PDF checksum differs")
    print(f'Imported flags verified: {len(records)} records; {vectors} true SVGs; {len(records)-vectors} rasters; source digests intact.')


if __name__ == '__main__':
    main()
