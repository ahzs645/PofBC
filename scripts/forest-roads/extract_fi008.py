"""Rebuild fi008Paths.js from the five provincial order forms listed in research/road-signs/forest-roads/forms.md.

Install olefile and place those DOCX files in a local directory. Run
python extract_fi008.py DIRECTORY > fi008Paths.js
The parser handles the known Gerber Omega exports only. No attachments are run.
"""
from argparse import ArgumentParser
from hashlib import sha256
from pathlib import Path
from struct import unpack_from
from zipfile import ZipFile

from olefile import OleFileIO


# Key contours by the ordered spot-colour fills in each embedded AI file.
FORMS = [
    ('entry', 'rdentrytype1-fi-008-3aa.docx',
     '8afbfc82ddf67bcdceed9687b03e0d7961924dc811592f2d8c3ca55c2f08a09a',
     dict(background=[0], frame=[1], label=[3], band=[5], arrows=[6, 7],
          instructions=[9, 11, 12, 13, 15, 16], accents=[10, 14],
          directions=[17, 18], heading=[19])),
    ('separate', 'rdentrytype2-fi-008-4bb.docx',
     '9145391f092949cbd6d9ba866673ad548fd924f8b0427b2b7c90d97e2c59ce64',
     dict(background=[0], frame=[15], label=[3], upArrow=[1], downArrow=[2],
          instructions=[5, 7, 8, 9, 11, 12], accents=[6, 10], upLabel=[13], downLabel=[14])),
    ('small', 'fsr-signs/radiochantabtype2-fi-008-13.docx',
     '3442869997b3916eb7586943144a6dcc94f55f5b6876e7f74848c1681c7c82f2',
     dict(background=[0], frame=[1, 2], heading=[4])),
    ('overlay', 'radiochantype2-fi-008-13ba.docx',
     '40376226eae058225b182d3312b075155b0670d575c2569a12e4cfca80b29d61',
     dict(background=[0], heading=[2])),
    ('long', 'radiochantype2-fi-008-13c.docx',
     'e1a223be0545ba63ffb2234e7d8438fb3b432c2016fdae47160a20296cbe636e',
     dict(background=[0], frame=[1], heading=[3])),
]


def attachment(docx):
    with ZipFile(docx) as archive:
        with OleFileIO(archive.read('word/embeddings/oleObject1.bin')) as ole:
            package = ole.openstream('\x01Ole10Native').read()
    # Package length, flags, two zero-terminated strings, flags, temporary path.
    offset = 6
    for _ in range(2):
        offset = package.index(b'\0', offset) + 1
    offset += 4
    offset += 4 + unpack_from('<I', package, offset)[0]
    length = unpack_from('<I', package, offset)[0]
    return package[offset + 4:offset + 4 + length]


def paths(art):
    groups = []
    for line in art.decode('latin1').splitlines():
        words = line.split()
        if not words:
            continue
        operation = words[-1]
        if operation in ('x', 'Xx'):
            groups.append([])
        elif operation in ('m', 'l', 'c', 'f'):
            groups[-1].append((operation, list(map(float, words[:-1]))))
    points = [values for group in groups for _, values in group]
    left = min(x for values in points for x in values[::2])
    top = max(y for values in points for y in values[1::2])

    def project(index, value):
        distance = top - value if index % 2 else value - left
        return f'{distance * (25.4 / 72):.3f}'.rstrip('0').rstrip('.')

    def segment(command, values):
        if command == 'f':
            return 'Z'
        return command.upper() + ' '.join(project(i, v) for i, v in enumerate(values))

    return [''.join(segment(*item) for item in group) for group in groups]


def generate(folder):
    lines = [
        '// Fixed shapes from the province’s Fi-008 order forms. See research/road-signs/forest-roads/forms.md for the source files and conversion.',
        '// Coordinates in millimetres from the upper left. Paths in each group share an even-odd fill.',
        '',
    ]
    for name, source, digest, groups in FORMS:
        art = attachment(folder / Path(source).name)
        if sha256(art).hexdigest() != digest:
            raise ValueError(f'Inspect the revised artwork before selecting contours from {source}')
        contours = paths(art)
        lines.append('export const ' + name + ' = {')
        for key, indexes in groups.items():
            d = ''.join(contours[i] for i in indexes)
            lines.append(f"  {key}: '{d}',")
        lines.extend(['}', ''])
    return '\n'.join(lines)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('directory', type=Path)
    print(generate(parser.parse_args().directory), end='')
