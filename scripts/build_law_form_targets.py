"""Index precise printed form identifiers in the existing BC reading files.

Output fields: law key, site, one-based address or null, code, short name,
printed repeal. An address is the heading block or block.row.cell in a
table of attachments. Index entries never serve as destinations.
"""
from argparse import ArgumentParser
from collections import defaultdict
import gzip
import json
from pathlib import Path
import re
import sys

CODE = r'((?:[A-Z]|[A-Z0-9]*[0-9][A-Z0-9]*|BL-A)(?:[.-][A-Z0-9]+)*)'
TITLE = re.compile(r'(?:Form|FORM) '+CODE+r'(?: \((?:Rules?|RULE|Section|s\.|Appendix|Family Law Act Regulation,) .+\)| — (.+))?')
SCHEDULE = re.compile(r'Form '+CODE+r'(?: — (IPO/RTO|AIF)| · Division 43| \(repealed\))?')
INDEX = re.compile(r'(?:Form|FORM) '+CODE+r'(?: (?:— )?(.+))?')
REPEALED = re.compile(r'^\[?Repealed\b', re.I)
# These exact centered headings were checked independently. Other centered
# references include repeated page titles and examples inside treaty exhibits.
CENTER = {
    ('96102','sch1:'): {'I'}, ('96106','sch1:'): {'3'},
    ('96338','sch1:'): {str(n) for n in range(1,26)},
    ('334_79','sch2:'): {'E'}, ('464_81','sch4:'): {'2','3','4'},
    ('307_2021','sch1:'): {'1','2'}, ('90_97','sch1:'): {'1'},
}


def text(value):
    if isinstance(value, str):
        return value
    if isinstance(value, dict):
        return ' '.join(text(cell[4]) for row in value['headers']+value['rows'] for cell in row)
    return ''.join(t if isinstance(t,str) else text(t[1]) for t in value)


def plain(value):
    return ' '.join(text(value).split())


def role(row):
    return row[3] if len(row)>3 else ''


def references(key, entries):
    """The six checked indexes already identify their exact destination rows."""
    result = {}
    if key not in {'120_2022','120_2020','187_2024','168_2009','169_2009','451_87'}:
        return result
    for site, (_, rows, *_) in entries.items():
        if not isinstance(rows,list):
            continue
        for row in rows:
            value = row[2]
            lines = [(value,'')]
            if key=='451_87' and role(row)=='table':
                lines = [(cells[0][4],plain(cells[1][4])) for cells in value['rows'] if len(cells)==2]
            for parts, other in lines:
                if not isinstance(parts,list):
                    continue
                for token in parts:
                    if not isinstance(token,list) or token[0]!='formref':
                        continue
                    match = INDEX.fullmatch(plain(token[1]))
                    if not match:
                        continue
                    target = token[3] if len(token)>3 else site
                    address = (target,token[2])
                    pair = match[1], match[2] or other
                    if result.get(address,pair)!=pair or role(entries[target][1][token[2]])!='formtitle':
                        raise ValueError(f'{key} {address}: review form index')
                    result[address] = pair
    return result


# These court forms put the title after a file number and the names of parties.
MEDIATION = {'152_99','127_98','296_2007','4_2001'}
COURT_TITLES = ('NOTICE TO MEDIATE', 'STATEMENT OF FACTS AND ISSUES', 'MEDIATION FEE DECLARATION',
                'DECLARATION OF DEFAULT', 'ALLEGATION OF DEFAULT', 'CERTIFICATE OF COMPLETED MEDIATION',
                'CERTIFICATE OF CONCLUSION OF MEDIATION', 'RECOVERY OF COSTS CERTIFICATE')
# Names embedded in a grid or beyond party details. Require the literal
# title within this form before using it, including when split over two cells.
CHECKED = {
    **{k: COURT_TITLES for k in MEDIATION | {'52_2009'}},
    '96102': ('Assessment Roll',),
    '96106': ('WRIT OF ELECTION',),
    '291_96': ('A F F I D A V I T', 'APPLICATION FOR REGISTRATION OF PARENT'),
    '164_2006': ('NOTICE OF COMMENCEMENT OF PROCEEDINGS', 'Cancellation of notice of commencement of proceedings'),
    '391_2000': ('NOTICE OF RIGHT TO APPEAL',),
    '533_95': ('WARRANT', 'AFFIDAVIT'),
    '145_86': ('NOTICE OF APPEAL OR APPLICATION FOR LEAVE TO APPEAL', 'NOTICE OF ABANDONMENT OF APPEAL',
               'NOTICE OF APPLICATION FOR EXTENSION OF TIME TO APPEAL',
               'NOTICE OF APPLICATION FOR RELEASE FROM CUSTODY PENDING DETERMINATION OF APPEAL AND ORDER FOR RELEASE',
               'NOTICE TO RELEASE APPELLANT PENDING DETERMINATION OF APPEAL'),
    '63_88': ('APPLICATION FOR A CHANGE IN REQUIREMENTS OF THE HAZARDOUS WASTE REGULATION',),
    '85_97': ('Application for Entry', 'Application for Cancellation of an Entry'),
    '464_81': ('CERTIFICATE OF APPROVAL DAIRY FARM',),
    '230_2001': ('Issuer Event Report',),
    '196_97': ('Notice of order/commencement of proceeding that may affect real property or the whole or a portion of an interest in real property.',),
}
CONTINUED = {
    'REQUEST TO TRANSFER PROCEEDINGS TO THE': 'SUPREME COURT',
    'NOTICE TO REGISTRAR': 'PROOF OF SERVICE OF DEMAND UNDER THE COMMERCIAL LIENS ACT',
    'Matching Service Utility': 'Quarterly Operations Report of Institutional Trade Reporting and Matching',
    'Clearing Agency': 'Quarterly Operations Report of Institutional Trade Reporting and Matching',
}


def caption(key, rows):
    """Only use a short, standalone printed heading. Leave uncertain names empty."""
    if key in CHECKED:
        for row in rows[:10]:
            if role(row)=='formtitle':
                break
            value = plain(row[2])
            for title in CHECKED[key]:
                if value==title or (role(row)=='table' and ' '+title+' ' in ' '+value+' '):
                    return title.replace('A F F I D A V I T','AFFIDAVIT')
    for i,row in enumerate(rows[:7]):
        if role(row) not in {'formtitle','centertext','schedulesubtitle','space','editorialnote'}:
            break
        title = plain(row[2])
        if not title and not any(isinstance(t,list) and t[0]=='figure' for t in row[2]):
            continue
        if role(row)=='space' or title.startswith(('(', '[')) or re.match(r'Section [0-9]',title):
            continue
        if key=='1_98' and title=='Builders Lien Act':
            continue
        if title in {'Adult Guardianship Act','Health Care (Consent) and Care Facility (Admission) Act',
                     'PERSONAL PROPERTY SECURITY ACT'}:
            continue
        if re.match(r'(?i)forms? (?!of |for )',title) or title.endswith(':') or len(title)>170:
            break
        if not re.search(r'[a-zA-Z]{2}',title) or re.search(r'\.{2}|__|\[',title):
            break
        if title in CONTINUED:
            if i+1>=len(rows) or plain(rows[i+1][2])!=CONTINUED[title]:
                break
            title += ' '+CONTINUED[title]
        return title
    return ''


def figure(value):
    pictures = [t for t in value if isinstance(t, list) and t[0]=='figure']
    if len(pictures)!=1:
        raise ValueError('Expected one form attachment')
    return pictures[0]


def attached_forms(key, entries):
    """Checked attachments. Never infer form numbers from the file order."""
    site = 'sch1:'
    if site not in entries:
        return
    rows = entries[site][1]
    if key=='52_2009':
        table = rows[34][2]['rows']
        if len(table)!=6:
            raise ValueError('Check Public Health forms')
        for number,(code,title) in enumerate(table,1):
            label = plain(code[4])
            name = plain(figure(title[4])[1])
            if label!=f'Form {number+1}' or not name:
                raise ValueError(f'Check {key} form table row {number}')
            yield [key,site,f'35.{number}.2',label[5:],name,False]
    if key in {'348_2012','131_2026','140_2026'}:
        for i,row in enumerate(rows,1):
            if key=='348_2012' and i==5 and plain(row[2]).startswith('Form P5 Repealed.'):
                yield [key,site,i,'P5','',True]
                continue
            label = plain(figure(row[2])[1])
            match = INDEX.fullmatch(label)
            if not match or not match[2]:
                raise ValueError(f'Check {key} attachment {i}')
            yield [key,site,i,match[1],match[2],False]
    if key=='397_2008':
        # Numbers checked against the printed image descriptions. Forms
        # 1492 and 1499 use the same title but refer to different subsections.
        for i,code in zip([2,4,6,7,8,9,10],['1492','1499','1493','1494','1495','1488','1489']):
            _,name,url,*_ = figure(rows[i-1][2])
            if not url.endswith('_Form_'+code):
                raise ValueError(f'Check {key} attachment {i}')
            yield [key,site,i,code,plain(name),False]
    if key in {'305_2016','309_2016','72_2019'}:
        # Section 4 or the printed image labels establish the identity.
        # Only the first page of 309/2016 Form 2 is a destination.
        for i in ([2,3] if key=='309_2016' else [2,3,4]):
            label = figure(rows[i-1][2])[3]
            match = re.fullmatch(r'(?:View )?Form ([1-3])(?: · page 1)?',label)
            if not match or int(match[1])!=i-1:
                raise ValueError(f'Check {key} image {i}')
            yield [key,site,i,match[1],'',False]


def agreement_forms(key, entries):
    """Keep the document number with each land title form in an agreement."""
    addresses = {
        ('13002','sch36:'): [123,151,188,372],
        ('07039','sch33:'): [87,122,249,281,324,512,725,916,1106,1272,1302],
        ('07039','sch37:'): [14,165],
    }
    for (law,site),lines in addresses.items():
        if key!=law:
            continue
        rows = entries[site][1]
        doc = None
        for i in lines:
            label = plain(rows[i-1][2]).upper()
            if not re.fullmatch('FORM [ACE]',label) or plain(rows[i-2][2]).upper()!='LAND TITLE ACT':
                raise ValueError(f'Check {key} {site} form {i}')
            if label=='FORM E':
                if not doc or plain(rows[i][2])!='SCHEDULE':
                    raise ValueError(f'Check {key} {site} schedule {i}')
                name = f'Document {doc[1]} · Schedule'
            else:
                title = next(plain(r[2]) for r in rows[i-5:i-2] if plain(r[2]).startswith('Document '))
                doc = re.fullmatch(r'Document (\d+)(?:\.| –) (.+)',title)
                name = f'Document {doc[1]} · {doc[2]}'
            yield [key,site,i,label[5:],name,False]


def address_order(site,line):
    return int(site[3:].split(':')[0]),tuple(map(int,str(line or 0).split('.')))


def targets(key, sections, meta):
    entries = {s:v for s,v in sections.items()
               if re.fullmatch(r'sch\d+:',s) or (key in {'168_2009','1_98'} and s=='sch1:forms')}
    refs = references(key, entries)
    labels = meta['supplements'].get(key,{})
    found = []
    for site, (heading, rows, *_) in entries.items():
        if not isinstance(rows,list):
            continue
        schedule = SCHEDULE.fullmatch(labels.get(site,[''])[0])
        centers = set(CENTER.get((key,site),()))
        for i,row in enumerate(rows):
            kind = role(row)
            if kind!='formtitle' and not (kind=='centertext' and centers):
                continue
            title = plain(row[2])
            if key=='168_2009' and site=='sch1:forms' and title=='Forms 90 to 107' and kind=='formtitle':
                # The Civil Rules replace eighteen forms with one repeal notice.
                if not REPEALED.match(plain(rows[i+1][2])):
                    raise ValueError('Check Civil Forms 90 to 107')
                found.append([key,site,i+1,'90-107','',True])
                continue
            match = TITLE.fullmatch(title)
            ref = refs.pop((site,i),None)
            if kind=='centertext':
                if not match or match[1] not in centers or title.casefold()!=('Form '+match[1]).casefold():
                    continue
                centers.remove(match[1])
            if match:
                code, name = match[1], match[2] or ''
            elif key=='52_2009' and title=='Form 1 Public Health Inspections and Orders Regulation':
                code, name = '1', ''
            elif key=='451_87' and title=='Expropriation Act' and ref and plain(rows[i+1][2])=='Form '+ref[0]:
                code, name = ref
            else:
                continue
            if ref and code!=ref[0]:
                raise ValueError(f'{key} {site} line {i+1}: conflicting form labels')
            first = plain(rows[i+1][2]) if i+1<len(rows) else ''
            gone = bool(REPEALED.match(first))
            title = (ref[1] if ref else name) or caption(key,rows[i+1:i+11])
            found.append([key,site,i+1,code,'' if gone else title,gone])
        if centers:
            raise ValueError(f'{key} {site}: missing centered form titles')
        if schedule:
            # An untitled schedule in 13/2000 uses its sole printed form
            # as the navigation label. Its actual heading already has a line.
            if key=='13_2000' and site=='sch1:' and found and found[-1][1:4]==[site,1,'1']:
                continue
            gone = bool(REPEALED.match(plain(rows[0][2])))
            title = heading if heading!=labels[site][0] and not heading.startswith('Section ') else caption(key,rows)
            found.append([key,site,None,schedule[1],'' if gone else title,gone])
    if refs:
        raise ValueError(f'{key}: unmatched form references')
    # A numbered form can open with instructions or the declaration of
    # the certifying officer. Check the very next printed unit as well.
    order = meta['parts'].get(key,{}).get('order',sections)
    for context, label in meta['schedules'].get(key,{}).items():
        match = SCHEDULE.fullmatch(label)
        if not match:
            continue
        site = next(s for s in order if s.startswith(context+':'))
        if not isinstance(sections[site][1],list):
            raise ValueError(f'{key} {site}: no numbered text')
        intro = context+':preface'
        name = match[2] or ''
        if intro in labels:
            if (labels[intro][1:]!=[site] or not labels[intro][0].startswith(label+' · ')
                    or not isinstance(sections[intro][1],list) or not sections[intro][1]):
                raise ValueError(f'{key} {intro}: check opening of {label}')
            site = intro
            name = ' · '.join(filter(None,[name,sections[intro][0]]))
        found.append([key,site,None,match[1],name,False])
    found.extend(attached_forms(key,entries))
    found.extend(agreement_forms(key,entries))
    return sorted(found,key=lambda r:address_order(r[1],r[2]))


def generate(project):
    directory = project/'src/laws'
    load = lambda stem: json.loads((directory/(stem+'.generated.json')).read_text(encoding='utf8'))
    meta = load('reading')
    aliases = {k for group in load('groups') for k in group[1:]}
    catalogue = load('catalogue')['laws']
    shards = defaultdict(list)
    for key,_,shard,*rest in catalogue:
        if key not in aliases and key!='234_2012':
            shards[shard].append(key)
    by_key = {}
    for shard, keys in shards.items():
        with gzip.open(project/'public/laws'/f'reading-{shard}.json.gz','rb') as f:
            books = json.load(f)['laws']
        for key in keys:
            by_key[key] = targets(key,books.get(key,{}),meta)
    return [list(row) for row in dict.fromkeys(tuple(r) for key,*_ in catalogue for r in by_key.get(key,()))]


if __name__=='__main__':
    p = ArgumentParser(description=__doc__)
    p.add_argument('--project',type=Path,default=Path(__file__).resolve().parents[1])
    p.add_argument('--output',type=Path)
    p.add_argument('--check',action='store_true')
    args=p.parse_args()
    rows=generate(args.project)
    output=json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n'
    if args.check:
        if not args.output or args.output.read_text(encoding='utf8')!=output:
            raise SystemExit('Form lookup differs from the reading files')
    elif args.output:
        args.output.write_text(output,encoding='utf8')
    else:
        sys.stdout.write(output)
