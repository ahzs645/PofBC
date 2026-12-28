"""Read matching outlines from the provincial emblems guide, p. 3.
Usage: python3 artwork/reconstruction/province/import-guide.py bc-emblems-set.pdf
MuPDF 1.26.6. Keep SAMPLE as part of the assembled guide studies.
"""
from hashlib import sha256
from pathlib import Path
from sys import argv
from xml.etree import ElementTree as ET
import json

import fitz

file = Path(argv[1])
digest = sha256(file.read_bytes()).hexdigest()
if digest != '63c989830ffa9d761af1a2505ecbf15a943e7919f1dd113027a714b6ff4371f2':
    raise ValueError("Check the edition of the emblems guide")
doc = fitz.open(file)
svg = ET.fromstring(doc[2].get_svg_image(text_as_path=True))
nodes = list(svg.iter())
ids = {n.get('id'): n for n in nodes if n.get('id')}


def outlines(word, coords):
    for i, node in enumerate(nodes):
        if node.get('data-text') == word[0] and coords in node.get('transform', ''):
            letters = nodes[i:i+len(word)]
            if ''.join(c.get('data-text', '') for c in letters) != word:
                continue
            return [{'d': ids[c.get('{http://www.w3.org/1999/xlink}href')[1:]].get('d'),
                     'transform': c.get('transform')} for c in letters]
    raise ValueError(word)


# In E the visible shield is a small sampled JPEG. The same PDF drawing
# includes the shield paths with the English wordmark, clipped to the two
# lines of type. Use them as geometry for a marked study, never as an
# official standalone download. Retain the guide's own SAMPLE outlines.
group = next(n for n in nodes if n.get('clip-path') == 'url(#clip_30)')
assert len(group) == 26 and group[0].get('transform').endswith(',546.095,514.3943)')
wordmark = group[-1]
contours = ['M' + s for s in wordmark.get('d').split('M')[1:]]
assert len(contours) == 22
source = {
    'sha256': digest, 'page': 3,
    'sample': outlines('SAMPLE', '310.0293,510.049'),
    'labels': [outlines(word, '434.82)') for word in ['[A]', '[B]', '[C]']],
    'shield': [node.attrib for node in list(group)[:-1]],
    'wordmark': {'fill': wordmark.get('fill'), 'transform': wordmark.get('transform'), 'contours': contours},
}
Path(__file__).with_name('guide.json').write_text(json.dumps(source, indent=2, ensure_ascii=False) + '\n')
