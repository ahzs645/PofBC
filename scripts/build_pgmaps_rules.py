#!/usr/bin/env python3
"""Join the current PGMaps base rule packs to exact numbered sites in the BC reader.

Inputs: pinned PGMaps checkout (packages/legal-rules and HEAD:LICENSE),
PofBC reader checkout with generated data, and destination directory.
Example: python3 build_pgmaps_rules.py ../PGMaps ../PofBC ./review

The JSON contains only titles, identifiers, line locations and primary source
section labels. Keep the original PGMaps MIT notice with it. The CSV adds the
published provision locator and evidence. The rule bodies remain upstream.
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
from urllib.parse import quote

REV = '85f307e44c338023c5e066df27dc37e265f2d430'
LEAN = 'a3bcc77274fa9a2ba467c3ccd3bd30bd7f284c36'
LICENCE = '1c8142dc4f28412e810296589f031af915f994f1'
BASE = f'https://github.com/ahzs645/PGMaps/blob/{REV}/packages/legal-rules/'
RANGES = {'15–17':['15','16','17'], '32–35':['32','33','34','35'], '20.21–20.22':['20.21','20.22']}

def check(condition, msg):
    if not condition:
        raise ValueError(msg)

def sections(provision):
    """Primary document only. Do not carry over FPPR or FRPA cross-references.

    The three bare ranges are individually reviewed. Parentheses refer to
    subdivisions, so e.g. '66(1), (3)–(4)' only cites body:66 here.
    """
    primary = provision.split(' with ', 1)[0].rstrip(',')
    if primary in RANGES:
        return ['body:'+number for number in RANGES[primary]]
    rows = []
    for term in re.split(r',\s*| and ', primary):
        if term.startswith('(') or term=='net area to be reforested (f)':
            continue
        m = re.fullmatch(r'(\d+(?:\.\d+)?)(?:\([^()]*\)|–\([^()]*\))*(?: "[^"]+")?',term)
        check(m is not None, f'Unreviewed provision {provision!r} at {term!r}')
        site = 'body:' + m[1]
        if site not in rows: rows.append(site)
    check(bool(rows),f'No numbered sections in {provision!r}')
    return rows

def blob_id(data):
    return sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()

def output(path, data, verify):
    data = data.encode('utf-8')
    if verify:
        check(path.read_bytes() == data, f'Stale output at {path}')
    else:
        path.parent.mkdir(exist_ok=True,parents=True)
        path.write_bytes(data)

def build(pg, reader, dest, verify=False, csv_report=True):
    def git(*args):
        return subprocess.check_output(['git','-C',str(pg),*args],text=True).strip()
    check(git('rev-parse','HEAD')==REV,'Use pinned PGMaps '+REV)
    check(git('rev-parse','HEAD:LICENSE')==LICENCE,'Review upstream licence')
    public=reader/'public/laws'
    check(blob_id((public/'pgmaps-licence.txt').read_bytes())==LICENCE,'Retain PGMaps MIT licence')
    root=pg/'packages/legal-rules'
    blobs={}
    for line in git('ls-tree','-r','HEAD','--','packages/legal-rules').splitlines():
        meta,name=line.split('\t',1)
        blobs[name.removeprefix('packages/legal-rules/')]=meta.split()[-1]

    def checked(path):
        data=(root/path).read_bytes()
        check(blob_id(data)==blobs[path], f'Local edit to PGMaps {path}')
        return data.decode()

    index=json.loads((reader/'src/laws/catalogue.generated.json').read_bytes())
    check(index['lean']==LEAN and index['maps']==REV, 'Review source versions')
    catalogue={s['id']:s for s in json.loads(checked('catalogue/sources.json'))['sources']}
    lookup={}
    for key,title,shard,number,count,pg_text in index['laws']:
        if not pg_text: continue
        law=json.loads((public/(shard+'.json')).read_bytes())['laws'][key]
        source=law['pg']['id']
        doc=catalogue[source]
        check(doc['title'].startswith(title+',') and doc['civix']['documentId']==law['pg']['doc'],key)
        check(source not in lookup, 'Nonunique document '+source)
        lookup[source]=(key,law)
    check(len(lookup)==25, 'Review the PGMaps catalogue')
    all_rules=defaultdict(list)
    report=[]
    rule_paths=set()
    insts=sorted(k for k in blobs if re.fullmatch(r'instruments/[^/]+\.json',k))
    check(len(insts)==16, 'Review base instruments')
    for ipath in insts:
        inst=json.loads(checked(ipath))
        packpath=ipath.replace('instruments/','packs/')
        pack=json.loads(checked(packpath))
        for prop in ('id','version','title'):
            check(inst[prop]==pack[prop],ipath)
        sources={}
        for path in inst['sourceFiles']:
            item=json.loads(checked(path))
            citation=item['citation']
            source=item['catalogue']
            check(citation['url']==catalogue[source]['url'],path)
            check(citation['id'] not in sources,'Duplicate source id in '+ipath)
            sources[citation['id']]=(source,citation,path)
        check([x[1] for x in sources.values()]==pack['sources'], 'Pack source mismatch '+ipath)
        merged=[]
        for path in inst['ruleFiles']:
            check(path not in rule_paths,'Duplicated rule file '+path)
            rule_paths.add(path)
            text=checked(path)
            for rule in json.loads(text):
                merged.append(rule)
                rid=rule['id']
                label=rule.get('title') or rid
                id_line=re.compile(r'^\s*"id"\s*:\s*'+re.escape(json.dumps(rid))+r'\s*,?\s*$')
                matches=[i for i,line in enumerate(text.splitlines(),start=1) if id_line.fullmatch(line)]
                check(len(matches)==1,f'Rule id line not unique {path} {rid} {matches}')
                line=matches[0]
                source,citation,src_path=sources[rule['source']]
                doc=catalogue[source]
                key=''
                sites=[]
                if source in lookup:
                    key,law=lookup[source]
                    sites=sections(rule['provision'])
                    names=Counter(v[0] for v in law['sections'])
                    for site in sites:
                        check(names[site]==1 and site in law['titles'],f'{path} {rid} ambiguous site {key} {site}')
                    all_rules[key].append(dict(path=path,line=line,id=rid,title=label,sites=sites))
                else:
                    check(doc['kind'] in ('provincial_order','regional_order'),'Unexpected source '+source)
                report.append(dict(pack=inst['id'],version=inst['version'],rule_id=rid,title=label,
                                   source_id=source,source_kind=doc['kind'],cited_provisions=rule['provision'],
                                   lean_key=key,primary_sites=' | '.join(sites),
                                   reader_links=' | '.join('?view=laws&law='+key+'&section='+quote(s) for s in sites),
                                   cross_source_clause='yes' if ' with ' in rule['provision'] else '',
                                   rule_url=BASE+path+'#L'+str(line),pack_url=BASE+packpath,
                                   citation_url=BASE+src_path,publisher_url=doc['url'],
                                   scope='Primary named sections only' if key else 'Order outside the Lean statute and regulation index'))
        check(merged==pack['rules'],'Source rules differ from built pack '+packpath)
    rows=[r for rs in all_rules.values() for r in rs]
    check(len(rule_paths)==18 and len(report)==189 and len(rows)==140 and len(all_rules)==15, 'Review rule inventory')
    check(len({(r['path'],r['line']) for r in rows})==len(rows),'Duplicate rule locations')
    output(dest/'pgmaps-rules.json',json.dumps(dict(sorted(all_rules.items())),ensure_ascii=False,separators=(',',':'))+'\n',verify)
    if csv_report:
        f=io.StringIO(newline='')
        w=csv.DictWriter(f,fieldnames=report[0])
        w.writeheader()
        w.writerows(report)
        output(dest/'pgmaps-rules.csv',f.getvalue(),verify)
    print(f'{len(insts)} base packs, {len(report)} rules, {len(rows)} statute or regulation rules, '
          f'{sum(len(r["sites"]) for r in rows)} primary rule-section links, '
          f'{len({(k,s) for k,rs in all_rules.items() for r in rs for s in r["sites"]})} distinct document sections.')

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    for name in ('pg','reader','dest'): p.add_argument(name,type=Path)
    p.add_argument('--check',action='store_true')
    p.add_argument('--json-only',action='store_true')
    args=p.parse_args()
    build(args.pg,args.reader,args.dest,args.check,not args.json_only)
