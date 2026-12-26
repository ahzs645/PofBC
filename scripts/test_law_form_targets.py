"""Run beside the generator with python -B -m unittest -v test_law_form_targets."""
from collections import Counter, defaultdict
import gzip
import json
import os
from pathlib import Path
import re
import unittest

from build_law_form_targets import address_order, figure, generate, plain, role, targets

ROOT = Path(os.environ.get('POFBC_PROJECT',Path(__file__).resolve().parents[1]))


def read(stem):
    return json.loads((ROOT/'src/laws'/(stem+'.generated.json')).read_text(encoding='utf8'))


def form_links(value):
    if isinstance(value,dict):
        for v in value.values():
            yield from form_links(v)
    if isinstance(value,list):
        if value and value[0]=='formref':
            yield value
        else:
            for v in value:
                yield from form_links(v)


class FormTargets(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = generate(ROOT)
        cls.by_address = {tuple(r[:3]):r[3:] for r in cls.rows}
        cls.catalogue = read('catalogue')['laws']
        cls.meta = read('reading')

    def test_printed_order_and_canonical_documents(self):
        order = {r[0]:i for i,r in enumerate(self.catalogue)}
        aliases = {key for group in read('groups') for key in group[1:]}
        positions = [(order[k],*address_order(s,line)) for k,s,line,*_ in self.rows]
        self.assertEqual(positions,sorted(positions))
        self.assertFalse({r[0] for r in self.rows}&(aliases | {'234_2012'}))
        self.assertEqual(len(self.by_address),len(self.rows))
        self.assertEqual(len(self.rows),1026)
        self.assertEqual(len({r[0] for r in self.rows}),109)
        self.assertEqual(len({r[3] for r in self.rows}),513)
        self.assertEqual(sum(r[-1] for r in self.rows),39)
        self.assertEqual(sum(bool(r[4]) for r in self.rows),894)

    def test_all_addresses_and_links_in_reader(self):
        by_key = defaultdict(list)
        for k,*rest in self.rows:
            by_key[k].append(rest)
        shards = defaultdict(list)
        for key,_,shard,*_ in self.catalogue:
            if key in by_key:
                shards[shard].append(key)
        kinds = Counter()
        linked = set()
        for shard,keys in shards.items():
            with gzip.open(ROOT/'public/laws'/f'reading-{shard}.json.gz','rb') as f:
                books = json.load(f)['laws']
            for k in keys:
                book = books[k]
                for site,line,code,name,gone in by_key[k]:
                    with self.subTest(law=k,site=site,line=line):
                        body = book[site][1]
                        self.assertIsInstance(body,list)
                        self.assertTrue(body)
                        if isinstance(line,str):
                            block,row,cell = map(int,line.split('.'))
                            form = body[block-1][2]['rows'][row-1]
                            self.assertEqual(plain(form[0][4]),'Form '+code)
                            self.assertEqual(plain(figure(form[cell-1][4])[1]),name)
                            self.assertFalse(gone)
                            kinds['cell'] += 1
                            continue
                        if line:
                            context = role(body[line-1])
                            title = plain(body[line-1][2])
                            if k in {'305_2016','309_2016','72_2019'}:
                                title = figure(body[line-1][2])[3].removeprefix('View ')
                            elif k=='397_2008':
                                self.assertEqual(title,name)
                                self.assertTrue(figure(body[line-1][2])[2].endswith('_Form_'+code))
                                title = 'Form '+code
                            if k=='451_87':
                                self.assertEqual(title,'Expropriation Act')
                                title = plain(body[line][2])
                        elif site.endswith(':'):
                            context = 'standalone'
                            title = self.meta['supplements'][k][site][0]
                        else:
                            context = 'numbered'
                            prefix = site.split(':')[0]
                            title = self.meta['schedules'][k][prefix]
                            order = self.meta['parts'].get(k,{}).get('order',book)
                            start = next(s for s in order if s.startswith(prefix+':'))
                            self.assertEqual(site,prefix+':preface')
                            self.assertEqual(self.meta['supplements'][k][site][1:],[start])
                            self.assertTrue(self.meta['supplements'][k][site][0].startswith(title+' · '))
                        kinds[context] += 1
                        if code=='90-107':
                            self.assertEqual((k,title,gone),('168_2009','Forms 90 to 107',True))
                        else:
                            self.assertRegex(title,re.compile(r'^form '+re.escape(code)+r'(?:$| )',re.I))
                        index = line or 0
                        first = plain(body[index][2]) if index<len(body) else ''
                        self.assertEqual(gone,' Repealed.' in title if k=='348_2012' else bool(re.match(r'^\[?Repealed\b',first,re.I)))
                        self.assertFalse(gone and name)
                for site,entry in book.items():
                    if not site.endswith(':') and site != 'sch1:forms':
                        continue
                    for link in form_links(entry[1]):
                        label = plain(link[1])
                        if k=='168_2009' and label=='Forms 90 to 107 — Repealed.':
                            label = 'Form 90-107'
                        if not label.upper().startswith('FORM '):
                            continue
                        addr = k,link[3] if len(link)>3 else site,link[2]+1
                        self.assertEqual(self.by_address[addr][0],label.split()[1])
                        linked.add(addr)
        self.assertEqual(kinds,{**dict(formtitle=739,centertext=42,standalone=187,numbered=13,
                                       lefttext=27,cell=6),'':12})
        self.assertEqual(len(linked),400)

    def test_repeated_identifiers_and_different_versions(self):
        def hits(law,code):
            return [(s,n,title,gone)for k,s,n,c,title,gone in self.rows if (k,c)==(law,code)]
        self.assertEqual(hits('169_2009','F102'),[('sch1:',1948,'Statement of Information for Corollary Relief Proceedings',False)])
        self.assertEqual(hits('1_98','5'),[('sch1:forms',48,'Claim of Lien',False)])
        self.assertEqual(hits('1_98','6'),[('sch1:forms',65,'Notice to Commence an Action',False)])
        self.assertEqual(hits('168_2009','P20.1')[0][:2],('sch2:',833))
        self.assertEqual(hits('120_2020','1')[0][:2],('sch3:',1))
        self.assertEqual(hits('120_2022','1')[0][:2],('sch4:',3))
        self.assertEqual(hits('110_2004','51-102F6'),[('sch6:',None,'',True),('sch7:',None,'Statement of Executive Compensation',False)])
        self.assertEqual([r[2].split(' · ')[0] for r in hits('327_2008','52-109F1')],
                         ['Certification of Annual Filings Full Certificate','IPO/RTO','AIF'])
        self.assertEqual(hits('1_2000','81-101F1')[0][:3],
                         ('sch2:preface',None,'Contents of Simplified Prospectus'))
        self.assertEqual([r[0] for r in hits('96078','C')],['sch1:','sch3:'])
        self.assertEqual(len(hits('13_2000','1')),1)
        self.assertEqual(hits('100_2005','1')[0][2],'REQUEST TO TRANSFER PROCEEDINGS TO THE SUPREME COURT')
        self.assertEqual(hits('533_95','11')[0][2:],('',False))
        self.assertFalse(hits('533_95','12'))
        self.assertFalse(hits('422_90','I.1'))
        self.assertEqual(hits('52_2009','4'),[('sch1:','35.3.2','Warrant to Search',False)])
        self.assertTrue(hits('348_2012','P5')[0][3])
        self.assertEqual(hits('140_2026','4000924')[0][1],5)
        self.assertEqual(hits('309_2016','2'),[('sch1:',3,'',False)])
        self.assertEqual(len(hits('07039','C')),10)

    def test_only_precise_heading_targets(self):
        rows = [[0,'',t,r] for r,t in [
            ('centertext','Form 1'), ('lefttext','Form 2'), ('formtitle','Forms 3 and 4'),
            ('formtitle','Form 5 page 1'), ('formtitle','Form 6 (example)'),
            ('formtitle','Form OF'), ('formtitle','Form 7'), ('centertext','[Repealed.]'),
            ('formtitle','Form 8'), ('centertext','Forms 9 and 10'),
        ]]
        book = {'sch1:':['Forms',rows]}
        self.assertEqual(targets('demo',book,self.meta),[
            ['demo','sch1:',7,'7','',True], ['demo','sch1:',9,'8','',False],
        ])


if __name__=='__main__':
    unittest.main()
