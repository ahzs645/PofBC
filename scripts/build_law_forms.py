"""Whole BC form schedules and their printed indexes.

Keep the schedule title in the caller's heading. All other lines, including
blank lines, labels, signatures, grids, notes and nested marks stay in order.
An unrecognised feature sends the entire schedule to the full-layout reader.
"""
from collections import Counter
import re
from urllib.parse import quote

import build_law_markup as law
from build_law_markup import B, I, T, Layout, plain

ROLES = {B+role:role for role in (
    'formtitle', 'centertext', 'righttext', 'rightsmalltext', 'lefttext',
    'lefthang', 'schedulesubtitle', 'editorialnote',
)}
ROLES[B+'hnote'] = 'editorialnote'
INDENTS = {B+'indent'+str(i):i+1 for i in range(1,6)}
GLYPHS = {'☐','⎫','⎬','⎭'}
# Never navigate to an old HTTP address or promote it to an unverified host.
# Keep both the label and the exact printed address for the reader.
ADDRESSES = {
    'www.nrd-info.ca.':'http://www.nrd-info.ca',
    'Link to fillable forms':'http://www2.gov.bc.ca/gov/content/justice/courthouse-services/documents-forms-records/court-forms/sup-family-forms',
}
ASTERISK = ('* If the firm is adding Québec as a jurisdiction for registration in the category '
            'of mutual fund dealer or scholarship plan dealer, complete question 5.6.')


def _rows(schedule):
    for item in schedule:
        if item.tag == B+'form':
            yield from item
        elif item.tag != B+'scheduletitle':
            yield item


def _tokens(value, kind):
    if isinstance(value, dict):
        yield from _tokens(value['caption'], kind)
        for row in value['headers'] + value['rows']:
            for cell in row:
                yield from _tokens(cell[4], kind)
    elif isinstance(value, list):
        for token in value:
            if isinstance(token, list):
                if token[0] == kind:
                    yield token
                yield from _tokens(token[1], kind)


def _destinations(node, root):
    """Resolve only a unique named form title in this or the immediately
    following schedule. The row number matches _rows, with no guessed offset.
    """
    hrefs = Counter(a.get('href') for a in node.iter(I+'a') if a.get('href','').startswith('#'))
    if not hrefs:
        return {}
    if root is None or any(n != 1 or not re.fullmatch(r'#[A-Za-z0-9 .]+', h) for h,n in hrefs.items()):
        raise Layout('layout')
    names = Counter('#'+a.get('name') for a in root.iter(I+'a') if a.get('name'))
    schedules = list(root.iter(B+'schedule'))
    source = schedules.index(node)
    dest = source + int(node.find(B+'form') is None)
    if dest >= len(schedules) or any(e.tag in law.UNITS for e in schedules[dest].iter()):
        raise Layout('layout')
    found = {}
    for row, el in enumerate(_rows(schedules[dest])):
        if el.tag != B+'formtitle' or not plain(el):
            continue
        for anchor in el.findall(I+'a'):
            href = '#'+anchor.get('name','')
            if href in hrefs and names[href]==1:
                found[href] = [row] + ([f'sch{dest+1}:'] if source != dest else [])
    if found.keys() != hrefs.keys():
        raise Layout('layout')
    return found


def _line(node, destinations, aliases, citations, linked):
    # Each supported index entry has one complete local link. The 9 table
    # entries in the Expropriation Act regulation also have a line break.
    if (not len(node) or node[0].tag != I+'a' or node[0].get('href') not in destinations
            or not plain(node[0]) or any(n.tag != I+'br' for n in node[1:])):
        raise Layout('layout')
    parts = [law.trimmed(node.text)] if node.text else []
    body = law.inline(node[0], aliases, citations, linked)
    parts.append(['formref', body, *destinations[node[0].get('href')]])
    for item in node:
        if item.tag == I+'br':
            parts.append(law.tagged(item))
        if item.tail:
            parts.append(law.trimmed(item.tail))
    return parts


def _size(entry):
    result = {}
    for attr in ('width', 'height'):
        value = entry.get(attr)
        if value is None:
            continue
        if attr == 'width' and value == '50%':
            result[attr] = value
        elif value == '160pixels' and attr == 'width':
            result[attr] = 160
        elif re.fullmatch(r'[1-9][0-9]{0,3}', value):
            result[attr] = int(value)
        else:
            raise Layout('table')
    return result


def _grid(table, destinations, aliases, citations, linked):
    result = law.table_block(table, aliases, citations, linked)
    rendered = [result, *(token[1] for token in _tokens(result, 'grid'))]
    tables = list(table.iter(law.TABLE))
    if len(tables) != len(rendered):
        raise Layout('table')
    for grid, value in zip(tables, rendered):
        # The publisher's HTML retains entry dimensions. It does not output
        # colspec, tgroup widths or inferred extra cells in ragged forms.
        group = grid.find(T+'tgroup')
        rows = group.findall(T+'thead/'+T+'trow') + group.findall(T+'tbody/'+T+'trow')
        shown = value['headers'] + value['rows']
        if len(rows) != len(shown):
            raise Layout('table')
        for row, cells in zip(rows, shown):
            if len(row) != len(cells):
                raise Layout('table')
            for entry, cell in zip(row, cells):
                if size := _size(entry):
                    # Keep any shading already read by table_block.
                    cell[6:] = [{**size, **(cell[6] if len(cell) > 6 else {})}]
                if destinations and any(a.get('href') in destinations for line in entry for a in line.findall(I+'a')):
                    if len(entry)!=1 or entry[0].tag != T+'line':
                        raise Layout('table')
                    cell[4] = _line(entry[0], destinations, aliases, citations, linked)
    return result


def _footnote(note, aliases, citations, linked):
    if ([el.tag for el in note]!=[B+'num', B+'text'] or len(note[0])
            or not re.fullmatch(r'[0-9]+[.]?', plain(note[0]))):
        raise Layout('footnote')
    body = law.inline(note[1], aliases, citations, linked)
    return [['sup', plain(note[0])], ' ', *(body if isinstance(body, list) else [body])]


def _references(node, aliases, citations):
    """Record every required destination in source order. The common inline
    renderer is the only authority allowed to emit external attachment URLs.
    """
    expected, addresses = [], []
    for child in node.iter():
        if child.tag == B+'link' and not law.local_link(child, aliases, citations):
            raise Layout('layout')
        if child.tag not in {I+'a', I+'graphic'}:
            continue
        if child.tag == I+'graphic' and law.tagged(child) in GLYPHS:
            continue
        href = child.get('href','')
        if child.tag == I+'a' and (href.startswith('#') or not href and child.get('name')):
            continue
        if child.tag == I+'a' and not len(child) and href and ADDRESSES.get(child.text)==href:
            addresses.append((child.text, href))
            continue
        match = re.fullmatch(r'/document/ID/statreg/([a-zA-Z0-9_][a-zA-Z0-9_. -]*)', href)
        if not match or '..' in match[1]:
            raise Layout('layout')
        expected.append((law.BC+quote(match[1]), ''.join(law.all_words(child))))
    return expected, addresses


def _mark_references(value, addresses, notes):
    # The common reader leaves each external label as a separate string and
    # each note number as a superscript. Check exact order and count below.
    if isinstance(value, dict):
        _mark_references(value['caption'], addresses, notes)
        for row in value['headers']+value['rows']:
            for cell in row:
                _mark_references(cell[4], addresses, notes)
    elif isinstance(value, list):
        for index, item in enumerate(value):
            if isinstance(item, str) and item in addresses:
                value[index] = ['address', item, addresses[item]]
            elif isinstance(item, list):
                if item[0]=='sup' and isinstance(item[1], str) and item[1] in notes:
                    value[index] = ['formref', [item], notes[item[1]]]
                else:
                    _mark_references(item[1], addresses, notes)


def _check_notes(schedule):
    notes = [plain(n.find(B+'num')).rstrip('.') for n in schedule.iter(B+'footnote')]
    markers = [plain(n) for n in schedule.iter(I+'footnoteref')]
    if '*' in markers:
        # Form 33-109F6 prints both starred references in the inner table,
        # immediately followed by a single starred paragraph in the same cell.
        pairs = [(left, right) for line in schedule.iter(T+'line')
                 for left, right in zip(line, list(line)[1:])
                 if left.tag==law.TABLE and right.tag==B+'lefttext' and plain(right)==ASTERISK]
        if (len(pairs)!=1 or markers!=['*','*'] or
                [plain(n) for n in pairs[0][0].iter(I+'footnoteref')]!=markers):
            raise Layout('footnote')
        notes.append('*')
    if len(set(notes))!=len(notes) or set(markers)!=set(notes):
        raise Layout('footnote')
    # All numbered notes are individual rows. The one asterisk note stays
    # immediately beside the two starred entries inside its original cell.
    targets = {plain(el.find(B+'num')).rstrip('.'):i for i,el in enumerate(_rows(schedule))
               if el.tag==B+'footnote'}
    if set(targets) != set(notes)-{'*'}:
        raise Layout('footnote')
    return targets


def _whole(schedule, aliases, citations, root, destinations):
    title = schedule.findall(B+'scheduletitle')
    if title and (title != [schedule[0]] or not plain(title[0]) or
                  any(n.tag != I+'strong' for n in title[0].iter() if n is not title[0])):
        raise Layout('layout')
    for group in [schedule, *schedule.findall(B+'form')]:
        if not len(group) or (group.text or '').strip() or any((el.tail or '').strip() for el in group):
            raise Layout('layout')
        if group is not schedule:
            labels = group.findall(B+'formtitle')
            if labels and labels != [group[0]]:
                raise Layout('layout')
            if not plain(group) and group.find('.//'+I+'graphic') is None:
                raise Layout('empty')
    targets = _check_notes(schedule)
    expected, addresses = _references(schedule, aliases, citations)
    rows, linked = [], []
    for node in _rows(schedule):
        if node.tag==law.TABLE:
            rows.append([0, '', _grid(node, destinations, aliases, citations, linked), 'table'])
        elif node.tag == B+'footnote':
            rows.append([0, '', _footnote(node, aliases, citations, linked), 'editorialnote'])
        elif node.tag in ROLES or node.tag in INDENTS:
            if destinations and any(a.get('href') in destinations for a in node.findall(I+'a')):
                value = _line(node, destinations, aliases, citations, linked)
            else:
                value = law.inline(node, aliases, citations, linked)
            role = ROLES.get(node.tag, 'lefttext')
            if not len(node) and not (node.text or '').strip():
                role = 'space'
            depth = INDENTS.get(node.tag, 2 if role=='lefthang' else 0)
            rows.append([depth, '', value, role])
        else:
            raise Layout('layout')
    if not rows or not any(law.leaves(row[2]).strip() for row in rows) and not expected:
        raise Layout('empty')
    if addresses or targets:
        for node, row in zip(_rows(schedule), rows, strict=True):
            markers = {plain(ref) for ref in node.iter(I+'footnoteref')}
            _mark_references(row[2], dict(addresses), {k:v for k,v in targets.items() if k in markers})
        if [(item[1],item[2]) for row in rows for item in _tokens(row[2], 'address')] != addresses:
            raise Layout('layout')
    images = [item for row in rows for item in _tokens(row[2], 'figure')]
    if (any(len(item)!=4 or not item[3].strip() for item in images) or
            [(item[2], item[1]) for item in images] != expected):
        raise Layout('image')
    emitted = [item[2:] for row in rows for item in _tokens(row[2], 'formref')]
    requested = []
    for el in schedule.iter():
        if el.tag == I+'a' and el.get('href') in destinations:
            requested.append(destinations[el.get('href')])
        elif el.tag == I+'footnoteref' and plain(el) in targets:
            requested.append([targets[plain(el)]])
    if emitted != requested or len(linked)!=sum(1 for _ in schedule.iter(B+'link')):
        raise Layout('layout')
    compact = lambda s: re.sub(r'[ \t\n\r]+', '', s)
    source = ''.join(''.join(law.all_words(n)) for n in schedule if n not in title)
    if compact(''.join(law.leaves(row[2]) for row in rows)) != compact(source):
        raise Layout('format')
    return rows, linked


def form_blocks(schedule, aliases, citations, root=None):
    if (schedule.tag!=B+'schedule' or schedule.find(B+'form') is None or
            root is not None and not any(s is schedule for s in root.iter(B+'schedule'))):
        raise Layout('layout')
    return _whole(schedule, aliases, citations, root, _destinations(schedule,root))


def index_blocks(node, aliases, citations, root):
    """Read a form index immediately preceding its named targets."""
    if node.find(B+'form') is not None or not any(a.get('href','').startswith('#') for a in node.iter(I+'a')):
        return None
    schedules = list(root.iter(B+'schedule'))
    i = schedules.index(node)
    if i+1>=len(schedules) or schedules[i+1].find(B+'form') is None:
        return None
    destination = schedules[i+1]
    targets = {'#'+a.get('name') for t in destination.iter(B+'formtitle')
               for a in t.findall(I+'a') if a.get('name')}
    if not any(a.get('href') in targets for a in node.iter(I+'a')):
        return None
    # A link may not be installed unless the full destination can be read.
    form_blocks(destination, aliases, citations, root)
    return _whole(node, aliases, citations, root, _destinations(node,root))
