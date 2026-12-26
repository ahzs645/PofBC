"""Collapse duplicate listings only when the entire law or notice matches."""
import argparse
from collections import defaultdict
import gzip
from hashlib import sha256
import json
from pathlib import Path


def build(data, instruments, notices):
    files = json.loads((data / 'filings.generated.json').read_text())
    catalogue = json.loads((data / 'catalogue.generated.json').read_text())
    groups = defaultdict(list)
    for key, title, _, _, count, _ in catalogue['laws']:
        doc, parent, number = files[key]
        raw = (gzip.decompress((instruments / (doc + '.xml.gz')).read_bytes()) if count
               else (notices / (doc + '.xml')).read_bytes())
        groups[title, parent, number, count, sha256(raw).digest()].append(key)
    # Prefer the printed number without catalogue prefixes or suffixes.
    repeated = [sorted(group, key=lambda key: (len(key), key))
                for group in groups.values() if len(group) > 1]
    print(len(catalogue['laws']), 'records,', len(groups), 'documents,', len(repeated), 'shared listings')
    return json.dumps(sorted(repeated), indent=2) + '\n'


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('instruments', type=Path)
    args.add_argument('notices', type=Path)
    args.add_argument('--project', type=Path, default=Path(__file__).resolve().parents[1])
    args.add_argument('--check', action='store_true')
    opt = args.parse_args()
    data = opt.project / 'src/laws'
    result = build(data, opt.instruments, opt.notices)
    dest = data / 'groups.generated.json'
    if opt.check:
        if result != dest.read_text():
            raise SystemExit('Duplicate listings have changed')
    else:
        dest.write_text(result)


if __name__ == '__main__':
    main()
