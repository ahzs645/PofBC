"""Small offline fixtures for forms, named jumps and missing sections."""
import unittest
import xml.etree.ElementTree as ET

from build_law_forms import _grid, form_blocks, index_blocks
from build_law_markup import B, I, T, Layout, leaves, table_block


def example():
    root = ET.Element('root')
    index = ET.SubElement(root, B+'schedule')
    ET.SubElement(index, B+'scheduletitle').text = 'Index'
    line = ET.SubElement(index, B+'lefttext')
    ET.SubElement(line, I+'a', href='#A').text = 'Form A'
    schedule = ET.SubElement(root, B+'schedule')
    ET.SubElement(schedule, B+'scheduletitle').text = 'Forms'
    form = ET.SubElement(schedule, B+'form')
    heading = ET.SubElement(form, B+'formtitle')
    ET.SubElement(heading, I+'a', name='A').tail = 'Form A'
    ET.SubElement(form, B+'lefttext').text = 'Applicant'
    return root, index, schedule, form


class PrintLayout(unittest.TestCase):
    def test_print_shading_survives_form_sizing(self):
        table = ET.Element(T+'table', style='1')
        group = ET.SubElement(table, T+'tgroup', cols='1')
        row = ET.SubElement(ET.SubElement(group, T+'tbody'), T+'trow')
        cell = ET.SubElement(row, T+'entry', width='50%')
        ET.SubElement(cell, T+'line').text = 'Name'
        for colour, token in [('#CCCCCC','gray'), ('lightgrey','gray'), ('#000000','black')]:
            cell.set('bgcolor', colour)
            plain = table_block(table, {}, set(), [])['rows'][0][0]
            form = _grid(table, {}, {}, set(), [])['rows'][0][0]
            self.assertEqual(plain[6:], [{'shade':token}])
            self.assertEqual(form[6:], [{'shade':token, 'width':'50%'}])
        cell.set('bgcolor', 'unrecognised')
        with self.assertRaises(Layout):
            table_block(table, {}, set(), [])

    def test_follow_first_row(self):
        root, index, schedule, _ = example()
        rows, _ = index_blocks(index, {}, set(), root)
        self.assertEqual(rows[0][2], [['formref', 'Form A', 0, 'sch2:']])
        body, _ = form_blocks(schedule, {}, set(), root)
        self.assertEqual(body[0][3], 'formtitle')
        self.assertEqual(leaves(body[0][2]), 'Form A')

    def test_same_schedule_and_blank_line(self):
        root, index, schedule, _ = example()
        schedule.insert(1, index[1])
        root.remove(index)
        schedule.insert(2, ET.Element(B+'centertext'))
        rows, _ = form_blocks(schedule, {}, set(), root)
        self.assertEqual(rows[0][2], [['formref', 'Form A', 2]])
        self.assertEqual(rows[1][3], 'space')
        self.assertEqual(rows[2][3], 'formtitle')

    def test_duplicate_name_cannot_create_a_target(self):
        root, index, _, form = example()
        ET.SubElement(form[1], I+'a', name='A')
        with self.assertRaises(Layout):
            index_blocks(index, {}, set(), root)

    def test_missing_note_keeps_the_original_layout(self):
        root, _, schedule, form = example()
        ET.SubElement(form[1], I+'footnoteref').text = '1'
        with self.assertRaises(Layout):
            form_blocks(schedule, {}, set(), root)

    def test_incomplete_target_suppresses_index_link(self):
        root, index, _, form = example()
        ET.SubElement(form, B+'unexpected').text = 'Do not omit this line.'
        with self.assertRaises(Layout):
            index_blocks(index, {}, set(), root)

    def test_unrecognized_addresses_cannot_become_links(self):
        root, _, schedule, form = example()
        ET.SubElement(form[1], I+'a', href='http://example.invalid').text = 'Example'
        with self.assertRaises(Layout):
            form_blocks(schedule, {}, set(), root)


if __name__ == '__main__':
    unittest.main()
