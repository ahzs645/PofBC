"""Small offline checks for the CiviX graphic and linked-document reader."""
import unittest
import xml.etree.ElementTree as ET

import build_law_markup as b
from schedule_art import is_map_preview, schedule_figure

REF = '/document/ID/statreg/'


def picture(name):
    row = ET.Element(b.B+'centertext')
    ET.SubElement(row, b.I+'graphic', href=REF+name)
    return row


def link(name, label):
    row = ET.Element(b.B+'centertext')
    ET.SubElement(row, b.I+'a', href=REF+name).text = label
    return row


class ScheduleArt(unittest.TestCase):
    def test_graphic_encodes_spaces_and_keeps_decimal_form_numbers(self):
        row = picture('276_2023_Form 3.1-1.gif')
        fig, = b.inline(row, {}, set(), [])
        self.assertEqual(fig[:3], ['figure', '', b.BC+'276_2023_Form%203.1-1.gif'])
        self.assertIn('3.1', fig[3])

    def test_anchor_keeps_its_label_including_line_break(self):
        row = link('233_99_Form1', 'Request for Admission')
        ET.SubElement(row[0], b.I+'br').tail = ' (Voluntary Patient)'
        label = ''.join(b.all_words(row[0]))
        rendered = b.inline(row, {}, set(), [])
        self.assertEqual(rendered, [['figure', label, b.BC+'233_99_Form1', label]])
        self.assertEqual(b.leaves(rendered), label)

    def test_printed_full_map_link_supersedes_only_its_own_blank_preview(self):
        thumb = picture('07043_sm_W_Protection_Huu_RGB.gif')
        # Both appendices use the same small graphic. The printed full links differ.
        for large in ['07043_lg_W_Protection_Huu_RGB.gif','07043_lg_X_Protection_Toq_RGB.gif']:
            full = link(large, 'Link to Large\n  Map')
            self.assertTrue(is_map_preview(thumb, full))
            self.assertEqual(b.inline(full, {}, set(), [])[0][2], b.BC+large)
        other = link('07043_lg_A_1_Huuayaht_Area_RGB.gif', 'Link to Large Map')
        self.assertFalse(is_map_preview(thumb, other))
        self.assertFalse(is_map_preview(thumb, None))
        thumb.text = 'This map has a separate caption.'
        self.assertFalse(is_map_preview(thumb, full))

    def test_no_link_from_a_missing_or_untrusted_filename(self):
        for path in ['../x.gif', 'https://example.org/', '//outside.invalid/a',
                     REF+'nosuchdoc', REF+'%2e%2e', REF+'a/../../b', REF+'26_58_stop.gif#x',
                     REF+'26_58_stop.gif?x=1', REF+'26_58_stop.gif ', REF+'26_58_stop.GIF']:
            anchor = ET.Element(b.I+'a', href=path)
            self.assertIsNone(schedule_figure(anchor, 'Printed title'))
            self.assertIsNone(schedule_figure(ET.Element(b.I+'graphic', href=path)))
        anchor = link('nosuchdoc', 'Printed title')
        self.assertEqual(b.inline(anchor, {}, set(), []), ['Printed title'])

    def test_form_braces_remain_symbols_without_image_links(self):
        for filename, height, expected in [('brace_top', '21', '⎫'), ('bracecentre', '20', '⎬'),
                                            ('brace_btm', '15', '⎭')]:
            el = ET.Element(b.I+'graphic', href=REF+filename+'.gif', width='12', height=height)
            self.assertEqual(b.tagged(el), expected)
            self.assertIsNone(schedule_figure(el))


if __name__ == '__main__':
    unittest.main()
