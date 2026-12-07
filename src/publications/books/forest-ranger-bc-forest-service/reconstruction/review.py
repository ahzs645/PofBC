#!/usr/bin/env python3
"""Recreate the typography comparisons and same-mask overlap metrics."""
from pathlib import Path
import json,subprocess
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage
from coverage import LINES,coverage,clean_mask,metrics
HERE=Path(__file__).resolve().parent;BOOK=HERE.parent;TY=HERE/'typography-v2';TMP=HERE/'review-tmp';TMP.mkdir(exist_ok=True)
font=lambda size:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',size)
source=Image.open(BOOK/'front-reference.png').convert('RGB');new=Image.open(BOOK/'front.png').convert('RGB').resize((560,875),Image.Resampling.LANCZOS)
full=(BOOK/'front.svg').read_text();prefix=full[:full.index('<g id="lettering"')]
v1text=(TY/'v1-text-outlines.xml').read_text();v2text=(HERE/'text-outlines.xml').read_text()

def render(fragment,name,cover=False):
    svg=(prefix+'<g id="lettering">'+fragment+'</g></svg>') if cover else ('<svg xmlns="http://www.w3.org/2000/svg" width="560" height="875" viewBox="0 0 560 875">'+fragment+'</svg>')
    p=TMP/(name+'.svg');p.write_text(svg)
    subprocess.run(['inkscape',str(p),'--export-width=2240',f'--export-filename={TMP/(name+".png")}'],check=True,capture_output=True)
    return Image.open(TMP/(name+'.png')).convert('RGBA')

v1ink=render(v1text,'v1-ink');v2ink=render(v2text,'v2-ink');old_large=render(v1text,'v1-cover',True);new_large=render(v2text,'v2-cover',True);old=old_large.convert('RGB').resize((560,875),Image.Resampling.LANCZOS)
ink1=np.asarray(v1ink.getchannel('A').resize((560,875),Image.Resampling.LANCZOS))>127;ink2=np.asarray(v2ink.getchannel('A').resize((560,875),Image.Resampling.LANCZOS))>127
records=[];masks={};glyphrecords=[]
for lid,txt,box,col in LINES:
    a=coverage(source.crop(box),col);m=clean_mask(a) if col=='dark' else a>.5;x0,y0,x1,y1=box;p=ink1[y0:y1,x0:x1];q=ink2[y0:y1,x0:x1];masks[lid]=(m,p,q)
    records.append({'id':lid,'text':txt,'box':box,'v1':metrics(m,p),'v2':metrics(m,q)})
    if lid in ('forest','ranger'):
        parts=[]
        for mask in [m,p,q]:
            lab,n=ndimage.label(mask);sizes=np.bincount(lab.ravel());sizes[0]=0;pieces=[]
            for k in np.argsort(sizes)[-6:]:
                ys,xs=np.nonzero(lab==k);pieces.append((xs.min(),lab==k))
            pieces.sort(key=lambda v:v[0]);parts.append([v[1] for v in pieces])
        for i,ch in enumerate(txt):glyphrecords.append({'line':lid,'index':i+1,'char':ch,'v1':metrics(parts[0][i],parts[1][i]),'v2':metrics(parts[0][i],parts[2][i])})
report={'method':'560x875 reference pixels; all six lines recomputed against the same locally estimated ink coverage masks; v1 and v2 transparent vectors both rendered at 4x then downsampled. IoU is intersection / union of foreground ink. Edge metrics use binary boundaries at source resolution.','limitations':['Same-source reconstruction diagnostic, not an independent font-identification test.','Photographic blur, ink spread, paper curvature, lighting and the coverage threshold limit precision.','Clean curves may score below a noisy direct trace while looking more faithful to the type design.','These scores replace v1 scores calculated with different RGB masks; do not compare the two measurement methods.'],'lines':records,'headline_glyphs':glyphrecords}
for p in [TY/'overlap-metrics.json',HERE/'review-metrics.json']:p.write_text(json.dumps(report,indent=2,default=lambda v:float(v))+'\n')

panel=Image.new('RGB',(1760,1005),'#f8f5ec');d=ImageDraw.Draw(panel);d.text((24,14),'THE FOREST RANGER  /  typography revision 2',font=font(26),fill='#203d31')
for i,(title,im) in enumerate([('SUPPLIED PHOTO - RECTIFIED',source),('V1 - SUBSTITUTE OUTLINES',old),('V2 - CUSTOM LETTERFORMS',new)]):
    x=24+i*578;d.text((x,59),title,font=font(17),fill='#354039');panel.paste(im,(x,94))
d.text((24,976),'The paper field and bark artwork are unchanged between v1 and v2. Only the lettering was revised.',font=font(15),fill='#555d54');panel.save(BOOK/'comparison.png')

PW=1680;cw=532;left=26;gap=16;rows=[];total=80
for rec in records:
    x0,y0,x1,y1=rec['box'];scale=min(4.8,(cw-10)/(x1-x0));h=int((y1-y0)*scale);rows.append((rec,scale,h));total+=h+78
panel=Image.new('RGB',(PW,total+20),'#f8f5ec');d=ImageDraw.Draw(panel)
for i,title in enumerate(['Source photograph','V1 - substituted type','V2 - reconstructed letterforms']):d.text((left+i*(cw+gap),19),title,font=font(21),fill='#203d31')
y=65
for rec,scale,h in rows:
    box=rec['box'];d.text((left,y),rec['text'],font=font(18),fill='#48574c');y+=28
    for i,(im,res) in enumerate([(source,1),(old_large,4),(new_large,4)]):
        crop=im.crop(tuple(v*res for v in box));crop=crop.resize((round((box[2]-box[0])*scale),h),Image.Resampling.LANCZOS);panel.paste(crop.convert('RGB'),(left+i*(cw+gap),y))
    y+=h+12;d.text((left,y),f"Same-mask ink overlap: v1 {rec['v1']['iou']*100:.1f}%   /   v2 {rec['v2']['iou']*100:.1f}%",font=font(15),fill='#57645a');y+=35
panel.save(BOOK/'lettering-comparison.png')

out=Image.new('RGB',(1580,1500),'#f8f5ec');d=ImageDraw.Draw(out);d.text((24,18),'Ink overlap: source versus vector',font=font(27),fill='#203d31');d.text((24,60),'Dark = shared ink    Magenta = source only    Cyan = vector only',font=font(19),fill='#46584e');d.text((24,100),'V1 - substituted outlines',font=font(20),fill='#203d31');d.text((812,100),'V2 - source-derived outlines',font=font(20),fill='#203d31');y=140
for rec in records:
    m,p,q=masks[rec['id']];h,w=m.shape;s=min(4,(730/w));height=round(h*s);d.text((24,y),rec['text'],font=font(17),fill='#48574c');y+=27
    for x,mask in [(24,p),(812,q)]:
        ar=np.full((*m.shape,3),255,np.uint8);ar[m&mask]=[40,52,44];ar[m&~mask]=[210,48,133];ar[mask&~m]=[0,143,187];img=Image.fromarray(ar).resize((round(w*s),height),Image.Resampling.NEAREST);out.paste(img,(x,y))
    y+=height+24
out.crop((0,0,1580,y+5)).save(BOOK/'ink-overlap.png')

cells=[('R',(291,250,352,311)),('G',(365,327,428,388)),('E',(352,251,409,311)),('e',(272,674,295,696)),('r',(201,723,222,745)),('t',(230,671,244,696))]
out=Image.new('RGB',(1370,650),'#f8f5ec');d=ImageDraw.Draw(out)
for i,(ch,box) in enumerate(cells):
    x=140+i*202;d.text((x+69,16),ch,font=font(32),fill='#203d31')
    for j,(im,res) in enumerate([(source,1),(old_large,4),(new_large,4)]):
        orig=im.crop(tuple(v*res for v in box));s=min(177/orig.width,167/orig.height);crop=orig.resize((round(orig.width*s),round(orig.height*s)),Image.Resampling.LANCZOS);out.paste(crop.convert('RGB'),(x+(177-crop.width)//2,68+j*190))
for j,title in enumerate(['SOURCE','V1','V2']):d.text((22,130+j*190),title,font=font(22),fill='#203d31')
out.save(BOOK/'typography-detail.png')
print(json.dumps({r['text']:{'v1':round(r['v1']['iou'],4),'v2':round(r['v2']['iou'],4)} for r in records},indent=2))
