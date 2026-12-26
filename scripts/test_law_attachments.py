"""Offline regression checks. Set LAW_CACHE to the directory of XML GZIPs
for the additional source checks. The reader checks need only the project.
"""
from collections import Counter
import gzip
import json
import os
from pathlib import Path
import unittest
from xml.etree import ElementTree as ET

import build_law_attachments as a
import build_law_markup as b

PROJECT = Path(os.environ.get('POFBC_PROJECT', Path(__file__).resolve().parents[1]))


def load(stem):
    return json.loads((PROJECT / 'src/laws' / (stem + '.generated.json')).read_text(encoding='utf8'))


def tokens(value):
    if isinstance(value, dict):
        yield 'grid', value
        yield from tokens(value['caption'])
        for row in value['headers'] + value['rows']:
            for cell in row:
                yield from tokens(cell[4])
    elif isinstance(value, list):
        for part in value:
            if isinstance(part, list):
                if part[0] == 'law':
                    yield 'law', part[2]
                yield from tokens(part[1])


class Attachments(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.meta = load('reading')
        cls.filings = load('filings')
        cls.records = {}
        for key, _, shard, *_ in load('catalogue')['laws']:
            if key in a.SOURCES:
                cls.records.setdefault(shard, []).append(key)

    def bodies(self):
        for shard, keys in self.records.items():
            with gzip.open(PROJECT / 'public/laws' / f'reading-{shard}.json.gz') as stream:
                laws = json.load(stream)['laws']
            for key in keys:
                yield key, laws[key]

    def test_reader_inventory(self):
        self.assertEqual(len(a.MANIFEST), 57)
        self.assertNotIn('1_98', a.MANIFEST)
        self.assertEqual(len(a.SOURCES), 60)
        copies = {other: key for key, *rest in load('groups') for other in rest}
        totals, linked = Counter(), Counter()
        seen = set()
        for key, entries in self.bodies():
            canonical = copies.get(key, key)
            record = a.MANIFEST[canonical]
            selected = record['passages']
            self.assertEqual(len(selected), len({r['site'] for r in selected}))
            self.assertEqual([r['first'] for r in selected], sorted(r['first'] for r in selected))
            for row in selected:
                site = row['site']
                self.assertFalse(key == '168_2009' and site.startswith('sch1:'))
                label = [row['label']] + ([row['before']] if row['before'] else [])
                self.assertEqual(self.meta['supplements'][key][site], label)
                if row['before']:
                    self.assertIn(row['before'], entries)
                heading, body, *path = entries[site]
                self.assertEqual(heading, row['heading'])
                self.assertEqual(path, [row['path']] if 'path' in row else [])
                self.assertIsInstance(body, list)
                self.assertTrue(body)
                totals['entries'] += 1
                if key != canonical:
                    continue
                totals['originals'] += 1
                tables = []
                for block in body:
                    totals['blocks'] += 1
                    for kind, value in tokens(block[2]):
                        if kind == 'law':
                            linked[key, site, value] += 1
                        elif kind == 'grid':
                            tables.append(value)
                for ordinal, table in zip(row.get('tables', []), tables, strict=True):
                    self.assertNotIn((key, ordinal), seen)
                    seen.add((key, ordinal))
                    rows = table['headers'] + table['rows']
                    totals['rows'] += len(rows)
                    totals['cells'] += sum(map(len, rows))
        self.assertEqual(len(seen), 201)
        self.assertEqual(dict(totals), dict(entries=301, originals=293, blocks=976, rows=4184, cells=12433))
        self.assertEqual(sum(linked.values()), 11)
        self.assertEqual(len(linked), 7)
        self.assertEqual(linked['23039', 'sch3:table', '04042'], 4)
        self.assertEqual(linked['23039', 'sch3:table', '11019'], 1)
        self.assertTrue(set(linked) <= {tuple(x[:3]) for x in self.meta['scheduleLinks']})

    def test_sled_dog_diagrams(self):
        entries = next(book for key, book in self.bodies() if key == '21_2012')
        cases = [('Tether', 'Tethering methods'), ('Condition', 'Sled dog body condition scale')]
        for i, (name, caption) in enumerate(cases, 1):
            site = f'sch{i}:diagram'
            picture, = entries[site][1]
            self.assertEqual(self.meta['supplements']['21_2012'][site][1], f'sch{i+1}:1')
            self.assertEqual([t for t in picture[2] if isinstance(t, list)], [
                ['figure', '', b.BC + f'21_2012{name}.gif', caption]
            ])

    def test_hand_signal_links(self):
        sites = list(self.meta['supplements']['296_97'])
        i = sites.index('body:table-26-7')
        self.assertEqual(sites[i-1:i+2], [f'body:table-26-{n}' for n in (6, 7, 8)])
        entries = next(book for key, book in self.bodies() if key == '296_97')
        blocks = entries[sites[i]][1]
        self.assertEqual(len(blocks), 9)
        for n, caption in enumerate(['A — Cable logging', 'A — Cable logging', 'B — Skidding']):
            heading, subheading, picture = blocks[n*3:n*3+3]
            continued = ' (continued)' if n else ''
            self.assertEqual(b.leaves(heading[2]).strip(), 'Table 26-7' + continued + ': Hand signals')
            self.assertEqual(b.leaves(subheading[2]).strip(), caption)
            self.assertEqual([t for t in picture[2] if isinstance(t, list)], [[
                'figure', '', b.BC + f'296_97_Fig26-7-{n+1}.gif', 'Table 26-7' + continued + ' · ' + caption
            ]])

    def test_form_and_table_positions(self):
        case = {key:row['passages'] for key,row in a.MANIFEST.items()}
        self.assertEqual(sum(len(row.get('tables', [])) for row in case['296_97']), 22)
        self.assertEqual(len(case['61_2021']), 50)
        self.assertEqual(case['61_2021'][1]['before'], 'sch1:83')
        self.assertEqual(case['61_2021'][1]['site'], 'sch1:table-82')
        self.assertEqual(case['12001'][0]['before'], 'body:30')
        self.assertEqual(case['96257'][0]['before'], 'body:4.1')
        self.assertEqual(len(case['243_2019'][0]['tables']), 16)
        self.assertEqual(sum(r['site'].endswith(':preface') for rows in case.values() for r in rows), 13)
        self.assertEqual(sum(r['site'].endswith(':signature') for r in case['327_2008']), 9)
        self.assertEqual([r['before'] for r in case['168_2009'] if r['site']=='sch4:schedule-2'], ['sch4:1~2'])
        self.assertEqual([r['before'] for r in case['1_2000'] if r['site']=='sch2:text-10'], ['sch2:11.1'])
        self.assertEqual([r['before'] for r in case['1_2000'] if r['site']=='sch4:preface'], ['sch4:~1'])

    @unittest.skipUnless(os.environ.get('LAW_CACHE'), 'provide cached law XML files')
    def test_pinned_xml_and_local_exceptions(self):
        for key, book in self.bodies():
            path = Path(os.environ['LAW_CACHE']) / (self.filings[key][0] + '.xml.gz')
            raw = gzip.decompress(path.read_bytes())
            a.check_source(key, raw)
            with self.assertRaises(ValueError):
                a.check_source(key, raw + b' ')
            if key not in a.MANIFEST:
                continue
            root = ET.fromstring(raw)
            covered = set()
            for row in a.MANIFEST[key]['passages']:
                elements = a.selection(key, root, row, covered)
                with self.assertRaises(ValueError):
                    a.selection(key, root, row, covered)
                body = a.render(key, row, elements)[4]
                self.assertEqual(book[row['site']][1], body)
                if key == '387_99':
                    self.assertEqual([x.text for x in root.iter(b.I+'footnoteref')], ['(a)', '(b)', '(c)', '(d)'])
                    with self.assertRaises(ValueError):
                        a.render(key, row, elements[:-1])
                if key == '59_2008' and row['site'] == 'sch7:preface':
                    br, = elements[2].iter('br')
                    br.text = 'extra'
                    with self.assertRaises(ValueError):
                        a.render(key, row, elements)


if __name__ == '__main__':
    unittest.main()
