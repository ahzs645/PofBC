"""Reviewed text between numbered provisions in the BC Laws snapshot.

The manifest gives the one-based child path to the first XML element and
the number of consecutive siblings. "before" is the next existing printed
unit, possibly in a different schedule. Table ordinals count all grids,
including nested grids. A printed heading does not create a section number.
"""
from bisect import bisect_left
from collections import Counter
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
import xml.etree.ElementTree as ET

import build_law_markup as b
from build_law_markup import B, I, plain
from build_law_schedules import schedule_blocks, without_space

MANIFEST = json.loads(Path(__file__).with_name('law_attachments.json').read_text(encoding='utf8'))
SOURCES = {copy: row['sha256'] for key, row in MANIFEST.items()
           for copy in [key, *row.get('copies', [])]}


def check_source(key, raw):
    if key in SOURCES and sha256(raw).hexdigest() != SOURCES[key]:
        raise ValueError(f'{key}: review the text between numbered provisions')


def selection(key, root, row, covered):
    """Reject numbered passages and overlapping ranges, including nested grids."""
    path = row['first']
    if not path or min(path) < 1 or row['count'] < 1:
        raise ValueError(f'{key}: bad attachment range')
    parent = root
    for i in path[:-1]:
        parent = parent[i-1]
        if parent.tag in b.UNITS or parent.tag == b.TABLE:
            raise ValueError(f'{key}: attachment inside an existing passage')
    start = path[-1] - 1
    elements = parent[start:start + row['count']]
    if len(elements) != row['count'] or any((x.tail or '').strip() for x in elements):
        raise ValueError(f'{key}: incomplete attachment')
    if key == '40_2016' and row['site'] == 'sch1:table':
        # The three notes sit outside the schedule, immediately after it.
        content, = root.iter(b.REG+'content')
        i = list(content).index(parent) + 1
        notes = content[i:i+3]
        if (len(notes) != 3 or any(n.tag != B+'footnote' for n in notes)
                or [plain(n.find(B+'num')) for n in notes] != ['1', '2', '3']):
            raise ValueError('Check the notes on dam classification')
        elements.extend(notes)
    for child in elements:
        for el in child.iter():
            if el in covered or el.tag in b.UNITS:
                raise ValueError(f'{key}: overlapping attachment {row["site"]}')
            covered.add(el)
    return elements


def block_group(key, site, elements):
    """Use the schedule reader on this range alone. Internal anchors stay
    text and a repeated note number cannot borrow a note from another table.
    """
    group = ET.Element(B+'schedule')
    anchors = []
    for el in elements:
        if el.tag != B+'conseqhead':
            group.append(el)
            continue
        # For these three amendment tables the heading and status note
        # precede the table as siblings. Other containers are out of scope.
        if key not in {'09013', '12022', '15018'} or (el.text or '').strip():
            raise ValueError(f'{key}: check amendment heading')
        for field in el:
            if field.tag == B+'conseqnote' and [x.tag for x in field] == [B+'editorialnote']:
                group.append(field[0])
            elif field.tag == B+'num' and not len(field):
                # The section range is a locator, as in section191t194.
                # Keep it in the row label, never as a line of legal text.
                anchors.append(plain(field))
            elif field.tag == B+'text' and not len(field):
                if plain(field):
                    ET.SubElement(group, B+'centertext').text = field.text
            else:
                raise ValueError(f'{key}: check amendment heading fields')
    expected = {'09013': ['191-194'], '12022': ['79-105'], '15018': ['252', '253-364']}
    if anchors != expected.get(key, []):
        raise ValueError(f'{key}: check amendment ranges')
    markers = [plain(n) for n in group.iter(I+'footnoteref')]
    notes = [plain(n.find(B+'num')).rstrip('.') for n in group.iter(B+'footnote')]
    if len(set(notes)) != len(notes) or set(markers) != set(notes):
        raise ValueError(f'{key} {site}: check placement of notes')
    if (key, site) == ('387_99', 'sch2:table-1'):
        # Keep the parentheses in this table's four superscript markers.
        group = deepcopy(group)
        if markers != notes or notes != ['(a)', '(b)', '(c)', '(d)']:
            raise ValueError('Check the four recovery equipment notes')
        for ref in list(group.iter(I+'footnoteref')):
            if len(ref) or ref.attrib:
                raise ValueError('Check recovery equipment markers')
            ref.tag = I+'sup'
    if (key, site) == ('59_2008', 'sch7:preface'):
        # One unqualified, empty break in the contents of Form 41-101F1.
        group = deepcopy(group)
        br, = group.iter('br')
        anchor, = [el for el in group.iter(I+'a') if br in el]
        if len(br) or br.attrib or br.text or anchor.get('href') != '#item35_section35.3':
            raise ValueError('Check the break in the contents of Form 41-101F1')
        br.tag = I+'br'
    return group


def render(key, row, elements):
    site = row['site']
    group = block_group(key, site, elements)
    aliases, edges = {}, []
    for code, title, target, count, prior in row.get('links', []):
        refs = [plain(x) for x in group.iter(B+'link') if x.get('resource') == 'leg'
                and x.get(b.HREF) == '/legislation/' + code]
        if refs != [title] * count or not refs:
            raise ValueError(f'{key} {site}: check references to {title}')
        aliases[code.casefold()] = target
        edges.append((target, prior, count))
    body, linked = schedule_blocks(group, aliases, set(aliases.values()), group)
    original = ''.join(plain(part) for el in elements
                       for part in (list(el) if el.tag == B+'conseqhead' else [el])
                       if part.tag != B+'num')
    if without_space(''.join(b.leaves(r[2]) for r in body)) != without_space(original):
        raise ValueError(f'{key} {site}: attachment text changed')
    if Counter(linked) != Counter({target: n for target, _, n in edges}):
        raise ValueError(f'{key} {site}: check local law links')
    context = site.partition(':')[0]
    source = (context + ':' if context != 'body' else '') + 'frontmatter'
    return (site, row['label'], row['heading'], row.get('path', []), body,
            linked, edges, row['before'], source, elements[0])


def interleave(key, root, locations, existing):
    if key not in MANIFEST:
        yield from existing
        return
    # A part and a whole schedule may share the same next numbered entry.
    # Preserve the XML order across both, including the end of the document.
    old = list(existing)
    covered = {n for item in old for n in item[-1].iter()}
    order = {n: i for i, n in enumerate(root.iter())}
    units = sorted((order[n], site) for n, site in locations.items())
    tables = {n: i for i, n in enumerate(root.iter(b.TABLE), 1)}
    added = []
    for row in MANIFEST[key]['passages']:
        elements = selection(key, root, row, covered)
        serials = [tables[t] for el in elements for t in el.iter(b.TABLE)]
        pos = bisect_left(units, (order[elements[0]], ''))
        before = units[pos][1] if pos < len(units) else None
        if serials != row.get('tables', []) or before != row['before']:
            raise ValueError(f'{key}: check placement of {row["site"]}')
        added.append(render(key, row, elements))
    yield from sorted(old + added, key=lambda item: order[item[-1]])
