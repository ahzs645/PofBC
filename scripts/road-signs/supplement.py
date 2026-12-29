"""Rebuild the previously undrawn catalogue examples from registered page windows."""
from collections import defaultdict
from pathlib import Path
import json
import sys
import cv2
import numpy as np
from faces import cache, target, sections, prepare
from potrace import trace


def artwork(source, key):
    """Find solid inks, preserving small patches of saturated colour and the outer blank."""
    h, w = source.shape[:2]
    # Group colours from interior pixels. Edge blends should not generate new ink colours.
    small = cv2.resize(source, (max(1,w//2), max(1,h//2)), interpolation=cv2.INTER_NEAREST)
    distinct = cv2.absdiff(small, cv2.blur(small,(3,3))).max(axis=2) < 8
    samples = small[distinct].astype(np.int32)
    if len(samples) == 0:
        samples = small.reshape(-1,3).astype(np.int32)
    label = (samples // 32) @ np.array([64,8,1])
    counts = np.bincount(label)
    inks = [np.full(3,255)]
    for bucket in counts.argsort()[::-1]:
        if counts[bucket] < max(6,len(samples)*.001):
            break
        colour = np.median(samples[label==bucket],axis=0).astype(int)
        if min(np.linalg.norm(colour-c) for c in inks)<83:
            continue
        if np.ptp(colour)<33 and 60<colour.mean()<216 and counts[bucket]<len(samples)*.04:
            continue
        inks.append(colour)
        if len(inks)>=10:
            break
    if len(inks)==1 or min(np.linalg.norm(c) for c in inks)>115 and np.count_nonzero(small.max(axis=2)<60)>20:
        inks.append(np.array([30,25,25]))

    # Narrow blue lettering on the service overlays has no solid core after downsampling.
    if key.startswith('SA-') and np.count_nonzero((small[:,:,0]>135) & (small[:,:,2]<84))>10:
        blue = np.array([170,96,28])
        if min(np.linalg.norm(c-blue) for c in inks)>75:
            inks = [c for c in inks if c.mean() > 230 or c.mean() < 172]
            inks.append(blue)
            if min(np.linalg.norm(c) for c in inks)>170:
                inks.append(np.array([99,99,99]))

    # Keep thin gold keylines distinct from the white legend on the blue route tabs.
    if key.startswith('CR-001-T'):
        inks = [inks[0], np.array([163,86,0]), np.array([85,186,194])]
    # Retain the coloured certification mark on the complete published business panels.
    if key.startswith(('SA-13','SA-14')) and np.mean(small.min(axis=2)>223)>.55:
        inks = [inks[0],np.array([176,105,43]),np.array([51,48,188]),
                np.array([102,119,0]),np.array([90,90,90])]
    if key.startswith('WR-') and '-OL-' in key:
        inks.append(np.array([55,50,185]))

    # A single compound silhouette leaves the paper outside the sign transparent.
    on = (source.min(axis=2)<207).astype('uint8')
    contours,_ = cv2.findContours(cv2.morphologyEx(on,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)),
                                  cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    outer = np.zeros_like(on)
    for c in contours:
        if cv2.contourArea(c)>.23*w*h:
            cv2.drawContours(outer,[c],0,1,cv2.FILLED)
    if outer.sum()<.28*w*h:
        outer[:] = 1
    layers = ['<path fill="#ffffff" d="' + trace(outer) + '"/>']
    # Upsample once for narrow lettering. Avoid treating antialiased edges as a second colour.
    pixels = cv2.resize(source,(w*2,h*2),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    best = np.full(pixels.shape[:2],np.inf,dtype=np.float32)
    chosen = np.zeros(pixels.shape[:2],np.uint8)
    for idx,c in enumerate(inks):
        delta = cv2.subtract(pixels,tuple(float(v) for v in c))
        err = np.einsum('ijk,ijk->ij',delta,delta)
        if idx==0:
            err *= 1.42
        mask = err < best
        chosen[mask] = idx
        best[mask] = err[mask]
    if key.startswith('CR-001-T'):
        # Horizontal lettering and edge-adjacent gold pixels have different hues.
        blue,green,red = cv2.split(pixels)
        chosen[:] = 1
        chosen[(red>112) & (green>123) & (blue>120)] = 0
        chosen[(green-blue>22) & (red>82) & (green>116)] = 2
    if key == 'G-011-Th2':
        # The catalogue uses a hairline to indicate the editable distance.
        sample = pixels[39:165,30:106,1]
        chosen[39:165,30:106] = np.where(sample < 191, len(inks), 0)
        inks.append(np.full(3,128))
    for i,c in enumerate(inks[1:],1):
        mask = chosen==i
        d = trace(mask,True)
        if d:
            color = '#' + ''.join('%02x' % v for v in reversed(c))
            layers.append(f'<path fill="{color}" d="{d}"/>')
    if len(layers)<2:
        raise ValueError('No ink on this panel')
    return ''.join(layers)


def build():
    by_section = defaultdict(list)
    for record in json.loads((target/'supplement.json').read_text()):
        by_section[record['section']].append(record)
    callouts = json.loads(Path(__file__).with_name('callouts.json').read_text())
    for sec, rows in by_section.items():
        if sys.argv[1:] and sec not in sys.argv[1:]:
            continue
        section = next(s for s in sections if s['id']==sec)
        prepare({**section,'signs':rows})
        # Native vectors were transcribed separately. Never trace over their curves.
        pinned = Path(__file__).with_name('native.json')
        vectors = json.loads(pinned.read_text()) if pinned.exists() else {}
        faces = {}
        n = None
        for sign in rows:
            key = sign['id']
            if key in vectors:
                faces[key] = vectors[key]
                continue
            if sign['page'] != n:
                n = sign['page']
                image = cv2.imread(str(cache/f'{sec}-{n}.png'),cv2.IMREAD_COLOR)
            x,y,w,h = sign['box']
            assert image[y:y+h,x:x+w].shape[:2]==(h,w), key
            sample = image[y:y+h,x:x+w]
            if sign.get('diamond'):
                yy, xx = np.ogrid[:h,:w]
                sample = sample.copy()
                sample[abs(yy/h-.5)+abs(xx/w-.5)>.52] = 255
            if sign.get('corners'):
                # The overlay lies diagonally on a second sign. Rectify the four printed corners.
                w,h = sign['width'],sign['height']
                transform = cv2.getPerspectiveTransform(np.array(sign['corners'],np.float32),
                             np.array([[0,0],[w,0],[w,h],[0,h]],np.float32))
                sample = cv2.warpPerspective(image,transform,(w,h))
            if sign.get('corners') or sign.get('diamond'):
                cv2.imwrite(str(cache/f'registered-{key}.png'),sample)
            if key in callouts:
                # Omit the catalogue's dimension leaders from the drawing only.
                original = sample
                sample = sample.copy()
                for left,top,bw,bh,*point in callouts[key]:
                    patch = sample[top:top+bh,left:left+bw]
                    if point:
                        sx,sy = point
                        patch[:] = original[sy:sy+bh,sx:sx+bw]
                    else:
                        patch[:] = np.median(original.reshape(-1,3), axis=0)
            faces[key] = [w,h,'trace',artwork(sample,key)]
        path = target/f'additional-{sec}.json'
        path.write_text(json.dumps(faces,separators=(',',':'))+'\n')
        print(sec,len(rows),path.stat().st_size,flush=True)


if __name__=='__main__':
    build()
