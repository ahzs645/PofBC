"""Safe BC schedule resources. Store reviewed filenames only, never markup or raw links."""
import json
from pathlib import Path
import re
from urllib.parse import quote

_DATA = json.loads(Path(__file__).with_name('schedule_art.json').read_text(encoding='utf-8'))
_LINKS = frozenset(_DATA['links'])
_PREFIX = '/document/ID/statreg/'
_BRACES = {'top': '⎫', 'centre': '⎬', 'btm': '⎭'}


def schedule_brace(el):
    """A right brace split over three rows, in either of two sets of court forms."""
    from build_law_markup import I
    if el.tag == I+'graphic' and not len(el) and not (el.text or '').strip() and el.get('width') == '12':
        match = re.fullmatch(_PREFIX + r'brace_?(top|centre|btm)\.gif', el.get('href', ''))
        if match and el.get('height') in ('15', '20' if match[1] == 'centre' else '21'):
            return _BRACES[match[1]]
    return None


def schedule_figure(child, text=''):
    """Keep printed anchor text for both display and source-text checks."""
    from build_law_markup import BC, I
    raw = child.get('href', '')
    if not raw.startswith(_PREFIX):
        return None
    name = raw[len(_PREFIX):]
    if '..' in name or not re.fullmatch(r'[A-Za-z0-9_][A-Za-z0-9_. -]*[A-Za-z0-9]', name):
        return None
    if child.tag == I+'a' and name in _LINKS and text.strip():
        label = text
    elif child.tag == I+'graphic' and not len(child) and not (child.text or '').strip() and not text.strip():
        label = _DATA['images'].get(name)
    else:
        return None
    if label:
        return ['figure', text, BC + quote(name, safe=''), label]
    return None


def is_map_preview(row, following):
    """Only suppress a text-free thumbnail immediately before its printed map link."""
    from build_law_markup import B, I
    if following is None or row.tag != B+'centertext' or following.tag != row.tag:
        return False
    if len(row) != 1 or row[0].tag != I+'graphic' or len(row[0]) or ''.join(row.itertext()).strip():
        return False
    if len(following) != 1 or following[0].tag != I+'a' or ' '.join((following[0].text or '').split()) != 'Link to Large Map':
        return False
    href = following[0].get('href', '')
    if href.startswith(_PREFIX) and (small := _DATA['previews'].get(href[len(_PREFIX):])):
        return row[0].get('href') == _PREFIX + small and href[len(_PREFIX):] in _LINKS
    return False
