"""Read complete form schedules while retaining every quoted section at its original address."""
from collections import Counter
import re
from urllib.parse import quote
import build_law_forms as forms
import build_law_markup as law
from build_law_markup import B, I, plain, leaves

SITE = 'sch1:forms'
TITLE = 'Appendix A — List of Forms'
# A full schedule goes immediately before its separately addressable quotation.
SCHEDULES = {'168_2009': (TITLE, 'sch1:'), '1_98': ('Schedule', 'sch1:45')}
BUILDERS = (
    ('(Section 3 (2))', 'Notice of Interest'),
    ('(Section 7 (4))', 'Notice of Certification of Completion'),
    ('(Section 7 (10))', 'Certification of Completion'),
    ('(Section 13 (2))', 'Notice to Garnishor'),
    ('(Sections 15, 16, 18)', 'Claim of Lien'),
    ('(Section 33 (3))', 'Notice to Commence an Action'),
)

PRINTED = 'Link to fillable forms'
ADDRESS = ('http://www2.gov.bc.ca/gov/content/justice/courthouse-services/'
           'documents-forms-records/court-forms/sup-civil-forms')
# The edition contains 24 linked attachments. Only known filenames for
# the exact printed forms can become external links.
FILES = {
    **{n: '165_2024 F' + n for n in
       '15 16 17.2 20 20.1 30.001 33.1 38 41 60 78 80 83 109 118 120'.split()},
    **{n: '105_2026_Form ' + n for n in '17 32 33 33.01 68 117.1'.split()},
    **{n: '152_2025_Form_' + n for n in ['37', '117']}
}


def check(test, message):
    if not test:
        raise ValueError('Recheck quoted form schedule: ' + message)


def civil_quote(root, schedule):
    """The embedded text is a quotation of rule 13-4(2), not a new rule."""
    units = [e for e in schedule.iter() if e.tag in law.UNITS]
    check(len(units) == 1 and units[0].tag == B+'section', 'nested unit')
    unit = units[0]
    container = [e for e in schedule.findall(B+'form') if unit in e]
    check(len(container) == 1 and container[0][-1] is unit and len(container[0]) >= 3
          and plain(container[0][0]) == 'Form 59.1 (Rule 13-4 (10) )'
          and plain(container[0][-2]) == 'Rule 13-4 (2) of the Supreme Court Civil Rules states:'
          and [n.tag for n in unit] == [B+'marginalnote', B+'num', B+'subsection']
          and plain(unit[0]) == 'Examination of judgment debtor'
          and unit[1].text == '\u00a0', 'quotation heading')
    originals = [sub for rule in root.iter(B+'rule') if plain(rule.find(B+'num')) == '13-4'
                 for sub in rule.findall(B+'subrule') if plain(sub.find(B+'num')) == '2']
    check(len(originals) == 1 and plain(unit) == plain(originals[0]), 'quotation text')
    body, links = law.blocks(unit, {}, set(), root=root)
    check(not links and [row[1] for row in body] == list('2abcdefg'), 'quotation labels')
    return unit, [[0, '', plain(unit[0]) + unit[1].text, 'submarginalnote'], *body]


def builders_quote(root, schedule):
    """Use the regulation's own section 45 quotation, even where the Act now differs."""
    check(plain(root.find(law.REG+'acttitle')) == 'Builders Lien Act'
          and plain(root.find(law.REG+'title')) == 'Builders Lien Forms Regulation',
          'authorizing Act')
    groups = schedule.findall(B+'form')
    check(len(groups) == len(BUILDERS) and list(schedule[1:]) == groups, 'Builders Lien form count')
    for number, (group, (sections, title)) in enumerate(zip(groups, BUILDERS), 1):
        check([plain(n) for n in group[:4]] == ['Form '+str(number), 'Builders Lien Act', sections, title]
              and group[0].tag == B+'formtitle' and len(group.findall(B+'formtitle')) == 1
              and all(n.tag == B+'centertext' for n in group[1:4]), 'Builders Lien Form '+str(number))
    unit = groups[4][-1]
    check([e for e in schedule.iter() if e.tag in law.UNITS] == [unit]
          and unit.tag == B+'section' and plain(groups[4][-2]) == 'NOTE: Section 45 of the Builders Lien Act provides as follows:'
          and [n.tag for n in unit] == [B+'num', B+'subsection', B+'subsection']
          and plain(unit[0]) == '45', 'Form 5 quotation')
    body, links = law.blocks(unit, {}, set(), root=root)
    check(not links and [row[1] for row in body] == ['1', '2']
          and '$2 000 or the amount' in leaves(body[1][2]), 'section 45 wording')
    return unit, [[0, '', plain(unit[0]), 'submarginalnote'], *body]


def index_targets(root, positions, unit, excerpt):
    names = Counter(a.get('name') for a in root.iter(I+'a') if a.get('name'))
    destinations, codes = {}, {}
    # Compute final positions before emitting the index. The quotation adds
    # its rows in the middle of the schedule, replacing one XML node.
    extra = 0
    for number, el in enumerate(positions):
        if el is unit:
            extra = len(excerpt)-1
        if el.tag != B+'formtitle':
            continue
        match = re.match(r'^Form ([0-9]+(?:\.[0-9]+)?)(?: |$)', plain(el))
        code = match[1] if match else '90-107'
        key = 'Form' + code
        check((match or plain(el) == 'Forms 90 to 107') and len(el.findall(I+'a')) == 1
              and el[0].tag == I+'a' and el[0].get('name') == key and names[key] == 1,
              'form title ' + key)
        destinations['#'+key] = [number + extra]
        codes[el] = code
    check(len(destinations) == len(codes) == 122, 'form count')
    return destinations, codes


def quoted_forms(key, root, schedule):
    """Expand the inspected quotation in place. Keep the unmodified outline too."""
    label, _ = SCHEDULES[key]
    check(next(root.iter(B+'schedule')) is schedule and plain(schedule[0]) == label
          and schedule[0].tag == B+'scheduletitle', 'title')
    check(not any(e.tag in {B+'link', B+'footnote', I+'footnoteref'} for e in schedule.iter()),
          'citations or footnotes')
    check(all(law.tagged(g) in forms.GLYPHS for g in schedule.iter(I+'graphic')), 'graphic')
    for container in [schedule, *schedule.findall(B+'form')]:
        check(len(container) and not (container.text or '').strip()
              and not any((node.tail or '').strip() for node in container), 'loose text')
    positions = list(forms._rows(schedule))
    if key == '168_2009':
        unit, excerpt = civil_quote(root, schedule)
        destinations, codes = index_targets(root, positions, unit, excerpt)
        files = FILES
    else:
        unit, excerpt = builders_quote(root, schedule)
        destinations, codes, files = {}, {}, {}
        check(not any(e.tag in (I+'a', I+'graphic') for e in schedule.iter()), 'unexpected attachment')
    rows, linked, index, attachments = [], [], [], []
    current = None
    for node in positions:
        tag = node.tag
        if node is unit:
            rows.extend(excerpt)
            continue
        if tag == law.TABLE:
            rows.append([0, '', forms._grid(node, {}, {}, set(), linked), 'table'])
            continue
        check(tag in forms.ROLES or tag in forms.INDENTS, 'unexpected block ' + law.name(node))
        if node in codes:
            current = codes[node]
        href = node[0].get('href') if len(node) == 1 and node[0].tag == I+'a' else None
        if href in destinations:
            check(current is None and tag == B+'lefttext', 'index')
            value = forms._line(node, destinations, {}, set(), linked)
            index.append(href)
        elif href:
            check(tag == B+'centertext' and not (node.text or '').strip()
                  and not (node[0].tail or '').strip() and not len(node[0]), 'attachment layout')
            text = node[0].text
            if current is None:
                check(not rows and href == ADDRESS and text == PRINTED, 'printed address')
                value = [['address', PRINTED, ADDRESS]]
            else:
                check(current in files and href == '/document/ID/statreg/'+files[current]
                      and text and text.strip(), 'attachment for ' + current)
                value = [['figure', text, law.BC+quote(files[current]), text]]
                attachments.append(current)
        else:
            value = law.inline(node, {}, set(), linked)
        role = forms.ROLES.get(tag, 'lefttext')
        if not len(node) and not (node.text or '').strip():
            role = 'space'
        rows.append([forms.INDENTS.get(tag, 0), '', value, role])
    check(not linked and index == list(destinations) and Counter(attachments) == Counter(files.keys())
          and len(list(schedule.iter(I+'a'))) == 2*len(index)+len(attachments)+int(bool(destinations)), 'links')
    for href, token in zip(index, (t for row in rows for t in forms._tokens(row[2], 'formref')), strict=True):
        target = rows[token[2]]
        check(target[3] == 'formtitle' and destinations[href] == token[2:], 'index target')
    # Match everything except ASCII layout whitespace. This includes the
    # numbered quotation labels and all non-breaking spaces in form blanks.
    compact = lambda text: re.sub(r'[ \t\n\r]+', '', text)
    source = ''.join(''.join(law.all_words(n)) for n in schedule[1:])
    shown = ''.join(r[1]+leaves(r[2]) for r in rows)
    check(compact(source) == compact(shown), 'text or order')
    return rows


def appendix(root, schedule):
    """Civil Appendix A entry point for existing verification tools."""
    return quoted_forms('168_2009', root, schedule)
