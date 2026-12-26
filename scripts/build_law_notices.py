"""Build the BC status notices from raw publisher XML and the reviewed Act tables.

The absence of numbered sections says nothing about whether legislation applies.
Keep the literal status, filing date, change date, source text, and any change
links distinct. Do not manufacture a successor from a repealing instrument.
"""
from argparse import ArgumentParser
from collections import Counter
import csv
from datetime import date
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

from build_law_text import ACT, REG, BASE, BC, XML_NOTICE, index_text, name, plain, write_table

def load(folder, item):
    with (folder/(item+'.csv')).open(encoding='utf-8-sig',newline='') as fp:
        result = list(csv.DictReader(fp))
    for row in result:
        for value in row.values():
            if value.startswith('http'):
                url = urlsplit(value)
                if url.scheme != 'https' or url.netloc not in {
                    'www.bclaws.gov.bc.ca','github.com','laws-lois.justice.gc.ca'
                }:
                    raise ValueError('Review source domain: ' + value)
    return result

def one(folder, item, total):
    rows = load(folder,item)
    mapped = {r['chapter']:r for r in rows}
    if len(mapped)!=len(rows) or len(mapped)!=total:
        raise ValueError(f'Review {item} rows')
    return mapped

def read_note(xml, key, title, document, act):
    raw = xml.read_bytes()
    if XML_NOTICE.encode() not in raw[:1024]:
        raise ValueError(f'{xml}: check the original licence notice')
    e = ET.fromstring(raw)
    if e.tag not in {ACT+'act', REG+'regulation'}:
        raise ValueError(e.tag)
    is_act = e.tag == ACT+'act'
    fields = {name(n):n for n in e}
    if index_text(fields['title'])!=title or is_act != bool(act):
        raise ValueError(f'Review instrument {key}')
    digest = sha256(raw).hexdigest()
    status = e.get('status','')
    if is_act:
        if (act['document_id'],act['xml_sha256'],act['status']) != (document,digest,status):
            raise ValueError(f'{key}: notice or Act record changed')
        category = act['category']
        text = act['notice']
    elif 'defunct' in fields:
        category = status or 'Publisher notice'
        text = plain(fields['defunct'])
    else:
        if 'content' not in fields or status:
            raise ValueError(f'{key}: unclassified regulation record')
        category = 'Outside the outline'
        text = ''
    pit = index_text(fields.get('regpitid'))
    if pit and not re.fullmatch(r'[a-zA-Z0-9_-]+',pit):
        raise ValueError(pit)
    effective = fields['defunct'].get('effective','') if 'defunct' in fields else ''
    if effective:
        date.fromisoformat(effective)
    return dict(chapter=key, kind='Act' if is_act else 'Regulation', title=title,
        document_id=document, category=category, raw_status=status, publisher_note=text,
        change_attribute=effective, pit=pit, history_url=BC+pit if pit else '',
        regnum=plain(fields.get('regnum')), oic=plain(fields.get('oic')),
        deposited=plain(fields.get('deposited')), filed=plain(fields.get('filed')),
        effective=plain(fields.get('effective')), source=BC+document, xml=BC+document+'/xml',
        xml_bytes=len(raw), sha256=digest)

def crosslinks(folder, notices, docs, titles):
    """Keep printed regulation numbers separate from any indexed targets."""
    by_key = {}
    def add(item, group, keys):
        key = item['chapter']
        if key not in notices or item['source_url'] != BC+docs[key][0]:
            raise ValueError(f'{key}: source changed')
        if item.get('target') and item['target'] not in titles:
            raise ValueError(f'{key}: unexpected target')
        row = {k:item[k] for k in keys.split() if item.get(k)}
        by_key.setdefault(key,{}).setdefault(group,[]).append(row)
    refs = load(folder,'references')
    extra = load(folder,'act-gazette')
    if (len(refs),len(extra)) != (794,225):
        raise ValueError('Check Gazette citations')
    numbers = {}
    for item in refs+extra:
        ident = item['chapter'], item['printed_reference']
        if ident in numbers or bool(item['target']) != (item['disposition']=='One indexed record'):
            raise ValueError(ident)
        numbers[ident] = item
        add(item, 'numbers', 'printed_reference disposition target gazette_url bulletin_url order_url table_url note occurrences')
    for item in load(folder,'connections'):
        key = item['chapter']
        target = item['target']
        if item['target_title']!=titles[target] or item['target_url']!=BC+docs[target][0]:
            raise ValueError(f'Check the destination of {key}')
        if item['kind']=='cited-regulation':
            ref = numbers[(key,item['printed_reference'])]
            if ref['target'] != target or ref['gazette_url']!=item['gazette_url']:
                raise ValueError(f'{key}: inconsistent cross-reference')
        else:
            add(item, 'acts', 'target kind printed_reference note review_url')
    for item in load(folder,'statutes'):
        if item['chapter'] not in by_key or not by_key[item['chapter']].get('acts'):
            add(item,'chapters','printed_reference cited_title review_url note')
    for item in load(folder,'other-documents'):
        add(item,'additional','kind printed_section review_url evidence')
    for item in load(folder,'date-conflicts'):
        if notices[item['chapter']][2] != item['xml_effective']:
            raise ValueError(f"Check conflicting date for {item['chapter']}")
        add(item,'dates','printed_date xml_effective review_date review_basis review_url note')
    return by_key

def gaming(folder, docs, titles):
    """Match all seven reviewed clauses of this particular commencement order."""
    rows = load(folder,'gaming-order')
    common = ['printed_reference','effective_date','gazette_url']
    if (len(rows) != 7 or len({item['target'] for item in rows}) != 7 or
        len({tuple(item[k] for k in common) for item in rows}) != 1 or
        rows[0]['printed_reference'] != '208/2025'):
        raise ValueError('Check the Gazette order')
    result = {k:rows[0][k] for k in common}
    date.fromisoformat(result['effective_date'])
    clauses = []
    for letter, row in zip('abcdefg', rows):
        key = row['target']
        if (titles[key]!=row['target_title'] or row['target_url']!=BC+docs[key][0] or
            row['clause']!='('+letter+')'):
            raise ValueError(f'Check the Gazette clause for {key}')
        clauses.append([row['clause'],row['kind'],key,row['target_citation']])
    return {**result, 'clauses':clauses}

def main():
    p = ArgumentParser(description=__doc__)
    p.add_argument('cache',type=Path)
    p.add_argument('act_history',type=Path)
    p.add_argument('reg_history',type=Path)
    p.add_argument('--project',type=Path,default=BASE)
    p.add_argument('--report',type=Path)
    p.add_argument('--check',action='store_true')
    a = p.parse_args()
    project = a.project/'src/laws'
    records = json.loads((project/'catalogue.generated.json').read_text())
    docs = json.loads((project/'filings.generated.json').read_text())
    titles = {r[0]:r[1] for r in records['laws']}
    acts = one(a.act_history,'notices',321)
    annual = one(a.act_history,'annual',319)
    federal = one(a.act_history,'federal',2)
    if set(annual) | set(federal) != set(acts):
        raise ValueError('Check federal and provincial history')
    rows, notices = [], {}
    for key,title,_,_,count,_ in records['laws']:
        if count:
            continue
        doc = docs[key][0]
        if not re.fullmatch('[a-zA-Z0-9_-]+',doc):
            raise ValueError(doc)
        row = read_note(a.cache/(doc+'.xml'),key,title,doc,acts.get(key))
        rows.append(row)
        action = annual.get(key, {})
        effective = action.get('effective_date') or row['change_attribute']
        if effective:
            date.fromisoformat(effective)
        notices[key] = [row['category'],row['publisher_note'],effective,row['pit']]
    if len(notices)!=1344:
        raise ValueError('The outline changed. Check coverage.')
    events = []
    for item in load(a.act_history,'connections'):
        key = item['chapter']
        if key not in notices:
            raise ValueError(key)
        target = item['target']
        if item['kind']=='federal':
            if federal[key]['federal_chapter'] != target:
                raise ValueError(target)
        elif titles[target]!=item['target_title'] or item['target_url'] != BC+docs[target][0]:
            raise ValueError(f'{key}: review the recorded change')
        events.append([key,target,item['kind'],item['note']])
    if len(events)!=198 or len({e[0] for e in events})!=197:
        raise ValueError('Check reviewed Act changes')
    history = {}
    for key, entry in annual.items():
        history[key] = {k:v for k,v in entry.items()
                        if v and k not in {'chapter','effective_date','authority_page'}}
        note = acts[key]['note']
        if note and not entry['notes']:
            history[key]['notes'] = note
    redirects = {k:{field:r[field] for field in
                 ['federal_chapter','english_title','french_title','justice','english_lean','french_lean']}
                 for k,r in federal.items()}
    payload = dict(notice=records['notice'],sourceNotice=XML_NOTICE,rows=notices,
                   links=events,chapters=history,federal=redirects,
                   gaming=gaming(a.reg_history,docs,titles),
                   sources=crosslinks(a.reg_history,notices,docs,titles))
    content = json.dumps(payload, ensure_ascii=False,separators=(',',':'))+'\n'
    path = project/'notices.generated.json'
    if a.check:
        if path.read_text()!=content:
            raise ValueError(f'Stale output {path}')
    else:
        path.write_text(content)
    if a.report:
        a.report.parent.mkdir(exist_ok=True,parents=True)
        write_table(a.report,rows)
    print(len(rows),'records,',len(events),'links,',sum(bool(r['pit']) for r in rows),
          'point-in-time IDs,',len(content),'characters')
    for kind in ['Act','Regulation']:
        print(kind,dict(Counter(r['category'] for r in rows if r['kind']==kind)))

if __name__=='__main__':
    main()
