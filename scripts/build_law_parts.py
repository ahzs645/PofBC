"""Distinguish repeated numbers using the containers and headings around them.
Only the reviewed instruments are split. Unqualified citations keep the choice
of every occurrence, since identical locations are ambiguous.
"""
from collections import Counter
import re

NS = '{http://www.gov.bc.ca/2013/bclegislation}'
SEPARATOR = ' · '
EXPECTED = {
    '24001': 2, '02029': 188, '60261': 2, '533_95': 4, '261_93': 2,
    '168_2009': 8, '169_2009': 8, '387_99': 9, '490_88': 10,
    '1_2000': 54, '43_2000': 2, '190_84': 80
}


def split_sites(root, key, source, plain):
    if key not in EXPECTED:
        return None
    seen = Counter()
    counts = Counter(s for s, *_ in source)
    parents = {child: node for node in root.iter() for child in node}
    order, labels, titles, paths = [], {}, {}, {}

    for site, unit, schedule, path in source:
        seen[site] += 1
        repeated = counts[site] > 1
        code = site + '~' + str(seen[site]) if repeated else site
        order.append(code)
        ctx, number = site.split(':')
        # Numbers 10 and 11 in the Convention are unique, but still belong
        # to an Article. Other unique entries retain their ordinary labels.
        if not repeated and not (key == '02029' and ctx == 'sch1'):
            continue
        parent = parents[unit]
        before = list(parent)[:list(parent).index(unit)]
        title = plain(unit.find(NS+'marginalnote'))
        section = 's. ' + number.rstrip('.') if number else ''

        def preceding(tag, pattern):
            for node in reversed(before):
                if node.tag == NS+tag:
                    text = plain(node)
                    if re.match(pattern, text):
                        return text
            raise ValueError(f'{key} {code} missing {tag} {pattern}')

        if key == '02029':
            first = preceding('schedulesubtitle', r'^(?:PREAMBLE|Article \d+)$')
            latest = next((plain(node) for node in reversed(before) if node.tag == NS+'centertext'
                           and re.fullmatch(r'ANNEX [12]', plain(node))), '')
            if latest:
                location = [schedule, latest.title()]
                title = preceding('centertext', r'^CONFIDENTIALITY AND PERSONAL DATA PROTECTION NOTICE$')
            elif first == 'PREAMBLE':
                location = [schedule, 'Preamble']
                title = 'Preamble'
            elif first == 'Article 65' and plain(unit).startswith('IN WITNESS WHEREOF'):
                location = [schedule, 'Signatures']
                title = 'Signatures'
            else:
                heading = preceding('centertext', r'.')
                location = [schedule, first, 'para. ' + number.rstrip('.') if number else '']
                title = heading
        elif key == '190_84':
            region = preceding('centertext', r'^Region [1-8] — ')
            part = preceding('centertext', r'^Part [23] — ')
            location = [schedule, part.partition(' — ')[0], section]
            path = [region, part]
        elif key in {'168_2009', '169_2009'}:
            form = plain(parent.find(NS+'formtitle'))
            if not re.fullmatch(r'Schedule [134]', form):
                raise ValueError('Recheck court fees')
            location = [schedule, form, section]
        elif key == '1_2000':
            caption = preceding('centertext', r'^Item \d+')
            match = re.fullmatch(r'(Item \d+(?:\.\d+)?)(?:\s*[:—-]\s*| +)(.*)', caption)
            if not match:
                raise ValueError(caption)
            area = ''
            if schedule in {'Form 81-101F1', 'Form 81-101F3'}:
                part = preceding('centertext', r'^Part (?:[AB]|I{1,2}) — ')
                area = part.partition(' — ')[0]
                path = [part]
            location = [schedule, area, match[1]]
            title = match[2]
        elif key == '490_88':
            heading = preceding('centertext', r'^(?:\[Band Name\]|Schedule to the)')
            location = [schedule, heading, section]
        elif key == '387_99':
            heading = preceding('centertext', r'^Class [IV]+ ')
            location = [schedule, re.match(r'Class [IV]+', heading)[0], section]
            path = [heading]
        elif key in {'24001', '43_2000'}:
            location = [path[-1].split(SEPARATOR)[0], section]
        elif key == '60261':
            location = [preceding('subheading', '^Sidney$'), section, title]
        elif key in {'533_95', '261_93'}:
            location = [title]
        else:
            raise ValueError(key)
        labels[code] = SEPARATOR.join(word for word in location if word)
        if title:
            titles[code] = title
        if path:
            paths[code] = path
    if sum('~' in code for code in order) != EXPECTED[key]:
        raise ValueError(f'Check the number of distinct positions in {key}')
    if not all(labels.values()) or len(set(labels.values())) != len(labels):
        raise ValueError((key, [k for k,v in Counter(labels.values()).items() if v!=1][:5]))
    return dict(order=order, labels=labels), titles, paths
