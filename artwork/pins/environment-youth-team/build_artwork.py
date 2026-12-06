from pathlib import Path
import argparse, json, hashlib, re, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import fitz

parser = argparse.ArgumentParser(description='Rebuild the BC E-Team reconstruction and optional reference QA.')
parser.add_argument('--out-dir', type=Path, default=Path(__file__).resolve().parent)
parser.add_argument('--reference-1', type=Path, help='More frontal supplied pin photograph')
parser.add_argument('--reference-2', type=Path, help='Second supplied pin photograph')
parser.add_argument('--period-pdf', type=Path, help='TLC Spring 2001 Landmark PDF, for extracting the raster on page 14')
args = parser.parse_args()
OUT=args.out_dir.resolve(); OUT.mkdir(parents=True, exist_ok=True)
QA=OUT/'qa'; QA.mkdir(exist_ok=True)
COLORS={'metal':'#D0B15D','sky':'#2D409D','mountains':'#26A84C'}
# Deliberate cubic/linear reconstruction of the photographed pin. 1000-unit square face.
B='M 157,137 H 414 C 479,137 518,166 518,216 C 518,250 499,272 476,285 C 514,301 534,329 534,365 C 534,414 494,449 430,458 H 157 Q 145,458 145,446 V 149 Q 145,137 157,137 Z M 287,208 Q 281,208 281,214 V 263 Q 281,269 287,269 H 329 C 359,269 374,258 374,239 C 374,220 359,208 329,208 Z M 287,319 Q 281,319 281,325 V 380 Q 281,386 287,386 H 331 C 361,386 379,374 379,352 C 379,331 361,319 331,319 Z'
C='M 852,137 Q 864,139 864,151 V 223 Q 864,235 852,232 C 826,226 800,224 779,226 C 727,229 692,252 692,291 C 692,330 728,353 781,354 C 806,355 831,352 851,347 Q 864,344 864,357 V 440 Q 864,452 852,455 C 826,461 799,464 772,464 C 643,464 545,396 545,294 C 545,192 646,135 774,135 C 805,133 831,134 852,137 Z'
MOUNTAIN='M 36,644 L 374,418 Q 385,411 396,418 L 603,538 Q 620,549 636,542 L 727,501 Q 742,494 755,503 L 964,658 V 964 H 36 Z'
RIDGE='M 36,644 L 374,418 Q 385,411 396,418 L 603,538 Q 620,549 636,542 L 727,501 Q 742,494 755,503 L 964,658'
E1='M 157,665 H 227 Q 239,665 239,677 V 697 Q 239,709 227,709 H 192 V 735 H 217 Q 229,735 229,747 V 760 Q 229,772 217,772 H 192 V 804 H 226 Q 238,804 238,816 V 833 Q 238,845 226,845 H 157 Q 145,845 145,833 V 677 Q 145,665 157,665 Z'
DOT='M 313,777 C 313,795 300,808 282,808 C 264,808 251,795 251,777 C 251,759 264,746 282,746 C 300,746 313,759 313,777 Z'
T='M 329,665 H 419 Q 430,665 430,677 V 696 Q 430,707 419,707 H 400 V 833 Q 400,845 388,845 H 360 Q 348,845 348,833 V 707 H 329 Q 318,707 318,696 V 677 Q 318,665 329,665 Z'
E2='M 452,665 H 517 Q 529,665 529,677 V 696 Q 529,708 517,708 H 489 V 735 H 511 Q 522,735 522,747 V 759 Q 522,771 511,771 H 489 V 803 H 517 Q 529,803 529,815 V 833 Q 529,845 517,845 H 452 Q 440,845 440,833 V 677 Q 440,665 452,665 Z'
A='M 591,665 H 623 Q 635,665 637,677 L 673,831 Q 676,845 663,845 H 639 Q 629,845 627,835 L 623,819 H 589 L 585,835 Q 583,845 573,845 H 556 Q 543,845 547,832 L 580,677 Q 582,665 591,665 Z M 607,710 L 593,785 H 620 Z'
M='M 720,665 H 745 Q 757,665 759,677 L 780,759 L 797,677 Q 799,665 811,665 H 842 Q 854,665 855,677 L 876,832 Q 878,845 865,845 H 843 Q 832,845 831,834 L 820,723 L 799,834 Q 797,845 786,845 H 779 Q 768,845 765,834 L 740,723 L 732,834 Q 731,845 720,845 H 706 Q 693,845 695,832 L 707,677 Q 708,665 720,665 Z'
LETTERS=[('letter-b',B),('letter-c',C)]
WORD=[('letter-e-1',E1),('separator-dot',DOT),('letter-t',T),('letter-e-2',E2),('letter-a',A),('letter-m',M)]
SVG_HEAD='<?xml version="1.0" encoding="UTF-8"?>\n'
META='''<title>BC E•TEAM reconstructed pin face</title><desc>Reconstructed from two supplied photographs of a square BC E-TEAM lapel pin. This is a modern reconstruction, not an original official artwork master. Lettering is entirely outlined. Colours are approximate; original manufacturing date, metal and enamel specifications are unverified. Associated programme: British Columbia Environment Youth Team. Geometry uses deliberate line and cubic paths.</desc>'''

def path(id,d,fill,extra=''):
 return f'<path id="ect-{id}" d="{d}" fill="{fill}" fill-rule="evenodd" {extra}/>'

def svg(mode):
 ispin=mode=='pin'; mono=mode=='mono';metal='#171717' if mono else ('url(#ect-gold)' if ispin else COLORS['metal']);sky='#FFFFFF' if mono else ('url(#ect-blue)' if ispin else COLORS['sky']);green='#FFFFFF' if mono else ('url(#ect-green)' if ispin else COLORS['mountains'])
 s=[SVG_HEAD,'<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000" role="img" aria-labelledby="ect-title ect-desc">',META.replace('<title>','<title id="ect-title">').replace('<desc>','<desc id="ect-desc">')]
 if ispin:
  s+=['''<defs>
<linearGradient id="ect-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="1000"><stop offset="0" stop-color="#9C722C"/><stop offset="0.16" stop-color="#F5E5A2"/><stop offset="0.30" stop-color="#C6A048"/><stop offset="0.48" stop-color="#F1D783"/><stop offset="0.66" stop-color="#B48936"/><stop offset="0.82" stop-color="#E6C775"/><stop offset="1" stop-color="#97732F"/></linearGradient>
<linearGradient id="ect-blue" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="#3B51AD"/><stop offset="0.45" stop-color="#263990"/><stop offset="1" stop-color="#182A77"/></linearGradient>
<linearGradient id="ect-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3BB85A"/><stop offset="0.5" stop-color="#229C49"/><stop offset="1" stop-color="#137C37"/></linearGradient>
</defs>''']
 s+=[f'<g id="ect-metal-body"><path id="ect-outer-metal" d="M9 0 H991 Q1000 0 1000 9 V991 Q1000 1000 991 1000 H9 Q0 1000 0 991 V9 Q0 0 9 0 Z" fill="{metal}"/></g>',f'<path id="ect-blue-enamel" d="M40 40 H960 Q964 40 964 44 V956 Q964 960 960 960 H40 Q36 960 36 956 V44 Q36 40 40 40 Z" fill="{sky}"/>']
 s.append('<g id="ect-bc-letters">')
 for id,d in LETTERS:s.append(path(id,d,metal))
 if ispin:
  for id,d in LETTERS:s.append(path(id+'-edge',d,'none','stroke="#F1DC96" stroke-width="1.4" stroke-opacity="0.65"'))
 s.append('</g><g id="ect-mountains">')
 s.append(path('green-enamel',MOUNTAIN,green))
 s.append(f'<path id="ect-mountain-divider" d="{RIDGE}" fill="none" stroke="{metal}" stroke-width="16" stroke-linejoin="round"/>')
 s.append('</g><g id="ect-eteam-letters">')
 for id,d in WORD:s.append(path(id,d,metal))
 s.append('</g>')
 if ispin:
  s+=['<rect x="3" y="3" width="994" height="994" rx="8" fill="none" stroke="#EBD696" stroke-width="3"/>','<rect x="35" y="39" width="930" height="926" rx="4" fill="none" stroke="#674E27" stroke-opacity="0.4" stroke-width="2"/>']
  for id,d in WORD:s.append(path(id+'-edge',d,'none','stroke="#F1DC96" stroke-width="1.4" stroke-opacity="0.65"'))
 s+=['</svg>'];return '\n'.join(s)

for mode,name in [('flat','bc-e-team-flat'),('mono','bc-e-team-monochrome'),('pin','bc-e-team-pin-vector')]:
 data=svg(mode);(OUT/(name+'.svg')).write_text(data)
 subprocess.run(['inkscape',str(OUT/(name+'.svg')),'--export-type=png','--export-width=1536','--export-filename='+str(OUT/(name+'.png'))],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 subprocess.run(['inkscape',str(OUT/(name+'.svg')),'--export-type=pdf','--export-filename='+str(OUT/(name+'.pdf'))],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)

# Source-dependent QA is optional; the canonical SVGs do not require photographs.
if args.period_pdf:
 d=fitz.open(args.period_pdf)
 for b in d[13].get_text('dict')['blocks']:
  if b.get('type')==1 and abs(b['bbox'][0]-486.88)<1:
   (QA/'bc-e-team-period-raster-2001.png').write_bytes(b['image'])

def rectify(source, points, target):
 src=np.array(points,float);dst=np.array([[0,0],[1000,0],[1000,1000],[0,1000]],float)
 A=[];b=[]
 for (x,y),(u,v) in zip(src,dst):
  A += [[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];b += [u,v]
 H=np.r_[np.linalg.solve(A,b),1].reshape(3,3);Hi=np.linalg.inv(H);Hi/=Hi[2,2]
 im=Image.open(source).convert('RGB')
 im.transform((1000,1000),Image.Transform.PERSPECTIVE,Hi.flatten()[:8],Image.Resampling.BICUBIC).save(target)

references=[(args.reference_1,[[332,275],[1448,261],[1465,1378],[327,1394]]),(args.reference_2,[[76,88],[1490,88],[1548,1393],[9,1423]])]
if any(source for source,points in references):
 # Numeric contour overlay; source pixels are not automatically traced.
 base='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000"><g fill="none" stroke="#FD2CD6" stroke-width="2">'
 base+='<rect x="36" y="40" width="928" height="920" rx="4"/>'
 for id,d in LETTERS+WORD:base+=f'<path d="{d}"/>'
 base+=f'<path d="{RIDGE}"/></g></svg>'
 r=fitz.open(stream=base.encode(),filetype='svg');pd=fitz.open('pdf',r.convert_to_pdf())
 pix=pd[0].get_pixmap(matrix=fitz.Matrix(1,1),alpha=True)
 ov=Image.frombytes('RGBA',[pix.width,pix.height],pix.samples).resize((1000,1000))
 for n,(source,points) in enumerate(references,1):
  if not source: continue
  target=QA/f'reference-{n}-rectified.png';rectify(source,points,target)
  ref=Image.open(target).convert('RGBA');Image.alpha_composite(ref,ov).save(QA/f'overlay-{n}.png')
# Neutral presentation comparing photo reconstruction and vector pin rendering.
imgs=[Image.open(OUT/'bc-e-team-flat.png'),Image.open(OUT/'bc-e-team-pin-vector.png')]
board=Image.new('RGB',(1800,1060),'#F5F3EC'); dr=ImageDraw.Draw(board)
try:font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',29);small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',20)
except:font=small=ImageFont.load_default()
for i,(im,label) in enumerate(zip(imgs,['Flat vector reconstruction','Enamel-pin vector treatment'])):
 im.thumbnail((760,760));x=70+i*900;y=100;board.paste(im,(x,y),im if im.mode=='RGBA' else None);dr.text((x,890),label,font=font,fill='#1B2825')
dr.text((70,972),'BC E-TEAM  /  Reconstructed from the supplied photographs',font=small,fill='#50605A')
dr.text((70,1004),'Approximate colours. Outlined lettering. Modern artwork; original manufacturing specifications unverified.',font=small,fill='#50605A')
board.save(OUT/'bc-e-team-artwork-preview.png')
print('Created SVGs, vector PDFs and PNGs; optional reference QA generated when inputs were supplied.')
