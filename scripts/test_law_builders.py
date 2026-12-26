"""Offline regression checks. BUILDERS_XML should name the cached 1_98.xml.gz."""
from pathlib import Path
from xml.etree import ElementTree as ET
import gzip,os,unittest
from build_law_markup import B,I,blocks,leaves
from build_law_form_targets import targets
from build_law_forms import _tokens
from build_law_civil import quoted_forms, SITE


@unittest.skipUnless(os.environ.get('BUILDERS_XML'), 'requires the cached 1_98.xml.gz')
class BuildersForms(unittest.TestCase):
    def setUp(self):
        self.root=ET.fromstring(gzip.decompress(Path(os.environ['BUILDERS_XML']).read_bytes()))
        self.schedule=next(self.root.iter(B+'schedule'))
        self.groups=self.schedule.findall(B+'form')
        self.quote=next(self.schedule.iter(B+'section'))

    def render(self):
        return quoted_forms('1_98',self.root,self.schedule)

    def test_all_printed_lines_and_inline_formatting(self):
        rows=self.render()
        self.assertEqual(len(rows),77)
        # Use XML nodes independently of the schedule flattener.
        original=[]
        for g in self.groups:
            for block in g:
                if block is self.quote:
                    original.extend(list(block))
                else:
                    original.append(block)
        for i,(r,n) in enumerate(zip(rows,original,strict=True),1):
            tag=n.tag.rsplit('}',1)[-1]
            if tag=='subsection':
                self.assertEqual(r,[1,n[0].text,' '.join(n[1].text.split())])
                continue
            expected='lefttext' if tag.startswith('indent') else 'submarginalnote' if tag=='num' else tag
            self.assertEqual((r[3],r[0],r[1]),(expected,{'indent1':2,'indent2':3}.get(tag,0),''),i)
            self.assertEqual(' '.join(leaves(r[2]).split()),' '.join(''.join(n.itertext()).split()),i)
        for tag,count in [('doc',12),('strong',12),('em',6)]:
            original=[' '.join(''.join(n.itertext()).split()) for n in self.schedule.iter(I+tag)]
            emitted=[' '.join(leaves(t[1]).split()) for r in rows for t in _tokens(r[2],tag)]
            self.assertEqual(len(original),count)
            self.assertEqual(original,emitted)

    def test_exact_positions(self):
        rows=self.render()
        refs=targets('1_98',{SITE:['Schedule',rows]},dict(supplements={},schedules={},parts={}))
        self.assertEqual([(n,code,title) for _,_,n,code,title,gone in refs if not gone],[
            (1,'1','Notice of Interest'),(11,'2','Notice of Certification of Completion'),
            (23,'3','Certification of Completion'),(33,'4','Notice to Garnishor'),
            (48,'5','Claim of Lien'),(65,'6','Notice to Commence an Action')])
        self.assertEqual(rows[61],[0,'','45','submarginalnote'])
        self.assertEqual(rows[62:64],blocks(self.quote,{},set(),root=self.root)[0])
        self.assertIn('$2 000 or the amount',rows[63][2])

    def test_no_substituting_act_text(self):
        n=self.quote[2][1]
        n.text=n.text.replace(' or the amount',' and the amount')
        with self.assertRaises(ValueError):
            self.render()

    def test_changed_citation(self):
        self.groups[0][2][0].text='(Section 3 (1))'
        with self.assertRaises(ValueError):
            self.render()

    def test_changed_heading(self):
        self.groups[0][3][0].text='Notice of Completion'
        with self.assertRaises(ValueError):
            self.render()

    def test_unexpected_notes(self):
        ET.SubElement(self.groups[0],B+'footnote')
        with self.assertRaises(ValueError):
            self.render()

    def test_second_quotation(self):
        self.groups[4].append(self.quote)
        with self.assertRaises(ValueError):
            self.render()


if __name__=='__main__':
    unittest.main()
