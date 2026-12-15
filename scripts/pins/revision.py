"""Side-by-side plates for comparing the earlier collection with this edition."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor

old, output = map(Path,sys.argv[1:])
root=Path('public/pins')
items={d['id']:d for d in json.loads((root/'catalogue.json').read_text())['items']}
pages=[
 ('Lettering and the fir tree',[
  ('parks','The old B and C came from a typeface. The new B begins lower and its lower bowl almost meets the C. The flag sits closer to the C.'),
  ('williston','The fir has a sharp tip, staggered boughs and a sloping foot. A slim strip of yellow separates the tree from the blue monogram.')]),
 ('The autumn campaigns',[
  ('fall-love','The upper lobes form a heart. The slanted tops of the two tall l’s, the narrow line spacing and the longer leaf points follow the photograph.'),
  ('fall-friends','The folded leaves now overlap at their inner points. Both stems reach lower and the two long f loops curve below the script.')]),
 ('The sunshine campaigns',[
  ('good-time','The O’s in GOOD touch their neighbours. The red headline sits above a blue arc. The face has a hooked nose, cheek marks and curled rays.'),
  ('mor-dem','Four lines of Danish lettering follow the photographed widths. The last line sits just above the highest curl of the sun.')]),
 ('Two more tourism buttons',[
  ('fun','The taller headline has its own spacing. The red and blue waves are separated and small highlights remain in the eyes.'),
  ('super-green','The upper lettering follows a tighter arc and the lower letters form a broad smile. The pale edge still blends into the background.')]),
 ('Mackenzie and the dogwoods',[
  ('mackenzie','This version has the slender tree at right and a longer tail on the brown monogram. The dark ring sits inside a faint cream rim.'),
  ('beautiful','The outer dogwood heads have four broad bracts each. Fine blue veins, yellow centres and a forked stem replace the simpler outlines.')]),
 ('Two town souvenirs',[
  ('quesnel','The O and L touch on the pan. The P, A and N meet before the gap to CITY. The Q tail starts inside the bowl. Capitals grow taller along the scroll.'),
  ('kami','The eye, hat and tail are aligned across two views. The opposite sides of the rim are cropped in the two photos, so each supplies part of the outline.')]),
 ('Two sizes at 3 Valley Gap',[
  ('gap-arrival','The uncropped listing includes a tape that supports about 52 mm. The red pack, dark forest and gold foreground distinguish this version.'),
  ('gap','A matching listing gives 3 inches, or 76.2 mm. The larger photo also shows the tiny MADE IN HONG KONG line under CANADA. Both examples here are fitted to the page.')])
]
tmp=tempfile.TemporaryDirectory()
base=Path(tmp.name)
keys=[k for _,rr in pages for k,_ in rr]
subprocess.run(['node','--input-type=module','-e',"""
import {readFileSync,writeFileSync} from 'node:fs'
import {render} from './scripts/pins/check.mjs'
const [dir,old,...keys]=process.argv.slice(1)
for(const k of keys)for(const [version,src] of [['old',old],['new','public/pins']]){
  writeFileSync(dir+'/'+version+'-'+k+'.png',render(readFileSync(src+'/svg/'+k+'.svg','utf8'),1050).asPng())
}
""",str(base),str(old),*keys],check=True)
for name,font in [('R','Sans'),('B','Sans-Bold'),('T','Serif')]:
    fm.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/DejaVu'+font+'.ttf'))
W,H=1110,824
p=Canvas(str(output),pagesize=(W,H),pageCompression=1)
p.setTitle('British Columbia • Revisions to the pin artwork')
green='#163F34'
grey='#47625A'
copper='#9A4523'
def box(x,y,w,h,c):
    p.setFillColor(HexColor(c))
    p.rect(x,H-y-h,w,h,fill=1,stroke=0)
def text(x,y,t,sz=10,f='R',c=green):
    p.setFillColor(HexColor(c))
    p.setFont(f,sz)
    p.drawString(x,H-y,t)
def image(file,x,y,alpha=1):
    p.saveState()
    p.setFillAlpha(alpha)
    p.drawImage(str(file),x,H-y-235,235,235,mask='auto',preserveAspectRatio=True,anchor='c')
    p.restoreState()
for i,(title,records) in enumerate(pages):
    p.bookmarkPage('p'+str(i))
    p.addOutlineEntry(title,'p'+str(i))
    box(0,0,W,6,green)
    text(33,34,'BRITISH COLUMBIA    /    PIN ARTWORK',10,'B')
    text(33,73,title,27,'T')
    text(951,34,'DESIGN REVIEW',10,'B',grey)
    text(998,71,'%02d   /   %02d'%(i+1,len(pages)),13,'B')
    xs=[33,296,559,822]
    for j,(k,note) in enumerate(records):
        y=93+j*338
        r=items[k]
        v=r['views'][0]
        box(30,y,1050,327,'#F6F6F0')
        box(557,y,261,327,'#E2EDE4')
        for col,label in enumerate(['PHOTO    /    %02d'%v['ref'][0],'PREVIOUS DRAWING','REVISED ARTWORK','50% OVERLAY']):
            text(xs[col]+12,y+22,label,10,'B',green if col==2 else grey)
        pic=root/'photos'/(v['name']+'.jpg')
        for col,file in enumerate([pic,base/('old-'+k+'.png'),base/('new-'+k+'.png'),pic]):
            image(file,xs[col]+11,y+32)
        image(base/('new-'+k+'.png'),xs[3]+11,y+32,.5)
        box(44,y+278,1019,.6,'#B3C7BF')
        fs=min(12.8,12.8*282/fm.stringWidth(r['title'],'B',12.8))
        text(45,y+299,r['title'],fs,'B')
        if r.get('listing'):
            text(45,y+315,'View listing ↗',9.4,'B',copper)
            p.linkURL(r['listing']['url'],(43,H-y-321,139,H-y-302),relative=0)
        else:
            text(45,y+315,'Frames 32 and 33',9.4,'B',copper)
        lines=simpleSplit(note,'R',11.1,709)
        assert len(lines)<=2,k
        for a,line in enumerate(lines):
            text(347,y+298+a*16,line,11.1,'R',grey)
    text(32,797,'The overlay places the revised art over the photo. Reflections, wear and camera distortion remain visible. The reconstructions are shown at different scales.',10.2,'R',grey)
    p.showPage()
p.save()
