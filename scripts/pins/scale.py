"""Letter sheets at the catalogue dimensions, with a physical calibration rule."""
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import fitz
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import mm
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

items = json.loads(Path("public/pins/catalogue.json").read_text())["items"]
output = Path(sys.argv[1])
tmp = tempfile.TemporaryDirectory()
work = Path(tmp.name)
drawings = Path(sys.argv[2]) if len(sys.argv)>2 else work / "drawings"
subprocess.run(["node","--input-type=module","-e","""
 import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
 import {sizedSvg} from './scripts/pins/study/size.js'
 const out=process.argv[1]
 for(const key of ['artwork','cut-lines'])mkdirSync(out+'/'+key,{recursive:true})
 for(const d of JSON.parse(readFileSync('public/pins/catalogue.json')).items){
   const art=readFileSync('public/pins/svg/'+d.id+'.svg','utf8')
   writeFileSync(out+'/artwork/'+d.id+'.svg',sizedSvg(d,d.size,art))
   writeFileSync(out+'/cut-lines/'+d.id+'.svg',sizedSvg(d,d.size))
 }
""",str(drawings)],check=True)

def convert(d):
    f=drawings/"artwork"/(d["id"]+".svg")
    target=work/(d['id']+'.pdf')
    subprocess.run(["inkscape",str(f),"--export-area-page","--export-type=pdf",
                    "--export-filename="+str(target)],check=True,capture_output=True)
    with fitz.open(target) as a:
        assert abs(a[0].rect.width/mm-d["size"])<0.01
        assert abs(a[0].rect.height/mm-d["profile"]["height"])<0.01

with ThreadPoolExecutor(max_workers=3) as pool:
    list(pool.map(convert,items))

# Place without re-scaling. Keep the family together where the sheet allows.
sheet_width, sheet_height = letter[0]/mm, letter[1]/mm
available = sheet_width-23
pages=[]
for label,subset in [
    ('Patches',[d for d in items if d['kind']=='Patch']),
    ('Lapel pieces',[d for d in items if d['kind'] not in ('Button','Brooch','Patch') and not d.get('board')]),

]:
    rows=[]
    for d in sorted(subset,key=lambda d:-d["profile"]["height"]):
        height=d["profile"]["height"]+17
        width=max(45,d["size"]+6)
        row=next((r for r in rows if r["width"]+width<=available),None)
        if not row:
            row={"width":0,"height":height,"items":[]}
            rows.append(row)
        row["width"]+=width
        row["items"].append((d,width))
    sheets=[]
    for row in rows:
        page=next((s for s in sheets if s["height"]+row["height"]<=219),None)
        if not page:
            page={"rows":[],"height":0,"section":label}
            sheets.append(page)
        page["height"]+=row["height"]
        page["rows"].append(row)
    pages.extend(sheets)

# Put each campaign on one line. Preserve the gap between the two side
# emblems on the second row of the 1989 display.
lookup={d['id']:d for d in items}
def plate(title,rows):
    page={'rows':[],'height':0,'section':title}
    for keys in rows:
        row=[lookup[k] for k in keys.split()]
        height=max(d['profile']['height'] for d in row)+15.5
        assert all(d['size']<available/len(row)-3 for d in row)
        page['rows'].append({'height':height,'width':available,
                              'items':[(d,available/len(row)) for d in row]})
        page['height']+=height
    assert page['height']<=219
    pages.append(page)
plate('Tourism campaigns',[
    'special-red special-blue','super-green super-reverse super-blue','good-time fun mor-dem'])
plate('Places and travel',[
    'fall-love fall-friends beautiful','gap-arrival kami','mackenzie williston quesnel'])
plate('Parks, highways and 3 Valley Gap',['parks stanley all','coquihalla gap'])
plate('1989 municipal display',[
    'board-1 board-2 board-3 board-4','board-5 board-6','board-7 board-8 board-9 board-10',
    'board-11 board-12 board-13 board-14'])

for name,font in [('Body','Sans'),('Bold','Sans-Bold'),('Title','Serif')]:
    fm.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/DejaVu'+font+'.ttf'))
paper=Canvas(str(work/'layout.pdf'),pagesize=letter)
ink=HexColor('#143d36')
grey=HexColor('#465c55')
rust=HexColor('#984519')
def text(x,y,s,face='Body',size=9,col=ink,centred=False):
    paper.setFillColor(col)
    paper.setFont(face,size)
    draw=paper.drawCentredString if centred else paper.drawString
    draw(x*mm,(sheet_height-y)*mm,s)

placements=[]
for page_no,page in enumerate(pages):
    text(13,12,'BRITISH COLUMBIA     /     MODEL SIZE', 'Bold',8,grey)
    text(13,22,page['section'],'Title',19)
    text(179,18,'%02d   /   %02d'%(page_no+1,len(pages)),'Bold',9)
    text(13,29,'Print on US Letter at 100%. Check the 50 mm rule. Sizes describe the models and may differ from the originals.','Body',8.4,grey)
    vgap=(219-page['height'])/(1+len(page['rows']))
    y=33+vgap
    for row in page["rows"]:
        for_margin=(available-row['width'])/(len(row['items'])+1)
        x=11.5+for_margin
        for d,cell_width in row["items"]:
            w,h=d["size"],d["profile"]["height"]
            mid=x+cell_width/2
            if d.get('board') in (5,6):
                mid = (sheet_width-available)/2 + available*(.125 if d['board']==5 else .875)
            base=y+row["height"]-15.5
            rect=fitz.Rect((mid-w/2)*mm,(base-h)*mm,(mid+w/2)*mm,base*mm)
            assert rect.x0>=10*mm and rect.x1<=letter[0]-10*mm
            assert rect.y0>=32*mm and rect.y1<=240*mm
            placements.append((page_no,rect,d['id']))
            rows=simpleSplit(d["title"],'Bold',7.7,(cell_width-2)*mm)
            assert len(rows)<=2,(d["id"],rows)
            for index,line in enumerate(rows):
                text(mid,base+4.6+index*3.3,line,'Bold',7.7,ink,True)
            size='Ø %g'%w if d['profile']['circular'] else '%g × %g'%(w,round(h,1))
            basis={'Seller size':'Listed','Illustrative width':'Illustrative'}.get(d['scale'],'Estimate')
            text(mid,base+11.6,size+' mm · '+basis,'Body',7.1,rust if basis=='Illustrative' else grey,True)
            x+=cell_width+for_margin
        y+=row['height']+vgap
    paper.setLineWidth(.65)
    paper.setStrokeColor(ink)
    paper.line(13*mm,17*mm,63*mm,17*mm)
    for k in range(51):
        top=20.5 if k%10==0 else 19 if k%5==0 else 18
        paper.line((13+k)*mm,17*mm,(13+k)*mm,top*mm)
    text(13,sheet_height-12.5,'0','Bold',7)
    text(60,sheet_height-12.5,'50 mm','Bold',7)
    text(80,sheet_height-18,'Illustrative widths have no reliable scale in the photograph.','Body',8,grey)
    text(80,sheet_height-13,'Estimated widths include grid, ruler and comparable examples.','Body',8,grey)
    paper.showPage()
paper.save()
assert sorted(key for _,_,key in placements)==sorted(lookup)
for n,rect,key in placements:
    assert all(not rect.intersects(other) for m,other,label in placements if m==n and key!=label)
with fitz.open(work/'layout.pdf') as pdf:
    for n,rect,key in placements:
        with fitz.open(work/(key+'.pdf')) as front:
            pdf[n].show_pdf_page(rect,front,0)
    pdf.set_toc([[1,page["section"],i+1] for i,page in enumerate(pages) if not i or pages[i-1]['section']!=page['section']])
    pdf.set_metadata({'title':'British Columbia · Full-size model sheets'})
    pdf.save(output,garbage=4,deflate=True)
print(len(pages),'sheets,',len(placements),'calibrated drawings')
