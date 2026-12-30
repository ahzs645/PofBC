"""Measure cap lines and bearings of existing legends. Run after lines.mjs and faces.py.

Accept a row only when its vertical ink bands account for the known letters in
order and have comparable widths and heights. A letter's shape always comes
from its typeface. Output is a line offset, two scales and optionally a list
of horizontal shifts, in the same units as the original sign specification.
"""
import json
import numpy as np
from faces import boxes, cache, cv2, sections, target

data = json.loads((cache/'lines.json').read_text())
colors = {key: np.array(list(bytes.fromhex(code[1:]))[::-1], np.float32)
          for key, code in data['roadColors'].items()}


def measure(image, sign, item, chars):
    height, width = image.shape[:2]
    ux, uy = width / sign['width'], height / sign['height']
    cx, cap = item.get('x', sign['width']/2)*ux, item['cap']*uy
    top = item['y']*uy - cap
    if cap < 11 or item.get('slant'):
        return
    coords = np.array(chars)*[ux,uy,ux,uy]
    x1,y1,x2,y2 = coords.T
    left = max(0, int(x1.min() - cap*.19))
    right = min(width, round(x2.max() + cap*.19))
    upper = max(0, int(y1.min() - cap*.16))
    lower = min(height, round(y2.max() + cap*.16))
    field = image[upper:lower,left:right].astype(np.float32)
    # Estimate the local field because inset signs can have different inks.
    ink = colors[item['k']]
    bins = (field.astype(int)//32) @ [1,8,64]
    background = np.bincount(bins.ravel()).argmax()
    paper = (background//np.array([1,8,64])%8)*32+16
    delta = ink - paper
    if np.linalg.norm(delta) < 90:
        return
    contrast = ((field-paper) @ delta)/(delta@delta)
    for threshold in (.49,.32,.61,.20):
        on = contrast > threshold
        # Punctuation can be much shorter than a capital.
        columns = (on.sum(axis=0) >= max(1, int(cap*.05))).astype(int)
        edge = np.diff(np.pad(columns, 1))
        a, b = np.where(edge == 1)[0], np.where(edge == -1)[0]
        keep = b-a > cap*.032
        a, b = a[keep], b[keep]
        if len(a) != len(chars):
            continue
        centers = (a+b)*.5 + left
        expected = (x1+x2)*.5
        if np.max(np.abs(centers-expected)) > cap*.35:
            continue
        widths = (b-a)/(x2-x1)
        full = y2-y1 > .68*cap
        if not full.any() or widths.min() < .48 or widths.max() > 1.8:
            continue
        extents = [np.where(on[:,l:r].any(axis=1))[0] for l,r in zip(a,b)]
        high = np.array([row[0] for row in extents]) + upper
        low = np.array([row[-1]+1 for row in extents]) + upper
        rises = (low-high)/(y2-y1)
        sy = np.median(rises[full])
        if not .85 < sy < 1.16 or np.max(abs(rises[full]-sy)) > .16:
            continue
        # Even severely worn samples must not change individual glyph widths.
        # Keep a small space between adjacent bearings.
        sx = np.median(widths[full])
        if len(chars) > 1:
            gap = .5*((x2-x1)[:-1]+(x2-x1)[1:])
            limit = ((np.diff(centers)-.025*cap)/gap).min()
            sx = min(sx, limit)
        if not .81 < sx < 1.21:
            continue
        dy = np.median(((low+high)/2-(top+((y1+y2)/2-top)*sy))[full])
        if abs(dy) > cap*.18:
            continue
        shifts = (centers - cx - (expected-cx)*sx) / ux
        dx = np.mean(shifts)
        result = [round(float(dx),2),round(float(dy/uy),2),round(float(sx),4),round(float(sy),4)]
        if np.max(abs(shifts-dx)) > .18/ux:
            result.append([round(float(v-dx),2) for v in shifts])
        return result


def register():
    result = {}
    for section in sections:
        sec = section['id']
        if sec in ('circle', 'pedestrian', 'roundabout'):
            continue
        page_no = None
        for sign in section['signs']:
            name = sign['id']
            lines = data['lines'].get(name)
            if not lines:
                continue
            if page_no != sign['page']:
                page_no = sign['page']
                page = cv2.imread(str(cache/f'{sec}-{page_no}.png'))
            x,y,w,h = boxes[name]
            for index, chars in lines.items():
                values = measure(page[y:y+h,x:x+w], sign, sign['items'][int(index)], chars)
                if values:
                    result.setdefault(name,{})[index] = values
    lines = [f'  {json.dumps(key)}: '+json.dumps(row,separators=(',',':')) for key,row in result.items()]
    (target.parent/'drawings/lettering.json').write_text('{\n'+',\n'.join(lines)+'\n}\n')
    print(len(result), 'signs,', sum(map(len,result.values())), 'lines with measured spacing')


if __name__ == '__main__':
    register()
