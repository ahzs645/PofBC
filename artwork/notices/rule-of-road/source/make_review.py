"""Create review artifacts, never artwork geometry, from the finished vectors."""
from pathlib import Path
import base64, json, textwrap, re
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from scipy import ndimage as ndi
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.colors import HexColor
from reportlab.platypus import Paragraph, Table, TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

PACKAGE=Path(__file__).resolve().parents[1]
REVIEW=PACKAGE/'review'
def first_font(*paths):
    return next((p for p in paths if Path(p).exists()),paths[0])
FREG=first_font('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/System/Library/Fonts/Supplemental/Arial.ttf')
FBOLD=first_font('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/System/Library/Fonts/Supplemental/Arial Bold.ttf')

def raw_image(path):return 'data:image/png;base64,'+base64.b64encode(path.read_bytes()).decode()

def references_and_overlays():
    source={
      '1920':Image.open(PACKAGE/'references/1920-source.jpg').convert('RGB'),
      '1921':Image.open(PACKAGE/'references/1921-source.png').convert('RGB')}
    im=source['1921']
    source['1921']=im.transform(im.size,Image.Transform.AFFINE,(1,0,0,-.021,1,.021*521),Image.Resampling.BICUBIC,fillcolor='white')
    source['1921'].save(REVIEW/'1921-deskewed-reference.png')
    for year,ref in source.items():
        vector=Image.open(PACKAGE/'png'/f'rule-of-road-{year}.png').convert('RGB')
        w=760;h=round(ref.height*w/ref.width)
        out=Image.new('RGB',(w*2+40,h+70),'#ececec');d=ImageDraw.Draw(out)
        d.text((20,15),f'{year} SOURCE'+(' - DESKEWED' if year=='1921' else ''),fill='black')
        d.text((w+40,15),'VECTOR RECONSTRUCTION',fill='black')
        out.paste(ref.resize((w,h)),(0,50));out.paste(vector.resize((w,h)),(w+40,50));out.save(REVIEW/f'{year}-source-and-vector.png')
        a=np.asarray(ref.convert('L'));b=np.asarray(vector.convert('L'))
        src=ndi.gaussian_filter((a<(160 if year=='1920' else 105)).astype(float),.5)>.4
        can=b<128
        z=np.full((*src.shape,3),255,np.uint8);z[src]=[209,44,126];z[can]=[10,171,203];z[src&can]=[35,39,43]
        Image.fromarray(z).save(REVIEW/f'{year}-ink-overlay.png')
    # A compact clean preview for sharing, with labels kept outside the artwork.
    height=1020;gap=48;margin=36
    imgs=[]
    for y in ['1920','1921']:
        im=Image.open(PACKAGE/'png'/f'rule-of-road-{y}.png').convert('RGB')
        imgs.append(im.resize((round(im.width*height/im.height),height),Image.Resampling.LANCZOS))
    out=Image.new('RGB',(sum(i.width for i in imgs)+gap+2*margin,height+122),'#eae7e1')
    draw=ImageDraw.Draw(out);label=ImageFont.truetype(FBOLD,20);sub=ImageFont.truetype(FREG,17)
    x=margin
    for year,im in zip(['1920','1921'],imgs):
        draw.text((x,24),f'{year}  /  RULE OF THE ROAD',font=label,fill='#233037')
        draw.text((x,54),'Vector reconstruction · Department of Public Works',font=sub,fill='#5c6467')
        out.paste(im,(x,90));x+=im.width+gap
    out.save(PACKAGE/'Rule_of_the_Road_Preview.png')
    return source

def report():
    pdfmetrics.registerFont(TTFont('Review',FREG));pdfmetrics.registerFont(TTFont('ReviewBold',FBOLD))
    W,H=landscape(A4);c=canvas.Canvas(str(PACKAGE/'Rule_of_the_Road_Review.pdf'),pagesize=(W,H))
    c.setTitle('Rule of the Road - reconstruction, font tests and overlays')
    body=ParagraphStyle('body',fontName='Review',fontSize=10,leading=15,textColor=HexColor('#27353b'))
    small=ParagraphStyle('small',parent=body,fontSize=8.6,leading=12)
    def para(text,x,y,w,style=body):
        p=Paragraph(text,style);pw,ph=p.wrap(w,1000);p.drawOn(c,x,y-ph);return y-ph
    def header(title,kicker,page):
        c.setFillColor(HexColor('#183b43'));c.rect(0,H-10,W,10,fill=1,stroke=0)
        c.setFont('Review',9);c.setFillColor(HexColor('#5d6b70'));c.drawString(38,H-36,kicker.upper())
        c.setFont('ReviewBold',23);c.setFillColor(HexColor('#183b43'));c.drawString(38,H-68,title)
        c.setStrokeColor(HexColor('#cbd1d1'));c.line(38,33,W-38,33)
        c.setFont('Review',8);c.setFillColor(HexColor('#6b7376'));c.drawString(38,20,'PofBC | constructed vector study | 29 November 2026')
        c.drawRightString(W-38,20,str(page))
    def img(path,x,y,w,h):
        im=Image.open(path);scale=min(w/im.width,h/im.height);iw=im.width*scale;ih=im.height*scale
        c.drawImage(ImageReader(im),x+(w-iw)/2,y+(h-ih)/2,width=iw,height=ih,mask='auto')
    header('Two notices, rebuilt as vectors','Delivery and font findings',1)
    para('The large titles use custom designed letterforms. The body copy is re-typeset with selected font substitutes, with all 200 words positioned from the supplied scans. Each line keeps one size, baseline and set width; word widths are met with letter spacing rather than by stretching individual words. The exact historical foundry faces remain unconfirmed.',38,H-91,766)
    img(PACKAGE/'png/rule-of-road-1920.png',38,69,225,330)
    img(PACKAGE/'png/rule-of-road-1921.png',275,69,225,330)
    y=H-162
    for title,txt in [
      ('1920 typography','Custom condensed Roman title; C059 Bold department line; Libre Caslon Text Bold district/date instructions; C059 Roman ordinary copy.'),
      ('1921 typography','Custom extra-condensed gothic title; Libre Franklin Black announcement; Bookman Demi department line; Old Standard TT Bold ordinary copy; Besley Black imprint.'),
      ('What is exact in the deliverable','Scalable paths, complete wording, editable named groups, no raster images in the production SVGs or notice PDFs.'),
      ('What remains interpretive','Original typeface identity and fine arms engraving. The reused arms follow a later Museum specimen, not a confirmed 1920/1921 master.')]:
        c.setFont('ReviewBold',10);c.setFillColor(HexColor('#183b43'));c.drawString(525,y,title);y=para(txt,525,y-10,275,small)-22
    c.showPage()
    for page,year in [(2,'1920'),(3,'1921')]:
        header(f'{year}: source and reconstruction','Full layout comparison',page)
        img(REVIEW/f'{year}-source-and-vector.png',38,84,W-76,H-174)
        txt=('The 1920 layout keeps both district directions, their separate underlines and the 15 July 1920 effective date.' if year=='1920' else 'The 1921 reference is deskewed by y = y + 0.021(x - 521) for comparison. The clean title baselines are level; local paper distortion is not copied.')
        para(txt,38,71,W-76,small);c.showPage()
    header('The 1920 serif title','Constructed curves and refinement',4)
    img(REVIEW/'1920-title-review.png',38,93,W-76,H-182)
    metric=json.loads((PACKAGE/'source/headline1920-metrics-final.json').read_text())
    score=metric.get('headline',{}).get('iou')
    txt='The R, U, L, E, O, A, D, F, T and H are smooth designed glyphs. Repeated letters reuse the same design; the small OF THE has its own measured proportions. '
    if score:txt+=f'Final registered headline overlap: {score:.1%}. '
    txt+='This compares thresholded foreground geometry; it is not a typeface-identification confidence or a whole-notice score.'
    para(txt,38,78,W-76,small);c.showPage()
    header('The 1921 gothic title','Three construction and overlay passes',5)
    img(REVIEW/'1921-title-review.png',42,67,490,H-150)
    y=H-124
    y=para('The main O has a very narrow vertical counter. The U slot, R stem and leg, small F/T/H and D counter were corrected through actual overlay passes.',555,y,245)-23
    y=para('Registered headline foreground overlap improved from 90.03% to 90.25% to 92.36%. The final clean artwork levels the baselines, so these measurements apply to the source-positioned comparison version.',555,y,245)-23
    para('No raster contours were converted into paths. The retained construction script exposes the control points and measurements.',555,y,245)
    c.showPage()
    header('The coat of arms is a documented reuse','The principal remaining approximation',6)
    img(REVIEW/'arms-overlay-review.png',38,145,W-76,350)
    para('Selected PofBC asset: BC_Arms_1960_Museum_Refined.svg. It is a manual reconstruction of the 1960 Provincial Museum report engraving. The adaptation preserves all 375 path definitions and 17 ellipses, changes the ink to black and internal fills to white, and fits the footprint of each notice.',38,128,W-76,small)
    para('Its horizontal ribbon tails, separate SINE scroll, tall shield and supporter arrangement are the closest held composition. The crown, lion, antlers, hatching and lettering differ from the notice scans. Its later source does not establish use of that particular drawing in 1920 or 1921.',38,78,W-76,small)
    c.showPage()
    header('Font testing and practical editing','Evidence, files and limits',7)
    y=H-94
    y=para('gpu-font 0.4.2 was run locally on eight crops against Google Fonts, Adobe Fonts, DaFont and GitHub catalogs. Four 1920 crops were also tested after cleanup. The scan texture caused several distressed and decorative faces to rank highly, so visual word comparisons were used to select practical substitutes.',38,y,W-76)-19
    rows=[['Area','Reconstruction treatment','Status'],['1920 large title','Custom condensed Roman glyphs','Constructed'],['1920 body / imprint','C059 Roman','Substitute'],['1920 bold instructions','Libre Caslon Text Bold','Substitute'],['1920 / 1921 department','C059 Bold / URW Bookman Demi','Substitute'],['1921 large title','Custom heavy condensed gothic glyphs','Constructed'],['1921 announcement / body','Libre Franklin Black / Old Standard TT Bold','Substitutes'],['1921 imprint','Besley Black (printer code C059 Bold)','Substitute']]
    ts=ParagraphStyle('table',parent=small,fontSize=9,leading=12)
    table=Table([[Paragraph(t,ts) for t in row] for row in rows],colWidths=[205,360,201])
    table.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),HexColor('#dce8e9')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),8),('RIGHTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),7),('BOTTOMPADDING',(0,0),(-1,-1),7),('LINEBELOW',(0,0),(-1,-1),.35,HexColor('#ccd5d6'))]))
    tw,th=table.wrap(W-76,H);table.drawOn(c,38,y-th);y-=th+24
    y=para('<b>Use the outlined SVGs</b> for dependable rendering, scaling and printing. Use the editable-text SVGs to change body wording; install the included fonts for desktop applications. The main title lettering stays as custom editable paths. The Python build source, measured word layout, font licenses and comparison records are included.',38,y,W-76)-14
    para('The notice PDFs have a documented working width of 210 mm and preserve each scan’s aspect ratio. The original paper dimensions are unknown. There are no bitmap images in those notice PDFs; the review report intentionally contains reference images.',38,y,W-76,small)
    c.showPage()
    header('Provenance and reproducibility','Source record',8)
    entries=[
      ('Notice references','The two user-supplied files B2-11_rule-of-road_1920.jpg (1438 × 1473) and B2-11_rule-of-road-1921.png (1043 × 1176). The package retains unchanged copies.'),
      ('PofBC arms','<link href="https://github.com/ahzs645/PofBC/blob/bbc92b8e64bb67c206508a672323a0a666b869ea/artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg" color="#146477">Museum-1960 manually reconstructed arms at inspected commit</link>. Full SHA-256 and adaptation details are in source/arms-provenance-and-placement.json.'),
      ('1920 context','<link href="https://lakecountrymuseum.com/the-rule-of-the-road-in-british-columbia/" color="#146477">Lake Country Museum: The Rule of the Road in British Columbia</link>. This supplies historical context; no assertion is made that it supplied the uploaded scan.'),
      ('1921 corroboration','<link href="https://upload.wikimedia.org/wikipedia/commons/4/48/Victoria_Daily_Times_%281921-12-23%29_%28IA_victoriadailytimes19211223%29.pdf#page=20" color="#146477">Victoria Daily Times, 23 December 1921, page 20</link>. Corroborates the notice text and date; the uploaded scan remains the layout reference.'),
      ('Font model','<link href="https://github.com/dy/gpu-font" color="#146477">dy/gpu-font</link>. Its scores are similarities, and the nearest match may be returned even when the original is absent. Raw run outputs are retained.'),
      ('Font sources','<link href="https://github.com/ArtifexSoftware/urw-base35-fonts" color="#146477">URW base35 fonts</link>; <link href="https://github.com/google/fonts/tree/main/ofl/oldstandardtt" color="#146477">Old Standard TT</link>; <link href="https://github.com/google/fonts/tree/main/ofl/librefranklin" color="#146477">Libre Franklin</link>; <link href="https://github.com/google/fonts/tree/main/ofl/besley" color="#146477">Besley</link>; <link href="https://github.com/google/fonts/tree/main/ofl/librecaslontext" color="#146477">Libre Caslon Text</link>. Their original license notices are bundled.'),
      ('Rebuild','Run python source/build_notices.py from the package. Python dependencies: fonttools and pymupdf. Review regeneration additionally needs Pillow, numpy, scipy and reportlab. The production build consumes vector components, font files and layout JSON; it does not process scan pixels into shapes.')]
    y=H-102
    for title,txt in entries:
        c.setFont('ReviewBold',10);c.setFillColor(HexColor('#183b43'));c.drawString(38,y,title)
        y=para(txt,194,y+3,W-232,small)-25
    c.save()

def interactive(source):
    from io import BytesIO
    cards=[]
    for year in ['1920','1921']:
        buf=BytesIO();source[year].save(buf,format='PNG');data='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
        svg=(PACKAGE/'svg'/f'rule-of-road-{year}.svg').read_text();svg=re.sub(r'<\?xml.*?\?>','',svg)
        overlay=raw_image(REVIEW/f'{year}-ink-overlay.png')
        cards.append(f'<section id="notice-{year}" class="notice'+(' active' if year=='1920' else '')+f'"><div class="stage" style="aspect-ratio:{source[year].width}/{source[year].height}"><img class="reference" src="{data}" alt="{year} source reference"/><div class="vector">{svg}</div><img class="difference" src="{overlay}" alt="Magenta source and cyan vector overlay"/></div></section>')
    html='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rule of the Road — comparison</title><style>
*{box-sizing:border-box}body{margin:0;background:#eae7e1;color:#20363d;font:16px/1.5 system-ui,sans-serif}header{padding:24px 28px;background:#173f48;color:#fff}h1{margin:0 0 4px;font-size:26px}p{margin:5px 0}.toolbar{position:sticky;top:0;z-index:2;display:flex;gap:12px;flex-wrap:wrap;align-items:center;padding:12px 24px;background:#fff;border-bottom:1px solid #bac4c4}button,select{font:inherit;padding:7px 12px;border:1px solid #8b9d9e;border-radius:5px;background:#fff;color:#173f48}button[aria-pressed=true]{background:#173f48;color:#fff}main{max-width:1200px;margin:24px auto;padding:0 20px}.notice{display:none}.notice.active{display:block}.stage{position:relative;width:100%;background:#fff;box-shadow:0 8px 30px #24383b22}.stage>.reference,.stage>.vector,.stage>.difference{position:absolute;inset:0;width:100%;height:100%}.vector svg{display:block;width:100%;height:100%}.difference{display:none}.notes{max-width:1200px;margin:24px auto;padding:0 24px 30px}.notes a{color:#146477}input[type=range]{width:170px}label{display:flex;gap:9px;align-items:center}
</style><header><h1>Rule of the Road</h1><p>1920 and 1921 · source, reconstruction and overlay</p></header><div class="toolbar"><button data-year="1920" aria-pressed="true">1920 notice</button><button data-year="1921" aria-pressed="false">1921 notice</button><label>View <select id="mode"><option value="vector">Clean vector</option><option value="source">Source scan</option><option value="overlay">Opacity overlay</option><option value="difference">Ink comparison</option></select></label><label>Vector opacity <input id="opacity" type="range" min="0" max="100" value="50"><output id="value">50%</output></label></div><main>'''+''.join(cards)+'''</main><div class="notes"><p><b>Reading the comparison:</b> ink comparison uses magenta for source-only pixels, cyan for vector-only pixels and dark grey for overlap. Print grain, stains and local distortion are visible differences, not vector content.</p><p>The 1921 reference is deskewed. The clean artwork has level title baselines. The reused PofBC arms follow a later Museum specimen: their fine engraving differs from these notices. Original typeface identities remain unconfirmed.</p><p>Production artwork: <a href="svg/rule-of-road-1920.svg">1920 SVG</a> · <a href="svg/rule-of-road-1921.svg">1921 SVG</a> · <a href="Rule_of_the_Road_Notices.pdf">two-notice vector PDF</a> · <a href="Rule_of_the_Road_Review.pdf">review report</a></p></div><script>
const mode=document.getElementById('mode'),opacity=document.getElementById('opacity');function update(){let m=mode.value;document.querySelectorAll('.stage').forEach(s=>{s.querySelector('.vector').style.opacity=m==='source'?'0':m==='overlay'?opacity.value/100:'1';s.querySelector('.difference').style.display=m==='difference'?'block':'none'});document.getElementById('value').textContent=opacity.value+'%'}document.querySelectorAll('[data-year]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-year]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.notice').forEach(s=>s.classList.toggle('active',s.id==='notice-'+b.dataset.year))});mode.onchange=update;opacity.oninput=update;update();
</script></html>'''
    (PACKAGE/'Review.html').write_text(html)

if __name__=='__main__':
    REVIEW.mkdir(exist_ok=True)
    s=references_and_overlays();report();interactive(s)
