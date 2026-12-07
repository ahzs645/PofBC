#!/usr/bin/env python3
"""Create the three-page typography revision review (figures + measured evidence)."""
from pathlib import Path
import json
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph,Table,TableStyle
from reportlab.lib.styles import ParagraphStyle
from PIL import Image

HERE=Path(__file__).resolve().parent;BOOK=HERE.parent;M=json.loads((HERE/'review-metrics.json').read_text());PW,PH=842,595
pdfmetrics.registerFont(TTFont('ReviewSans','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('ReviewBold','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
c=canvas.Canvas(str(BOOK/'reconstruction-review.pdf'),pagesize=(PW,PH),pageCompression=1)
c.setTitle('The Forest Ranger - typography revision 2');c.setAuthor('Reconstruction from user-supplied photograph')
ink=HexColor('#203d31');muted=HexColor('#516256');paper=HexColor('#f8f5ec');red=HexColor('#a43e34')
styles={size:ParagraphStyle('p'+str(size),fontName='ReviewSans',fontSize=size,leading=size*1.42,textColor=ink) for size in [9,10,11,12]}
def para(text,x,y,w,size=11):
    p=Paragraph(text,styles[size]);ww,hh=p.wrap(w,1000);p.drawOn(c,x,y-hh);return y-hh
def heading(title,kicker,page):
    c.setFillColor(paper);c.rect(0,0,PW,PH,fill=1,stroke=0)
    c.setFillColor(muted);c.setFont('ReviewSans',9);c.drawString(38,565,'THE FOREST RANGER  /  SOURCE-BASED RECONSTRUCTION')
    c.setFillColor(ink);c.setFont('ReviewBold',24);c.drawString(38,530,title)
    para(kicker,38,512,766,10)
    c.setStrokeColor(HexColor('#c8d0c2'));c.line(38,37,804,37)
    c.setFont('ReviewSans',8);c.setFillColor(muted);c.drawString(38,23,'Revision 2 - 6 December 2026 - Front cover only; original typeface and physical trim size unverified.')
    c.drawRightString(804,23,f'{page} / 3')
def picture(path,x,y,w):
    im=Image.open(path);h=w*im.height/im.width;c.drawImage(str(path),x,y,width=w,height=h,mask='auto');return h

heading('The letterforms have been rebuilt','The rejected substitute outlines have been replaced with custom curves derived from the photographed lettering.',1)
for x,label,path in [(38,'SUPPLIED PHOTOGRAPH',BOOK/'front-reference.png'),(299,'V1: SUBSTITUTE OUTLINES',HERE/'review-tmp/v1-cover.png'),(560,'V2: CUSTOM LETTERFORMS',BOOK/'front.png')]:
    c.setFillColor(ink);c.setFont('ReviewBold',10);c.drawString(x,472,label);picture(path,x,122,214)
para('The title now preserves the narrow returning R leg, the G spur, bracketed slabs, and the contrast between thick and thin strokes. The lower text has fuller e/o bowls and corrected r/t terminals.',38,105,490,10)
para('The paper field and bark artwork are unchanged. The cover remains editable vector geometry; the source photograph is retained separately.',560,105,244,10)
c.showPage()

heading('Shape matters more than word width','Each column shows the same source crop, the old substitute, and the revised drawing. Small-letter columns are enlarged separately.',2)
picture(BOOK/'typography-detail.png',38,123,766)
para('<b>Title:</b> one shared R master is used for all three occurrences; one E master is used twice. The O was fitted with smooth cubic curves, and the G bowl and crossbar were cleaned against source landmarks.',38,105,370,10)
para('<b>Small text:</b> 19 shared caption masters cover 33 printed letters. The small T/h/e were drawn with explicit smooth brackets, open counters, and straight serif edges.',434,105,370,10)
c.showPage()

heading('Overlap analysis and confidence','Both versions were measured against the same recovered ink masks. The comparison evaluates the photographed evidence, not a known original font.',3)
rows=[['Lettering','V1 ink overlap','V2 ink overlap','V1 edge error','V2 edge error']]
for r in M['lines']:
    rows.append([r['text'],f"{100*r['v1']['iou']:.1f}%",f"{100*r['v2']['iou']:.1f}%",f"{r['v1']['mean_edge_distance_source_px']:.2f} px",f"{r['v2']['mean_edge_distance_source_px']:.2f} px"])
table=Table(rows,colWidths=[230,134,134,134,134],rowHeights=[28]+[24]*6)
table.setStyle(TableStyle([('FONTNAME',(0,0),(-1,-1),'ReviewSans'),('FONTNAME',(0,0),(-1,0),'ReviewBold'),('FONTSIZE',(0,0),(-1,-1),10),('BACKGROUND',(0,0),(-1,0),HexColor('#dde6d7')),('TEXTCOLOR',(0,0),(-1,-1),ink),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LINEBELOW',(0,0),(-1,0),.7,HexColor('#a9b8a7')),('LINEBELOW',(0,1),(-1,-1),.3,HexColor('#d3d9cd')),('FONTNAME',(2,1),(2,-1),'ReviewBold')]))
table.wrapOn(c,766,200);table.drawOn(c,38,284)
para('<b>How to read the numbers.</b> Ink overlap is intersection divided by union of foreground pixels. Edge error is the mean symmetric boundary distance, in pixels on the 560 x 875 reference. Both vector versions were rendered at 4x and downsampled identically. The weakest revised title glyph is the first R in RANGER (94.2% overlap); pooling three R specimens favors a consistent letter over copying every print variation.',38,265,766,10)
para('<b>Limits.</b> The supplied photograph is also the reconstruction evidence, so this is not independent validation. Blur, ink spread, lighting and page curvature limit precision. The new masks differ from the earlier RGB-threshold method; older published overlap values should not be mixed with this table.',38,187,766,10)
para('<b>Typeface research.</b> Classic Clarendon is the strongest visual direction for the title, particularly the returning R curl. The exact cut is unverified. The caption family remains uncertain; the failed URW/ITC-style Bookman substitute does not rule out historical Bookman designs. The deliverable therefore uses cover-specific paths rather than claiming an identified font.',38,129,766,10)
c.setFont('ReviewSans',8);c.setFillColor(muted)
links=[('Linotype Clarendon specimen','https://www.myfonts.com/collections/clarendon-font-linotype'),('Monotype archival specimen','https://collection.sciencemuseumgroup.org.uk/documents/aa110126545'),('Bookman history','https://learn.microsoft.com/en-us/typography/font-list/bookman-old-style')]
x=38
for label,url in links:
    c.drawString(x,53,label);w=pdfmetrics.stringWidth(label,'ReviewSans',8);c.linkURL(url,(x,50,x+w,62),relative=0);x+=w+32
c.save()
print(BOOK/'reconstruction-review.pdf')
