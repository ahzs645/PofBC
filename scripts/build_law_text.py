"""Render sections of the BC Laws CiviX XML snapshot beside the numbered outline.

Read cached <publisher document id>.xml.gz files. Never executes or follows
markup. Only matching instrument titles and unique section coordinates can
receive passages. The captured order of schedules matters. Unfamiliar layout,
missing headings and other exceptions stay visible in the audit.
"""
from argparse import ArgumentParser
from collections import Counter, defaultdict
import csv
import gzip
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET

from build_law_attachments import check_source, interleave
from build_law_parts import split_sites
from build_law_schedules import SEPARATE, supplement

from build_law_markup import (
    ACT, B, BASE, BC, CONTENTS, INLINE, REG, SKIP, UNITS, XML_NOTICE,
    Layout, alias_table, blocks, index_text, name, plain, section_blocks, tagged,
)


def units(root):
    """Match the pinned source's schedule ordinals and section/rule contexts."""
    ordinal = 0
    def walk(node, ctx, schedule, path):
        nonlocal ordinal
        tag = node.tag
        if tag in SKIP:
            return
        if tag == B+'schedule':
            ordinal += 1
            ctx = 'sch' + str(ordinal)
            schedule = plain(node.find(B+'scheduletitle'))
            path = []
        if tag in {B+'part', B+'division'}:
            unit = name(node).title() + ' ' + index_text(node.find(B+'num'))
            caption = plain(node.find(B+'text'))
            path = [*path, unit.strip() + (' · '+caption if caption else '')]
        if tag in UNITS:
            yield ctx + ':' + index_text(node.find(B+'num')), node, schedule, path
        for child in node:
            yield from walk(child, ctx, schedule, path)
    for content in root.iter():
        if content.tag in CONTENTS:
            for child in content:
                yield from walk(child, 'body', '', [])

def reconcile(key, outline, source, root):
    """Add two independently numbered sections only after checking their
    neighbours, the complete remaining sequence and the document heading.
    Original positions and reference targets remain unchanged.
    """
    current = [row[0] for row in source]
    extra = {}
    if key == '307_2004' and 'body:3.5' not in outline:
        i = outline.index('body:4')
        if outline[i-1] != 'body:3.4' or current != outline[:i] + ['body:3.5'] + outline[i:]:
            raise ValueError('Check the numbering of Special Direction IC2')
        if plain(source[i][1].find(B+'marginalnote')) != 'Directions relating to the 2027 policy year':
            raise ValueError('Check section 3.5 of Special Direction IC2')
        extra['body:3.5'] = ('body:4', '')
    elif key == '1_2000' and 'sch2:10' not in outline:
        i = outline.index('sch2:11.1') - 1
        if (outline[i-1:i+1] != ['sch2:9.2', 'sch2:']
            or current != outline[:i] + ['sch2:10'] + outline[i+1:]
            or source[i][2] != 'Form 81-101F1'):
            raise ValueError('Check the numbering of Form 81-101F1')
        item = source[i][1]
        parent = next(node for node in root.iter(B+'schedule') if item in node)
        caption = parent[list(parent).index(item)-1]
        if caption.tag != B+'centertext' or plain(caption) != 'Item 10 — Dealer Compensation':
            raise ValueError('Check the heading of Form 81-101F1, item 10')
        extra['sch2:10'] = ('sch2:11.1', plain(caption))
    return extra

def examination_excerpt(root, source):
    """Form 59.1 quotes a subrule. Keep the form distinct from the rule itself."""
    excerpts = [unit for code, unit, _, _ in source if code == 'sch1:']
    rules = [unit for code, unit, _, _ in source if code == 'body:13-4' and unit.tag == B+'rule']
    if len(excerpts) != 1 or len(rules) != 1:
        raise ValueError('Check Form 59.1 and Rule 13-4')
    excerpt = excerpts[0]
    forms = [node for node in root.iter(B+'form') if excerpt in node]
    subrules = [node for node in rules[0].findall(B+'subrule') if plain(node.find(B+'num')) == '2']
    if (len(forms) != 1 or len(subrules) != 1 or len(forms[0]) < 3
            or plain(forms[0].find(B+'formtitle')) != 'Form 59.1 (Rule 13-4 (10) )'
            or forms[0][-1] is not excerpt or forms[0][-2].tag != B+'lefttext'
            or plain(forms[0][-2]) != 'Rule 13-4 (2) of the Supreme Court Civil Rules states:'
            or plain(excerpt.find(B+'marginalnote')) != 'Examination of judgment debtor'
            or plain(excerpt) != plain(subrules[0])):
        raise ValueError('Check the quotation of Rule 13-4 (2) in Form 59.1')
    return 'Form 59.1 · Rule 13-4 (2)'

def snapshot(data, raw, key, title, aliases):
    check_source(key, raw)
    root = ET.fromstring(raw)
    if XML_NOTICE.encode() not in raw[:1024]:
        raise ValueError(f'{key}: review the publisher notice before republishing')
    if root.tag not in {ACT+'act', REG+'regulation', ACT+'supplement'}:
        raise ValueError(f'{key}: unexpected root {root.tag}')
    if index_text(next((e for e in root if name(e)=='title'), None)) != title:
        raise ValueError(f'{key}: title mismatch')
    source = list(units(root))
    if key == 'r15001':
        blanks = [(i, node) for i, (site, node, _, _) in enumerate(source) if site == 'body:']
        if (len(blanks) != 1 or plain(blanks[0][1]) or
                [s[0] for s in source[blanks[0][0]-1:blanks[0][0]+2]] != ['body:570.1', 'body:', 'body:570.2']):
            raise ValueError('Recheck the empty marker after section 570.1 of the Local Government Act')
    form_label = examination_excerpt(root, source) if key == '168_2009' else None
    outline = [row[0] for row in data['sections']]
    current = [row[0] for row in source]
    same = outline == current
    extra = reconcile(key, outline, source, root)
    # A changed label in one schedule does not shift a different schedule
    # with the identical numbered sequence at the same ordinal.
    affected = set()
    if not same and not extra:
        for ctx in {s.partition(':')[0] for s in outline if s.startswith('sch')}:
            select = lambda labels: [ref for ref in labels if ref.startswith(ctx + ':')]
            if select(outline) != select(current):
                affected.add(ctx)
    publisher = {row[0]: row[1:] for row in source}
    counts = Counter(outline)
    seen = Counter(current)
    cites = defaultdict(set)
    for site, target in data['cites']:
        cites[site].add(target)
    items, links = {}, defaultdict(list)
    schedules, rules = {}, []
    for coord, section, schedule, _ in source:
        ctx = coord.partition(':')[0]
        if coord not in counts or ctx in affected:
            continue
        if schedule:
            schedules[ctx] = schedule
        elif key == '1347673393' and ctx == 'sch1':
            # The Muskwa-Kechika plan has one schedule and no printed ordinal.
            if len(root.findall('.//' + B+'schedule')) != 1:
                raise ValueError('Check the schedules in the Muskwa-Kechika plan')
            schedules[ctx] = 'Schedule'
        if section.tag == B+'rule' and coord not in rules:
            rules.append(coord)
    for site, n in (Counter(current) if extra else counts).items():
        label = site.split(':',1)[1]
        if n > 1 or seen[site] > 1:
            items[site] = ['', 'duplicate']
            continue
        if not label and not (form_label and site == 'sch1:'):
            # A single, unnumbered schedule can be the actual text. Do not
            # confuse an extract quoted inside a form with a whole section.
            caption = {('96165', 'sch1:'): 'Definitions', ('126_2025', 'sch2:'): 'Oath of office'}.get((key, site))
            section = publisher[site][0] if site in publisher else None
            if not caption or section is None or plain(section.find(B+'marginalnote')) != caption or not any(
                    node.findall(B+'section') == [section] for node in root.iter(B+'schedule')):
                items[site] = ['', 'number']
                continue
        if not seen[site] or site.partition(':')[0] in affected:
            items[site] = ['', 'changed']
            continue
        section, schedule, path = publisher[site]
        headings = section.findall(B+'marginalnote')
        rule_heading = None
        # A rule can put a caption immediately after the number, before
        # the numbered subrules. Keep it once, just like a marginal note.
        if not headings and section.tag == B+'rule' and len(section) > 2 and (
                section[0].tag == B+'num' and section[1].tag == B+'text' and
                section[2].tag in {B+'subrule',B+'lefttext',B+'centertext'} and section.find(B+'subrule') is not None):
            rule_heading = section[1]
            headings = [rule_heading]
        try:
            if len(headings) > 1 or len(section.findall(B+'num')) != 1:
                raise Layout('number')
            head = plain(headings[0]) if headings else extra.get(site, ('', ''))[1]
            if any(x.tag not in INLINE and tagged(x) is None for h in headings for x in h.iter() if x is not h):
                raise Layout('layout')
        except Layout as exc:
            items[site] = ['', str(exc)]
            continue
        try:
            text, linked = section_blocks(key, site, section, aliases, cites[site], rule_heading, root)
        except Layout as exc:
            text, linked = str(exc), []
        meta = path
        items[site] = [head, text]
        if meta:
            items[site].append(meta)
        links[site] = linked
    # A form, schedule or treaty may restart its numbering. Keep the original
    # address for older links, with a distinct address for each printed part.
    # Never copy references from a shared address onto a particular part.
    parts = split_sites(root, key, source, plain)
    if parts:
        positions, titles, paths = parts
        if form_label:
            positions['labels']['sch1:'] = form_label
        for code, (base, node, _, _) in zip(positions['order'], source, strict=True):
            if '~' not in code:
                if code in titles and not items[code][0]:
                    items[code][0] = titles[code]
                continue
            if items[base][1] != 'duplicate':
                raise ValueError(f'{key} {base} no longer repeated')
            try:
                passage, _ = blocks(node, aliases, set(), None, root)
            except Layout as exc:
                passage = str(exc)
            items[code] = [titles.get(code, ''), passage, paths.get(code, [])]
    positions = parts[0] if parts else None
    addresses = positions['order'] if positions else current
    locations = {row[1]: site for row, site in zip(source, addresses, strict=True)}
    return items, links, current, same, root.get('status',''), schedules, rules, extra, positions, root, locations


def add_supplements(key, canonical, root, locations, items, parts, citations, meta, report, inline_rows):
    order = list(parts['order'] if parts else items)
    existing = supplement(canonical, root, locations)
    additions = interleave(canonical, root, locations, existing)
    for site, label, heading, path, body, linked, edges, before, original, node in additions:
        if site in items:
            raise ValueError(f'{key}: duplicate position {site}')
        if before and before not in order:
            raise ValueError(f'{key}: missing next position {before}')
        props = [label, before] if before else [label]
        meta['supplements'].setdefault(key, {})[site] = props
        order.insert(order.index(before) if before else len(order), site)
        items[site] = [heading, body, path] if path else [heading, body]
        for target, already, count in edges:
            if ([original, target] in citations) != already:
                raise ValueError(f'{key} {original}: review references to {target}')
            meta['scheduleLinks'].append([key, site, target, original if already else None])
        for pos, target in enumerate(linked, 1):
            inline_rows.append(dict(chapter=key,site=site,occurrence=pos,target=target))
        report.append(dict(chapter=key, site=site, label=label, heading=heading, context=' / '.join(path),
                           before=before or '', element=node.get('id', ''),
                           state='text' if isinstance(body, list) else body,
                           blocks=len(body) if isinstance(body, list) else 0, linked_mentions=len(linked)))
    return order

def write_table(path, rows):
    if not rows:
        return
    with path.open('w', newline='', encoding='utf-8') as fp:
        out = csv.DictWriter(fp, fieldnames=rows[0].keys())
        out.writeheader()
        out.writerows(rows)

def save(path, obj, check):
    encoded = (json.dumps(obj, ensure_ascii=False, separators=(',',':'))+'\n').encode()
    if check:
        if gzip.decompress(path.read_bytes()) != encoded:
            raise ValueError(f'{path}: stale output')
        return path.stat().st_size
    stream = BytesIO()
    with gzip.GzipFile(fileobj=stream, mode='wb', compresslevel=8, mtime=0, filename='') as gz:
        gz.write(encoded)
    path.write_bytes(stream.getvalue())
    return len(stream.getvalue())

def main():
    p = ArgumentParser(description=__doc__)
    p.add_argument('cache', type=Path)
    p.add_argument('--notices', type=Path, help='Directory of uncompressed notices, defaults to cache/../notices')
    p.add_argument('--project', type=Path, default=BASE)
    p.add_argument('--reports', type=Path)
    p.add_argument('--check', action='store_true')
    p.add_argument('--sample', action='store_true', help='Analyse available XML. Does not write project data.')
    a = p.parse_args()
    if a.check and a.sample:
        p.error('A sample cannot verify the complete reader')
    d = a.project/'src/laws'
    public = a.project/'public/laws'
    catalogue = json.loads((d/'catalogue.generated.json').read_text())
    filings = json.loads((d/'filings.generated.json').read_text())
    groups = json.loads((d/'groups.generated.json').read_text())
    canonical = {other: main for main, *rest in groups for other in rest}
    aliases = alias_table(filings)
    shards = defaultdict(list)
    for key, title, shard, _, count, _ in catalogue['laws']:
        if count or key in SEPARATE:
            shards[shard].append((key,title))
    notices = a.notices or a.cache.parent/'notices'
    if not a.sample:
        for key in SEPARATE:
            if not (notices/(filings[key][0]+'.xml')).is_file():
                p.error(f'Provide the 12 schedule documents using --notices. Missing {key}')
    totals = Counter()
    docs, rows, inline_rows, pending = [], [], [], []
    part_rows, supplements = [], []
    meta = dict(notice=catalogue['notice'], sourceNotice=XML_NOTICE, status={}, schedules={}, rules={},
                inserts={}, parts={}, supplements={}, scheduleLinks=[])
    headings = []
    numbered = []
    sizes = {}
    for shard, records in sorted(shards.items()):
        outline = json.loads((public/(shard+'.json')).read_text())['laws']
        passages = {}
        for key,title in records:
            doc = filings[key][0]
            if not re.fullmatch('[a-zA-Z0-9_-]+',doc):
                raise ValueError(doc)
            path = notices/(doc+'.xml') if key in SEPARATE else a.cache/(doc+'.xml.gz')
            if a.sample and not path.exists():
                continue
            raw = path.read_bytes() if key in SEPARATE else gzip.decompress(path.read_bytes())
            counts = Counter(row[0] for row in outline[key]['sections'])
            items, links, current, same, status, schedules, rules, extra, parts, root, locations = snapshot(outline[key], raw, key, title, aliases)
            if parts:
                meta['parts'][key] = parts
            if extra:
                meta['inserts'][key] = [[site, before] for site,(before,_) in extra.items()]
            if status:
                meta['status'][key] = status
            if schedules:
                meta['schedules'][key] = schedules
            if rules:
                meta['rules'][key] = rules
            passages[key] = items
            url = BC+doc
            if key not in SEPARATE:
                docs.append(dict(chapter=key, title=title, document_id=doc, xml=url+'/xml', bytes=len(raw),
                    sha256=sha256(raw).hexdigest(), status=status, indexed=sum(counts.values()),
                    publisher=len(current), order_matches=int(same), headings=sum(bool(r[0]) for r in items.values()),
                    displayed=sum(isinstance(r[1],list) for r in items.values()), links=sum(map(len,links.values()))))
            for site,row in items.items():
                head, body = row[:2]
                state = 'text' if isinstance(body,list) else body
                if '~' in site:
                    part_rows.append(dict(chapter=key, site=site, base=site.partition('~')[0],
                        label=parts['labels'][site], heading=head, context=' / '.join(row[2]),
                        state=state, blocks=len(body) if state=='text' else 0))
                    continue
                totals[state] += 1
                for pos, target in enumerate(links[site],1):
                    inline_rows.append(dict(chapter=key,site=site,occurrence=pos,target=target))
                rows.append(dict(chapter=key, site=site, positions=counts[site], state=state,
                    unit='rule' if site in rules else 'section', schedule=schedules.get(site.partition(':')[0],''),
                    heading=head, context=' / '.join(row[2] if len(row)>2 else []),
                    blocks=len(body) if state=='text' else 0, linked_mentions=len(links[site])))
            if not same:
                for coord, n in (Counter(current) - counts).items():
                    pending.append(dict(chapter=key,site=coord, additional_positions=n,xml=url+'/xml'))
            order = add_supplements(key, canonical.get(key,key), root, locations, items, parts, outline[key]['cites'],
                                    meta, supplements, inline_rows)
            for site in order:
                if items[site][0]:
                    headings.append([key,site,items[site][0]])
                elif (key not in canonical and site.partition('~')[0].partition(':')[2]
                      and isinstance(items[site][1], list)):
                    # Keep printed addresses separate from actual marginal headings.
                    numbered.append([key, site])
        if not a.sample or a.reports:
            folder = a.reports / 'sample' if a.sample else public
            if a.sample:
                folder.mkdir(exist_ok=True, parents=True)
            obj = dict(notice=catalogue['notice'], sourceNotice=XML_NOTICE, laws=passages)
            sizes[shard] = save(folder/('reading-'+shard+'.json.gz'),obj,a.check)
    if not a.sample or a.reports:
        lookup = dict(notice=catalogue['notice'], sourceNotice=XML_NOTICE, headings=headings, numbered=numbered)
        sizes['headings'] = save(folder/'reading-headings.json.gz', lookup, a.check)
        index = (folder if a.sample else d)/'reading.generated.json'
        serial = json.dumps(meta,ensure_ascii=False,separators=(',',':'))+'\n'
        if a.check:
            if index.read_text(encoding='utf-8') != serial:
                raise ValueError(f'{index}: stale output')
        else:
            index.write_text(serial,encoding='utf-8')
    print(len(docs),'instruments,',sum(r['order_matches'] for r in docs),'same sequence,',
          sum(r['headings'] for r in docs),'headings,',len(rows),'coordinates,',
          sum(r['positions'] for r in rows),'positions,',len(inline_rows),'linked mentions')
    print('Presentation',dict(totals),'Additional coordinates',len(pending))
    print('Repeated numbers by location', dict(Counter(r['state'] for r in part_rows)))
    print('Schedules and subrules', dict(Counter(r['state'] for r in supplements)), 'Total headings', len(headings))
    if not a.sample:
        print(len(sizes),'files,',sum(sizes.values()),'bytes, largest',max(sizes.values()))
        if len(docs)!=2119 or len(rows)!=55781 or sum(r['positions'] for r in rows)!=56078:
            raise ValueError('Recheck the count in the pinned outline')
        if len(supplements)!=1600 or len(meta['scheduleLinks'])!=40:
            raise ValueError('Recheck the supplement inventory')
    if a.reports:
        a.reports.mkdir(exist_ok=True,parents=True)
        for name, results in [('instruments',docs),('sections',rows),('inline',inline_rows),('additions',pending),
                             ('parts',part_rows),('supplements',supplements)]:
            write_table(a.reports/(name+'.csv'),results)

if __name__ == '__main__':
    main()
