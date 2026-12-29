"""Extract additional pedestrian signs with a known outer panel in the page drawing order."""
import os
import json
import math
from pathlib import Path
import fitz

# Code, PDF page, index of the outer blank in page drawing order, size, title.
# Where several drawings share dimensions, the individual codes follow the
# captions and the size code follows the ministry's table.
specs = []

def add(code, page, index, width, height, title, other=(), size_code=None):
    sizes = [['PS-' + (size_code or code), width, height]]
    for ident, w, h in other:
        sizes.append(['PS-' + ident, w, h])
    specs.append((dict(id='PS-' + code, title=title, sizes=sizes, page=page), index))

add('001-2',10,29,600,600,'School Zone Ends Symbol',[('001-2x',750,750)])
add('002',11,0,600,600,'Warning Diamond - Pedestrian Crosswalk Ahead symbol',[('002-x',750,750)])
add('006',15,4,600,600,'Warning Diamond - Playground Area Ahead symbol',[('006-x',750,750)])
add('008',16,3,750,750,'Warning Diamond - School Bus Stop Ahead symbol')
add('009',17,5,900,1200,'Do Not Pass School Bus symbol When Lights Flashing')
add('011-Ru',18,20,450,450,'No Roller Blading symbol - right',[('011-R',600,600)])
add('015-4D',22,46,200,325,'Signal Push Button to Cross - Start Crossing, Don’t Start, Don’t Cross - Double Arrow',size_code='015-4')
arrows = ['Double Arrow','Left Arrow','Right Arrow']
for direction, idx, arrow in zip('DLR', (78,48,18), arrows):
    add('015-5'+direction,23,idx,200,400,'Signal Push Button to Cross - Start Crossing, Don’t Start, Time Remaining, Don’t Cross - '+arrow,size_code='015-5')
add('016',24,0,450,600,'Pedestrian symbol Freeway Crossing Use (Name) Road or (Name) Road')
for series, pg, indices in [('1b',26,[54,0,27]),('1c',26,[114,81,147]),('2b',27,[62,8,35]),('2c',28,[32,0,64])]:
    for direction, idx, arrow in zip('DLR', indices, arrows):
        code = '019-'+series
        add(code+'-'+direction,pg,idx,200,375 if series[1]=='b' else 400,'Staged Pedestrian Crossing - '+('Cross to Median' if series[0]=='1' else 'Cross with Caution')+(' - Time Remaining' if series[1]=='c' else '')+' - '+arrow,size_code=code)
for number, pg, idx, title in [
        (1,30,0,'Pedestrian Overpass'),(2,30,7,'Pedestrian Underpass'),
        (3,31,31,'Pedestrians use overpass, left and right arrows'),
        (4,31,0,'Pedestrians use underpass, left and right arrows'),
        (5,32,0,'Pedestrians use overpass, ahead arrow'),
        (6,32,4,'Pedestrians use underpass, ahead arrow'),
        (7,33,0,'Pedestrians use overpass, diagonal arrows'),
        (8,33,34,'Pedestrians use underpass, diagonal arrows')]:
    add('020-'+str(number),pg,idx,300,450 if number<3 else 600,title)
add('021',34,21,300,450,'Diagonal Crossing OK')
add('030-1u',35,0,300,300,'No Diving symbol',[('030-1',450,450)])
add('050-u',37,0,300,300,'No Dog Allowed symbol',[('050',450,450)])
add('052',37,13,300,450,'No Dog Allowed symbol Designation text')
add('054',38,29,300,450,'Dog Walking Permitted symbol Dog Walk Arrow Options')
add('056',38,0,300,450,'Dog Walk Owners Must Clean Up and Leash Their Dogs')
add('066',39,7,900,300,'Stay Behind Chain')

root = Path(__file__).resolve().parents[2]
out = root / 'src/road-signs/artwork'
cache = Path(os.environ.get('ROAD_CACHE', root / 'vendor/sheetmetalsigns/.cache/roads'))
doc = fitz.open(cache / 'pedestrian.pdf')
step = 72 / 200

def rgb(triple):
    return '#' + ''.join('%02x' % round(c*255) for c in triple)

def svg_path(d, x, y):
    def point(p):
        return ' '.join(f'{value:.0f}' for value in ((p.x/step-x)*10,(p.y/step-y)*10))
    prev = None
    parts = []
    for command, *pts in d['items']:
        if command == 're':
            rect, direction = pts
            corners = [rect.tl, rect.tr, rect.br, rect.bl] if direction==1 else [rect.tl, rect.bl, rect.br, rect.tr]
            parts.append('M' + ' '.join(map(point,corners)) + 'Z')
            prev=None
        else:
            assert command in ('l','c')
            if prev != pts[0]:
                parts.append('M' + point(pts[0]))
            parts.append(('L' if command=='l' else 'C') + ' '.join(map(point,pts[1:])))
            prev=pts[-1]
    if d['closePath']:
        parts.append('Z')
    paint = 'fill="' + (rgb(d['fill']) if d['fill'] else 'none') + '"'
    if d['even_odd']:
        paint += ' fill-rule="evenodd"'
    if d['color']:
        width = round((d['width'] or .036) / step * 10,2)
        paint += f' stroke="{rgb(d["color"])}" stroke-width="{width}"'
        cap = ['butt','round','square'][d['lineCap'][0]]
        join = ['miter','round','bevel'][int(d['lineJoin'])]
        paint += f' stroke-linecap="{cap}" stroke-linejoin="{join}"'
        assert d['dashes'].replace(' ','')=='[]0',d['dashes']
    return f'<path {paint} d="{"".join(parts)}"/>'

def extract(item,index,page,drawings):
    # Use the outer blank as registration. Keep a two-pixel margin around its outline.
    bounds = drawings[index]['rect']
    name=item['id']
    assert abs((bounds.width/bounds.height)/(item['sizes'][0][1]/item['sizes'][0][2])-1)<.04, name
    assert not page.get_text(clip=bounds), name
    assert not any(bounds.intersects(fitz.Rect(i['bbox'])) for i in page.get_image_info())
    # Keep interior shapes and hairlines, excluding the catalogue table itself.
    box=bounds+(-.05,-.05,.05,.05)
    shapes=[d for d in drawings if box.contains(d['rect'].tl) and box.contains(d['rect'].br)]
    assert shapes and drawings[index] in shapes
    x = math.floor(bounds.x0/step)-2
    y = math.floor(bounds.y0/step)-2
    w = math.ceil(bounds.x1/step)+2-x
    h = math.ceil(bounds.y1/step)+2-y
    return [x,y,w,h], ''.join(svg_path(d,x,y) for d in shapes)

faces = {}
items = []
boxes = {}
for item, index in specs:
    page = doc[item['page'] - 1]
    box, body = extract(item, index, page, page.get_drawings())
    w, h = box[2:]
    faces[item['id']] = [w,h,'vector',body]
    boxes[item['id']] = box
    items.append(dict(item, width=w, height=h, items=[]))

(out/'pedestrian-extra.json').write_text(json.dumps(faces, separators=(',',':')) + chr(10))
(out/'pedestrian-index.json').write_text(json.dumps(items, ensure_ascii=False, indent=2) + chr(10))
Path(__file__).with_name('pedestrian-boxes.json').write_text(json.dumps(boxes, indent=2) + chr(10))
