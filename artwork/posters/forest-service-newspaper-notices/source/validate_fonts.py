#!/usr/bin/env python3
"""Independently validate the packaged and embedded notice fonts.

Checks actual SVG/CSS/font bytes, not the artwork builder's validation output:
  * outlined masters have no live text or images; both variants have unique IDs;
  * font-config roles match reviewed font-identities.json names and SHA-256 hashes;
  * embedded @font-face bytes equal the selected packaged font, including weight/style;
  * every live text run has a matching embedded face and every character has a cmap entry.

The identity manifest is deliberately not refreshed by this validator. An
intentional font replacement requires reviewing its name/source and updating the
manifest separately. CSS outside this package's explicit font declarations is
rejected instead of guessed. Browser font loading is checked separately.
"""
from pathlib import Path
from collections import Counter, defaultdict
import argparse
import base64
import hashlib
import io
import json
import re
import xml.etree.ElementTree as ET

from fontTools.ttLib import TTFont

PACKAGE = Path(__file__).resolve().parents[1]
SVG = 'http://www.w3.org/2000/svg'
FONT_PROPERTIES = {'font-family', 'font-weight', 'font-style'}
HEADLINE = {'family': 'PofBC Forest Newspaper Display', 'file': 'PofBC-Forest-Newspaper-Display.ttf'}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def declarations(text):
    """Split CSS declarations without splitting the semicolon in a data URL."""
    parts, start, depth, quote, escaped = [], 0, 0, None, False
    for index, char in enumerate(text):
        if escaped:
            escaped = False
            continue
        if char == '\\':
            escaped = True
            continue
        if quote:
            if char == quote:
                quote = None
            continue
        if char in '\"\'':
            quote = char
        elif char == '(':
            depth += 1
        elif char == ')':
            depth -= 1
        elif char == ';' and depth == 0:
            parts.append(text[start:index]); start = index+1
    parts.append(text[start:])
    result = {}
    for part in parts:
        if ':' in part:
            key, value = part.split(':', 1)
            result[key.strip().lower()] = value.strip()
    return result


def family(value):
    value = value.strip()
    if value.startswith(('\"', "'")):
        end = value.find(value[0], 1)
        assert end > 0, f'Invalid quoted font family: {value}'
        return value[1:end]
    first = value.split(',', 1)[0].strip()
    assert first and all(re.fullmatch(r'-?[_a-zA-Z][-_a-zA-Z0-9]*', token) for token in first.split()), f'Invalid unquoted font family: {value}'
    return first


def weight(value):
    value = str(value).strip()
    value = {'normal': '400', 'bold': '700'}.get(value, value)
    assert value.isdigit() and 1 <= int(value) <= 1000, f'Use an explicit static font weight: {value}'
    return str(int(value))


def face_key(properties):
    style = properties.get('font-style', 'normal').strip()
    assert style in {'normal', 'italic', 'oblique'}, f'Unsupported font style: {style}'
    return (family(properties['font-family']), weight(properties.get('font-weight', '400')), style)


def config_key(setting):
    return (setting['family'], weight(setting.get('css_weight', 400)), setting.get('css_style', 'normal'))


def font_info(data):
    font = TTFont(io.BytesIO(data), recalcTimestamp=False)
    names = font['name']
    return {
        'full_name': names.getDebugName(4),
        'postscript_name': names.getDebugName(6),
        'families': sorted({name for name in [names.getDebugName(1), names.getDebugName(16)] if name}),
        'weight_class': int(font['OS/2'].usWeightClass),
        'cmap': set((font.getBestCmap() or {}).keys()),
        'sha256': digest(data),
    }


def font_properties(properties):
    assert 'font' not in properties, 'Font shorthand requires an explicit validator extension; it must not silently fall back'
    relevant = {key: value for key, value in properties.items() if key in FONT_PROPERTIES}
    assert not any('!important' in value for value in relevant.values()), 'Important font declarations require explicit cascade handling'
    return relevant


def svg_inventory(path):
    root = ET.parse(path).getroot()
    ids = [node.get('id') for node in root.iter() if node.get('id')]
    duplicates = [identifier for identifier,count in Counter(ids).items() if count > 1]
    assert not duplicates, f'{path.name}: duplicate IDs: {duplicates}'
    counts = Counter(node.tag.rsplit('}', 1)[-1] for node in root.iter())
    return root, {'sha256': digest(path.read_bytes()), 'bytes': path.stat().st_size,
                  'text_elements': counts['text'], 'image_elements': counts['image'],
                  'path_elements': counts['path'], 'ids_unique': True, 'id_count': len(ids)}


def embedded_faces(root, expected):
    css = '\n'.join(node.text or '' for node in root.findall(f'.//{{{SVG}}}style'))
    faces = {}
    for match in re.finditer(r'@font-face\s*\{([^{}]*)\}', css):
        props = declarations(match.group(1)); key = face_key(props)
        assert key not in faces, f'Duplicate @font-face descriptor: {key}'
        assert key in expected, f'Unreviewed embedded face: {key}'
        source = props.get('src', '')
        urls = re.findall(r'url\(\s*[\"\']?([^\"\')]+)[\"\']?\s*\)', source)
        assert len(urls) == 1 and urls[0].startswith('data:') and ';base64,' in urls[0], f'{key}: font must be one embedded base64 data URL'
        assert 'local(' not in source, f'{key}: font must not depend on an installed local face'
        data = base64.b64decode(urls[0].split(';base64,', 1)[1], validate=True)
        chosen = expected[key]
        assert data == chosen['bytes'], f'{key}: embedded bytes differ from the selected packaged font'
        info = font_info(data)
        assert info['sha256'] == chosen['identity']['sha256'], f'{key}: embedded font hash differs from reviewed identity'
        assert info['full_name'] == chosen['identity']['full_name'], f'{key}: embedded full font name differs'
        faces[key] = info
    assert faces, 'Editable SVG contains no embedded font faces'
    # These notices set their font properties explicitly on SVG text. Only simple
    # type/universal font rules are supported; unhandled selectors fail visibly.
    remaining = re.sub(r'@font-face\s*\{[^{}]*\}', '', css)
    rules = []
    for selector, body in re.findall(r'([^{}]+)\{([^{}]*)\}', remaining):
        props = font_properties(declarations(body))
        if not props:
            continue
        selectors = [part.strip() for part in selector.split(',')]
        assert all(part in {'*', 'svg', 'text', 'tspan'} for part in selectors), f'Unsupported font selector: {selector}'
        rules.append((selectors, props))
    return faces, rules


def used_faces(root, faces, rules):
    uses = defaultdict(set)
    runs = defaultdict(int)

    def check_text(text, props):
        if not text:
            return
        key = face_key(props)
        assert key in faces, f'Live text requests a face absent from @font-face: {key}'
        chars = set(re.sub(r'[\t\r\n]', ' ', text))
        missing = sorted(char for char in chars if ord(char) not in faces[key]['cmap'])
        assert not missing, f'{key}: missing glyphs {[(char, f"U+{ord(char):04X}") for char in missing]}'
        uses[key].update(chars); runs[key] += 1

    def visit(node, inherited, in_text=False):
        tag = node.tag.rsplit('}', 1)[-1]
        props = dict(inherited)
        props.update(font_properties(node.attrib))
        for selectors, declarations_ in rules:
            if '*' in selectors or tag in selectors:
                props.update(declarations_)
        props.update(font_properties(declarations(node.get('style', ''))))
        active = in_text or tag == 'text'
        if active and tag not in {'title', 'desc', 'metadata', 'style'}:
            check_text(node.text, props)
        for child in node:
            if child.tag.rsplit('}',1)[-1] not in {'title','desc','metadata','style'}:
                visit(child, props, active)
            if active:
                check_text(child.tail, props)

    visit(root, {'font-family': 'serif', 'font-weight': '400', 'font-style': 'normal'})
    return [{'family': key[0], 'weight': key[1], 'style': key[2], 'runs': runs[key],
             'used_characters': len(chars), 'missing_characters': [],
             'full_name': faces[key]['full_name'], 'sha256': faces[key]['sha256']}
            for key,chars in sorted(uses.items())]


def validate(package):
    repo = package.parents[2]
    config = json.loads((package/'source/font-config.json').read_text())
    identities = json.loads((package/'source/font-identities.json').read_text())['fonts']
    settings = dict(config); settings['headline'] = HEADLINE
    assert set(settings) == set(identities), 'Reviewed identity roles differ from font-config plus the custom headline'
    expected, packaged_report = {}, []
    for role, setting in settings.items():
        identity = identities[role]
        assert setting['file'] == identity['file'], f'{role}: configured filename differs from reviewed choice'
        key = config_key(setting)
        assert key == (identity['family'], weight(identity['css_weight']), identity['css_style']), f'{role}: CSS family/weight/style differs from reviewed choice'
        assert setting.get('weight') == identity.get('instance_weight'), f'{role}: instanced source weight differs from reviewed choice'
        path = package/'fonts'/setting['file']; data = path.read_bytes(); info = font_info(data)
        assert info['sha256'] == identity['sha256'], f'{role}: packaged font changed after identity review'
        assert info['full_name'] == identity['full_name'], f'{role}: wrong full font name {info["full_name"]}'
        assert info['postscript_name'] == identity['postscript_name'], f'{role}: wrong PostScript name'
        assert info['weight_class'] == identity['font_weight_class'], f'{role}: wrong intrinsic font weight class'
        assert setting['family'] in info['families'], f'{role}: configured family is absent from the font name table'
        if setting.get('source'):
            assert setting['source'] == identity['source'], f'{role}: configured source path differs from reviewed choice'
            source_info = font_info((repo/setting['source']).read_bytes())
            assert source_info['sha256'] == identity['source_sha256'], f'{role}: source font bytes differ from reviewed choice'
            assert source_info['full_name'] == identity['source_full_name'], f'{role}: source full font name differs'
            if setting.get('ready'):
                assert source_info['sha256'] == info['sha256'], f'{role}: an unmodified ready font was changed'
        assert key not in expected, f'Duplicate configured CSS face: {key}'
        expected[key] = {'bytes': data, 'identity': identity}
        packaged_report.append({'role': role, 'file': setting['file'], 'family': key[0], 'weight': key[1], 'style': key[2],
                                'full_name': info['full_name'], 'postscript_name': info['postscript_name'],
                                'sha256': info['sha256'], 'cmap_codepoints': len(info['cmap'])})
    notices = {}
    for name in ['paul-bunyan', 'hold-that-match']:
        outlined = repo/'src/posters/forest-service'/f'{name}.svg'
        _, master = svg_inventory(outlined)
        assert master['text_elements'] == 0 and master['image_elements'] == 0, f'{name}: outlined master contains text or images'
        root, editable = svg_inventory(package/f'{name}-editable.svg')
        assert editable['text_elements'] > 0 and editable['image_elements'] == 0, f'{name}: editable companion must contain live text and no images'
        faces, rules = embedded_faces(root, expected)
        used = used_faces(root, faces, rules)
        notices[name] = {'outlined': master, 'editable': editable, 'embedded_faces': len(faces),
                         'used_faces': used, 'all_used_characters_covered': True,
                         'embedded_bytes_match_reviewed_font_files': True}
    return {'result': 'passed', 'method': 'Independent actual SVG/CSS, embedded font bytes and OpenType name/cmap tables; fixed reviewed identity manifest',
            'packaged_fonts': packaged_report, 'notices': notices,
            'limits': 'Font integrity and coverage do not establish historical typeface identity. Actual browser loading and visual layout are verified separately.'}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--package', type=Path, default=PACKAGE)
    parser.add_argument('--json', type=Path)
    args = parser.parse_args()
    try:
        report = validate(args.package.resolve())
    except (AssertionError, KeyError, ValueError, OSError) as error:
        report = {'result': 'failed', 'error': str(error)}
    output = json.dumps(report, indent=2) + '\n'
    if args.json:
        args.json.write_text(output)
    print(output)
    raise SystemExit(0 if report['result'] == 'passed' else 1)
