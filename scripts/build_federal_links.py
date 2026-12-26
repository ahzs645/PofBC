#!/usr/bin/env python3
"""Cross-check BC Lean's external URL rows against the bilingual federal index.

Usage: python3 build_federal_links.py BC_REPO FEDERAL_REPO JUSTICE_REPO READER OUTPUT
All inputs are local. The Justice Canada checkout may be a tree-only bare
repository if it contains the pinned commit. No URLs are fetched here.
Retain both Lean licences and the source notices with the derived data.
"""
import argparse
from collections import Counter, defaultdict
import csv
from hashlib import sha1
import io
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import quote, urlsplit

BC = 'a3bcc77274fa9a2ba467c3ccd3bd30bd7f284c36'
CA = 'cf2b4ce251fa9190bb8df7034e15755ec8bf11ff'
XML = '855cdfc65207a6906c414e09a77d7f93267c5356'
PUB = 'https://github.com/justicecanada/laws-lois-xml/blob/' + XML + '/'
BC_GIT = 'https://github.com/richardsondx/lean-british-columbia-law/blob/' + BC + '/'
CA_GIT = 'https://github.com/richardsondx/lean-canadian-law/blob/' + CA + '/'
HOSTS = {'laws-lois.justice.gc.ca','laws.justice.gc.ca','www.laws-lois.justice.gc.ca','lois-laws.justice.gc.ca'}
PATH = re.compile(r'/eng/acts/([A-Za-z0-9.\-]+)(?:/|/(?:index|FullText|page-1)\.html)?')
S = r'"(?:\\.|[^"\\])*"'
DEF = re.compile(rf'^def (instr_\d+) : Instr := \{{ chapter := ({S}), title := ({S}),')
PROOF = re.compile(r'^theorem instr_(\d+)_external : externalFaults chapters instr_\1 = \[(.*)\] := by decide$')
PAIR = re.compile(rf'\(({S}), ({S})\)')

def check(cond, message):
    if not cond: raise ValueError(message)

def git(repo,*args):
    return subprocess.check_output(['git','-C',str(repo),*args],text=True).strip()

def tree(repo,rev,*paths):
    entries = {}
    for line in git(repo,'ls-tree','-r',rev,'--',*paths).splitlines():
        meta,name = line.split('\t',1)
        entries[name] = meta.split()[-1]
    return entries

def blob(text):
    return sha1(b'blob '+str(len(text)).encode()+b'\0'+text).hexdigest()

def pinned(repo,entries,filename):
    data=(repo/filename).read_bytes()
    check(blob(data)==entries[filename],f'Unexpected local change in {filename}')
    return data.decode()

def save(path, data, verify):
    if isinstance(data, str): data=data.encode('utf-8')
    if verify: check(path.read_bytes()==data,'Stale file '+str(path))
    else:
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_bytes(data)

def to_csv(rows):
    buf=io.StringIO(newline='')
    w=csv.DictWriter(buf,fieldnames=rows[0].keys())
    w.writeheader()
    w.writerows(rows)
    return buf.getvalue()

def federal_index(repo, justice):
    entries=tree(repo,CA,'Gen','CaLaw/Index.lean','docs/source-commit.txt','LICENSE')
    check(pinned(repo,entries,'docs/source-commit.txt').strip()==XML,'Untested Justice snapshot')
    official=tree(justice,XML,'eng/acts','fra/lois')
    index=pinned(repo,entries,'CaLaw/Index.lean')
    chapters=defaultdict(dict)
    for lang,folder in [('en','eng/acts/'),('fr','fra/lois/')]:
        names=[k for k in entries if k.startswith('Gen/'+lang+'-acts-') and k.endswith('.lean')]
        keys=set()
        for name in names:
            for number,line in enumerate(pinned(repo,entries,name).splitlines(),start=1):
                m=DEF.match(line)
                if not m: continue
                doc,title=json.loads(m[2]),json.loads(m[3])
                check(doc not in keys,f'{lang} ambiguous {doc}')
                keys.add(doc)
                chapters[doc][lang]=[title,name+'#L'+str(number)]
        numbered=[]
        for m in re.finditer(r'def chapters'+lang.upper()+r'Part\d+ : List String :=\n\s+(\[.*\])',index):
            numbered.extend(json.loads(m[1]))
        check(len(keys)==973 and keys.issubset(numbered), 'Federal Act keys and Lean index disagree')
        xml_keys={k[len(folder):-4] for k in official if k.startswith(folder) and k.endswith('.xml')}
        check(xml_keys==keys,'Justice and Lean Act keys disagree '+lang)
    check(len(chapters)==973 and all(len(v)==2 for v in chapters.values()),'Bilingual pairing')
    check(len(set(d.lower() for d in chapters))==len(chapters),'Ambiguous case normalization')
    return chapters,official,pinned(repo,entries,'LICENSE')

def read_bc(bc,reader):
    entries=tree(bc,BC,'Gen','results/faults-external.csv')
    catalogue=json.loads((reader/'src/laws/catalogue.generated.json').read_bytes())
    check(catalogue['lean']==BC,'Unexpected BC reader revision')
    instruments={num:(key,title,shard) for key,title,shard,num,_,_ in catalogue['laws']}
    rows=[]
    seen=set()
    proof_counts=Counter()
    for path in sorted(p for p in entries if p.startswith('Gen/') and p.endswith('.lean')):
        shard=Path(path).stem
        data=json.loads((reader/'public/laws'/(shard+'.json')).read_bytes())['laws']
        for no,line in enumerate(pinned(bc,entries,path).splitlines(),start=1):
            m=PROOF.match(line)
            if not m: continue
            key,title,expected=instruments[int(m[1])]
            check(shard==expected and key not in seen, 'Duplicate or misfiled '+key)
            seen.add(key)
            proof=BC_GIT+path+'#L'+str(no)
            raw=[(json.loads(a),json.loads(b)) for a,b in PAIR.findall(m[2])]
            law=data[key]
            check(law['proofs'][1]==no and len(raw)==law['gaps'][1], 'BC reader discrepancy '+key)
            sites=Counter(s[0] for s in law['sections'])
            for site,target in raw:
                where='front matter' if site.endswith('frontmatter') else 'section' if sites[site]==1 else 'repeated label' if sites[site]>1 else 'unmatched'
                check(where!='unmatched',f'Source origin not supported {key} {site}')
                rows.append(dict(bc_key=key,bc_title=title,site=site,origin=where,target=target,bc_lean_url=proof))
                proof_counts[(shard.split('-')[0],key,site,target)]+=1
    reference=csv.reader(io.StringIO(pinned(bc,entries,'results/faults-external.csv')))
    check(next(reference)==['group','chapter','site','target'],'Unexpected CSV headers')
    check(Counter(map(tuple,reference))==proof_counts and len(seen)==3463 and len(rows)==2258,'BC source reconciliation')
    return rows

def classify(u, keys):
    # Never turn a title or free text into a chapter. Restrict the application
    # to intact URLs on the four Justice domains present in the BC evidence.
    p=urlsplit(u)
    if not p.scheme: return 'non_url','',''
    if p.netloc in HOSTS:
        if p.path.lower().startswith('/eng/const/'): return 'constitution_page','',''
        if p.scheme in ('http','https') and not p.query and not p.fragment:
            m=PATH.fullmatch(p.path)
            if m and m[1].lower() in keys:
                return 'act_chapter',keys[m[1].lower()],'https://'+p.netloc+p.path
    if p.netloc in ('www.legisquebec.gouv.qc.ca','www.ontario.ca'):
        return 'provincial_url','',''
    # Cited anomalies stay out of the application, even where an apparent
    # chapter spelling remains visible. Never follow these raw URLs.
    if p.netloc in HOSTS or u.startswith('http://http://laws-lois.justice.gc.ca/'):
        return 'irregular_act_url','',''
    raise ValueError('Review new source type '+u)

def build(bc,ca,justice,reader,out,verify=False,json_only=False):
    check(git(bc,'rev-parse','HEAD')==BC and git(ca,'rev-parse','HEAD')==CA,'Use the pinned repositories')
    chapters,official,license_text=federal_index(ca,justice)
    keys={d.lower():d for d in chapters}
    rows=read_bc(bc,reader)
    counts=Counter()
    edges=Counter()
    source_urls=defaultdict(Counter)
    for row in rows:
        result,doc,url=classify(row['target'],keys)
        counts[result]+=1
        row['result']=result
        row['federal_chapter']=doc
        if doc:
            edges[(row['bc_key'],row['site'],doc)]+=1
            source_urls[doc][url]+=1
        row['en_title']=chapters[doc]['en'][0] if doc else ''
        row['en_lean_url']=CA_GIT+chapters[doc]['en'][1] if doc else ''
        row['fr_lean_url']=CA_GIT+chapters[doc]['fr'][1] if doc else ''
    expected={'act_chapter':2152,'irregular_act_url':22,'constitution_page':75,'provincial_url':5,'non_url':4}
    check(counts==expected, f'Review URL classes {counts}')
    records=[]
    acts={}
    bc_refs=defaultdict(list)
    for (key,site,doc),n in edges.items():
        bc_refs[key].append([site,doc,n])
    for doc in sorted(source_urls):
        urls=source_urls[doc]
        # Choose a cited path. Most frequent HTTPS-normalized URL wins,
        # with a deterministic lexical tie break. Do not invent endpoints.
        url=min(urls,key=lambda s:(-urls[s],s))
        target=chapters[doc]
        eng,fra='eng/acts/'+doc+'.xml','fra/lois/'+doc+'.xml'
        acts[doc]=dict(**target,url=url)
        records.append(dict(federal_chapter=doc,english_title=target['en'][0],french_title=target['fr'][0],
                            bc_occurrences=sum(urls.values()),bc_sites=sum(d==doc for _,_,d in edges),
                            bc_distinct_instruments=len({k for k,_,d in edges if d==doc}),
                            english_lean=CA_GIT+target['en'][1],french_lean=CA_GIT+target['fr'][1],
                            observed_url_https=url,xml_en=PUB+eng,xml_fr=PUB+fra,
                            en_blob_id=official[eng],fr_blob_id=official[fra]))
    check((len(acts),len(edges),len(bc_refs))==(163,1504,421),'Review linked documents')
    payload=dict(commit=CA,justice=XML,acts=acts,bc=dict(sorted(bc_refs.items())))
    save(out/'federal.json', json.dumps(payload,ensure_ascii=False,separators=(',',':'))+'\n',verify)
    save((reader/'public/laws' if json_only else out)/'federal-licence.txt',license_text,verify)
    if not json_only:
        save(out/'federal-documents.csv',to_csv(records),verify)
        save(out/'external-references.csv',to_csv(rows),verify)
    print('URL audit',dict(counts))
    print(len(acts),'bilingual federal Acts,',len(edges),'distinct origin and chapter combinations,',len(bc_refs),'BC instruments')
    print('Accepted origin labels',Counter(r['origin'] for r in rows if r['result']=='act_chapter'))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    for name in ('bc','ca','justice','reader','out'):p.add_argument(name,type=Path)
    p.add_argument('--check',action='store_true')
    p.add_argument('--json-only',action='store_true')
    args=p.parse_args()
    build(args.bc,args.ca,args.justice,args.reader,args.out,args.check,args.json_only)
