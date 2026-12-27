"""Extract a matching set of published paths without changing its paint or text.

Run at repository root with the downloaded PDF as the argument. The extraction
record in sharedArtwork.json identifies the page, region, checksum and path count.
"""
from hashlib import sha256
import json
from pathlib import Path
import sys

import fitz

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'scripts'))
from pdf_vector_region import produce


def extract(file):
    digest = sha256(file.read_bytes()).hexdigest()
    catalogue = json.loads(Path('src/gallery/sharedArtwork.json').read_text())
    records = [asset for entries in catalogue['additions'].values() for asset in entries
               if asset.get('extraction', {}).get('procedure') == 'import_public_paths'
               and asset['extraction']['sourceSha256'] == digest]
    if not records:
        raise ValueError('No matching publication for ' + str(file))
    with fitz.open(file) as document:
        for asset in records:
            spec = asset['extraction']
            recipe = dict(id=asset['id'], page=spec['pdfPage'], region=spec['pdfBounds'])
            for key in ('excludeFills', 'excludeBoxes'):
                if key in spec:
                    recipe[key] = spec[key]
            art, _, counts = produce(recipe, document)
            if counts != dict(paths=spec['paths'], glyphs=spec['glyphs'], images=0, text=0):
                raise ValueError('Review changed PDF contents for ' + asset['id'])
            if sha256(art).hexdigest() != asset['sha256']:
                raise ValueError('Unexpected conversion result for ' + asset['id'])
            out = Path('public') / asset['file']
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_bytes(art)
            print(out)


if __name__ == '__main__':
    for source in sys.argv[1:]:
        extract(Path(source))
