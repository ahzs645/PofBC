"""Build the bilingual Criminal Code links, optionally adding reviewed schedules.

The base ledger keeps numbered references. Optional supplemental rows and their
positions are checked together against the original ledger and the reader files.
Every site in the separate positions index has one or more precise occurrences.
"""
from argparse import ArgumentParser
from collections import defaultdict
import csv
import gzip
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
QUALIFIERS = {
    'unqualified': 'direct',
    'on or after December 18, 2018': 'since',
    'comparator for an earlier offence': 'earlier',
}
PREFIX = {
    'en': 'https://laws-lois.justice.gc.ca/eng/acts/C-46/FullText.html#',
    'fr': 'https://laws-lois.justice.gc.ca/fra/lois/C-46/TexteComplet.html#',
}


def occurrence(row):
    return row['bc_chapter'], row['bc_site'], row['bc_line'], row['provision']


def reviewed(base, supplements):
    """Keep the original matches and validate the 19 extra traffic entries.

    The point schedule itself has no period qualifier. The separately dated
    list in s. 1.02 (1) (i) corroborates both number and offence description.
    """
    prior = {(r['bc_chapter'], r['bc_line'], r['provision']): r for r in base
             if r['bc_scope'] == 'supplementary' and r['status'] == 'matched'
             and r['citation_method'] != 'enactment_note'}
    traffic = {r['provision']: r for r in base if r['bc_chapter'] == '26_58'
               and r['bc_site'] == 'body:1.02' and r['status'] == 'matched'
               and r['version_qualifier'] == 'on or after December 18, 2018'}
    if (len(prior), len(traffic)) != (174, 19):
        raise ValueError('Review the BC supplementary and traffic inventories')
    for row in supplements:
        key, site, line, number = occurrence(row)
        if (row['bc_scope'] != 'supplementary' or row['numbered_match'] != '0'
                or not re.fullmatch(r'sch[1-9]\d*:', site) or not row['bc_heading'].strip()):
            raise ValueError(f'Unexpected supplementary location {key} {site}')
        if (key, site) == ('26_58', 'sch14:'):
            original = traffic.pop(number, None)
            text = row['printed_citation']
            if (not original or row['version_qualifier'] != 'unqualified'
                    or row['bc_lead_in'] != 'Criminal Code Description of Offence'
                    or row['citation_method'] != 'table_column'
                    or not re.fullmatch(r'Section [0-9.]+(?: \([0-9a-z.]+\))*', text)
                    or text[8:].replace(' ', '') != number
                    or row['bc_text'].partition(text)[2].strip().casefold()
                    != original['bc_text'].partition('[')[2].partition(']')[0].casefold()):
                raise ValueError(f'Review traffic item {line} {number}')
            changes = {'bc_location', 'bc_parents', 'bc_lead_in', 'bc_lead_line', 'bc_line', 'bc_text',
                       'citation_method', 'printed_citation', 'version_qualifier', 'local_index_mentions',
                       'bc_scope', 'numbered_match'}
        else:
            original = prior.pop((key, line, number), None)
            changes = set()
        changes.update(('bc_site', 'bc_heading', 'bc_reader'))
        if (not original or row.keys() != original.keys()
                or any(row[field] != original[field] for field in row.keys() - changes)):
            raise ValueError(f'Unverified supplemental citation {key} {line} {number}')
    if prior or traffic:
        raise ValueError('Missing reviewed supplementary citations')


def compact(value):
    if isinstance(value, str):
        return ''.join(value.split())
    return ''.join(compact(t if isinstance(t, str) else t[1]) for t in value)


def position(row, point, body):
    """All four numbers are one-based, or zero where that level is absent."""
    line, tr, cell, form = (int(point[name] or 0) for name in ('block1', 'table_row1', 'cell1', 'form_line1'))
    location = point['location']
    if (not 1 <= line <= len(body) or int(point['block0']) != line - 1
            or not (location == row['bc_location'] or location.startswith(row['bc_location'] + ' · '))):
        raise ValueError(f'Invalid occurrence {occurrence(row)}')
    expected_form = next((i for i in range(line, 0, -1) if body[i-1][3:] == ['formtitle']), 0)
    if (form != expected_form or form and
            compact(body[form-1][2]).split('(Rule')[0] not in compact(location)):
        raise ValueError(f'Invalid form heading {occurrence(row)}')
    block = body[line-1]
    if block[3:] == ['table']:
        table = block[2]
        rows = table['headers'] + table['rows']
        if not 1 <= tr <= len(rows) or not 1 <= cell <= len(rows[tr-1]):
            raise ValueError(f'Invalid table position {occurrence(row)}')
        content = compact(rows[tr-1][cell-1][4])
        context = ''.join(compact(c[4]) for c in rows[tr-1])
        if row['citation_method'] == 'table_column':
            headers = [''.join(compact(c[4]) for c in r) for r in rows[:tr-1]]
            if compact(row['bc_lead_in']) not in headers:
                raise ValueError(f'Missing Code column heading {occurrence(row)}')
    else:
        if tr or cell:
            raise ValueError(f'Unexpected table position {occurrence(row)}')
        content = context = compact(block[2])
    if (not content or compact(row['printed_citation']) not in content
            or compact(row['bc_text']) not in context):
        raise ValueError(f'Text at this position changed {occurrence(row)}')
    return [line, tr, cell, form, location]


def positions_for(rows, positions, project):
    points = {}
    for point in positions:
        key = occurrence(point)
        if key in points:
            raise ValueError(f'Duplicate position {key}')
        points[key] = point
    lawdir = project / 'src/laws'
    labels = json.loads((lawdir / 'reading.generated.json').read_text(encoding='utf-8'))['supplements']
    catalogue = json.loads((lawdir / 'catalogue.generated.json').read_text(encoding='utf-8'))
    shards = {key: shard for key, _, shard, *_ in catalogue['laws']}
    files = defaultdict(list)
    for row in rows:
        key, site, *_ = occurrence(row)
        if site not in labels.get(key, {}):
            raise ValueError(f'Unknown schedule {key} {site}')
        files[shards[key]].append(row)
    result = {}
    for shard, items in files.items():
        with gzip.open(project / 'public/laws' / f'reading-{shard}.json.gz', 'rt', encoding='utf-8') as fp:
            entries = json.load(fp)['laws']
        for row in items:
            key, site, _, number = occurrence(row)
            point = points.pop(occurrence(row), None)
            if not point:
                raise ValueError(f'Missing position {occurrence(row)}')
            body = entries[key][site][1]
            if not isinstance(body, list):
                raise ValueError(f'Unavailable schedule {key} {site}')
            values = result.setdefault(key, {}).setdefault(site, {}).setdefault(number, [])
            place = position(row, point, body)
            if any(p[:3] == place[:3] or p[4] == place[4] for p in values):
                raise ValueError(f'Indistinguishable occurrences {key} {site} {number}')
            values.append(place)
    if points:
        raise ValueError('Unmatched supplemental position')
    return result


def collect(rows, supplements=None, positions=None, project=ROOT):
    if (supplements is None) != (positions is None):
        raise ValueError('Pass --supplements and --positions together')
    articles = {}
    index = defaultdict(dict)
    total = 0

    def add(row):
        nonlocal total
        key, site = row['bc_chapter'], row['bc_site']
        number = row['provision']
        if row['status'] != 'matched' or row['chapter'] != 'C-46':
            raise ValueError((key, site, number))
        if not re.fullmatch(r'\d+(?:\.\d+)*(?:\([a-z\d.]+\))*', number):
            raise ValueError(number)
        details = {}
        for lang, prefix in PREFIX.items():
            href = row[lang + '_url']
            anchor = href.removeprefix(prefix)
            if not href.startswith(prefix) or not re.fullmatch(r'(?:s-)?\d+(?:\.\d+)*', anchor):
                raise ValueError(href)
            details[lang] = [anchor, row[lang + '_section_heading']]
        if articles.setdefault(number, details) != details:
            raise ValueError(f'Conflicting locations for {number}')
        refs = index[key].setdefault(site, {'heading': row['bc_heading'], 'numbers': {}})
        if refs['heading'] != row['bc_heading']:
            raise ValueError((key, site, 'heading'))
        qualifier = QUALIFIERS[row['version_qualifier']]
        existing = refs['numbers'].get(number)
        if existing and existing != qualifier:
            if {existing, qualifier} != {'direct', 'earlier'}:
                raise ValueError((key, site, number, 'versions'))
            qualifier = 'earlier'
        refs['numbers'][number] = qualifier
        total += 1

    def check_counts(expected):
        locations = [entry for sites in index.values() for entry in sites.values()]
        counts = (total, len(index), len(locations), sum(len(x['numbers']) for x in locations), len(articles))
        if counts != expected:
            raise ValueError(f'Recheck the bilingual matches {counts}')

    rows = list(rows)
    for row in rows:
        if row['numbered_match'] != '1':
            continue
        if not re.fullmatch(r'(body|sch\d+):.+', row['bc_site']):
            raise ValueError((row['bc_chapter'], row['bc_site']))
        add(row)
    check_counts((427, 66, 106, 403, 196))
    result = dict(index=index, articles=articles)
    if supplements is not None:
        supplements = list(supplements)
        reviewed(rows, supplements)
        for row in supplements:
            add(row)
        check_counts((620, 70, 116, 592, 265))
        result['positions'] = positions_for(supplements, positions, project)
    for sites in index.values():
        for entry in sites.values():
            entry['numbers'] = [[number, qualifier] for number, qualifier in entry['numbers'].items()]
    return result


def read_ledger(path):
    with path.open(encoding='utf-8-sig', newline='') as file:
        return list(csv.DictReader(file))


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('ledger', type=Path)
    parser.add_argument('--supplements', type=Path)
    parser.add_argument('--positions', type=Path)
    parser.add_argument('--project', type=Path, default=ROOT)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    if bool(args.supplements) != bool(args.positions):
        parser.error('Pass --supplements and --positions together')
    data = collect(read_ledger(args.ledger), read_ledger(args.supplements) if args.supplements else None,
                   read_ledger(args.positions) if args.positions else None, args.project)
    path = args.output or args.project / 'src/laws/criminalCode.generated.json'
    encoded = json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n'
    if args.check:
        if path.read_text(encoding='utf-8') != encoded:
            raise ValueError(f'{path} needs to be rebuilt')
    else:
        path.write_text(encoded, encoding='utf-8')
    print(len(data['index']), 'BC laws,', len(data['articles']), 'Criminal Code provisions')


if __name__ == '__main__':
    main()
