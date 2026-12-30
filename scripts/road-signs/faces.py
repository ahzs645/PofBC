"""Save only the native PDF vectors. Registered bitmap crops are for comparisons only."""
from pathlib import Path
import hashlib
import os
import subprocess
import json
import sys
import cv2
import numpy as np
import fitz

cv2.setNumThreads(1)
root = Path(__file__).resolve().parents[2]
vendor = root / 'vendor/sheetmetalsigns'
cache = Path(os.environ.get('ROAD_CACHE', vendor / '.cache/roads'))
target = root / 'src/road-signs/artwork'
target.mkdir(exist_ok=True)
sections = json.loads((cache/'signs.json').read_text())
boxes = json.loads((vendor/'references/roads.json').read_text())
checksums = json.loads(Path(__file__).with_name('source-checksums.json').read_text())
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


def register(section, record):
    """Correct the viewing angle of overlapping signs for the audit only."""
    if not (record.get('diamond') or record.get('corners')):
        return
    source = cv2.imread(str(cache / f"{section}-{record['page']}.png"))
    x, y, w, h = record['box']
    sample = source[y:y+h, x:x+w]
    if record.get('diamond'):
        yy, xx = np.ogrid[:h, :w]
        sample = sample.copy()
        sample[abs(yy/h-.5) + abs(xx/w-.5) > .52] = 255
    if record.get('corners'):
        w, h = record['width'], record['height']
        transform = cv2.getPerspectiveTransform(np.array(record['corners'], np.float32),
                                                np.array([[0,0],[w,0],[w,h],[0,h]], np.float32))
        sample = cv2.warpPerspective(source, transform, (w, h))
    if not cv2.imwrite(str(cache / f"registered-{record['id']}.png"), sample):
        raise OSError(record['id'])


def build(section):
    sec = section['id']
    supplement = json.loads((target / 'supplement.json').read_text())
    signs = list(section['signs']) + [s for s in supplement if s['section'] == sec]
    prepare({**section, 'signs': signs})
    # Four roundabout signs have separately transcribed stroke caps and joins.
    pinned = json.loads(Path(__file__).with_name('native.json').read_text())
    result = {}
    with fitz.open(cache / f'{sec}.pdf') as doc:
        for number in sorted({s['page'] for s in signs}):
            page = doc[number-1]
            images = [fitz.Rect(i['bbox']) for i in page.get_image_info()]
            for sign in signs:
                if sign['page'] != number:
                    continue
                register(sec, sign)
                name = sign['id']
                box = sign.get('box') or boxes[name]
                x, y, w, h = box
                area = fitz.Rect(x,y,x+w,y+h)*.36
                if any((im & area).get_area() > area.get_area()*.02 for im in images):
                    continue
                if name in pinned:
                    result[name] = pinned[name]
                else:
                    result[name] = [w, h, 'vector', vector(page, box)]
    if result:
        (target / f'{sec}.json').write_text(json.dumps(result, separators=(',',':'))+'\n')
    print(sec, len(result), 'native faces', flush=True)


if __name__ == '__main__':
    for section in sections:
        if len(sys.argv) == 1 or section['id'] in sys.argv:
            build(section)
