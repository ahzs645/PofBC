"""Conservative block, table, symbol and reference readers for CiviX XML."""
from collections import defaultdict
import json
from pathlib import Path
import re
from schedule_art import schedule_brace, schedule_figure

BASE = Path(__file__).resolve().parents[1]
BC = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/'
FIGURES = json.loads(Path(__file__).with_name('figures.json').read_text(encoding='utf-8'))
B = '{http://www.gov.bc.ca/2013/bclegislation}'
I = '{http://www.qp.gov.bc.ca/2013/inline}'
HREF = '{http://www.w3.org/1999/xlink}href'
T = '{http://docs.oasis-open.org/ns/oasis-exchange/table}'
TABLE = T+'table'
ACT = '{http://www.gov.bc.ca/2013/legislation/act}'
REG = '{http://www.gov.bc.ca/2013/legislation/regulation}'
BRANCHES = {B+s for s in ['subsection', 'paragraph', 'subparagraph', 'subrule', 'clause', 'subclause']}
INLINE = {I+s for s in ['term','em','doc','desc','strong','sup','sub','u','a']} | {B+'link'}
BLOCKS = {B+s for s in ['text', 'submarginalnote', 'hnote', 'editorialnote']}
UNITS = {B+'rule', B+'section'}
SYMBOLS = {I+'eacute':'é', I+'degree':'°', I+'agrave':'à', I+'aacute':'á', I+'AACUTE':'Á'}
SKIP = {I+'desc', B+'marginalnote', TABLE, REG+'provisionsnote', ACT+'provisionsnote'}
CONTENTS = {ACT+'content', REG+'content'}
XML_NOTICE = "This information is licensed under the Queen's Printer License of British Columbia found: www.bclaws.ca/standards/2014/QP-License_1.0.html. Please review the license terms carefully."

class Layout(Exception):
    """Use the publisher's layout instead of silently dropping content."""

def name(el):
    return el.tag.split('}')[-1]

def index_text(el):
    # This form is for matching the upstream index only. The visible text also
    # decodes inline line breaks and character elements.
    return ' '.join(''.join(el.itertext()).split()) if el is not None else ''

def trimmed(text):
    return re.sub(r'[ \n\r\t]+', ' ', text or '')

def tagged(el):
    if el.tag == I+'graphic' and not len(el) and not (el.text or '').strip():
        if (brace := schedule_brace(el)) is not None:
            return brace
        if el.get('href') == '/document/ID/statreg/checkbox12.gif' and el.get('height') == el.get('width') == '12':
            return '☐'
        if el.get('width') == '5' and el.get('height') == '60':
            if el.get('href') == '/document/ID/statreg/brace_left.gif':
                return '{'
            if el.get('href') == '/document/ID/statreg/brace_right.gif':
                return '}'
        # These small GIFs are grouping symbols in displayed formulae.
        bracket = re.fullmatch(r'/document/ID/statreg/(bracket_|parenthesis_|par)(left|right)(40|50|60|72|84|100)\.gif',
                               el.get('href', ''), re.I)
        if bracket:
            pair = '[]' if bracket[1].lower() == 'bracket_' else '()'
            return pair[int(bracket[2].lower() == 'right')]
    if el.tag == I+'char' and el.get('type') == 'mdash' and not len(el) and not el.text:
        return '—'
    if el.tag == I+'eacute' and el.text in {'e','é'} and not len(el):
        return 'é'
    if el.tag in SYMBOLS or el.tag == I+'br':
        if len(el) or el.text:
            raise Layout('layout')
        return SYMBOLS.get(el.tag, '\n')
    return None

def all_words(el):
    """An independent walk over all character data, including number labels."""
    yield el.text or ''
    for sub in el:
        glyph = tagged(sub)
        if glyph is None:
            yield from all_words(sub)
        else:
            yield glyph
        yield sub.tail or ''

def plain(el):
    return ' '.join(''.join(all_words(el)).split()) if el is not None else ''

def alias_table(filings):
    candidates = defaultdict(set)
    for key, (doc, *_) in filings.items():
        base = doc.removesuffix('_multi')
        for value in [key, doc, base, base.removeprefix('00_')]:
            candidates[value.casefold()].add(key)
    return {a:next(iter(v)) for a, v in candidates.items() if len(v) == 1}

def local_link(el, aliases, citations):
    # No raw href is passed through to the browser. Require both an unambiguous
    # publisher ID and a tagged citation from this exact site in the BC index.
    raw = el.get(HREF, '')
    match = re.fullmatch(r'/legislation/([a-zA-Z0-9_]+)', raw)
    if match and el.get('resource') == 'leg':
        key = aliases.get(match[1].casefold())
        if key in citations:
            return key
    return None

# These four printed titles use the old Insurance Act document ID. Keep the
# exception local to the reviewed sections. A reused ID elsewhere is not proof.
INSURANCE_TITLES = {('96141', 'body:197'): 1, ('328_90', 'body:2'): 1, ('99_2017', 'body:4'): 2}

def section_blocks(key, site, section, aliases, citations, rule_heading, root):
    count = INSURANCE_TITLES.get((key, site))
    if not count:
        return blocks(section, aliases, citations, rule_heading, root)
    old = '12037_00'
    target = '12001'
    matches = [el for el in section.iter(B+'link') if el.get(HREF) == '/legislation/' + old]
    if (old in aliases or target in citations or aliases.get(target) != target or len(matches) != count
            or any(el.get('resource') != 'leg' or plain(el) != 'Insurance Act' for el in matches)):
        raise ValueError(f'{key} {site}: review Insurance Act references')
    result, linked = blocks(section, {**aliases, old: target}, citations | {target}, rule_heading, root)
    if linked.count(target) != count:
        raise ValueError(f'{key} {site}: unexpected Insurance Act link count')
    return result, linked

def inline(el, aliases, citations, linked, nested=None):
    """Leave plain strings compact. Otherwise use a fixed set of inline tokens."""
    if not len(el):
        return trimmed(el.text)
    parts = []
    if el.text:
        parts.append(trimmed(el.text))
    for child in el:
        symbol = tagged(child)
        if symbol is not None and symbol in '()[]{}' and child.tag == I+'graphic' and name(el) == 'line':
            parts.append(['bracket', symbol])
        elif symbol is not None:
            parts.append(symbol)
        elif child.tag in (I+'graphic', I+'a') and (figure := schedule_figure(child, ''.join(all_words(child)))) is not None:
            parts.append(figure)
        elif child.tag == I+'graphic' and not len(child) and not (child.text or '').strip():
            m = re.fullmatch(r'/document/ID/statreg/([A-Za-z0-9_-]+\.(?:gif|jpg))', child.get('href',''))
            if not m or m[1] not in FIGURES:
                raise Layout('image')
            # The body is empty here because this figure has no text in the
            # printed law. The link and its accessible label are separate.
            parts.append(['figure', '', BC+m[1], FIGURES[m[1]]])
        elif child.tag == TABLE and name(el) in {'line', 'text'}:
            parts.append(['grid', table_block(child, aliases, citations, linked)])
        elif name(el) == 'line' and child.tag == 'br' and not len(child) and not child.text:
            parts.append('\n')
        elif name(el) == 'line' and child.tag in {T+'line', B+'text', B+'lefttext'}:
            if parts:
                parts.append('\n')
            value = inline(child, aliases, citations, linked, nested)
            parts.extend(value if isinstance(value, list) else [value])
        elif name(el) == 'line' and child.tag == B+'footnote' and [name(n) for n in child] == ['num','text']:
            parts.extend(['\n', ['sup', index_text(child[0])], ' '])
            value = inline(child[1], aliases, citations, linked, nested)
            parts.extend(value if isinstance(value, list) else [value])
        elif child.tag == I+'hr' and not len(child) and not (child.text or '').strip():
            parts.append(['line', ''])
        elif child.tag in {B+'indent1', B+'indent2', B+'indent3', B+'centertext', B+'righttext'} and name(el) == 'line':
            parts.append([name(child), inline(child, aliases, citations, linked, nested)])
        elif child.tag == B+'paragraph' and el.tag == T+'line':
            parts.extend(cell_paragraph(child, aliases, citations, linked))
        elif child.tag == I+'footnoteref' and not len(child) and re.fullmatch(r'[0-9]+|[*aV]', child.text or ''):
            parts.append(['sup', child.text])
        elif child.tag == I+'aborig-stack-cap' and [n.tag for n in child] == [I+'sub', I+'sup']:
            parts.append(['stack', inline(child, aliases, citations, linked, nested)])
        elif child.tag == I+'aborig-stack-cap' and [n.tag for n in child] in ([], [I+'sup']):
            # Here the accent or superscript belongs to the base consonant.
            value = inline(child, aliases, citations, linked, nested)
            parts.extend(value if isinstance(value, list) else [value])
        elif child.tag == I+'strikethrough':
            parts.append(['strike', inline(child, aliases, citations, linked, nested)])
        elif child.tag in {'sup','em','actname'} and not len(child) and child.text:
            parts.append(['doc' if child.tag=='actname' else child.tag, child.text])
        elif child.tag == I+'abrUnderline' and not len(child) and child.text:
            parts.append(['u', child.text])
        elif child.tag in INLINE:
            link = child.tag == B+'link'
            if link and nested is not None and (child.attrib != nested or not child.get(HREF)):
                raise Layout('layout')
            body = inline(child, aliases, citations, linked, child.attrib if link else nested)
            target = local_link(child, aliases, citations) if link and nested is None else None
            if target:
                linked.append(target)
                parts.append(['law', body, target])
            elif child.tag in (B+'link', I+'a'):
                parts.extend(body if isinstance(body, list) else [body])
            else:
                parts.append([name(child), body])
        else:
            raise Layout('image' if name(child) in {'graphic','img'} else 'layout')
        if child.tail:
            parts.append(trimmed(child.tail))
    return parts

def cell_paragraph(node, aliases, citations, linked):
    """A cell may contain the lettered terms of a bill of lading."""
    if ([el.tag for el in node[:2]] != [B+'num', B+'text'] or len(node[0])
            or (node.text or '').strip() or any((el.tail or '').strip() for el in node)
            or any(el.tag != B+'subparagraph' for el in node[2:])):
        raise Layout('table')
    label = plain(node[0])
    if not re.fullmatch('[a-z]+', label):
        raise Layout('table')
    body = inline(node[1], aliases, citations, linked)
    level = 'indent1' if node.tag == B+'paragraph' else 'indent2'
    result = [[level, [['label', label], ' ', *(body if isinstance(body, list) else [body])]]]
    for sub in node[2:]:
        result.extend(cell_paragraph(sub, aliases, citations, linked))
    return result

def table_block(node, aliases, citations, linked):
    """Read rows in their printed order, respecting row and column spans.
    Complex tables, diagrams and incomplete grids keep their full-layout link.
    """

    def invalid():
        raise Layout('table')

    def clean(el):
        if (el.text or '').strip() or any((item.tail or '').strip() for item in el):
            invalid()

    def cells(el):
        clean(el)
        result = []
        for i, line in enumerate(el):
            if line.tag == I+'br' and tagged(line) == '\n':
                result.append('\n')
                continue
            if line.tag != T+'line':
                invalid()
            if i and el[i-1].tag != I+'br':
                result.append('\n')
            value = inline(line, aliases, citations, linked)
            result.extend(value if isinstance(value, list) else [value])
        return result

    def number(text):
        if not re.fullmatch('[1-9][0-9]?', text):
            invalid()
        return int(text)

    clean(node)
    if [item.tag for item in node] not in [[T+'tgroup'], [T+'tcaption', T+'tgroup']]:
        invalid()
    caption = cells(node[0]) if len(node)==2 else []
    group = node[-1]
    clean(group)
    width = number(group.get('cols', ''))
    if width > 64 or node.get('style') not in {'1', '2', '3', '4', '31'}:
        invalid()
    specs = group.findall(T+'colspec')
    header = group.find(T+'thead')
    body = group.find(T+'tbody')
    if body is None or list(group) != specs + ([header] if header is not None else []) + [body]:
        invalid()
    # The published HTML copies colname, namest and nameend as attributes.
    # Those identifiers do not position a cell in a browser. In particular
    # they can repeat within a row. Use the actual spans and preserve the
    # printed cell order, including named but empty cells.
    if any(len(spec) or (spec.text or '').strip() for spec in specs):
        invalid()

    def grid(source):
        clean(source)
        rows = []
        for row in source:
            if row.tag != T+'trow':
                invalid()
            clean(row)
            items = []
            for entry in row:
                if entry.tag != T+'entry':
                    invalid()
                cols = number(entry.get('colspan', '1'))
                down = number(entry.get('rowspan', '1'))
                align = entry.get('align', 'left')
                vertical = entry.get('valign') or row.get('valign') or source.get('valign','top')
                if align not in {'left','right','center','justify'} or vertical not in {'top','middle','center','bottom'}:
                    invalid()
                if entry.get('nowrap', '0') not in {'0','1'}:
                    invalid()
                cell = [cols, down, align, 'middle' if vertical == 'center' else vertical,
                        cells(entry), entry.get('nowrap')=='1']
                # Keep printed grouping in either theme, including nested tables.
                if 'bgcolor' in entry.attrib:
                    shade = {'#CCCCCC':'gray', 'lightgrey':'gray', '#000000':'black'}.get(entry.get('bgcolor'))
                    if not shade:
                        invalid()
                    cell.append({'shade': shade})
                items.append(cell)
            rows.append(items)
        return rows
    headers = grid(header) if header is not None else []
    rows = grid(body)
    if not rows:
        invalid()
    return dict(caption=caption, headers=headers, rows=rows, ruled=node.get('style') == '2', centered=node.get('style') in {'1', '2'})


def leaves(x):
    if isinstance(x, dict):
        return leaves(x['caption']) + ''.join(leaves(cell[4]) for row in x['headers'] + x['rows'] for cell in row)
    if isinstance(x, str):
        return x
    return ''.join(item if isinstance(item,str) else leaves(item[1]) for item in x)

def blocks(section, aliases, citations, rule_heading=None, root=None):
    """Rows are depth, optional number, text and optional editorial role."""
    output = []
    linked = []
    def walk(el, depth):
        if (el.text or '').strip():
            raise Layout('layout')
        label = ''
        for child in el:
            tag = child.tag
            if (child.tail or '').strip():
                raise Layout('layout')
            if (tag == B+'marginalnote' and el is section) or child is rule_heading:
                continue
            if tag == B+'num':
                if el is section:
                    continue
                if label or any(n.tag not in {I+'em', I+'br', I+'strong'} for n in child.iter() if n is not child):
                    raise Layout('number')
                label = index_text(child)
                if len(child) and not re.fullmatch(r'[a-z]{1,5}|[0-9]+(?:\.[0-9]+)?(?:[a-z]|\)-\([0-9]+(?:\.[0-9]+)?)?', label):
                    raise Layout('number')
                continue
            if tag == B+'division' and el.tag == B+'rule':
                if label or not len(child) or any(n.tag != B+'subrule' and (i or n.tag != B+'text') for i,n in enumerate(child)):
                    raise Layout('layout')
                walk(child, depth)
            elif tag in {B+'centertext', B+'lefttext', B+'indent4'} or el.tag == B+'division' and tag == B+'text':
                if label:
                    raise Layout('number')
                value = inline(child, aliases, citations, linked)
                if tag == B+'indent4':
                    output.append([4, '', value])
                elif tag == B+'lefttext':
                    output.append([depth, '', value, 'editorialnote'])
                elif tag == B+'text':
                    output.append([depth, '', [['strong', value]], 'submarginalnote'])
                else:
                    output.append([depth, '', value, 'submarginalnote'])
            elif tag in BLOCKS or tag == B+'marginalnote':
                if tag == B+'hnote' and len(child)==1 and child[0].tag == tag and not (child.text or '').strip() and not (child[0].tail or '').strip():
                    child = child[0]
                body = inline(child, aliases, citations, linked)
                if tag != B+'text':
                    role = 'submarginalnote' if tag == B+'marginalnote' else name(child)
                    output.append([depth, '', body, role])
                else:
                    output.append([depth, label, body])
                    label = ''
            elif tag in BRANCHES or tag == B+'definition':
                if label:
                    output.append([depth, label, ''])
                    label = ''
                walk(child, depth+1)
            else:
                if tag == TABLE:
                    if label:
                        output.append([depth, label, ''])
                        label = ''
                    output.append([depth, '', table_block(child, aliases, citations, linked), 'table'])
                    continue
                if name(child) in {'img','graphic'}:
                    raise Layout('image')
                raise Layout('layout')
        if label:
            raise Layout('number')
    walk(section, 0)
    if not output or not any(leaves(row[2]).strip() for row in output):
        raise Layout('empty')
    # No rendered body may omit or reorder a non-whitespace character.
    without_space = lambda v: re.sub(r'\s+', '', v)
    words = ''.join(''.join(all_words(child)) for child in section
                    if child.tag not in {B+'marginalnote',B+'num'} and child is not rule_heading)
    render = ''.join(r[1]+leaves(r[2]) for r in output)
    if without_space(render) != without_space(words):
        raise Layout('format')
    refs = list(dict.fromkeys(n.text for n in section.iter(I+'footnoteref')))
    if refs:
        if root is None:
            raise Layout('layout')
        notes = defaultdict(list)
        for note in root.iter(B+'footnote'):
            notes[index_text(note.find(B+'num')).removesuffix('.')].append(note)
        for ref in refs:
            # A note already printed in a cell stays beside that cell.
            if any(index_text(n.find(B+'num')).removesuffix('.') == ref for n in section.iter(B+'footnote')):
                continue
            if len(notes[ref]) != 1:
                raise Layout('layout')
            note = notes[ref][0]
            if ([n.tag for n in note] != [B+'num', B+'text'] or len(note[0]) or
                    any(True for tag in (I+'footnoteref', B+'link') for _ in note.iter(tag))):
                raise Layout('layout')
            body = inline(note[1], {}, set(), [])
            value = [['sup', index_text(note[0])], ' ', *(body if isinstance(body, list) else [body])]
            if without_space(leaves(value)) != without_space(plain(note)):
                raise Layout('format')
            output.append([0, '', value, 'editorialnote'])
    return output, linked
