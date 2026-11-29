"""Writes source-register.json for the bodies added from the 29 November missing-organizations audit.

Run from the repository root:
python3 -I research/identity/missing-orgs-batch-2026-11-29/build_register.py

records.json holds each body (as a gallery subject and an inventory body) and each file's provenance:
the source, its locator and date, how it was obtained, and, for a PDF extraction, the
scripts/pdf_vector_region.py recipe and the source file's SHA-256. This script reads every file in
public/identity-collected/<body>/, computes its hash and size, and checks what it claims: a file
called vector has no embedded image, no text element and no outside reference; anything else must
say it is not vector. A file that keeps a bitmap (the BC signature's sun, for instance) is
bitmap-containing artwork.
"""
import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CHECKED = '2026-11-29'


def verify(svg):
    return {
        'genuineVectorVerified': True,
        'embeddedImages': len(re.findall(r'<(?:\w+:)?image\b', svg)),
        'textElements': len(re.findall(r'<(?:\w+:)?text\b', svg)),
        'externalResources': re.findall(r'(?:href|src)\s*=\s*["\'](?!#|data:)([^"\']+)', svg),
        'paths': len(re.findall(r'<path\b', svg)),
    }


def main():
    records = json.loads((HERE / 'records.json').read_text(encoding='utf-8'))
    bodies, assets = [], []
    for body in records['bodies']:
        bodies.append({
            'id': body['id'], 'name': body['name'], **({'shortName': body['shortName']} if body.get('shortName') else {}),
            'kind': body['kind'], 'from': body.get('from'), 'to': body.get('to'), 'current': body.get('current', True),
            'observedDate': CHECKED, 'notes': body['note'], 'assets': [],
        })
        for spec in body['assets']:
            spec = dict(spec)
            for key in ('recipe', 'sourceSha256', 'isDarkVariant', 'variantOf', 'designLabel', 'versionLabel'):
                spec.pop(key, None)
            relative = f"identity-collected/{body['id']}/{spec.pop('file')}"
            data = (ROOT / 'public' / relative).read_bytes()
            record = {
                'bodyId': body['id'], **spec, 'file': relative, 'supplied': False, 'reconstruction': False,
                'role': spec.get('role') or ('current' if body.get('current', True) else 'historical'),
                'observedDate': CHECKED, 'notes': body['note'],
                'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data),
            }
            source = next(a for a in body['assets'] if a['id'] == spec['id'])
            if source.get('recipe'):
                record['extraction'] = {'tool': 'scripts/pdf_vector_region.py', **source['recipe'], 'sourceSha256': source.get('sourceSha256'),
                                        'method': 'MuPDF page SVG with glyphs as outlines; only the elements drawn inside the region kept, unchanged.'}
            if record['format'] == 'svg':
                checks = verify(data.decode('utf-8'))
                pure = not (checks['embeddedImages'] or checks['textElements'] or checks['externalResources'])
                if record['isVector'] and not pure:
                    raise SystemExit(f'{relative} is called vector but is not pure vector: {checks}')
                if not record['isVector'] and pure:
                    raise SystemExit(f'{relative} is pure vector but is not called vector')
                record['containsRaster'] = not pure
                record['verification'] = checks if pure else None
            else:
                if record['isVector']:
                    raise SystemExit(f'{relative} is an image but is called vector')
                record['containsRaster'] = True
            assets.append(record)
    register = {
        'reviewed': CHECKED,
        'bodies': bodies,
        'sources': [{'title': 'Missing organizations, re-run (29 November 2026)', 'url': 'research/identity/missing-orgs-2026-11-29/README.md'}],
        'leads': records['leads'],
        'notAdded': records['notAdded'],
        'assets': assets,
    }
    (HERE / 'source-register.json').write_text(json.dumps(register, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    for asset in assets:
        print(asset['id'], 'vector' if asset['isVector'] else 'contains bitmap')


if __name__ == '__main__':
    main()
