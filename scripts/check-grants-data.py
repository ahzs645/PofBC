"""Optional independent check against the Government of Canada DataStore.

Use a new empty cache directory for a new comparison. Never put its contents in Git.
Published data can change. Review differences before updating federal-check.json.
"""
import argparse
from collections import Counter, defaultdict
from datetime import datetime, timezone
from decimal import Decimal
import gzip
import hashlib
import json
from pathlib import Path
import time
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
RESEARCH = ROOT / 'research/grants'
PUBLIC = ROOT / 'public/grants'
SOURCE = json.loads((RESEARCH / 'source.json').read_text(encoding='utf8'))
RESULT = RESEARCH / 'federal-check.json'
API = 'https://open.canada.ca/data/api/3/action/datastore_search'
SECTORS = list('AFGINS')
FIELDS = ['_id', 'ref_number', 'owner_org', 'amendment_number', 'amendment_date', 'agreement_value',
          'agreement_start_date', 'agreement_end_date', 'recipient_type', 'agreement_type']
TEXT = ['recipient_legal_name', 'recipient_city', 'agreement_number', 'prog_name_en',
        'agreement_title_en', 'recipient_operating_name']
EXTRA = ['recipient_province', 'recipient_country', 'agreement_number',
         'recipient_legal_name', 'agreement_title_en']


def check(condition, message):
    if not condition:
        raise ValueError(message)


def page(filters, fields, offset=0):
    params = dict(resource_id=SOURCE['resource'], limit=1000, offset=offset, sort='_id asc',
                  fields=','.join(fields), filters=json.dumps(filters, separators=(',', ':')))
    with urlopen(API + '?' + urlencode(params), timeout=60) as response:
        result = json.load(response)['result']
    check(not result.get('total_was_estimated'), 'Need an exact count')
    time.sleep(0.5)
    return {'total': result['total'], 'records': result['records']}


def provincial(cache):
    """Stream only the fields needed to compare the B.C. rows, in stable page order."""
    folder = cache / 'raw-bc'
    folder.mkdir(parents=True, exist_ok=True)
    filters = {'recipient_country': 'CA', 'recipient_province': 'BC', 'recipient_type': SECTORS}
    total, offset, last = None, 0, 0
    while total is None or offset < total:
        path = folder / f'{offset:06d}.json'
        if path.exists():
            result = json.loads(path.read_text(encoding='utf8'))
        else:
            result = page(filters, FIELDS + TEXT, offset)
            path.write_text(json.dumps(result), encoding='utf8')
        check(total is None or total == result['total'], 'DataStore changed during comparison')
        total = result['total']
        check(result['records'], 'Empty DataStore page')
        check(set(TEXT).issubset(result['records'][0]), 'Missing federal fields. Use a fresh cache.')
        for row in result['records']:
            check(row['_id'] > last, 'Duplicate or out-of-order DataStore page')
            last = row['_id']
            offset += 1
            yield row
        if offset % 10000 == 0 or offset == total:
            print(f'{offset:,} of {total:,} B.C. rows', flush=True)
    check(offset == total, 'Wrong record count')


def complete(cache, refs):
    """Remove the geographic/type filter where the province alone cannot explain a history."""
    folder = cache / 'full'
    folder.mkdir(exist_ok=True)
    paths = {ref: folder / (hashlib.sha256(ref.encode()).hexdigest() + '.json') for ref in sorted(refs)}
    needed = [ref for ref, path in paths.items() if not path.exists()]
    for offset in range(0, len(needed), 35):
        batch = needed[offset:offset + 35]
        result = page({'ref_number': batch}, FIELDS + EXTRA)
        check(len(result['records']) == result['total'], 'Incomplete reference lookup')
        for ref in batch:
            rows = [r for r in result['records'] if r['ref_number'].strip() == ref]
            check(rows, f'No federal rows for {ref}')
            paths[ref].write_text(json.dumps(rows), encoding='utf8')
    return {ref: json.loads(path.read_text(encoding='utf8')) for ref, path in paths.items()}


def version(row):
    cents = Decimal(str(row['agreement_value'])) * 100
    check(cents == int(cents), 'Fractional cent in the federal file')
    return (int(row['amendment_number']), row['amendment_date'], row['agreement_start_date'],
            row['agreement_end_date'], int(cents))


def versions(rows):
    return Counter(version(r) for r in rows)


def signature(row):
    return (version(row), row['recipient_type'], row['agreement_type'], *(row[key] for key in EXTRA))


def check_text(key, item, row):
    # Compare official fields independently of the CanOpener search title. Bilingual
    # names and locations show their first component. Collapse whitespace as on screen.
    def clean(field, bilingual=False):
        value = row[field] or ''
        return ' '.join((value.split('|')[0] if bilingual else value).split())

    legal = clean('recipient_legal_name', True)
    operating = clean('recipient_operating_name', True)
    expected = {
        'recipient': legal, 'operating': '' if operating.casefold() == legal.casefold() else operating,
        'city': clean('recipient_city', True), 'agreement': clean('agreement_number'),
        'program': clean('prog_name_en'), 'title': clean('agreement_title_en'),
    }
    for field, value in expected.items():
        check(item.get(field, '') == value, f'Review {field} for {key}')


def data(name):
    with gzip.open(PUBLIC / (name + '.json.gzip'), 'rt', encoding='utf8') as file:
        return json.load(file)


def audit(cache):
    published = {(r['department'], r['ref']): r for r in data('index')}
    direct = defaultdict(list)
    for row in provincial(cache):
        direct[(row['owner_org'], row['ref_number'].strip())].append(row)
    missing = set(published) - set(direct)
    check(not missing, f'{len(missing)} absent from the federal B.C. extract, including {sorted(missing)[:3]}')
    extra = set(direct) - set(published)
    histories, repetitions = {}, {}
    for code in SOURCE['departments']:
        for ref, detail in data(code).items():
            key = (code, ref)
            histories[key] = Counter(map(tuple, detail['history']))
            if detail.get('repeated'):
                repetitions[key] = detail['repeated']
    check(histories.keys() == published.keys(), 'Details and directory differ')
    other_histories = {k for k in published if histories[k] != versions(direct[k])}
    full = complete(cache, {k[1] for k in extra | other_histories | repetitions.keys()})

    for key, item in published.items():
        code, ref = key
        rows = [row for row in full[ref] if row['owner_org'] == code] if ref in full else direct[key]
        check(versions(rows) == histories[key], f'Review dates, amendments and amounts for {key}')
        latest = max(rows, key=lambda r: int(r['amendment_number']))
        check_text(key, item, max(direct[key], key=lambda r: int(r['amendment_number'])))
        check((latest['recipient_type'], latest['agreement_type']) == (item['sector'], item['kind']),
              f'Review recipient and agreement type for {key}')
        number, _, start, _, value = version(latest)
        check((number, start, value) == (item['amendment'], item['start'], item['cents']), f'Review {key}')
        if ref in full:
            check((latest['recipient_country'], latest['recipient_province']) == ('CA', 'BC'), f'Review location for {key}')

    # A second publisher can represent the same filing only when every checked field matches
    # and the CanOpener piece also carries the duplicate. Shared references alone never suffice.
    paired, moved, changed = {}, 0, 0
    for code, ref in sorted(extra):
        rows = [r for r in full[ref] if r['owner_org'] == code]
        latest = max(rows, key=lambda r: int(r['amendment_number']))
        if (latest['recipient_country'], latest['recipient_province']) != ('CA', 'BC'):
            moved += 1
        elif latest['recipient_type'] not in SECTORS:
            changed += 1
        else:
            other = [r for r in full[ref] if r['owner_org'] != code]
            check(Counter(map(signature, rows)) == Counter(map(signature, other)), f'Unmatched publisher for {ref}')
            key = (other[0]['owner_org'], ref)
            check(repetitions.get(key) == len(rows), f'Unexplained repetition for {key}')
            paired[':'.join(key)] = code
    check(len(paired) == len(repetitions), 'Unexplained duplicate in CanOpener')
    return {
        'release': SOURCE['release'], 'resource': SOURCE['resource'],
        'bcRows': sum(map(len, direct.values())), 'bcDepartmentReferences': len(direct),
        'latestOutsideBC': moved, 'latestOutsideCategories': changed,
        'matchedReferences': len(published), 'matchedVersions': sum(sum(v.values()) for v in histories.values()),
        'checkedTextFields': TEXT,
        'alternateDepartments': dict(sorted(paired.items())),
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache', type=Path, required=True, help='Local, untracked cache for DataStore pages')
    parser.add_argument('--write', action='store_true', help='Save comparison after reviewing the release')
    args = parser.parse_args()
    result = audit(args.cache)
    if args.write:
        output = {'checked': datetime.now(timezone.utc).date().isoformat(), **result}
        RESULT.write_text(json.dumps(output, indent=2, ensure_ascii=False) + '\n', encoding='utf8')
    else:
        expected = json.loads(RESULT.read_text(encoding='utf8'))
        expected.pop('checked')
        check(expected == result, 'Federal comparison has changed')
    print({**result, 'alternateDepartments': len(result['alternateDepartments'])})
