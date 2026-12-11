#!/usr/bin/env python3
"""Compact COS SVG without changing geometry, colours, clipping, or paint order."""
from pathlib import Path
from decimal import Decimal
import argparse
import hashlib
import json
import re

import fitz
from lxml import etree as E

INPUT_SHA256 = '547ddfde4db9c72689558b41b9eccc45c66e541fae54276b00a63edd63f16f83'
OUTPUT_SHA256 = '9f671dee3e294617dadc2bf2ab14cff6986c5fb8ce0c9234b25f1c13532579e9'


def optimize(data):
    assert hashlib.sha256(data).hexdigest() == INPUT_SHA256, 'Unexpected COS source SVG'
    root = E.fromstring(data, E.XMLParser(remove_blank_text=True))
    ns = {'s': root.nsmap[None]}
    tag = lambda local: '{' + ns['s'] + '}' + local
    original = [dict(n.attrib) for n in root.xpath('.//s:path', namespaces=ns)]
    original_clips = [E.tostring(n, method='c14n') for n in root.xpath('.//s:clipPath', namespaces=ns)]
    matrix = re.compile(r'^matrix\(1,0,0,-1,([^,]+),([^\)]+)\)$')
    factored = 0
    for group in list(root.xpath('.//s:g', namespaces=ns)):
        children = list(group)
        if len(children) < 2 or not all(n.tag == tag('path') and matrix.fullmatch(n.get('transform', '')) for n in children):
            continue
        inner = E.Element(tag('g'), transform='scale(1,-1)')
        for path in children:
            x, y = matrix.fullmatch(path.get('transform')).groups()
            negative_y = y[1:] if y.startswith('-') else '-' + y
            path.set('transform', f'translate({x},{negative_y})')
            assert Decimal(negative_y) == -Decimal(y)
            group.remove(path)
            inner.append(path)
            factored += 1
        group.append(inner)
    after = root.xpath('.//s:path', namespaces=ns)
    assert len(after) == len(original) == 21879
    for old, new in zip(original, after):
        assert {k: v for k, v in old.items() if k != 'transform'} == {
            k: v for k, v in new.attrib.items() if k != 'transform'}
        if old.get('transform') != new.get('transform'):
            a, b = matrix.fullmatch(old['transform']).groups()
            c, d = re.fullmatch(r'translate\(([^,]+),([^\)]+)\)', new.get('transform')).groups()
            assert Decimal(a) == Decimal(c) and Decimal(b) == -Decimal(d)
            assert new.getparent().get('transform') == 'scale(1,-1)'
    assert original_clips == [E.tostring(n, method='c14n') for n in root.xpath('.//s:clipPath', namespaces=ns)]
    assert not root.xpath('.//s:image|.//s:text|.//s:use', namespaces=ns)
    result = E.tostring(root, xml_declaration=True, encoding='utf-8') + b'\n'
    assert hashlib.sha256(result).hexdigest() == OUTPUT_SHA256, 'Output differs from reviewed SVG'
    metrics = {'inputBytes': len(data), 'outputBytes': len(result),
               'bytesRemoved': len(data) - len(result),
               'reductionPercent': round(100 * (len(data) - len(result)) / len(data), 4),
               'nativePaintPaths': 21877, 'totalPathsIncludingClips': 21879,
               'images': 0, 'text': 0, 'useElements': 0,
               'exactTransformFactorizations': factored,
               'sourceSvgSha256': INPUT_SHA256, 'sha256': OUTPUT_SHA256,
               'unchangedPathDataColoursClippingAndOrder': True,
               'exactEffectiveMatrices': True}
    return result, metrics


def verify_rendering(original, optimized):
    checks = []
    for scale in (2, 8):
        with fitz.open(stream=original, filetype='svg') as a, fitz.open(stream=optimized, filetype='svg') as b:
            first = a[0].get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=True)
            second = b[0].get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=True)
        same = first.samples == second.samples and (first.width, first.height) == (second.width, second.height)
        assert same, f'Rendered pixels differ at {scale}x'
        checks.append({'scale': scale, 'width': first.width, 'height': first.height, 'identicalRGBA': True})
    return checks


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-dir', type=Path, required=True, help='Contains the pinned cos-badge.svg extraction')
    parser.add_argument('--output-dir', type=Path, required=True)
    args = parser.parse_args()
    data = (args.source_dir / 'cos-badge.svg').read_bytes()
    result, metrics = optimize(data)
    metrics['renderChecks'] = verify_rendering(data, result)
    args.output_dir.mkdir(parents=True, exist_ok=True)
    (args.output_dir / 'cos-badge-native.svg').write_bytes(result)
    (args.output_dir / 'cos-optimization.json').write_text(json.dumps(metrics, indent=2) + '\n')
    print(json.dumps(metrics, indent=2))


if __name__ == '__main__':
    main()
