"""Build compact vector layers from the same Ministry pages as the overlap check."""
from pathlib import Path
import hashlib
import os
import subprocess
import json
import re
import sys
import cv2
import numpy as np
import fitz
from potrace import trace

cv2.setNumThreads(1)
root = Path(__file__).resolve().parents[2]
vendor = root / 'vendor/sheetmetalsigns'
cache = Path(os.environ.get('ROAD_CACHE', vendor / '.cache/roads'))
target = root / 'src/road-signs/artwork'
target.mkdir(exist_ok=True)
sections = json.loads((cache/'signs.json').read_text())
palette = json.loads((cache/'palette.json').read_text())
boxes = json.loads((vendor/'references/roads.json').read_text())
checksums = json.loads(Path(__file__).with_name('source-checksums.json').read_text())
detailed = set(json.loads(Path(__file__).with_name('fine-lines.json').read_text()))
colors = palette['roadColors']

def rgb(col):
    return tuple(bytes.fromhex(col[1:]))

def bitmap(a, sign):
    """Trace one mask per ink. Reuse the library blank so corners stay transparent."""
    h,w = a.shape[:2]
    spec = palette['m'][sign['id']]
    base = colors[sign['colors'][0]]
    blank = spec.get('blank')
    if not blank:
        base = colors['white']
    inks = list(dict.fromkeys([base, *spec['colors'], colors['white'], colors['black']]))
    key = sign['id']
    fine = key in detailed
    if fine:
        w, h = w*2, h*2
        a = cv2.resize(a, (w,h), interpolation=cv2.INTER_CUBIC)
    best = np.full((h,w), np.inf, dtype=np.float32)
    selected = np.zeros((h,w), dtype=np.uint8)
    source = a.astype('float32')
    start = 1 if fine else 0
    for idx,col in enumerate(inks[start:], start):
        delta = cv2.subtract(source,tuple(reversed(rgb(col))))
        score = np.einsum('ijk,ijk->ij',delta,delta)
        nearer = score < best
        selected[nearer] = idx
        best[nearer] = score[nearer]
    if fine:
        delta = cv2.subtract(source,tuple(reversed(rgb(base))))
        difference = np.sqrt(np.einsum('ijk,ijk->ij',delta,delta))
        # Thin outlines have no dark core. Permit a lighter ink threshold there.
        strength = difference / (np.sqrt(best) + difference + 1e-6)
        peak = cv2.dilate(strength, np.ones((7,7),np.uint8))
        selected[strength < np.clip(.48*peak, .24, .436)] = 0
    if blank:
        coords = np.array(re.findall(r'([-\d.]+),([-\d.]+)',blank),dtype=float)
        pts = (coords * [w/sign['width'],h/sign['height']]).round().astype(np.int32)
        cover = cv2.fillPoly(np.zeros((h,w),np.uint8),[pts],1)
        selected[cover == 0] = 0
    # In the two overhead diagrams orange and silver belong only to the two lamps.
    # Elsewhere JPEG fringing on yellow can be closer to orange than to black.
    if key in {'W-130','W-129-3'}:
        yy, xx = np.ogrid[:h,:w]
        outside = (yy > .29*h) | ((xx > .18*w) & (xx < .82*w))
        selected[outside] = np.where(source[outside,1] < 144, inks.index(colors['black']), 0)
    # The two separate plates use different inks. Keep green off the black text.
    if key == 'R-600-1-Tb (2)':
        lower = selected[int(h*.57):]
        lower[lower == inks.index(colors['green'])] = inks.index(colors['black'])
    # Four outlined examples are printed in grey. Preserve their own ink and stroke weight.
    if key in {'I-034-2','I-034-3','I-034-4','R-183'}:
        left,top,width,height = palette['m'][key]['sample']
        x1,x2 = [round(v*w/sign['width']) for v in (left,left+width)]
        y1,y2 = [round(v*h/sign['height']) for v in (top,top+height)]
        grey = '#787878' if key == 'R-183' else '#888888'
        selected[y1:y2,x1:x2] = np.where(source[y1:y2,x1:x2,1] < 188, len(inks), 0)
        inks.append(grey)
    # The library's measured arrow has smoother edges than a 215-pixel trace.
    if key == 'SA-100-4 (3)':
        selected[round(h*.2):round(h*.8),round(w*.1):round(w*.90)] = 0
    layers = []
    for idx,col in enumerate(inks[1:],1):
        mask = selected == idx
        if mask.sum() < 6:
            continue
        d = trace(mask, fine)
        if d:
            layers.append(f'<path fill="{col}" d="{d}"/>')
    if key == 'SA-100-4 (3)':
        layers.append(f'<g transform="scale({5*w/sign["width"]} {5*h/sign["height"]})">{spec["arrow"]}</g>')
    return ''.join(layers)

def prepare(section):
    """Pin the edition before using page numbers or crop coordinates."""
    sec = section['id']
    pdf = cache/f'{sec}.pdf'
    if not pdf.is_file():
        subprocess.run(['curl', '-fLsS', '--retry', '2', '-o', str(pdf), section['url']], check=True)
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != checksums[sec]:
        raise ValueError(f'{pdf} is a different edition. Check the pages and crops before updating.')
    pages = {s['page'] for s in section['signs']}
    if sec == 'pedestrian':
        pages.update(s['page'] for s in json.loads((target/'pedestrian-index.json').read_text()))
    for n in sorted(pages):
        if not (cache/f'{sec}-{n}.png').is_file():
            subprocess.run(['pdftoppm', '-r', '200', '-f', str(n), '-l', str(n), '-png',
                            '-singlefile', str(pdf), str(cache/f'{sec}-{n}')], check=True)


def build(section):
    prepare(section)
    sec = section['id']
    doc = fitz.open(cache/f'{sec}.pdf')
    result = {}
    for number in sorted({s['page'] for s in section['signs']}):
        page = doc[number-1]
        images = [fitz.Rect(i['bbox']) for i in page.get_image_info()]
        source = None
        for sign in section['signs']:
            if sign['page'] != number:
                continue
            name = sign['id']
            box = boxes[name]
            x,y,w,h = box
            area = fitz.Rect(x,y,x+w,y+h)*.36
            is_scan = any((im & area).get_area() > area.get_area()*.02 for im in images)
            if is_scan:
                if source is None:
                    source = cv2.imread(str(cache/f'{sec}-{number}.png'))
                body = bitmap(source[y:y+h,x:x+w],sign)
            else:
                body = vector(page,box)
            if not body:
                raise ValueError(name)
            result[name] = [w,h,'trace' if is_scan else 'vector',body]
    path = target/f'{sec}.json'
    path.write_text(json.dumps(result,separators=(',',':'))+'\n')
    print(sec,len(result),path.stat().st_size,flush=True)

def vector(page, rect):
    """Convert filled and stroked PDF commands directly, including compound paths and counters."""
    x, y, w, h = rect
    area = fitz.Rect(x,y,x+w,y+h) * .36
    output = []
    def pos(pt):
        return f'{round((pt.x/.36-x)*10)} {round((pt.y/.36-y)*10)}'
    def color(rgb):
        return '#' + ''.join('%02x' % round(c*255) for c in rgb)
    for item in page.get_drawings():
        bounds = item['rect']
        if not area.intersects(bounds) or not area.contains((bounds.tl+bounds.br)*.5):
            continue
        if (bounds & area).get_area() < .8 * bounds.get_area():
            continue
        commands = []
        prev = None
        for kind,*points in item['items']:
            if kind == 're':
                r = points[0]
                corners = [r.tl,r.tr,r.br,r.bl] if points[1] == 1 else [r.tl,r.bl,r.br,r.tr]
                commands.append('M' + ' '.join(map(pos,corners))+'Z')
                prev = None
            elif kind in ('l','c'):
                if prev != points[0]:
                    commands.append('M'+pos(points[0]))
                commands.append(('L' if kind == 'l' else 'C') + ' '.join(map(pos,points[1:])))
                prev = points[-1]
            elif kind == 'qu':
                q = points[0]
                commands.append('M'+' '.join(map(pos,[q.ul,q.ur,q.lr,q.ll]))+'Z')
                prev = None
            else:
                raise ValueError(kind)
        if item['closePath']:
            commands.append('Z')
        fill = color(item['fill']) if item['fill'] else 'none'
        stroke = ''
        if item['color'] and item['width']:
            stroke = f' stroke="{color(item["color"])}" stroke-width="{round(item["width"]/.036,1)}"'
        rule = ' fill-rule="evenodd"' if item['even_odd'] else ''
        output.append(f'<path fill="{fill}"{stroke}{rule} d="{"".join(commands)}"/>')
    if not output:
        raise ValueError(f'No PDF paths in {rect}')
    return ''.join(output)

if __name__ == '__main__':
    for section in sections:
        if len(sys.argv) == 1 or section['id'] in sys.argv:
            build(section)
