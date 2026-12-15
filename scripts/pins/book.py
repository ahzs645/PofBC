"""Lay out the registered review sheets. The colour plates use SVG renders from Resvg."""
from pathlib import Path
import json
import subprocess
import tempfile
import sys
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor

root=Path('public/pins')
data=json.loads((root/'catalogue.json').read_text())
tmp=tempfile.TemporaryDirectory()
plates=Path(tmp.name)
subprocess.run(['node','--input-type=module','-e',"""
 import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
 import {render} from './scripts/pins/check.mjs'
 for(const f of readdirSync('public/pins/svg')) {
   const art=render(readFileSync('public/pins/svg/'+f,'utf8'),520)
   writeFileSync(process.argv[1]+'/'+f.slice(0,-4)+'.png',art.asPng())
 }
 const items=JSON.parse(readFileSync('public/pins/catalogue.json')).items
 for (const item of items) {
   for(const c of item.comparisons) writeFileSync(process.argv[1]+'/'+c.id+'.png',render(readFileSync('public/pins/'+c.file,'utf8'),560).asPng())
   for(const v of item.views) {
     const shape=readFileSync('public/pins/'+v.outline.overlay,'utf8')
     writeFileSync(process.argv[1]+'/outline-'+v.name+'.png',render(shape,790).asPng())
   }
   if(item.alternative) writeFileSync(process.argv[1]+'/alt-'+item.id+'.png',render(readFileSync('public/pins/'+item.alternative,'utf8'),520).asPng())
 }
""",str(plates)],check=True)
for name,font in [('S','Sans'),('B','Sans-Bold'),('T','Serif')]:
    fm.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/DejaVu'+font+'.ttf'))
W,H=980,765
pdf=Canvas(sys.argv[1],pagesize=(W,H),pageCompression=1)
pdf.setTitle('British Columbia · Collector studies and photographic comparisons')
ink='#18352e'
muted='#52645e'
ochre='#9f5023'
paper='#f6f6f0'
def colour(col):
    pdf.setFillColor(HexColor(col))
def box(x,y,w,h,col=paper):
    colour(col)
    pdf.rect(x,H-y-h,w,h,stroke=0,fill=1)
def line(x,y,s,size=10,face='S',col=ink):
    colour(col)
    pdf.setFont(face,size)
    pdf.drawString(x,H-y,s)
def paragraph(x,y,s,width,size=10,step=14,col=muted,face='S'):
    for row in simpleSplit(s,face,size,width):
        line(x,y,row,size,face,col)
        y+=step
    return y
def image(f,x,y,w,h,alpha=1):
    pdf.saveState()
    pdf.setFillAlpha(alpha)
    pdf.drawImage(str(f),x,H-y-h,w,h,mask='auto',preserveAspectRatio=True,anchor='c')
    pdf.restoreState()
def header(title,sub):
    box(0,0,W,5,ink)
    line(31,32,'BRITISH COLUMBIA     /     COLLECTOR STUDIES',10,'B')
    line(31,67,title,25,'T')
    line(675,63,sub,10,'B',muted)
    line(31,747,'PHOTO REFERENCE     /     INTERPRETIVE RECONSTRUCTION                                      PINS, BADGES & PATCHES',8,'B',muted)
    line(919,747,'%02d'%pdf.getPageNumber(),9,'B',ink)
    pdf.bookmarkPage(title+str(pdf.getPageNumber()))
    pdf.addOutlineEntry(title,title+str(pdf.getPageNumber()))
header('Pins, badges & patches','62 PHOTOGRAPHS     /     60 DRAWINGS')
box(30,91,920,201)
for i,key in enumerate(['matsqui-cloth','williston','super-reverse','lottery','fall-love']):
    image(plates/(key+'.png'),46+181*i,106,163,170)
line(31,331,'How to read the plates',18,'T')
y=361
for text in [
    '42 reconstructions use clear enough views to rebuild the principal artwork. Four small patches and fourteen display miniatures have less detail. Eight additional B.C. designs from listings appear on separate plates.',
    'Each row pairs a registered photograph with a new drawing, a half-opacity overlay and an edge check. Warm white marks nearby edges, cyan marks drawing edges alone and coral marks photographic edges alone.',
    'The two percentages measure the share of drawing edges close to a photo edge, then the reverse. The tolerance is 1.5% of the shorter side with a 1.5 pixel minimum. Small views, glare and embroidery can inflate the numbers. The display pins have a separate outline check using a clearer photograph.',
    'The second section examines the outline separately. It includes variants, dimensions, hardware evidence and a linked reference index. Model widths include estimates and illustrative values. The plates use different magnifications.'
]:
    y=paragraph(31,y,text,427,11,16)+14
line(509,331,'Six tourism campaigns',18,'T')
for j,(yr,name,key) in enumerate([(1977,'Special Smile','t13'),(1978,'Super Smile','t6'),(1979,'Have a Good Time','t10'),(1980,'Have Fun','t11'),(1981,'Fall in love again','t5'),(1982,'Fall Friends','t9')]):
    y=361+j*30
    line(509,y,str(yr),11,'B',ochre)
    line(564,y,name,12,'S')
    line(834,y,'Source ↗',10,'B')
    pdf.linkURL(data['sources'][key]['url'],(830,H-y-5,920,H-y+15),relative=0)
paragraph(509,551,'These dates apply to promotions. The buttons could have been produced at other times.',420,11,16)
line(509,614,'The Vernon printer',18,'T')
paragraph(509,642,'The Gold Leaf Imprinters stamp on Williston Lake agrees closely with Quesnel and the cream Mackenzie badge. The last attribution is probable. None of the stamps identifies a clasp supplier.',420,11,16)
pdf.showPage()
items=data['items']
for category in dict.fromkeys(r['group'] for r in items):
    rows=[(r,v) for r in items if r['group']==category for v in r['views']]
    for start in range(0,len(rows),5):
        header(category,'VIEWS   %02d – %02d    /    %02d'%(start+1,min(len(rows),start+5),len(rows)))
        xs=[30,163,296,429]
        for x,label in zip(xs+[571],['PHOTO','REBUILD','50% OVERLAY','EDGES','OBJECT RECORD']):
            line(x,98,label,9,'B',muted)
        for j,(item,view) in enumerate(rows[start:start+5]):
            y=109+j*124
            photo=root/'photos'/(view['name']+'.jpg')
            edge=root/'checks'/(view['name']+'.png')
            drawing=plates/(item['id']+'.png')
            box(30,y,920,116)
            for x,f in zip(xs,[photo,drawing,photo,edge]):
                image(f,x+1,y+5,123,106)
            image(drawing,xs[2]+1,y+5,123,106,.5)
            line(571,y+17,'#%02d    /    %s    /    %s'%(view['ref'][0],item['kind'].upper(),item['quality'].upper()),8,'B',ochre)
            line(571,y+36,item['title'],12,'B')
            fs=9.2
            while len(simpleSplit(item['notes'],'S',fs,367))*fs*1.2>54: fs-=.15
            pos=paragraph(571,y+53,item['notes'],367,fs,fs*1.2)
            assert pos<y+108, (item['id'],pos-y)
            text='Comparison only' if view['width']<40 or item.get('fragment') else 'Drawing  %s%%      Photo  %s%%'%(view['supported'],view['covered'])
            line(571,y+107,'%s × %s px       %s'%(view['width'],view['height'],text),8.5,'B',muted)
        pdf.showPage()


# Keep typographic variants and the original evidence side by side. Each
# plate has its own drawing scale. Widths refer to the catalogue models.
by_id={r['id']:r for r in items}
refs=list(data['sources'])
def refnum(k):
    return '%03d'%(refs.index(k)+1)
def reflink(k,x,y):
    line(x,y,refnum(k),8,'B',ochre)
    pdf.linkURL(data['sources'][k]['url'],(x-2,H-y-2,x+19,H-y+10),relative=0)
def measure(d):
    dim = ('Ø %g'%d['size']) if d['profile']['circular'] else ('%g × %g'%(d['size'],round(d['profile']['height'],1)))
    return dim + ' mm'
def outline(v,x,y,w,h):
    image(root/v['outline']['photo'],x,y,w,h)
    image(plates/('outline-'+v['name']+'.png'),x,y,w,h)
def fitline(x,y,text,width,size=10,face='B',col=ink):
    line(x,y,text,min(size,size*width/max(1,fm.stringWidth(text,face,size))),face,col)

header('Reading the outer edge','65 VIEWS     /     256 SAMPLES PER OUTLINE')
for i,k in enumerate(['stanley','quesnel','matsqui-cloth']):
    x=31+310*i
    d=by_id[k]
    box(x,91,298,220)
    outline(d['views'][0],x+6,98,286,201)
    line(x,331,d['title'],11,'B')
    line(x,350,measure(d)+'    /    '+d['scale'],9,'S',muted)
for i,(col,label) in enumerate([('#40f3d6','Nearby contrast'),('#ff785c','Offset contrast'),('#fff2d7','Unclear or unscored')]):
    x=31+310*i
    box(x,373,298,35,ink)
    box(x+14,384,13,13,col)
    line(x+38,395,label,10,'B','#ffffff')
line(31,448,'A separate check on shape',17,'T')
line(505,448,'Where the evidence runs out',17,'T')
for x,paras in [(31,[
    'The cut line drives the SVG and the 3D face. The photographs are aligned by their corners or bounds. The surrounding area stays visible so that the edge can be inspected.',
    'The check looks across the line for a distinct colour change. Near means within 1.5% of the short side, with a 1.5 pixel minimum. The search reaches 5% of the short side, with a four-pixel minimum.',
    'The near percentage uses the entire perimeter. Detected counts all usable peaks, including offset ones. Missing edges never count as matches. Low contrast, printed rings, thread and shadows can all affect the result.'
]),(505,[
    'Of 65 supplied views, 36 have nearby contrast along at least three quarters of the rim and 11 give mixed results. Four have weak evidence. A clearer photo of a matching 1989 display supports checks on all 14 miniatures.',
    'The two green-on-cream Super Smile views show the same photograph. Both have weak rims, as do the cream Mackenzie and Beautiful British Columbia. The sizes of 34 designs have some evidence. The other 26 are illustrative.',
    'Dimensions are working values. A ruler or coin may sit on a different plane. An assumed inch grid introduces further uncertainty. Model surfaces, relief and wire gauges are illustrative. The online sources are numbered and linked throughout this section.'
])]:
    y=478
    for para in paras:
        y=paragraph(x,y,para,428,10.8,15.5)+12
    assert y<747,y
pdf.showPage()

for start in range(0,len(data['series']),3):
    header('Design variants','GROUPS   %02d – %02d    /    09'%(start+1,start+3))
    for row,group in enumerate(data['series'][start:start+3]):
        y=94+row*212
        box(31,y,919,200)
        line(47,y+34,group['axis'].upper(),9,'B',ochre)
        paragraph(47,y+61,group['name'],192,16,21,ink,'T')
        line(47,y+153,'MODEL WIDTHS',8,'B',muted)
        line(47,y+171,'Each figure is fitted separately.',8,'S',muted)
        for j,(k,label) in enumerate(group['members'].items()):
            x=250+j*226
            d=by_id[k]
            image(plates/(k+'.png'),x,y+10,203,132)
            line(x+12,y+163,label,11,'B')
            line(x+12,y+181,'%g mm   ·   %s'%(d['size'],d['scale']),8.2,'S',muted)
    pdf.showPage()

header('The municipal display','FRAME 13    /    MATCHING 1989 DISPLAY')
image(root/data['boardPhoto'],31,91,413,242)
line(473,121,'Municipal Police Departments, 1989',17,'T')
paragraph(473,153,'The matching display identifies the twelve departments and two flags. The Matsqui label confirms position 2. Its tiny fan has a flat foot. A shared department name cannot show that it used the same die as the standalone enamel pin.',442,11,16)
for x,k in [(486,'board-2'),(602,'matsqui-enamel'),(718,'matsqui-cloth')]:
    image(plates/(k+'.png'),x,225,95,84)
    line(x,326,{'board-2':'Board no. 2','matsqui-enamel':'Separate pin','matsqui-cloth':'Cloth patch'}[k],8,'B',muted)
line(864,326,'Source',8,'S',muted)
reflink(next(k for k in by_id['board-2']['sources'] if 'ebay.' in data['sources'][k]['url']),904,326)
def source_for(url):
    return next(k for k in refs if data['sources'][k]['url']==url)
for j in range(14):
    d=by_id['board-'+str(j+1)]
    o=d['listing']
    x=31+(j//7)*462
    y=379+j%7*40
    if j%7==0:
        for xp,label in [(0,'PIN'),(201,'MODEL WIDTH'),(305,'NEAR'),(375,'DETECTED')]:
            line(x+xp,y-14,label,8.3,'B',muted)
    if (j%7)%2==0:box(x,y,453,39)
    image(plates/(d['id']+'.png'),x+3,y+2,36,34)
    fitline(x+48,y+24,'%02d   '%(j+1)+d['title'].split('• ')[-1],148,10)
    line(x+202,y+24,'%g mm'%d['size'],10)
    line(x+305,y+24,'%d%%'%o['support'],10,'B',ochre if o['support']<75 else ink)
    line(x+375,y+24,'%d%%'%o['detected'],10)
paragraph(31,684,'The figures use the larger photograph of a matching board. Thirteen rims have strong support. West Vancouver has mixed support. Widths preserve the relative proportions on the display, with Matsqui set to an illustrative 20 mm. None of these fourteen widths is measured.',900,10.5,15)
pdf.showPage()

header('A second look at the rims','13 LARGER FRAMES    /    1 OTHER COPY')
paragraph(31,100,'Each row compares a supplied view with a larger version of the same listing photograph. The second Quesnel row uses a different example. Percentages measure nearby contrast along the proposed perimeter. Extra pixels can reveal a shadow or print border as easily as the outer edge.',915,10.6,15)
for x,label in [(32,'DESIGN'),(376,'FRAME'),(470,'UPLOADED'),(615,'LARGER PHOTO'),(780,'DETECTED'),(894,'SOURCE')]:
    line(x,167,label,8.6,'B',muted)
for j,(d,o,other) in enumerate([(d,d[k],k=='otherCopy') for d in items if not d.get('board') for k in ['listing','otherCopy'] if d.get(k)]):
    y=178+j*35
    if j%2==0:box(31,y,918,34)
    fitline(40,y+21,d['title']+('   /   second copy' if other else ''),322,10.1)
    v=d['views'][0]
    line(376,y+21,'#%02d'%v['ref'][0],10)
    for x,n in [(470,v['outline']['support']),(615,o['support']),(780,o['detected'])]:
        line(x,y+21,'%d%%'%n,10,'B',ochre if n<50 else ink)
    reflink(source_for(o['url']),902,y+21)
paragraph(31,696,'Below 50% warrants a closer look. Pale stock can disappear against a light tabletop. A matching circular print gives a clue to the centre but cannot fix the outer diameter by itself.',906,10.2,14)
pdf.showPage()

supplement=[c for d in items for c in d['comparisons']]
for start in range(0,len(supplement),4):
    header('Additional B.C. designs','LISTING STUDIES     /     %02d – %02d'%(start+1,start+4))
    paragraph(31,99,'These eight studies are based on other examples found online. Each sits beside the closest design in the supplied collection. All are fitted to the page.',914,10,14)
    for x,s in [(31,'COLLECTION'),(209,'LISTING STUDY'),(405,'WHAT CHANGES')]:
        line(x,130,s,8.3,'B',muted)
    for j,c in enumerate(supplement[start:start+4]):
        y=141+146*j
        box(31,y,918,137)
        for x,k in [(35,c['parent']),(212,c['id'])]:
            image(plates/(k+'.png'),x,y+4,160,128)
        fitline(405,y+27,c['title'],528,13.5)
        line(405,y+45,c['role'].upper(),8.5,'B',ochre)
        paragraph(405,y+66,c['note'],513,10.3,14.5)
        line(405,y+122,'SOURCE',8.3,'B',muted)
        reflink(source_for(c['url']),457,y+122)
    pdf.showPage()

views=[(item,v) for item in items for v in item['views']]
# Largest widths first. A repeated view keeps the same model and maker note.
views.sort(key=lambda pair:-pair[0]['size'])
for start in range(0,len(views),4):
    header('Outline & dimensions','BY MODEL WIDTH     /     VIEWS %02d – %02d'%(start+1,min(len(views),start+4)))
    for x,text in [(31,'OUTLINE'),(221,'CONSTRUCTION'),(483,'SHAPE AND SCALE EVIDENCE')]:
        line(x,97,text,8.5,'B',muted)
    for j,(d,v) in enumerate(views[start:start+4]):
        y=106+155*j
        o=v['outline']
        box(31,y,919,148)
        outline(v,35,y+4,173,140)
        line(221,y+20,'FRAME %02d     /     %s'%(v['ref'][0],d['kind'].upper()),8,'B',ochre)
        fitline(221,y+40,d['title'],249,10.6)
        fitline(221,y+59,measure(d)+'  ·  '+d['scale'],249,9.4)
        line(221,y+78,d['profile']['construction'],9,'S',muted)
        line(221,y+94,d['profile']['fastening'],9,'S',muted)
        line(221,y+110,d['profile']['basis'],9,'S',muted)
        msg='Listing rim  %d%%    /    Original too small'%d['listing']['support'] if o['support'] is None else 'Near %d%%    /    Detected %d%%    /    ±%g px'%(o['support'],o['detected'],o['tolerance'])
        line(221,y+134,msg,8.5,'B',ink)
        fitline(483,y+20,d['review']['shape'],450,10.2)
        fs=9.4
        while sum(len(simpleSplit(d['review'][k],'S',fs,450)) for k in ['finding','dimension'])*fs*1.27>83: fs-=.15
        pos=paragraph(483,y+38,d['review']['finding'],450,fs,fs*1.27)
        pos=paragraph(483,pos+6,d['review']['dimension'],450,fs,fs*1.27)
        assert pos<y+128,(d['id'],pos-y)
        line(483,y+134,'LINKED SOURCES',8,'B',muted)
        for n,key in enumerate(d['sources']):
            reflink(key,578+27*n,y+134)
    pdf.showPage()

backs=[d for d in items if d.get('back')]
for start in range(0,len(backs),6):
    header('Fastenings & imprints','REVERSE VIEWS    /    %02d – %02d'%(start+1,min(len(backs),start+6)))
    paragraph(31,97,'The photographs show the backs as received. The illustration in each model uses an approximate clasp position. Rotation between views is uncertain.',916,10,13)
    for j,d in enumerate(backs[start:start+6]):
        x=31+(j%2)*463
        y=121+(j//2)*200
        box(x,y,453,189)
        image(root/d['back'],x+6,y+7,175,175)
        line(x+196,y+23,'FRAME %02d'%d['backRef'][0],9,'B',ochre)
        pos=paragraph(x+196,y+45,d['title'],245,11,14,ink,'B')
        pos=paragraph(x+196,pos+8,d['profile']['fastening'],241,10,14)
        pos=paragraph(x+196,pos+7,d['maker'],238,9,12)
        assert pos<y+169,(d['id'],pos-y)
        if d['profile']['wire']:
            wire=d['profile']['wire']
            line(x+196,y+172,'Model span  %g%%    /    Tilt  %g°'%(100*wire['span'],wire['angle']),8,'B',ink)
    pdf.showPage()
for start in range(0,len(refs),10):
    header('Source index','LINKS   %03d – %03d    /    %03d'%(start+1,min(start+10,len(refs)),len(refs)))
    line(31,93,'Select a title to open the source. Some listing matches rely on public search cards. Seller descriptions can change or disappear.',9,'S',muted)
    for j,k in enumerate(refs[start:start+10]):
        r=data['sources'][k]
        y=108+62*j
        if j%2==0:box(31,y,919,60)
        line(40,y+16,refnum(k),9,'B',ochre)
        fitline(85,y+16,r['title']+' ↗',845,10)
        pdf.linkURL(r['url'],(79,H-y-23,934,H-y),relative=0)
        pos=paragraph(85,y+31,r['note'],845,8.6,10.3)
        assert pos<=y+64,(k,pos-y)
    pdf.showPage()
pdf.save()
