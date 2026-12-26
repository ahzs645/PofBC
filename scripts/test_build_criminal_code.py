"""Run with python -B -m unittest -v test_build_criminal_code.

The small position tests need no data. Set POFBC_CODE_LEDGER, POFBC_CODE_SUPPLEMENTS
and POFBC_CODE_POSITIONS for the full ledger regression checks. POFBC_PROJECT
can point to a separate app when running from a scratch directory.
"""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from build_criminal_code import ROOT, collect, position, read_ledger


class Positions(unittest.TestCase):
    def setUp(self):
        self.row = dict(bc_chapter='test', bc_site='sch2:', bc_line='125', provision='787',
                        bc_location='Form 4', citation_method='form',
                        printed_citation='section 787 of the Criminal Code',
                        bc_text='See section 787 of the Criminal Code.')
        self.point = dict(block0='1', block1='2', table_row1='1', cell1='2', form_line1='1',
                          location='Form 4 · request')
        def cell(text):
            return [1, 1, 'left', 'top', text, False]
        self.cells = [cell('A'), cell(['See section 787 of the ', ['doc', 'Criminal Code'], '.'])]
        self.body = [[0, '', 'Form 4', 'formtitle'],
                     [0, '', dict(headers=[], rows=[self.cells]), 'table']]

    def test_one_based_cell_and_heading(self):
        self.assertEqual(position(self.row, self.point, self.body), [2, 1, 2, 1, 'Form 4 · request'])

    def test_out_of_range_misplaced_or_stale_position(self):
        for field, wrong in [('block0', '2'), ('block1', '0'), ('table_row1', '2'), ('cell1', '1'),
                             ('cell1', '0'), ('form_line1', ''), ('form_line1', '2'), ('location', 'Form 8')]:
            with self.subTest(field=field, wrong=wrong), self.assertRaises(ValueError):
                position(self.row, {**self.point, field: wrong}, self.body)

    def test_text_must_match_row_and_cell(self):
        self.cells[1][4] = 'See section 787 of the Criminal Code (former version).'
        with self.assertRaises(ValueError):
            position(self.row, self.point, self.body)

    def test_plain_paragraph_has_no_cell(self):
        self.body[1] = [1, '', self.row['bc_text']]
        with self.assertRaises(ValueError):
            position(self.row, self.point, self.body)
        point = dict(self.point, table_row1='', cell1='')
        self.assertEqual(position(self.row, point, self.body)[:4], [2, 0, 0, 1])

    def test_optional_inputs_are_paired(self):
        with self.assertRaisesRegex(ValueError, 'together'):
            collect([], supplements=[])
        with self.assertRaisesRegex(ValueError, 'together'):
            collect([], positions=[])


class Review(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.project = Path(os.environ.get('POFBC_PROJECT', ROOT))
        names = ['POFBC_CODE_LEDGER', 'POFBC_CODE_SUPPLEMENTS', 'POFBC_CODE_POSITIONS']
        if not any(os.environ.get(k) for k in names):
            raise unittest.SkipTest('Set the three POFBC_CODE_* paths to check the complete review')
        cls.base, cls.extra, cls.points = (read_ledger(Path(os.environ[k])) for k in names)
        cls.legacy = collect(iter(cls.base))
        cls.enhanced = collect(iter(cls.base), iter(cls.extra), iter(cls.points), cls.project)

    def test_original_serialization_and_links_unchanged(self):
        encoded = json.dumps(self.legacy, ensure_ascii=False, separators=(',', ':')) + '\n'
        self.assertEqual(sha256(encoded.encode()).hexdigest(),
                         'c7e6fbe73e6e9e5ac9b6061154a6776659c1811c69aab99a8947a4bbbc7566bd')
        for number, details in self.legacy['articles'].items():
            self.assertEqual(self.enhanced['articles'][number], details)
        for key, sites in self.legacy['index'].items():
            for site, details in sites.items():
                self.assertEqual(self.enhanced['index'][key][site], details)

    def test_supplement_occurrences_and_links(self):
        pos = self.enhanced['positions']
        sites = [numbers for group in pos.values() for numbers in group.values()]
        self.assertEqual((len(pos), len(sites)), (9, 10))
        self.assertEqual(sum(map(len, sites)), 189)
        self.assertEqual(sum(len(values) for site in sites for values in site.values()), 193)
        self.assertEqual(pos['145_86']['sch1:']['680'],
                         [[87, 3, 1, 85, 'Form 10 · heading'], [87, 11, 1, 85, 'Form 10 · request']])
        self.assertEqual(pos['169_2009']['sch1:']['495'][0][:4], [1172, 0, 0, 1158])
        self.assertEqual([v[0] for v in pos['07043']['sch15:']['787']], [282, 285])
        self.assertEqual([v[0] for v in pos['96086']['sch3:']['372']], [17, 18])
        self.assertEqual(pos['26_58']['sch14:']['320.14(4)'][0][:4], [14, 6, 2, 0])
        self.assertEqual(len(self.enhanced['articles']), 265)
        for key, sections in pos.items():
            for site, locations in sections.items():
                details = self.enhanced['index'][key][site]
                self.assertTrue(details['heading'])
                self.assertEqual(dict(details['numbers']), dict.fromkeys(locations, 'direct'))

    def test_ambiguous_and_past_periods_excluded(self):
        pos = self.enhanced['positions']
        self.assertNotIn('96085', pos)
        self.assertFalse({'159', '179'} & pos['96086']['sch1:'].keys())
        self.assertFalse({'221', '236', '253(3)(b)', '233(1)'} & pos['26_58']['sch14:'].keys())
        self.assertNotIn('482', pos['145_86']['sch1:'])

    def test_changed_federal_or_old_traffic_coordinates_fail(self):
        for key, change in [('145_86', {'fr_url': self.extra[0]['fr_url']}),
                            ('26_58', {'provision': '236'}),
                            ('26_58', {'version_qualifier': 'earlier period'})]:
            rows = self.extra.copy()
            i = next(i for i, r in enumerate(rows) if r['bc_chapter'] == key)
            rows[i] = dict(rows[i], **change)
            with self.subTest(change=change), self.assertRaises(ValueError):
                collect(self.base, rows, self.points, self.project)

    def test_unpaired_and_duplicate_occurrences_fail(self):
        for broken in [self.points[:-1], self.points + self.points[:1]]:
            with self.assertRaises(ValueError):
                collect(self.base, self.extra, broken, self.project)


if __name__ == '__main__':
    unittest.main()
