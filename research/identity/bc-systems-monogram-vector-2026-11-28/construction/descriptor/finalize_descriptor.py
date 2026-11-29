from pathlib import Path
import xml.etree.ElementTree as ET
import json,sys,copy
from PIL import Image,ImageDraw
import numpy as np
sys.path.insert(0,str(Path(__file__).parent))
import rebuild_descriptor as m
D=Path(__file__).parent;NS='{http://www.w3.org/2000/svg}'
for name in ['descriptor-tight','descriptor-source-coordinates']:
 r=ET.fromstring((D/(name+'.svg')).read_text());vb=list(map(float,r.attrib['viewBox'].split()));paths=[]
 for e in r.iter(NS+'path'):paths.append({'id':e.attrib.get('id',''),'d':e.attrib['d']})
 if name=='descriptor-tight':
  x,y,w,h=vb;vb=[0,0,w,h];transform=f' transform="translate({-x:.8f} {-y:.8f})"'
 else:transform=''
 s=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+' '.join(str(v) for v in vb)+'">','<title>British Columbia Systems Corporation — reconstructed corporate name</title>','<desc>Custom hand-built geometric glyphs, converted to filled vector outlines. Repeated letters share the same design; no live text, embedded bitmap, or font dependency. '+('Level production master.' if name=='descriptor-tight' else 'Registered to source coordinates for comparison; tiny baseline drift belongs to the scanned reference.')+'</desc>',f'<g fill="#000000" stroke="none"{transform}>']
 for q in paths:s.append(f'<path id="{q["id"]}" d="{q["d"]}"/>')
 s.extend(['</g>','</svg>']);(D/(name+'.svg')).write_text('\n'.join(s))
 if name=='descriptor-tight':(D/'descriptor-paths.json').write_text(json.dumps({'viewBox':vb,'transform':transform,'paths':paths},indent=2))
p=json.loads((D/'descriptor-parameters.json').read_text());z=m.full_render(p,8)
Image.fromarray((255*(1-z)).astype('uint8')).save(D/'descriptor-source-coordinates-preview.png')
q=copy.deepcopy(p);q['slope']=0;q['y']+=p['slope']*(550-53);m.overlay(q,'descriptor-overlay-normalized.png')
# Compact side-by-side reference and normalized master for practical visual review.
ref=Image.open(m.SOURCE).convert('RGB').crop((46,100,1047,139)).resize((2002,78))
z=m.full_render(q,8);art=Image.fromarray((255*(1-z)).astype('uint8')).convert('RGB').crop((46,100,1047,139)).resize((2002,78))
canvas=Image.new('RGB',(2062,260),'white');draw=ImageDraw.Draw(canvas)
draw.text((30,17),'REFERENCE SCAN',fill='#555555');canvas.paste(ref,(30,38))
draw.text((30,143),'REBUILT VECTOR / LEVEL MASTER',fill='#555555');canvas.paste(art,(30,165));canvas.save(D/'descriptor-comparison.png')
