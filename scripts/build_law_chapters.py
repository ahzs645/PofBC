"""Read chapter numbers and edition years from Act headings, including earlier titles."""
from argparse import ArgumentParser
from pathlib import Path
import gzip
import json
import re
from xml.etree import ElementTree as ET

from build_law_text import ACT, BASE, XML_NOTICE, index_text, name


def collect(project, instruments, notices):
    directory = project / 'src/laws'
    def load(stem):
        return json.loads((directory / (stem + '.generated.json')).read_text(encoding='utf-8'))

    filings = load('filings')
    federal = load('notices')['federal']
    editions = {}
    for key, title, shard, _, n, _ in load('catalogue')['laws']:
        if not shard.startswith('acts-'):
            continue
        doc = filings[key][0]
        if not re.fullmatch(r'[a-zA-Z0-9_-]+', doc):
            raise ValueError(key)
        raw = (gzip.decompress((instruments / (doc + '.xml.gz')).read_bytes()) if n
               else (notices / (doc + '.xml')).read_bytes())
        root = ET.fromstring(raw)
        if root.tag not in {ACT + 'act', ACT + 'supplement'} or XML_NOTICE.encode() not in raw[:1024]:
            raise ValueError(f'{doc} has changed format')
        def heading(label):
            [element] = [node for node in root if name(node) == label]
            return element
        if index_text(heading('title')) != title:
            raise ValueError(f'Check title of {key}')
        year = heading('yearenacted')
        year_text = index_text(year)
        chapter = index_text(heading('chapter'))
        series = year.get('revised') or year.get('prefix')
        supplement = year_text.endswith(' (Supp)') or root.tag == ACT + 'supplement' or root.find(ACT + 'supplement') is not None
        year_text = year_text.removesuffix(' (Supp)')
        if key in federal:
            # The Criminal Code heading drops the letter in C-46.
            complete = federal[key]['federal_chapter']
            if chapter not in (complete, complete.split('-')[-1]) or series != 'RSC':
                raise ValueError(f'Check federal chapter {key}')
            chapter = complete
        if not re.fullmatch(r'\d{4}', year_text) or not re.fullmatch(r'(?:[A-Z]-)?\d{1,4}', chapter):
            raise ValueError(f'Check Act year and chapter {key}')
        editions[key] = [year_text, chapter, series or '', supplement]
    if len(editions) != 890:
        raise ValueError('Review Act coverage before updating the reader')
    return editions


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('instruments', type=Path)
    parser.add_argument('notices', type=Path)
    parser.add_argument('--project', type=Path, default=BASE)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    chapters = collect(args.project, args.instruments, args.notices)
    path = args.project / 'src/laws/editions.generated.json'
    text = json.dumps(chapters, ensure_ascii=False, separators=(',', ':')) + '\n'
    if args.check:
        if path.read_text(encoding='utf-8') != text:
            raise ValueError('Outdated Act editions')
    else:
        path.write_text(text, encoding='utf-8')
    print(f'{len(chapters)} entries in {len({v[0] for v in chapters.values()})} edition years')


if __name__ == '__main__':
    main()
