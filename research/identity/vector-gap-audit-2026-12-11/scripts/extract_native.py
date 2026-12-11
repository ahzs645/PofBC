#!/usr/bin/env python3
"""Reproduce three checksum-pinned native vector recoveries from local source PDFs."""
from pathlib import Path
import argparse
import copy
import hashlib
import importlib.util
import json
import sys

import fitz
from lxml import etree as E

sys.dont_write_bytecode = True

from optimize_exact import optimize, verify_rendering

PACKAGE = Path(__file__).resolve().parents[1]
REPO = Path(__file__).resolve().parents[4]
MANIFEST = json.loads((PACKAGE / 'provenance' / 'native-recovery.json').read_text())
NS = 'http://www.w3.org/2000/svg'
NSMAP = {'s': NS}


def require_hash(data, expected, label):
    actual = hashlib.sha256(data).hexdigest()
    if actual != expected:
        raise ValueError(f'{label}: expected SHA-256 {expected}, received {actual}. '
                         'Do not change the pin to accept an unreviewed source or renderer output.')
    return actual


def regional_svg(data, spec):
    with fitz.open(stream=data, filetype='pdf') as doc:
        source = E.fromstring(doc[0].get_svg_image(text_as_path=True).encode())
    box = spec['viewBox']
    root = E.Element(f'{{{NS}}}svg', nsmap={None: NS}, version='1.1',
                     width=str(box[2]), height=str(box[3]), viewBox=' '.join(map(str, box)))
    E.SubElement(root, f'{{{NS}}}title').text = spec['title']
    E.SubElement(root, f'{{{NS}}}desc').text = (
        'Original vector paths isolated from the publisher PDF; no tracing, replacement lettering, '
        'recolouring, embedded bitmap, or inferred adoption date.')
    defs = E.SubElement(root, f'{{{NS}}}defs')
    for clip_id in spec['clipIds']:
        clip = source.xpath(f'.//s:clipPath[@id="{clip_id}"]', namespaces=NSMAP)
        if len(clip) != 1:
            raise ValueError(f'Missing or ambiguous original clip: {clip_id}')
        defs.append(copy.deepcopy(clip[0]))
    selected = []
    for group in source.xpath('.//s:g', namespaces=NSMAP):
        clip = group.get('clip-path', '')
        if clip not in [f'url(#{i})' for i in spec['clipIds']]:
            continue
        paths = [p for p in group if p.tag == f'{{{NS}}}path' and p.get('fill') in spec['fills']]
        if not paths:
            continue
        target = E.SubElement(root, f'{{{NS}}}g', {'clip-path': clip})
        for path in paths:
            target.append(copy.deepcopy(path))
            selected.append(path)
    assert len(selected) == spec['nativePaintPaths']
    assert len(root.xpath('.//s:path', namespaces=NSMAP)) == spec['totalPathsIncludingClips']
    assert not root.xpath('.//s:image|.//s:text|.//s:use', namespaces=NSMAP)
    return E.tostring(root, xml_declaration=True, encoding='UTF-8', pretty_print=True)


def cos_svg(data, spec):
    helper_path = REPO / 'scripts' / 'pdf_vector_region.py'
    require_hash(helper_path.read_bytes(), spec['extractorSha256'], 'Repository PDF extractor')
    module_spec = importlib.util.spec_from_file_location('pofbc_pdf_vector_region', helper_path)
    helper = importlib.util.module_from_spec(module_spec)
    module_spec.loader.exec_module(helper)
    with fitz.open(stream=data, filetype='pdf') as doc:
        raw, box, counts = helper.produce(spec['recipe'], doc)
    require_hash(raw, spec['intermediateSha256'], 'COS unoptimized native SVG')
    assert counts == {'paths': 21877, 'glyphs': 0, 'images': 0, 'text': 0}
    assert box == spec['viewBox']
    final, metrics = optimize(raw)
    metrics['renderChecks'] = verify_rendering(raw, final)
    return raw, final, metrics


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-dir', type=Path, required=True,
                        help='Directory containing the exact PDF filenames listed in README.md')
    parser.add_argument('--output-dir', type=Path, required=True)
    parser.add_argument('--only', choices=['all', 'regional', 'cos'], default='all')
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)
    results = []
    for spec in MANIFEST['sources']:
        if args.only != 'all' and spec['group'] != args.only:
            continue
        pdf = args.source_dir / spec['sourceFilename']
        data = pdf.read_bytes()
        require_hash(data, spec['sourceSha256'], pdf.name)
        if spec['group'] == 'cos':
            raw, final, metrics = cos_svg(data, spec)
        else:
            final = regional_svg(data, spec)
            metrics = {'nativePaintPaths': spec['nativePaintPaths'],
                       'totalPathsIncludingClips': spec['totalPathsIncludingClips'],
                       'images': 0, 'text': 0}
        sha = require_hash(final, spec['outputSha256'], spec['outputFilename'])
        assert len(final) == spec['outputBytes']
        (args.output_dir / spec['outputFilename']).write_bytes(final)
        if spec['group'] == 'cos':
            (args.output_dir / 'cos-badge.svg').write_bytes(raw)
            (args.output_dir / 'cos-optimization.json').write_text(json.dumps(metrics, indent=2) + '\n')
        results.append({'subject': spec['subject'], 'sourceSha256': spec['sourceSha256'],
                        'output': spec['outputFilename'], 'sha256': sha, 'bytes': len(final),
                        'verification': metrics})
    report = {'python': sys.version.split()[0], 'pymupdf': fitz.VersionBind,
              'mupdf': fitz.VersionFitz, 'lxml': '.'.join(map(str, E.LXML_VERSION)),
              'results': results}
    (args.output_dir / 'native-recovery-validation.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
