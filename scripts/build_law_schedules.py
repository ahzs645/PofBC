"""Whole unnumbered schedules and standalone subrules absent from the outline.

A printed form, appendix, treaty chapter or schedule is a single passage.
Never put a partially converted schedule in the reader or create a section
number from its position. Keep exact source locations for related laws.
"""
from collections import Counter, defaultdict
import json
from pathlib import Path
import re

import build_law_markup as b
import build_law_civil as quoted
from build_law_forms import form_blocks, index_blocks
from schedule_art import is_map_preview
from build_law_markup import B, I, Layout, plain, name, index_text

# These documents were catalogued without any numbered sections.
SEPARATE = frozenset({'10_coalreservenotice', 'courtorderenflist', 'employstanrecip',
    '100_2005', 'fr_hague', 'designatedareas', 'ir_list', 'l_notice', '319_98',
    'mt_notic', 'm_notice', 'pr_list'})

# These are navigation labels for schedules with no printed schedule title.
UNTITLED = {
    '18001':'Commencement', '60261':'Consolidation', '99002':'Appendices',
    '13_2000':'Form 1', '262_2022':'Attachment', '395_2012':'Table',
    '120_2022':'Schedule 3 · Court forms', '120_2020':'Forms', '145_86':'Forms',
    '98_2005':'Appendix', '189_99':'Appendix', '72_2025':'Table 1',
    '450_59':'Regulations', '266_2010':'Forms', '233_99':'Forms',
    '417_2000':'Election', '57_2025':'Table', '74_2025':'Table',
    '268_2024':'Attachment', '454_99':'Undertaking', '227_2002':'Schedules and forms',
    '2001_00':'Transitional provisions', '227_2025':'Schedules 1 to 3', '296_97':'Note',
    '10_coalreservenotice':'Notice', 'courtorderenflist':'Table', 'employstanrecip':'Table',
    'fr_hague':'Convention', 'designatedareas':'Notice', 'ir_list':'List', 'l_notice':'Notice',
    '319_98':'Form', 'mt_notic':'Notice', 'm_notice':'Notice', 'pr_list':'Table'
}

# Title equality and exact local identifiers were independently checked.
# The six cross-references in 100/2005 all belong to subrule (1).
PAIRS = json.loads(Path(__file__).with_name('schedule_links.json').read_text(encoding='utf-8'))
MATCHES = defaultdict(list)
for chapter, schedule, subrule, code, text, target, count, existing in PAIRS:
    MATCHES[chapter, schedule, subrule].append((code, text, target, count, existing))


def destinations(key, node, serial=None, subrule=None):
    reviewed = MATCHES[key, serial, subrule]
    if not reviewed:
        return {}, set(), []
    mentions = Counter((e.get(b.HREF), plain(e)) for e in node.iter(B+'link') if e.get('resource') == 'leg')
    aliases, ids, edges = {}, set(), []
    for code, text, target, count, existing in reviewed:
        href = '/legislation/' + code
        if mentions[href, text] != count or sum(n for (x, _), n in mentions.items() if x == href) != count:
            raise ValueError(f'{key} {serial} {subrule}: check {text} at {href}')
        aliases[code.casefold()] = target
        ids.add(target)
        edges.append((target, existing, count))
    return aliases, ids, edges


def without_space(words):
    return re.sub(r'\s+', '', words)


def footnote(el, aliases, citations, linked):
    if ([child.tag for child in el] != [B+'num', B+'text'] or len(el[0])
            or (el.text or '').strip() or any((child.tail or '').strip() for child in el)):
        raise Layout('layout')
    text = b.inline(el[1], aliases, citations, linked)
    value = [['sup', index_text(el[0])], ' ', *(text if isinstance(text, list) else [text])]
    return [0, '', value, 'editorialnote']


def schedule_blocks(node, aliases, citations, root):
    if node.find(B+'form') is not None:
        return form_blocks(node, aliases, citations, root)
    index = index_blocks(node, aliases, citations, root)
    if index is not None:
        return index
    if (node.text or '').strip() or any((x.tail or '').strip() for x in node):
        raise Layout('layout')
    rows, linked = [], []
    # Up to two short introductory lines precede the title of a treaty or
    # strata form. They are rendered above it, as the path, in printed order.
    title = node.find(B+'scheduletitle')
    start = list(node).index(title) + 1 if title is not None else 0
    for i, child in enumerate(node[start:], start):
        if is_map_preview(child, node[i+1] if i+1 < len(node) else None):
            continue
        tag = child.tag
        if tag == b.TABLE:
            rows.append([0, '', b.table_block(child, aliases, citations, linked), 'table'])
        elif tag == B+'footnote':
            rows.append(footnote(child, aliases, citations, linked))
        elif tag in {B+'lefttext', B+'centertext', B+'righttext', B+'schedulesubtitle',
                     B+'hnote', B+'editorialnote', B+'lefthang', B+'ampara'}:
            role = name(child)
            if tag == B+'centertext' and len(child) == 1 and child[0].tag == B+'hnote':
                child, role = child[0], 'editorialnote'
            value = b.inline(child, aliases, citations, linked)
            rows.append([2 if role == 'lefthang' else 0, '', value, role])
        elif tag.startswith(B) and re.fullmatch(r'indent[1-5]', name(child)):
            rows.append([int(name(child)[-1])+1, '', b.inline(child, aliases, citations, linked)])
        else:
            raise Layout('layout')
    # Validate all non-spacing characters including notes and captions, even
    # for schedules whose body is entirely in a single table.
    expected = ''.join(''.join(b.all_words(x)) for x in node[start:])
    shown = ''.join(b.leaves(r[2]) for r in rows)
    if without_space(shown) != without_space(expected):
        raise Layout('format')
    # Do not lose an externally placed footnote or silently pick a namesake
    # elsewhere in a long agreement.
    local = {index_text(n.find(B+'num')).rstrip('.') for n in node.iter(B+'footnote')}
    for ref in dict.fromkeys(index_text(n) for n in node.iter(I+'footnoteref')):
        if ref in local:
            continue
        choices = [n for n in root.iter(B+'footnote') if index_text(n.find(B+'num')).rstrip('.') == ref]
        if len(choices) != 1:
            raise Layout('footnote')
        row = footnote(choices[0], aliases, citations, linked)
        if without_space(b.leaves(row[2])) != without_space(plain(choices[0])):
            raise Layout('format')
        rows.append(row)
    if not rows or (not shown.strip() and not any(el.tag == I+'graphic' for el in node.iter())):
        raise Layout('empty')
    return rows, linked


def unit_label(key, node, parents):
    title = node.find(B+'scheduletitle')
    label = plain(title) or UNTITLED[key]
    path = []
    if title is not None:
        for el in node[:list(node).index(title)]:
            if el.tag != B+'centertext' or not plain(el) or len(plain(el)) > 90:
                raise ValueError(f'{key}: unexpected text before schedule title')
            path.append(plain(el))
    context = []
    parent = parents[node]
    while parent.tag in {B+'division', B+'part'}:
        unit = (name(parent).title() + ' ' + index_text(parent.find(B+'num'))).strip()
        caption = plain(parent.find(B+'text'))
        context.insert(0, unit + (' · ' + caption if caption else ''))
        if key == '26_58' and parent.tag == B+'division':
            label += ' · ' + unit
        parent = parents[parent]
    # Two former versions precede different present schedules of the same name.
    if (key, label) in {('506_2004', 'Schedule'), ('110_2004', 'Form 51-102F6')}:
        if len(node) == 2 and plain(node[1]).startswith('Repealed.'):
            label += ' (repealed)'
    if not label or len(label)>140:
        raise ValueError(f'{key}: missing or long label')
    return label, context + path


def heading_for(node, label):
    # Do not invent headings from the first sentence of a provision. Prefer a
    # short printed subtitle and preserve it in place in the complete passage.
    for sub in node.findall(B+'schedulesubtitle'):
        s = plain(sub)
        if s and len(s) <= 90 and s.casefold() != label.casefold():
            return s
    return label


def supplement(key, root, parts=None):
    """Keys are readable addresses in the numbered outline's namespace.
    The 'before' field records the next numbered address at the same document
    level, so a schedule embedded in Division 4 stays beside that division.
    """
    parents = {el:p for p in root.iter() for el in p}
    schedules = list(root.iter(B+'schedule'))
    titles = set()
    following = {}
    if schedules:
        nxt = None
        seq = list(root.iter())
        for el in reversed(seq):
            if el.tag in b.UNITS:
                nxt = el
            elif el.tag == B+'schedule':
                following[el] = nxt
    locations = {}
    if parts:
        locations.update(parts)
    if key == '100_2005':
        rules = [(plain(div.find(B+'text')), sub) for div in root.iter(B+'division')
                 for sub in div.findall(B+'subrule')]
        if [index_text(el.find(B+'num')) for _, el in rules] != [str(n) for n in range(1,19)]:
            raise ValueError('Check the subrules of 100/2005')
        for group, el in rules:
            number = index_text(el.find(B+'num'))
            aliases, citations, edges = destinations(key, el, subrule=number)
            rows, linked = b.blocks(el, aliases, citations, root=root)
            label = 'Subrule (' + number + ')'
            yield ('subrule:' + number, label, plain(el.find(B+'marginalnote')), [group],
                   rows, linked, edges, None, 'frontmatter', el)
    for serial, node in enumerate(schedules, 1):
        # Keep the existing quoted provision at its original address.
        if serial == 1 and key in quoted.SCHEDULES:
            label, before = quoted.SCHEDULES[key]
            rows = quoted.quoted_forms(key, root, node)
            yield (quoted.SITE, label, label, [], rows, [], [], before, 'sch1:frontmatter', node)
            continue
        if any(x.tag in b.UNITS for x in node.iter()):
            continue
        label, path = unit_label(key, node, parents)
        if label in titles:
            raise ValueError(f'{key}: duplicate label {label}')
        titles.add(label)
        site = 'sch' + str(serial) + ':'
        aliases, citations, edges = destinations(key, node, serial)
        try:
            rows, linked = schedule_blocks(node, aliases, citations, root)
        except Layout as exc:
            rows, linked = str(exc), []
        if isinstance(rows, list) and Counter(linked) != Counter({dst:n for dst, _, n in edges}):
            raise ValueError(f'{key} {site}: check local law links')
        before = locations.get(following[node])
        yield (site, label, heading_for(node, label), path, rows, linked,
               edges, before, site+'frontmatter', node)
