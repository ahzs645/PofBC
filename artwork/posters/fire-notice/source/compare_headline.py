# Reproduce the current headline-only geometry diagnostic; source pixels never become paths.
from pathlib import Path
import json
import fitz
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import binary_erosion, distance_transform_edt, binary_dilation
P=Path(__file__).resolve().parents[1]
im=Image.open(P/'references/supplied.webp').convert('RGB')
src=np.asarray(im.convert('L'))
doc=fitz.open(P/'components/headline-source-positioned.svg')
a=doc[0].get_pixmap(matrix=fitz.Matrix(8,8), alpha=True)
rgba=Image.frombytes('RGBA',(a.width,a.height),a.samples).resize((285,110),Image.Resampling.LANCZOS)
al=np.zeros(src.shape);al[:110]=np.asarray(rgba)[:,:,3]/255
vec=al>=0.5
js=json.loads((P/'source/headline-glyphs.json').read_text())
metrics=[]
for i,g in enumerate(js['placements']):
 x0=max(26,int(g['x'])-2);x1=min(254,int(np.ceil(g['x']+g['width']))+3)
 mask=np.zeros(src.shape,dtype=bool);mask[48:101,x0:x1]=True
 for th in [80,95,110]:
  s=(src<th)&mask;v=vec&mask
  union=np.logical_or(s,v).sum(); inter=np.logical_and(s,v).sum()
  s_edge=s&~binary_erosion(s);v_edge=v&~binary_erosion(v)
  d=distance_transform_edt(~s_edge);dv=distance_transform_edt(~v_edge)
  metrics.append({'letter':f'{g["char"]}{i+1}','threshold':th,'source_area':int(s.sum()),'vector_area':int(v.sum()),'iou':round(inter/union,4),'mean_edge_distance_px':round(float((d[v_edge].mean()+dv[s_edge].mean())/2),3),'vector_within_1px':round(float((v&binary_dilation(s)).sum()/v.sum()),4)})
print(json.dumps(metrics,indent=2))
(P/'source/headline-metrics.json').write_text(json.dumps(metrics,indent=2)+'\n')
# Separate source and geometry visually, with false color agreement diagnostic.
s=src<95
ov=np.ones((380,285,3),dtype=np.uint8)*250
ov[s & ~vec]=[0,135,180]
ov[vec & ~s]=[225,45,135]
ov[s&vec]=[31,38,40]
box=(25,45,256,102)
ims=[im.crop(box),rgba.crop(box).convert('RGBA'),Image.fromarray(ov).crop(box)]
card=Image.new('RGB',(1386,3*342+150),'#f9f8f5');draw=ImageDraw.Draw(card)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',20)
for i,(title,tile) in enumerate(zip(['Source photograph (enlarged; 285 × 380 original)','Manual reconstruction — second pass','Overlay: cyan = source only; magenta = vector only; charcoal = overlap'],ims)):
 y=i*(342+50)
 draw.text((0,y+10),title,font=font,fill='#222222')
 if i==1:
  b=Image.new('RGBA',tile.size,'#ded4a9');b.alpha_composite(tile);tile=b.convert('RGB')
 card.paste(tile.resize((1386,342),Image.Resampling.NEAREST),(0,y+50))
card.quantize(colors=256).save(P/'review/headline-overlay.png', optimize=True)
