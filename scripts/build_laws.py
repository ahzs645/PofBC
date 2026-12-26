"""Rebuild the Laws reader from two local, pinned checkouts. No network or Lean required.

See docs/laws.md for the input revisions, surface covered and redistribution notices.
The parser is deliberately specific to the output of tools/generate.py at this revision.
"""
import argparse
import collections
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
LEAN = 'a3bcc77274fa9a2ba467c3ccd3bd30bd7f284c36'
MAPS = '85f307e44c338023c5e066df27dc37e265f2d430'
S = r'"(?:[^"\\]|\\.)*"'
INSTR = re.compile(rf'def instr_(\d+) : Instr := {{ chapter := ({S}), title := ({S}), (.*) }}')
CHUNK = re.compile(r'def (instr_\d+_\w+_\d+) : List .+? := (\[.*\])')
SECTION = re.compile(rf'{{ ctx := ({S}), label := ({S}), subs := (\[(?:{S}(?:, )?)*\]) }}')
TRIPLE = re.compile(rf'\(({S}), ({S}), (\d+)\)')
PROOF = re.compile(r'theorem instr_(\d+)_(internal|external|defrefs) :')
FIELDS = ['sections', 'defs', 'internalRefs', 'externalRefs', 'defRefs']


def check(condition, message):
    if not condition:
        raise ValueError(message)


def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args], text=True).strip()


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':'))


def parse_list(pattern, value):
    """Accept only the exact generated Lean list grammar, including quoted commas."""
    items = list(pattern.finditer(value))
    check('[' + ', '.join(m[0] for m in items) + ']' == value, 'Unparsed Lean value')
    return [[json.loads(s) for s in m.groups()] for m in items]


def fields(expr, chunks):
    parts = re.split(r'(?:^|, )(?:' + '|'.join(FIELDS) + r') := ', expr)
    check(len(parts) == 6 and not parts[0], 'Unknown instrument fields')
    out = {}
    for field, value in zip(FIELDS, parts[1:]):
        arrays = [value] if value.startswith('[') else [chunks.pop(name) for name in value.split(' ++ ')]
        if field == 'defs':
            out[field] = [s for array in arrays for s in json.loads(array)]
        else:
            pattern = SECTION if field == 'sections' else TRIPLE
            out[field] = [s for array in arrays for s in parse_list(pattern, array)]
    return out


def parse_shards(root):
    records, chunks = {}, {}
    for shard in sorted((root / 'Gen').glob('*.lean')):
        for line, expr in enumerate(shard.read_text().splitlines(), 1):
            if re.match(r'def instr_\d+_irefs_', expr):
                continue  # Additional proof helpers for the largest instrument.
            if m := CHUNK.fullmatch(expr):
                chunks[m[1]] = m[2]
            elif m := INSTR.fullmatch(expr):
                number, chapter, title, body = m.groups()
                key = json.loads(chapter)
                check(key not in records, f'Duplicate chapter {key}')
                rec = records[key] = dict(title=json.loads(title), shard=shard.stem, number=int(number),
                                          line=line, proofs={}, **fields(body, chunks))
            elif m := PROOF.match(expr):
                check(int(m[1]) == rec['number'], 'Unexpected theorem')
                rec['proofs'][m[2]] = line
            elif expr.startswith('def instr_'):
                raise ValueError(f'Unrecognized definition in {shard}:{line}')
    check(not chunks, 'Unused chunks')
    return records


def code_index(root, records):
    """Index declarations, including the helpers that split oversized lists."""
    core, helpers = [], []
    for path in [root / 'BcLaw.lean', *sorted((root / 'BcLaw').glob('*.lean'))]:
        name = path.relative_to(root).as_posix()
        core.append([name, 1, ''])
        for line, expr in enumerate(path.read_text().splitlines(), 1):
            if m := re.match(r'^(?:abbrev|theorem|structure|def) ([\w.]+)', expr):
                core.append([name, line, m[1]])
            elif expr.startswith('example '):
                core.append([name, line, 'pilot.sectionId'])
    starts = {}
    for shard in sorted((root / 'Gen').glob('*.lean')):
        for line, expr in enumerate(shard.read_text().splitlines(), 1):
            if m := re.match(r'^(?:def|theorem) instr_(\d+)(_\w+_\d+) :', expr):
                helpers.append([int(m[1]), m[2], line])
    for rec in records.values():
        starts[rec['number']] = [rec['line'], *rec['proofs'].values()]
    check(len(core) == 32 and len(helpers) == 1829, 'Review Lean declaration coverage')
    check(sorted(starts) == list(range(1, len(starts)+1)), 'Nonconsecutive Lean identifiers')
    return dict(core=core, helpers=helpers, lines=[starts[i] for i in sorted(starts)])


def reading_text(pg, records):
    catalogue = pg / 'packages/legal-rules/catalogue'
    sources = {s['id']: s for s in json.loads((catalogue / 'sources.json').read_text())['sources']}
    matched = {}
    for path in sorted((catalogue / 'generated').glob('*.sections.json')):
        data = json.loads(path.read_text())
        src = sources[data['sourceId']]
        doc = src['civix']['documentId']
        # 00_03058_01 is the complete-statreg id of the Integrated Pest Management Act.
        key = re.sub(r'_(?:00_multi|01)$', '', doc.removeprefix('00_')) if src['kind'] == 'statute' else doc
        title = records[key]['title']
        check(src['title'].startswith(title + ',') and src['url'] == data['officialUrl'], f'Check {key} against {src["title"]}')
        check(key not in matched and records[key]['sections'], key)
        excerpts = {}
        for section in data['sections']:
            site = 'body:' + section['number']
            # Plain text loses mathematical structure and table alignment.
            # The five FRPA sections also omit material date substitutions.
            reason = None
            if section['number'].startswith('Schedule'):
                reason = 'schedule'
            elif any(b.get('kind') == 'table' for b in section['blocks']):
                reason = 'table'
            elif key == '02069' and section['number'] in {'187', '188', '199', '200', '205'}:
                reason = 'substitution'
            elif not section['blocks']:
                reason = 'empty'
            if reason:
                excerpts[site] = [section['title'], None, reason]
            else:
                excerpts[site] = [section['title'], [[b.get('ref', ''), b.get('depth', 1), b['text']]
                                                    for b in section['blocks']]]
        check(len(excerpts) == data['sectionCount'], 'Duplicate PGMaps section ' + key)
        matched[key] = dict(id=src['id'], doc=doc, citation=src['title'][len(title) + 2:],
                            current=src['consolidationCurrentTo'], retrieved=data['retrievedAt'][:10],
                            sections=excerpts, notice=data['licence']['notice'])
    check(len(matched) == 25, 'Missing PGMaps inventories')
    return matched


def resolve(rec, chapters):
    ids = [ctx + ':' + label for ctx, label, _ in rec['sections']]
    links, counts, gaps = {}, [], []
    for kind, candidates in [('internalRefs', ids), ('externalRefs', chapters), ('defRefs', rec['defs'])]:
        edges, missing = [], 0
        for site, raw, pos in rec[kind]:
            target = raw
            if kind == 'internalRefs' and ':' not in target:
                ctx = 'body' if site == 'frontmatter' else site.split(':', 1)[0]
                target = ctx + ':' + target
            if pos < len(candidates) and candidates[pos] == target:
                edges.append((site, target))
            else:
                missing += 1
        counts.append(len(rec[kind]))
        gaps.append(missing)
        links[kind] = list(dict.fromkeys(edges))
    return links, counts, gaps


def build(lean, pg):
    for repo, pin, paths in [(lean, LEAN, ['BcLaw', 'Gen', 'results', 'LICENSE']),
                             (pg, MAPS, ['packages/legal-rules/catalogue', 'LICENSE'])]:
        check(git(repo, 'rev-parse', 'HEAD') == pin, f'Expected {pin} in {repo}')
        check(not git(repo, 'status', '--porcelain', '--', *paths), f'Local input changes in {repo}')
    stats = json.loads((lean / 'results/counts.json').read_text())
    chapters = [s for line in (lean / 'BcLaw/Index.lean').read_text().splitlines()
                if line.strip().startswith('["') for s in json.loads(line)]
    records = parse_shards(lean)
    check(len(chapters) == len(records) == stats['instruments']['total'] and set(records) == set(chapters),
          'Instrument index mismatch')
    text = reading_text(pg, records)
    notice = next(iter(text.values()))['notice']
    check(notice in ' '.join((lean / 'LICENSE').read_text().split()), 'Licence notice differs')
    files = {'lean-licence.txt': (lean / 'LICENSE').read_text(), 'pgmaps-licence.txt': git(pg, 'show', 'HEAD:LICENSE') + '\n'}
    index, totals = [], collections.Counter()
    shards, incoming = collections.defaultdict(dict), collections.defaultdict(list)
    for key, rec in records.items():
        check(list(rec['proofs']) == ['internal', 'external', 'defrefs'], f'Missing theorem for {key}')
        links, counts, gaps = resolve(rec, chapters)
        sections = [[ctx + ':' + label, len(subs)] for ctx, label, subs in rec['sections']]
        totals['sections'] += len(sections)
        totals['subdivisions'] += sum(s[1] for s in sections)
        totals[rec['shard'].split('-')[0]] += 1
        for kind, count, gap in zip(['internal', 'external', 'defRefs'], counts, gaps):
            totals[kind] += count
            totals[kind + 'Gap'] += gap
        for site, target in links['externalRefs']:
            incoming[target].append((key, site))
        data = dict(line=rec['line'], proofs=list(rec['proofs'].values()), counts=counts, gaps=gaps,
                    sections=sections, terms=rec['defs'], within=links['internalRefs'], cites=links['externalRefs'],
                    uses=links['defRefs'])
        if key in text:
            info = text[key]
            check(info['notice'] == notice, 'Different notice')
            data['pg'] = {k: v for k, v in info.items() if k not in ('sections', 'notice')}
            data['titles'] = {k: v[0] for k, v in info['sections'].items()}
            files[f'text-{key}.json'] = dumps(info) + '\n'
        shards[rec['shard']][key] = data
        index.append([key, rec['title'], rec['shard'], rec['number'], len(sections), key in text])
    for k in ['sections', 'subdivisions']:
        check(totals[k] == stats[k], k)
    for k in ['acts', 'regs']:
        check(totals[k] == stats['instruments'][k], k)
    for k in ['internal', 'external', 'defRefs']:
        check(totals[k] == stats[k if k == 'defRefs' else k + 'Refs'] and totals[k + 'Gap'] == stats['faults'][k], k)
    check(len(shards) == stats['shards'], 'Missing shards')
    for shard, data in shards.items():
        for key, row in data.items():
            row['citedBy'] = incoming[key]
        files[shard + '.json'] = '{"notice":' + dumps(notice) + ',"laws":{\n' + ',\n'.join(
            dumps(key) + ':' + dumps(row) for key, row in data.items()) + '\n}}\n'
    header = dict(lean=LEAN, maps=MAPS, date='2026-12-09', notice=notice)
    catalogue = dumps(header)[:-1] + ',"laws":[\n' + ',\n'.join(map(dumps, index)) + '\n]}\n'
    out = {ROOT / 'public/laws' / name: content for name, content in files.items()}
    out[ROOT / 'src/laws/catalogue.generated.json'] = catalogue
    out[ROOT / 'src/laws/symbols.generated.json'] = dumps(code_index(lean, records)) + '\n'
    return out


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('lean', type=Path)
    parser.add_argument('pgmaps', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    built = build(args.lean, args.pgmaps)
    for path, content in built.items():
        if args.check:
            check(path.exists() and path.read_text() == content, f'Stale output {path}')
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content)
    print('Verified' if args.check else 'Built', len(built), 'files for the Laws reader')
