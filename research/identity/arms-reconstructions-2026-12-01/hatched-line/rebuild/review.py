#!/usr/bin/env python3
"""Rasterize-only visual comparison. It never derives or edits vector paths."""
from pathlib import Path
import json,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import binary_erosion,distance_transform_edt

ROOT=Path(__file__).resolve().parent
OUT=ROOT.parent/'review'
OUT.mkdir(exist_ok=True)
STAGE=sys.argv[1] if len(sys.argv)>1 else 'current'
reference=ROOT.parent/'reference/source-image.jpg'
if not reference.exists():
    reference=ROOT.parent/'upload/Gemini_Generated_Image_ot3o9mot3o9mot3o.jpeg'
src=Image.open(reference).convert('RGB')
new=Image.open(ROOT/f'assembled-{STAGE}.png').convert('RGB')
a=np.array(src.convert('L'))<128
b=np.array(new.convert('L'))<128
overlay=np.full((*a.shape,3),255,dtype=np.uint8)
overlay[a&b]=[30,34,40]
overlay[a&~b]=[226,45,91]
overlay[b&~a]=[0,160,189]
crop=(285,250,1640,1430)
ov=Image.fromarray(overlay).crop(crop)
ov.save(OUT/'coat-of-arms-overlay.png')
rois={'complete':(300,260,1630,1420),'principal-crown':(775,570,1195,830),'shield':(786,830,1186,1288),'elk-upper':(337,450,773,789),'ram-head':(1260,590,1468,796),'lion-crest':(827,264,1133,573),'motto-centre':(753,1285,1227,1418)}
metrics={}
for label,(x0,y0,x1,y1) in rois.items():
    aa=a[y0:y1,x0:x1];bb=b[y0:y1,x0:x1]
    intersection=(aa&bb).sum();union=(aa|bb).sum()
    edgea=aa & ~binary_erosion(aa);edgeb=bb & ~binary_erosion(bb)
    da=distance_transform_edt(~edgea);db=distance_transform_edt(~edgeb)
    distances=np.r_[db[edgea],da[edgeb]]
    metrics[label]={'ink_iou':round(float(intersection/union),4),'ink_dice':round(float(2*intersection/(aa.sum()+bb.sum())),4),'symmetric_edge_mean_px':round(float(distances.mean()),3),'symmetric_edge_median_px':round(float(np.median(distances)),3),'edge_within_3px':round(float((distances<=3).mean()),4),'edge_within_5px':round(float((distances<=5).mean()),4)}
(ROOT/f'metrics-{STAGE}.json').write_text(json.dumps(metrics,indent=2))
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f=ImageFont.truetype(font,23);fb=ImageFont.truetype(bold,29);fs=ImageFont.truetype(font,19)
panelw=760;panelh=round(1180*panelw/1355)
canvas=Image.new('RGB',(panelw*2+90,panelh+185),'#f5f4f1')
d=ImageDraw.Draw(canvas)
d.text((30,22),'COAT OF ARMS | RECONSTRUCTION CHECK',font=fb,fill='#1c252b')
d.text((30,65),'Supplied illustration',font=f,fill='#1c252b')
d.text((panelw+60,65),'Rebuilt vector',font=f,fill='#1c252b')
canvas.paste(src.crop(crop).resize((panelw,panelh),Image.Resampling.LANCZOS),(30,103))
canvas.paste(new.crop(crop).resize((panelw,panelh),Image.Resampling.LANCZOS),(panelw+60,103))
d.text((30,panelh+127),'Hand-authored curves and geometry. No bitmap tracing. Fine ornamental details remain interpretive.',font=fs,fill='#4a555b')
canvas.save(OUT/'coat-of-arms-comparison.png')
print(json.dumps(metrics,indent=2))
