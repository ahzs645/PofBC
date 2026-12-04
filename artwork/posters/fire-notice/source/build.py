#!/usr/bin/env python3
"""Rebuild the Fire Notice from designed glyphs, licensed type and measured layout.

Production artwork reads no pixels. The optional review uses the photograph only
for registration/comparison. Run from anywhere: python path/to/source/build.py
Requires fonttools, pymupdf, Pillow, numpy and scipy.
"""
from pathlib import Path
from functools import lru_cache
from copy import deepcopy
import base64
import hashlib
import io
import json
import xml.etree.ElementTree as ET

import fitz
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parents[2]
SOURCE = ROOT / 'source'
LAYOUT = json.loads((SOURCE / 'layout.json').read_text())
GLYPHS = json.loads((SOURCE / 'headline-glyphs.json').read_text())
REGISTRATION = json.loads((SOURCE / 'registration.json').read_text())
ARMS_PATH = REPO / 'research/identity/arms-variants-2026-11-14/reference/reconstruction-hatched-line.svg'
FONT_SOURCE = REPO / 'artwork/notices/rule-of-road/fonts/LibreFranklin-VF.ttf'
FONT_LICENSE = FONT_SOURCE.with_name('librefranklin-OFL.txt')
SVG = 'http://www.w3.org/2000/svg'
INKSCAPE = 'http://www.inkscape.org/namespaces/inkscape'
ET.register_namespace('', SVG)
ET.register_namespace('inkscape', INKSCAPE)


def element(tag, attributes=None, text=None):
    result = ET.Element(f'{{{SVG}}}{tag}', attributes or {})
    if text is not None:
        result.text = text
    return result


def layer(root, identifier, label):
    group = element('g', {'id': f'fn-{identifier}', f'{{{INKSCAPE}}}groupmode': 'layer', f'{{{INKSCAPE}}}label': label})
    root.append(group)
    return group


@lru_cache(maxsize=4)
def font(weight):
    return instantiateVariableFont(TTFont(FONT_SOURCE, recalcTimestamp=False), {'wght': weight})


@lru_cache(maxsize=200)
def outlines(text, weight):
    f = font(weight)
    glyph_set = f.getGlyphSet()
    cmap = f.getBestCmap()
    # 0.001 font-unit precision is far below one output pixel and keeps the
    # variable-font interpolation from bloating every outline with long floats.
    path = SVGPathPen(glyph_set, ntos=lambda value: f'{value:.3f}'.rstrip('0').rstrip('.') if value else '0')
    bounds = BoundsPen(glyph_set)
    advance = 0
    for char in text:
        name = cmap.get(ord(char))
        if name is None:
            raise ValueError(f'Missing glyph {char!r}')
        transform = (1, 0, 0, 1, advance, 0)
        glyph_set[name].draw(TransformPen(path, transform))
        glyph_set[name].draw(TransformPen(bounds, transform))
        advance += f['hmtx'].metrics[name][0]
    return path.getCommands(), bounds.bounds, advance


def type_instances():
    """Small, explicitly renamed OFL derivatives for portable editable SVGs."""
    content = ''.join(line['text'] for line in LAYOUT['lines']) + ' '
    (ROOT / 'fonts/OFL-Libre-Franklin.txt').write_text('\n'.join(line.rstrip() for line in FONT_LICENSE.read_text().splitlines()) + '\n')
    for weight in [650, 700]:
        f = deepcopy(font(weight))
        options = subset.Options()
        options.name_IDs = ['*']
        options.name_legacy = True
        options.name_languages = ['*']
        sub = subset.Subsetter(options=options)
        # Keep ordinary Latin editing usable, not just the words on this sheet.
        sub.populate(text=content, unicodes=list(range(0x20, 0x180)) + list(range(0x2000, 0x2070)) + [0x20AC])
        sub.subset(f)
        family = f'PofBC Notice Text {weight}'
        names = {1: family, 2: 'Regular', 3: f'{family} 1.0; Libre Franklin derivative', 4: family,
                 6: f'PofBCNoticeText{weight}', 16: family, 17: 'Regular',
                 10: f'Subset of Libre Franklin at weight {weight} for this reconstructed notice. Original historical face unidentified.'}
        for record in f['name'].names:
            if record.nameID in names:
                record.string = names[record.nameID].encode(record.getEncoding(), errors='replace')
        f.recalcTimestamp = False
        f.save(ROOT / f'fonts/PofBC-Notice-Text-{weight}.ttf')


def placements(line):
    """One cap height and baseline per line; justified lines vary word spaces."""
    weight = line['weight']
    cap = outlines('H', weight)[1][3]
    sy = line['cap_height'] / cap
    if line.get('mode') != 'justify':
        d, bounds, _ = outlines(line['text'], weight)
        sx = line['width'] / (bounds[2] - bounds[0])
        return [(line['text'], d, sx, sy, line['x'] - bounds[0] * sx, line['baseline'])]
    words = line['text'].split(' ')
    shapes = [outlines(word, weight) for word in words]
    natural = sum(b[2] - b[0] for _, b, _ in shapes) * sy
    # Preserve face proportions across all four justified lines. Set width 1.025.
    sx = sy * 1.025
    gap = (line['width'] - natural * 1.025) / max(1, len(words) - 1)
    if gap < 0:
        raise ValueError(f'Negative word spacing: {line["id"]}')
    x = line['x']
    output = []
    for word, (d, bounds, _) in zip(words, shapes):
        output.append((word, d, sx, sy, x - bounds[0] * sx, line['baseline']))
        x += (bounds[2] - bounds[0]) * sx + gap
    return output


def map_source(x, y):
    v = np.asarray(REGISTRATION['source_to_destination_homography']) @ [x, y, 1]
    return v[:2] / v[2]


def build_svg(editable=False):
    page = element('svg', {'viewBox': '0 0 1000 1400', 'width': '1000', 'height': '1400',
                           'role': 'img', 'aria-labelledby': 'fn-title fn-description'})
    page.append(element('title', {'id': 'fn-title'}, 'FIRE NOTICE! — British Columbia Forest Service, undated'))
    page.append(element('desc', {'id': 'fn-description'},
        'Reconstruction from the supplied photograph, matched to BC Forest Service Centenary gallery item 487. '
        'Custom headline, fitted Libre Franklin body lettering, related historical BC arms used provisionally. '
        'The tiny crest captions are unresolved and omitted. The printer code follows the catalogue caption. '
        'The source date and original typefaces are unknown. All printed rates and wording are historical.'))
    page.append(element('metadata', text=json.dumps({
        'status': 'reconstruction', 'date': None, 'source': 'https://bcfs100.for.gov.bc.ca/bscripts/gallery-expanded-view.asp?item_id=487',
        'credit': 'Daryl Crowley, credited by the source gallery', 'reported_size': 'approximately 12 x 17 inches',
        'working_viewbox': [0, 0, 1000, 1400], 'body_typeface': 'Libre Franklin, fitted weights 650 and 700, modern substitute',
        'headline_typeface': 'PofBC Fire Notice Display, manual partial reconstruction',
        'unresolved': ['exact printing date', 'exact historical foundry faces', 'exact engraved arms', 'two tiny crest captions', 'photographed upper penalty reading $300'],
        'crest_source': 'PofBC hatched line reconstruction of the pre-1987 arms, used provisionally',
        'imprint_source': 'catalogue caption, not independently legible photograph',
        'editable_text': editable,
    }, ensure_ascii=False)))
    if editable:
        # These properties need CSS declarations: SVG presentation attributes
        # alone are ignored by Chromium and can re-enable kerning/ligatures.
        css = ['text{font-kerning:none;font-variant-ligatures:none;font-feature-settings:"kern" 0,"liga" 0,"clig" 0;text-rendering:geometricPrecision;}']
        for weight in [650, 700]:
            blob = base64.b64encode((ROOT / f'fonts/PofBC-Notice-Text-{weight}.ttf').read_bytes()).decode()
            css.append(f'@font-face{{font-family:"PofBC Notice Text {weight}";src:url(data:font/ttf;base64,{blob}) format("truetype");font-weight:400;}}')
        headline_blob = base64.b64encode((ROOT / 'fonts/PofBC-Fire-Notice-Display.ttf').read_bytes()).decode()
        css.append(f'@font-face{{font-family:"PofBC Fire Notice Display";src:url(data:font/ttf;base64,{headline_blob}) format("truetype");font-weight:400;}}')
        page.append(element('style', text='\n'.join(css)))
    paper = layer(page, 'paper', 'Paper — selected warm interpretation')
    paper.append(element('rect', {'width': '1000', 'height': '1400', 'fill': LAYOUT['paper']}))
    border = layer(page, 'border', 'Printed frame — regularized')
    x, y, w, h = LAYOUT['border']
    border.append(element('rect', {'x': str(x), 'y': str(y), 'width': str(w), 'height': str(h), 'fill': 'none', 'stroke': LAYOUT['ink'], 'stroke-width': str(LAYOUT['border_width'])}))
    crest = layer(page, 'crest', 'Hatched line arms — provisional engraving')
    source = ET.parse(ARMS_PATH).getroot()
    x, y, width, height = map(float, source.get('viewBox').split())
    cx, cy, cw, ch = LAYOUT['crest']
    scale = min(cw / width, ch / height)
    tx = cx + (cw - width * scale) / 2 - x * scale
    ty = cy + (ch - height * scale) / 2 - y * scale
    nested = element('g', {'transform': f'translate({tx:.8f} {ty:.8f}) scale({scale:.8f})'})
    palette = {'white': LAYOUT['paper'], 'black': LAYOUT['ink']}
    ids = {node.get('id'): f"fn-arms-{node.get('id')}" for node in source.iter() if node.get('id')}
    for child in source:
        if child.tag in {f'{{{SVG}}}{name}' for name in ('title', 'desc', 'metadata')}:
            continue
        node = deepcopy(child)
        for sub in node.iter():
            if sub.get('id'):
                sub.set('id', ids[sub.get('id')])
            for name, value in sub.attrib.items():
                if name in ('fill', 'stroke') and value in palette:
                    sub.set(name, palette[value])
                elif value.startswith('url(#') and value.endswith(')'):
                    sub.set(name, f'url(#{ids[value[5:-1]]})')
        nested.append(node)
    crest.append(nested)
    head = layer(page, 'headline', 'FIRE NOTICE! — custom glyph outlines')
    head.set('fill', LAYOUT['ink'])
    head.set('fill-rule', 'evenodd')
    for index, placement in enumerate(GLYPHS['placements']):
        g = GLYPHS['glyphs'][placement['char']]
        x0 = map_source(placement['x'], 74)[0]
        x1 = map_source(placement['x'] + placement['width'], 74)[0]
        sx = (x1-x0)/g['width']
        sy = LAYOUT['headline_height']/1000
        if editable:
            head.append(element('text', {
                'id': f'fn-letter-{index+1}',
                'transform': f'matrix({sx:.8f} 0 0 {sy:.8f} {x0-50*sx:.5f} {LAYOUT["headline_top"]+LAYOUT["headline_height"]})',
                'font-family': 'PofBC Fire Notice Display', 'font-size': '1200', 'font-kerning': 'none'}, placement['char']))
        else:
            head.append(element('path', {
                'id': f'fn-letter-{index+1}', 'aria-label': placement['char'],
                'transform': f'translate({x0:.5f} {LAYOUT["headline_top"]}) scale({sx:.8f} {sy:.8f})',
                'd': g['path']}))
    groups = {}
    for identifier, label in [('duty', 'Call to service'), ('authority', 'Authority paragraph'), ('rates', 'Hourly rates'), ('board', 'Board deductions'), ('imprint', 'Printer code — catalogue transcription')]:
        groups[identifier] = layer(page, identifier, label)
        groups[identifier].set('fill', LAYOUT['ink'])
    for line in LAYOUT['lines']:
        group = element('g', {'id': f'fn-{line["id"]}', 'aria-label': line['text']})
        groups[line['group']].append(group)
        for text, d, sx, sy, tx, baseline in placements(line):
            if editable:
                group.append(element('text', {
                    'transform': f'matrix({sx:.8f} 0 0 {sy:.8f} {tx:.5f} {baseline})',
                    'font-family': f'"PofBC Notice Text {line["weight"]}"', 'font-size': str(font(line['weight'])['head'].unitsPerEm),
                    'font-kerning': 'none', 'font-variant-ligatures': 'none', 'xml:space': 'preserve'}, text))
            else:
                group.append(element('path', {'d': d, 'transform': f'matrix({sx:.8f} 0 0 {-sy:.8f} {tx:.5f} {baseline})'}))
    for x, y, w, h in LAYOUT['dashes']:
        groups['rates'].append(element('rect', {'x': str(x), 'y': str(y), 'width': str(w), 'height': str(h)}))
    rules = layer(page, 'rules', 'Two short printed rules')
    for x, y, w, h in LAYOUT['rules']:
        rules.append(element('rect', {'x': str(x), 'y': str(y), 'width': str(w), 'height': str(h), 'fill': LAYOUT['ink']}))
    return page


def save_svg(root, path):
    ET.indent(root, space='  ')
    ET.ElementTree(root).write(path, encoding='utf-8', xml_declaration=True)


def render(svg_path):
    document = fitz.open(stream=svg_path.read_bytes(), filetype='svg')
    pdf = fitz.open('pdf', document.convert_to_pdf())
    pixmap = pdf[0].get_pixmap(alpha=False)
    return Image.frombytes('RGB', (pixmap.width, pixmap.height), pixmap.samples)


def review():
    reference = Image.open(ROOT / 'references/supplied.webp').convert('RGB')
    inverse = np.linalg.inv(REGISTRATION['source_to_destination_homography'])
    inverse /= inverse[2, 2]
    rectified = reference.transform((1000, 1400), Image.Transform.PERSPECTIVE, tuple(inverse.ravel()[:8]), Image.Resampling.BICUBIC)
    rectified.save(ROOT / 'review/rectified-reference.png')
    rectified.save(REPO / 'src/posters/forest-service/fire-notice.reference.webp', quality=92)
    vector = render(REPO / 'src/posters/forest-service/fire-notice.svg')
    vector.quantize(colors=256).save(ROOT / 'review/fire-notice-preview.png', optimize=True)
    sheet = Image.new('RGB', (2072, 1508), '#f5f3ec')
    draw = ImageDraw.Draw(sheet)
    font_path = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    label = ImageFont.truetype(font_path, 26)
    small = ImageFont.truetype(font_path, 20)
    draw.text((24, 18), 'SOURCE PHOTOGRAPH · RECTIFIED', font=label, fill='#242e2b')
    draw.text((1048, 18), 'VECTOR RECONSTRUCTION', font=label, fill='#242e2b')
    draw.text((24, 57), '285 × 380 original pixels; no added detail', font=small, fill='#5e675f')
    draw.text((1048, 57), 'Custom title · fitted type · related arms, provisional', font=small, fill='#5e675f')
    sheet.paste(rectified, (24, 92))
    sheet.paste(vector, (1048, 92))
    sheet.resize((1450, 1056), Image.Resampling.LANCZOS).quantize(colors=256).save(ROOT / 'review/source-and-vector.png', optimize=True)
    from scipy import ndimage
    a = np.asarray(rectified.convert('L'))
    b = np.asarray(vector.convert('L'))
    source_mask = a < 95
    vector_mask = b < 95
    overlay = np.full((1400, 1000, 3), 249, dtype=np.uint8)
    overlay[source_mask] = (0, 139, 168)
    overlay[vector_mask] = (216, 39, 125)
    overlay[source_mask & vector_mask] = (32, 37, 35)
    Image.fromarray(overlay).quantize(colors=8).save(ROOT / 'review/full-ink-overlay.png', optimize=True)
    metrics = {}
    for label, bounds in {'headline': (60, 207, 935, 405), 'duty': (62, 433, 935, 530), 'authority': (62, 583, 935, 770), 'rates': (62, 781, 935, 1000), 'board': (62, 1040, 935, 1336)}.items():
        x0, y0, x1, y1 = bounds
        aa, bb = source_mask[y0:y1, x0:x1], vector_mask[y0:y1, x0:x1]
        intersection = np.logical_and(aa, bb).sum()
        union = np.logical_or(aa, bb).sum()
        precision = (bb & ndimage.binary_dilation(aa, iterations=4)).sum() / max(1, bb.sum())
        recall = (aa & ndimage.binary_dilation(bb, iterations=4)).sum() / max(1, aa.sum())
        metrics[label] = {'strict_iou': float(intersection / max(1, union)), 'tolerant_precision': float(precision), 'tolerant_recall': float(recall), 'tolerant_f1': float(2*precision*recall/max(1e-9, precision+recall))}
    (SOURCE / 'layout-review.json').write_text(json.dumps({'method': 'Luminance < 95 on rectified 1000x1400 reference and same-size vector. Tolerant F1 uses 4 pixels (about one original-photo pixel). Comparison is diagnostic, not historical authenticity or font identification.', 'regions': metrics, 'limits': 'Paper warp, glare, ink blur, substitute body face and straightened baselines prevent pixel equivalence. Crest, unreadable captions and imprint are excluded.'}, indent=2) + '\n')


def validate():
    production = REPO / 'src/posters/forest-service/fire-notice.svg'
    root = ET.parse(production).getroot()
    tags = [e.tag.split('}')[-1] for e in root.iter()]
    ids = [e.get('id') for e in root.iter() if e.get('id')]
    assert tags.count('image') == 0 and tags.count('text') == 0
    assert len(ids) == len(set(ids)), 'Duplicate SVG ids'
    assert not any(k.endswith('href') for e in root.iter() for k in e.attrib), 'External or embedded image/use references'
    required = ['paper', 'border', 'crest', 'headline', 'duty', 'authority', 'rates', 'board', 'imprint', 'rules']
    assert all(f'fn-{name}' in ids for name in required)
    editable = ET.parse(ROOT / 'fire-notice-editable.svg').getroot()
    editable_text = ''.join(e.text or '' for e in editable.iter() if e.tag.endswith('}text'))
    assert '35 cents' in editable_text and '$300' in editable_text and 'F.B. 338' in editable_text
    fonts = {}
    for path in sorted((ROOT / 'fonts').glob('*.ttf')):
        f = TTFont(path)
        fonts[path.name] = {'glyphs': len(f.getBestCmap()), 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()}
    report = {'production': str(production.relative_to(REPO)), 'viewbox': root.get('viewBox'), 'paths': tags.count('path'), 'rectangles': tags.count('rect'), 'images': tags.count('image'), 'live_text': tags.count('text'), 'duplicate_ids': False, 'named_layers': required, 'fonts': fonts, 'sha256': hashlib.sha256(production.read_bytes()).hexdigest()}
    (SOURCE / 'validation.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    type_instances()
    save_svg(build_svg(), REPO / 'src/posters/forest-service/fire-notice.svg')
    save_svg(build_svg(editable=True), ROOT / 'fire-notice-editable.svg')
    review()
    validate()
