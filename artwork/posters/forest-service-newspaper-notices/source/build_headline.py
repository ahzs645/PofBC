#!/usr/bin/env python3
"""Original manual headline geometry for two 1946 B.C. Forest Service notices.
Only observed characters are supplied. No historical font identification or
license relicensing is implied; this new source follows the repository terms.
"""
from pathlib import Path
import json
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.svgLib.path import parse_path

OUT=Path(__file__).resolve().parents[1]
G={
'P':{'width':550,'path':'M0 0H260C465 0 550 120 550 305C550 505 455 600 225 600V1000H0ZM225 165V430H265C315 430 330 390 330 300C330 210 315 165 265 165Z'},
'A':{'width':610,'path':'M130 0H460L610 1000H390L365 820H245L220 1000H0ZM305 300L260 680H350Z'},
'U':{'width':560,'path':'M0 0H235V760C235 805 245 825 275 825C305 825 315 805 315 760V0H560V755C560 920 470 1000 280 1000C90 1000 0 920 0 755Z'},
'L':{'width':525,'path':'M0 0H225V825H525V1000H0Z'},
'B':{'width':585,'path':'M0 0H270C490 0 550 110 550 270C550 395 500 460 430 485C540 515 585 590 585 740C585 915 490 1000 270 1000H0ZM220 160V410H265C315 410 335 365 335 285C335 205 315 160 265 160ZM220 585V835H270C335 835 360 795 360 710C360 625 335 585 270 585Z'},
'N':{'width':570,'path':'M0 0H230L380 380V0H570V1000H355L190 560V1000H0Z'},
'Y':{'width':620,'path':'M0 0H240L315 350L390 0H620L435 550V1000H195V550Z'},
'H':{'width':580,'path':'M0 0H220V390H360V0H580V1000H360V580H220V1000H0Z'},
'T':{'width':560,'path':'M0 0H560V180H402V1000H158V180H0Z'},
'M':{'width':830,'path':'M0 0H295L415 480L535 0H830V1000H610V460L485 1000H345L220 460V1000H0Z'},
'o':{'width':465,'path':'M232 300C65 300 0 445 0 650C0 875 65 1015 232 1015C400 1015 465 875 465 650C465 445 400 300 232 300ZM232 485C265 485 275 540 275 650C275 770 265 830 232 830C200 830 190 770 190 650C190 540 200 485 232 485Z'},
'l':{'width':185,'path':'M0 0H185V1000H0Z'},
'd':{'width':470,'path':'M280 0H470V1000H280V940C245 1000 210 1015 160 1015C40 1015 0 940 0 760V545C0 360 85 300 160 300C210 300 245 320 280 365ZM280 530C280 475 260 450 235 450C200 450 190 485 190 545V785C190 845 200 865 235 865C260 865 280 830 280 785Z'},
'h':{'width':440,'path':'M0 0H185V375C225 320 265 300 315 300C400 300 440 360 440 460V1000H255V500C255 460 240 440 220 440C200 440 185 465 185 500V1000H0Z'},
'a':{'width':440,'path':'M0 520C0 355 105 300 225 300C400 300 440 390 440 525V1000H250V950C230 1000 185 1015 130 1015C40 1015 0 960 0 815C0 700 65 650 170 590L250 550V500C250 455 240 440 220 440C190 440 190 475 190 520ZM250 680L225 700C190 720 185 750 185 795C185 835 200 855 220 855C240 855 250 825 250 790Z'},
 't':{'width':330,'path':'M80 80H265V330H330V440H265V790C265 845 285 860 330 860V1000H230C120 1000 80 950 80 830V440H0V330H80Z'},
 'c':{'width':440,'path':'M255 600V530C255 470 245 450 220 450C200 450 190 470 190 530V780C190 840 200 860 220 860C245 860 255 830 255 780V690H440V790C440 925 360 1000 220 1000C70 1000 0 875 0 650C0 425 70 300 220 300C360 300 440 375 440 530V600Z'},
 '!':{'width':230,'path':'M0 0H230L180 700H70ZM0 815H230V1000H0Z'},
}
P=[
('P',104.3,193.0,31.5,58.0),('A',140.2,193.0,36.4,58.0),('U',182.5,192.0,32.0,58.0),('L',221.5,192.0,31.0,57.6),
('B',282.5,190.9,33.5,57.8),('U',323.0,190.5,31.6,57.8),('N',363.5,190.0,31.2,57.0),('Y',401.4,189.0,33.0,58.0),('A',439.0,188.5,36.0,57.3),('N',481.7,188.0,31.8,57.2)]
H=[('H',79.5,253.0,35.3,59.8),('o',120.7,253.1,28.0,59.6),('l',154.5,253.0,11.3,59.8),('d',171.7,252.5,27.9,59.8),
('T',228.3,253.0,32.0,59.7),('h',264.7,253.0,25.0,59.8),('a',295.7,253.0,26.0,59.8),('t',325.5,253.0,20.3,59.8),
('M',381.7,252.5,49.6,60.0),('a',438.7,252.0,24.9,60.4),('t',466.1,252.6,20.2,59.8),('c',489.8,250.3,26.0,60.7),('h',522.0,252.0,27.8,59.5),('!',554.7,252.0,13.5,60.0)]
S={'paul-bunyan':{'title':'PAUL BUNYAN','source':'Screenshot 2026-12-01 at 7.54.28\u202fAM.webp','sourceWidth':636,'sourceHeight':1070,'shear':0.022,'placements':P},'hold-that-match':{'title':'Hold That Match!','source':'Screenshot 2026-12-01 at 7.54.57\u202fAM.webp','sourceWidth':673,'sourceHeight':1150,'shear':0,'placements':H}}
for slug,setting in S.items():
 placements=[{'char':c,'x':x,'y':y,'width':w,'height':h,'shear':setting['shear']} for c,x,y,w,h in setting['placements']]
 setting['placements']=placements
 a=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {setting["sourceWidth"]} {setting["sourceHeight"]}" role="img" aria-labelledby="title desc">',f'<title id="title">{setting["title"]} — manual headline reconstruction</title>','<desc id="desc">Original constructive letter geometry fitted to the supplied newspaper image. Partial reconstruction, not an identified historical typeface. Placement uses supplied-image pixel coordinates.</desc>','<g id="headline" fill="#111111" fill-rule="evenodd">']
 for i,d in enumerate(placements):
  g=G[d['char']];sx=d['width']/g['width'];sy=d['height']/1000
  a.append(f'<path id="letter-{i+1}" aria-label="{d["char"]}" transform="matrix({sx:.9f} 0 {sy*d["shear"]:.9f} {sy:.9f} {d["x"]} {d["y"]})" d="{g["path"]}"/>')
 a+=['</g>','</svg>']
 (OUT/'components'/f'{slug}-headline.svg').write_text('\n'.join(a)+'\n')
 (OUT/'source'/f'{slug}-placements.json').write_text(json.dumps({k:v for k,v in setting.items() if k!='placements'}|{'placements':placements},indent=2)+'\n')

(OUT/'source'/'headline-glyphs.json').write_text(json.dumps({'family':'PofBC Forest Newspaper Display','capHeight':1000,'xHeight':700,'glyphs':G,'method':'Original manual Bézier geometry; no autotracing. Source letter positions stored separately.','status':'Partial reconstruction from 1946 notices, not an identified original font.','terms':'New custom geometry follows the repository existing terms; no additional license grant or dedication is made by this file.'},indent=2)+'\n')
order=['.notdef','space']+[f'uni{ord(c):04X}' for c in G]
fb=FontBuilder(1200,isTTF=True);fb.setupGlyphOrder(order);fb.setupCharacterMap({32:'space',**{ord(c):f'uni{ord(c):04X}' for c in G}})
glyphs={};metrics={}
for name in order:
 pen=TTGlyphPen(None)
 if name=='.notdef':
  pen.moveTo((40,0));pen.lineTo((40,1000));pen.lineTo((440,1000));pen.lineTo((440,0));pen.closePath();pen.moveTo((100,60));pen.lineTo((380,60));pen.lineTo((380,940));pen.lineTo((100,940));pen.closePath();metrics[name]=(520,40)
 elif name=='space':metrics[name]=(380,0)
 else:
  c=chr(int(name[3:],16));g=G[c]
  parse_path(g['path'],TransformPen(Cu2QuPen(pen,1.0,reverse_direction=False),(1,0,0,-1,45,1000)));metrics[name]=(g['width']+120,45)
 glyphs[name]=pen.glyph()
fb.setupGlyf(glyphs);fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=1080,descent=-120)
fb.setupOS2(sTypoAscender=1080,sTypoDescender=-120,usWinAscent=1080,usWinDescent=120,sCapHeight=1000,sxHeight=700,usWeightClass=900,usWidthClass=3)
fb.setupNameTable({'familyName':'PofBC Forest Newspaper Display','styleName':'Regular','uniqueFontIdentifier':'PofBC Forest Newspaper Display 1.0','fullName':'PofBC Forest Newspaper Display','psName':'PofBCForestNewspaperDisplay-Regular','version':'Version 1.000','copyright':'2026 PofBC reconstruction. Original custom geometry; repository terms apply.','description':'Partial manually constructed display font for PAUL BUNYAN and Hold That Match! in two 1946 BC Forest Service notices. Only observed letters, exclamation and space are included. Not an identified historical font.','licenseDescription':'New custom font source follows the existing repository terms. No additional license grant or public-domain dedication is made.'})
fb.setupPost();fb.setupMaxp();fb.font['head'].created=3879014400;fb.font['head'].modified=3879014400
fb.save(OUT/'fonts'/'PofBC-Forest-Newspaper-Display.ttf');fb.font.flavor='woff';fb.save(OUT/'fonts'/'PofBC-Forest-Newspaper-Display.woff')
(OUT/'fonts'/'NOTICE-display.txt').write_text('PofBC Forest Newspaper Display\n\nOriginal manual reconstruction for two BC Forest Service newspaper notices published in 1946. This is a partial convenience font, not the recovered original typeface.\n\nSupported characters: '+''.join(G)+' and space.\n\nOnly the new constructive glyph geometry and font source are provided here. They follow the existing repository terms. No additional copyright license, CC0 dedication or historical font identification is asserted.\n\nThe notice-specific placements in JSON/SVG retain the source character widths and spacing; the font uses generic spacing for editing.\n')
print('Created', len(G), 'glyphs, 2 headline SVGs, placement JSON and partial TTF/WOFF.')
