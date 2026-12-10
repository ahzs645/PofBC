#!/usr/bin/env python3
"""Render fixed-frame before/after proofs, without fitting candidates to the guide.

Requires Pillow, numpy and the repository's @resvg/resvg-js dependency.  The
registered references are inputs; neither candidate changes that registration.
"""
from pathlib import Path
import json
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
ARTWORK = HERE.parent
CURRENT = ROOT / 'src/pins/forest-service/forest-service-75-years-1987.svg'


def font(size):
    for path in (
        '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
        '/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf',
    ):
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default(size=size)


def render():
    pairs = [[str(HERE/'before.svg'), str(HERE/'before-2048.png')],
             [str(CURRENT), str(HERE/'refined-2048.png')]]
    code = '''import {readFileSync,writeFileSync} from 'node:fs';
import {Resvg} from '@resvg/resvg-js';
for (const [input,output] of JSON.parse(process.argv[1])) {
  const svg=readFileSync(input,'utf8');
  writeFileSync(output,new Resvg(svg,{fitTo:{mode:'width',value:2048}}).render().asPng());
}'''
    subprocess.run(['node', '--input-type=module', '-e', code, json.dumps(pairs)],
                   cwd=ROOT, check=True)


def paste_fit(canvas, picture, box, pad=0):
    x,y,w,h=box
    picture=picture.copy().convert('RGBA')
    picture.thumbnail((w-pad*2,h-pad*2),Image.Resampling.LANCZOS)
    canvas.paste(picture,(x+(w-picture.width)//2,y+(h-picture.height)//2),picture)


def colour_mask(picture, kind):
    rgba=np.asarray(picture.convert('RGBA')).astype(float)
    rgb=rgba[:,:,:3]
    if kind=='ink':
        # The clean guide has three flat palette regions. This threshold
        # isolates dark ink without treating its pale conifers as lettering.
        return (rgb.max(axis=2)<115)&(rgba[:,:,3]>127)
    # Nearest palette for the forest crop; adapt the pale-green target to
    # each vector's documented palette so colour changes do not inflate IoU.
    palette=np.array([[29,71,39],[162,191,163],[243,245,237]])
    if kind=='before-trees':
        palette=np.array([[36,94,45],[179,203,175],[245,244,233]])
    distances=((rgb[:,:,None,:]-palette[None,None,:,:])**2).sum(axis=3)
    return (distances.argmin(axis=2)==1)&(rgba[:,:,3]>127)


def residual(reference, candidate):
    out=np.full((*reference.shape,3),248,dtype=np.uint8)
    out[reference&~candidate]=[0,159,193]
    out[candidate&~reference]=[210,49,124]
    out[reference&candidate]=[35,54,47]
    return Image.fromarray(out)


def iou(a,b):
    return float((a&b).sum()/max(1,(a|b).sum()))


def build():
    render()
    before=Image.open(HERE/'before-2048.png').convert('RGBA')
    after=Image.open(HERE/'refined-2048.png').convert('RGBA')
    guide=Image.open(ARTWORK/'reference-clean-guide.webp').convert('RGBA')
    # The guide's square artboard already matches the fixed 2048 render.
    if guide.size != (2048,2048):
        raise ValueError('The fixed reference registration expects a 2048px guide')
    photo=Image.open(HERE/'reference-photo-registered.webp').convert('RGBA')
    registered=Image.open(HERE/'reference-clean-registered.webp').convert('RGBA')

    sheet=Image.new('RGB',(1860,730),'#e8ede7')
    draw=ImageDraw.Draw(sheet)
    for n,(label,pic) in enumerate([
        ('Previous vector',before),('Supplied clean guide',registered),('Refined vector',after)
    ]):
        draw.text((n*620+20,20),label,font=font(26),fill='#173f28')
        paste_fit(sheet,pic,(n*620+12,65,596,596))
    draw.text((20,685),'Same fixed frame throughout. The existing Forest Service oval is reused; its lettering and separators intentionally differ.',font=font(18),fill='#385445')
    sheet.save(HERE/'comparison.png')

    overlay_sheet=Image.new('RGB',(1500,1650),'#eef1eb')
    draw=ImageDraw.Draw(overlay_sheet)
    draw.text((28,22),'Reference overlays',font=font(34),fill='#173f28')
    draw.text((28,70),'50% reference over the vector. Every panel uses the same rim-based registration.',font=font(21),fill='#385445')
    refs=[('Clean guide',registered),('Pin photograph',photo)]
    for row,(label,ref) in enumerate(refs):
        for col,(version,vector) in enumerate([('Previous',before),('Refined',after)]):
            x,y=col*750+25,row*755+120
            draw.text((x,y),f'{label} / {version}',font=font(25),fill='#173f28')
            base=vector.resize((1000,1000),Image.Resampling.LANCZOS)
            layer=ref.copy();layer.putalpha(layer.getchannel('A').point(lambda a:round(a*.5)))
            mixed=Image.alpha_composite(base,layer)
            paste_fit(overlay_sheet,mixed,(x,y+46,700,700))
    overlay_sheet.save(HERE/'reference-overlays.webp', quality=95, method=6)

    # Defined in the 1000-unit face. Forest stays clear of the oval, rim and
    # slogan. The ribbon crop also shows the nearby shared-oval mismatch.
    crops=[('Tree repeat',(560,140,820,425),'trees'),
           ('Ribbon and folds',(138,450,552,612),'ink'),
           ('Slogan and quotes',(118,552,910,825),'ink')]
    detail=Image.new('RGB',(1800,1335),'#eef1eb')
    draw=ImageDraw.Draw(detail)
    draw.text((24,18),'Fixed-position overlap checks',font=font(32),fill='#173f28')
    draw.text((24,62),'Cyan: clean guide only     Magenta: vector only     Dark: overlap',font=font(21),fill='#385445')
    draw.text((24,94),'No per-crop re-registration. These are local diagnostics, not a whole-pin accuracy score.',font=font(19),fill='#385445')
    for col,label in enumerate(['Clean guide','Previous overlay','Refined overlay']):
        draw.text((col*600+24,136),label,font=font(24),fill='#173f28')
    metrics={'frame':{'width':2048,'height':2048},'registration':'Fixed whole artboard; no crop alignment or candidate-specific warping','crops':{}}
    for row,(label,box,kind) in enumerate(crops):
        pixelbox=tuple(round(v*2.048) for v in box)
        g=guide.crop(pixelbox);b=before.crop(pixelbox);a=after.crop(pixelbox)
        gm=colour_mask(g,kind)
        bm=colour_mask(b,'before-trees' if kind=='trees' else kind)
        am=colour_mask(a,kind)
        y=185+row*376
        draw.text((24,y),label,font=font(23),fill='#173f28')
        for col,pic in enumerate([g,residual(gm,bm),residual(gm,am)]):
            paste_fit(detail,pic,(col*600+24,y+40,552,290))
        metrics['crops'][label]={'face_box':box,'pixel_box':pixelbox,
            'before_iou':iou(gm,bm),'after_iou':iou(gm,am),
            'mask':'nearest per-image palette pale green' if kind=='trees' else 'dark ink max RGB < 115',
            'scope':'Includes all visible ink in the fixed crop; nearby shared-oval differences remain.' if kind=='ink' else 'Unobscured upper-right forest crop only.'}
    detail.save(HERE/'detail-overlays.png')
    (HERE/'fixed-crop-metrics.json').write_text(json.dumps(metrics,indent=2)+'\n')
    after.resize((1400,1400),Image.Resampling.LANCZOS).save(ARTWORK/'vector-preview.png')
    print(json.dumps(metrics,indent=2))


if __name__=='__main__':
    build()
