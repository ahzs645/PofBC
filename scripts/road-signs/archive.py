"""Extract selected, documented vector illustrations from the archival PDFs.

The source boxes in research/road-signs count PDF pages from one and use
points from the top left. Path data, transforms, colours and line styles come
from MuPDF's SVG device. Expand any font references to the actual outlines
from the edition. Never substitute an image or use a bitmap outline.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from xml.etree import ElementTree as ET

import fitz

root = Path(__file__).resolve().parents[2]
research = root/'research/road-signs'
cache = Path(os.environ.get('ROAD_ARCHIVE', root/'vendor/sheetmetalsigns/.cache/roads/archive'))
out = root/'src/road-signs/history/plates'


def source(name):
    entry = json.loads((research/'plate-sources.json').read_text())[name]
    pdf = cache/(name+'.pdf')
    cache.mkdir(parents=True, exist_ok=True)
    if not pdf.is_file():
        subprocess.run(['curl','-fsSL','--retry','2',entry['url'],'-o',str(pdf)], check=True)
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != entry['sha256']:
        raise ValueError(f'Check the edition and page references for {pdf}')
    return fitz.open(pdf)


def native_items(page):
    # The SVG and bounding box devices emit the same painted paths in order.
    # A PDF command with both paint operations contributes TWO SVG paths.
    # The index places single parts of larger sheets using PDF clipping
    # rectangles. Hidden content from an adjacent panel must stay hidden.
    clips = {}
    stack = []
    for item in page.get_drawings(extended=True):
        level = item.get('level', 0)
        stack = stack[:level]
        if item['type'] in ('clip','group'):
            stack.append(item.get('scissor'))
        elif item.get('seqno') is not None:
            active = [box for box in stack if box is not None]
            if active:
                clips[item['seqno']] = active
                if item['type'] == 'fs':
                    clips[item['seqno']+1] = active
    # Some editions have landscape media, two pages side by side and a
    # rotated portrait crop. Boxes refer to the unrotated media, while the
    # SVG and our references use the page as a reader sees it. The drawing
    # device also skips empty objects, unlike get_bboxlog, on these spreads.
    bounds = [(i,fitz.Rect(rect)) for i,(op,rect) in enumerate(page.get_bboxlog()) if op in ('fill-path','stroke-path')]
    if page.rotation or any(not b.is_valid for _,b in bounds):
        clips.clear()
    svg = ET.fromstring(page.get_svg_image(text_as_path=True))
    for node in svg.iter():
        node.tag = node.tag.split('}')[-1]
    definitions = {}
    for defs in svg.findall('defs'):
        for shape in defs.iter('path'):
            if shape.get('id'):
                definitions[shape.get('id')] = shape.get('d')
        svg.remove(defs)
    paths = iter(bounds)
    for node in svg.iter():
        if node.tag == 'path':
            seqno, box = next(paths)
            if box.is_empty or any(not clip.intersects(box) for clip in clips.get(seqno, [])):
                continue
            yield box * page.rotation_matrix, ET.tostring(node,encoding='unicode').strip()
        elif node.tag == 'use':
            ref = node.get('{http://www.w3.org/1999/xlink}href', '')[1:]
            if ref not in definitions or not definitions[ref]:
                continue
            matrix = node.get('transform')
            a,b,c,d,x,y = map(float,re.split(r'[ ,]+',matrix[7:-1]))
            # Midpoint of the body of a printed character, even if rotated.
            px,py = x+.24*a+.32*c, y+.24*b+.32*d
            box = fitz.Rect(px-.001,py-.001,px+.001,py+.001)
            attrs = {k:v for k,v in node.attrib.items() if k in ('transform','fill','stroke','stroke-width')}
            element = ET.Element('path', {**attrs,'d':definitions[ref]})
            yield box, ET.tostring(element,encoding='unicode')
    if next(paths, None) is not None:
        raise ValueError(f'Path register mismatch, page {page.number+1}')


def shared_digits(shape, area):
    # The G-100 series outlines digits on four different plates in one
    # compound stroke. Each glyph starts with an absolute move. Keep the
    # whole subpath, including any counters, in the corresponding tab.
    node = ET.fromstring(shape)
    if node.get('fill') != 'none' or not node.get('stroke'):
        return None
    matrix = fitz.Matrix(*map(float, re.split(r'[ ,]+', node.get('transform')[7:-1])))
    paths = []
    for sub in node.get('d').split('M')[1:]:
        x, y = re.findall(r'-?[0-9.]+', sub)[:2]
        if fitz.Point(float(x), float(y)) * matrix in area:
            paths.append('M' + sub)
    if paths:
        node.set('d', ''.join(paths))
        return ET.tostring(node, encoding='unicode')


def lamps(row):
    # ICBC uses small raster effects over vector panels and lamp housings.
    # Construct these explicitly as concentric discs and twelve rays. This
    # keeps the drawing portable without paint-server ids on a page of signs.
    pieces = []
    for x, y, r in row.get('lamps', []):
        pieces.append(f'<g data-part="lamp" transform="translate({x} {y}) scale({r})">')
        rays = row.get('rays')
        colors = (['#e87719', '#f59313', '#f9af0a', '#fac704', '#ffdb00', '#ffea11', '#fff481', '#fff8c5']
                  if rays else ['#ed9707', '#f1b300', '#fcc900', '#ffd600', '#ffe000', '#ffeb00'])
        for i, color in enumerate(colors):
            pieces.append(f'<circle r="{1-i/len(colors):.4f}" fill="{color}"/>')
        if rays:
            for angle in range(0,360,30):
                pieces.append(f'<g transform="rotate({angle})">'
                              '<path d="M0 -.7L-.19 -1.78H.19Z" fill="#fff"/>'
                              '<path d="M-.14 -1.48L-.19 -1.78H.19L.14 -1.48Z" fill="#ffdd69"/></g>')
        pieces.append('</g>')
    return ''.join(pieces)


def extract(items, images, row):
    coords = row['box']
    area = fitz.Rect(coords)
    for image in images:
        if any(image in fitz.Rect(x-2.1*r, y-2.1*r, x+2.1*r, y+2.1*r) for x,y,r in row.get('lamps', [])):
            continue
        if (image & area).get_area() > .001*area.get_area():
            raise ValueError(f'Image in {coords}')
    selection = []
    for box, shape in items:
        if row.get('sharedDigits') and box.intersects(area) and box.width > 2*area.width and box.height > 3*area.height:
            digits = shared_digits(shape, area)
            if digits:
                selection.append(digits)
            continue
        center = (box.tl+box.br)*.5
        if center not in area:
            continue
        # Exclude the paper and rules spanning the whole page.
        if box.width > area.width*(1.6 if row.get('clipToFace') else 1.25)+3 or box.height > area.height*1.25+3:
            continue
        if row.get('excludeCaption') and box.width < .005:
            continue
        selection.append(shape)
    if not selection:
        raise ValueError(f'No paths in {coords}')
    # Tag replaceable details without changing any of the original paths.
    for name, ids in row.get('parts', {}).items():
        for i in ids:
            selection[i] = selection[i].replace('<path ', f'<path data-part="{name}" ', 1)
    if row.get('clipToFace'):
        # The striped delineators are clipped to the rounded panel.
        key = 'edge-' + row['code']
        outline = selection[0]
        stripes = ''.join(selection[2:])
        selection[2:] = [f'<defs><clipPath id="{key}">{outline}</clipPath></defs>',
                         f'<g clip-path="url(#{key})">{stripes}</g>']
    # Some plates use the white paper for lettering or the entire face.
    # Fill a copy of the printed outline behind the ink on transparent SVGs.
    backing = ''
    for index in row.get('paper', []):
        if index == 'box':
            backing += f'<rect x="{area.x0:g}" y="{area.y0:g}" width="{area.width:g}" height="{area.height:g}" fill="white"/>'
        else:
            outline = ET.fromstring(selection[index])
            if outline.get('d').count('M') > 1:
                # For a fingerboard or crossbuck, use only the outer subpath.
                outline.set('d', 'M' + outline.get('d').split('M')[1])
            outline.set('fill', '#fff')
            outline.attrib.pop('stroke', None)
            backing += ET.tostring(outline,encoding='unicode')
    body = f'<g transform="translate({-area.x0:g} {-area.y0:g})">' + backing + ''.join(selection) + lamps(row) + '</g>'
    return [round(area.width,4),round(area.height,4),body]


def build(edition):
    index = json.loads((research/f'plates-{edition}.json').read_text())
    result = {}
    with source(index['source']) as doc:
        for number in sorted(set(row['page'] for row in index['records'])):
            page = doc[number-1]
            items = list(native_items(page))
            images = [fitz.Rect(i['bbox']) * page.rotation_matrix for i in page.get_image_info()]
            for row in index['records']:
                if row['page'] == number:
                    key = row['code']
                    if key in result:
                        raise ValueError(f'Duplicate number {key} in {edition}')
                    result[key] = extract(items, images, row)
    target = out/f'{edition}.json'
    rows = ['  '+json.dumps(code)+': '+json.dumps(entry,separators=(',',':')) for code,entry in result.items()]
    target.write_text('{\n'+',\n'.join(rows)+'\n}\n')
    print(edition, len(result), 'illustrations', target.stat().st_size, 'bytes',flush=True)


if __name__ == '__main__':
    out.mkdir(exist_ok=True,parents=True)
    for file in sorted(research.glob('plates-*.json')):
        name = file.stem[7:]
        if not sys.argv[1:] or name in sys.argv[1:]:
            build(name)
