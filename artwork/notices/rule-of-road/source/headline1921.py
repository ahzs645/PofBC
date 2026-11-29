#!/usr/bin/env python3
"""Construct the 1921 RULE OF THE ROAD headline from designed curves.
No bitmap outlines are extracted. Raster pixels are used only for visual and
mask overlap evaluation. Glyph definitions below are hand-authored strokes,
Bezier bowls, and counters. They are an interpretation, not identified type.
"""
from pathlib import Path
import argparse,json,subprocess
from PIL import Image,ImageDraw,ImageFont
import numpy as np
from scipy import ndimage

HERE=Path(__file__).resolve().parent
DEFAULT_SOURCE=HERE.parent.parent/'upload/B2-11_rule-of-road-1921.png'
SLOPE=-0.021
PIVOT=521
# Paths have clockwise filled outlines with counter interiors removed by evenodd.
GLYPHS={
'R': (84,142, 'M0 7 Q15 0 39 0 C68 0 82 12 82 39 Q82 63 55 70 Q80 74 81 98 L84 142 H54 Q51 130 51 111 L50 98 Q49 86 32 83 V142 H0 Z M32 31 V58 C48 58 52 53 52 44 C52 36 48 31 32 31 Z'),
'U': (84,146, 'M0 0 H31 V108 Q31 117 41 117 Q52 117 52 107 V0 H84 V105 C84 132 67 146 41 146 C14 146 0 130 0 107 Z'),
'L': (66,143, 'M0 0 H31 V115 H66 V143 H0 Z'),
'E': (63,141, 'M0 0 H63 V29 H30 V57 H58 V85 H30 V113 H63 V141 H0 Z'),
'O': (80,146, 'M40 0 C13 0 0 25 0 73 C0 121 13 146 40 146 C67 146 80 122 80 73 C80 25 67 0 40 0 Z M40 22 C35 22 34 28 34 73 C34 115 35 124 40 124 C45 124 46 115 46 73 C46 28 45 22 40 22 Z'),
'A': (84,141, 'M20 0 H54 L84 141 H57 L53 123 H32 L31 141 H0 Z M40 67 L34 98 H48 Z'),
'D': (83,142, 'M0 0 H36 C69 0 83 23 83 69 C83 114 68 142 36 142 H0 Z M32 27 V115 C48 115 50 98 50 70 C50 42 48 27 32 27 Z'),
'o': (59,58, 'M29.5 0 C11 0 0 11 0 29 C0 47 11 58 29.5 58 C48 58 59 47 59 29 C59 11 48 0 29.5 0 Z M29.5 13 C20 13 16 18 16 29 C16 40 20 45 29.5 45 C39 45 43 40 43 29 C43 18 39 13 29.5 13 Z'),
'F': (45,58, 'M0 0 H45 V13 H15 V24 H36 V37 H15 V58 H0 Z'),
'T': (49,57, 'M0 0 H49 V13 H32 V57 H17 V13 H0 Z'),
'H': (53,59, 'M0 0 H15 V23 H38 V0 H53 V59 H38 V36 H15 V59 H0 Z'),
'e': (46,59, 'M0 0 H46 V13 H15 V23 H39 V35 H15 V46 H46 V59 H0 Z')
}
# x/y are observed printing positions. Each glyph is clean; scan rag and specks
# are intentionally absent. A common shear models the photographed baseline.
PLACEMENTS=[('R','rule-r',25,292,84,142),('U','rule-u',126,287,84,146),('L','rule-l',225,286,66,143),('E','rule-e',306,285,63,141),('o','of-o',451,283,59,58),('F','of-f',519,281,45,58),('T','the-t',421,370,49,57),('H','the-h',480,368,53,59),('e','the-e',547,367,46,59),('R','road-r',642,277,84,143),('O','road-o',745,272,80,147),('A','road-a',838,276,84,141),('D','road-d',938,274,83,142)]

def svg(revision=1,deskew=False,flat=False):
 glyphs=dict(GLYPHS);placements=list(PLACEMENTS)
 if revision>=2:
  # Iteration 2: bowl/leg R, narrower U slot and heavy small-letter stems.
  glyphs['R']=(84,142,'M0 5 Q14 0 38 0 C67 0 82 12 82 39 Q82 64 55 71 Q79 75 81 99 L84 142 H54 Q51 130 51 110 L50 98 Q49 85 32 83 V142 H0 Z M32 30 V57 C47 57 51 52 51 43 C51 35 47 30 32 30 Z')
  glyphs['U']=(84,146,'M0 0 H32 V108 Q32 117 42 117 Q52 117 52 107 V0 H84 V106 C84 132 67 146 42 146 C14 146 0 130 0 107 Z')
  glyphs['A']=(84,141,'M20 0 H54 L84 141 H57 L53 123 H32 L31 141 H0 Z M40 72 L35 97 H47 Z')
 if revision>=3:
  # Iteration 3: optical refinements after comparing the same constructed shapes.
  glyphs['R']=(84,142,'M0 6 Q14 0 38 0 C67 0 82 12 82 39 Q82 64 55 71 Q79 75 81 99 L84 142 H53 Q49 130 49 110 L48 98 Q47 85 33 83 V142 H0 Z M33 30 V57 C47 57 51 52 51 43 C51 35 47 30 33 30 Z')
  glyphs['U']=(84,146,'M0 0 H34 V108 Q34 117 41 117 Q47 117 47 107 V0 H80 L83 106 C83 132 67 146 41 146 C14 146 0 130 0 107 Z')
  glyphs['F']=(45,58,'M0 0 H45 V12 H17 V23 H38 V35 H17 V58 H0 Z')
  glyphs['T']=(49,57,'M0 0 H49 V14 H33 V57 H16 V14 H0 Z')
  glyphs['H']=(53,59,'M0 0 H17 V22 H37 V0 H53 V59 H37 V36 H17 V59 H0 Z')
  glyphs['D']=(83,142,'M0 0 H36 C69 0 83 23 83 69 C83 115 68 142 36 142 H0 Z M33 27 V115 C48 115 50 98 50 70 C50 42 48 27 33 27 Z')
  glyphs['L']=(66,143,'M0 0 H31 V115 H66 V143 H0 Z')
  glyphs['e']=(46,59,'M0 0 H46 V13 H15 V23 H39 V35 H15 V46 H46 V59 H0 Z')
 parts=['<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="1043" height="1176" viewBox="0 0 1043 1176">', '<title>Rule of the Road, 1921 — constructed headline</title>', '<desc>Hand-authored Bezier type reconstruction from the supplied notice. No bitmap tracing, embedded images or font dependency. Not an authenticated historical typeface identification.</desc>', '<g id="headline-1921" fill="#111111" fill-rule="evenodd">']
 for g,id,x,y,w,h in placements:
  gw,gh,d=glyphs[g]
  # Keep measured top at glyph's left; tilt itself uses the same slope.
  ty=y-SLOPE*(x-PIVOT) if deskew else y
  if flat:
   if id.startswith('of-'): ty=(339.5 if g=='o' else 339)-h
   elif id.startswith('the-'): ty=425.5-h
   else: ty=(425 if g in ['U','O'] else 424)-h
  if deskew: tr=f'translate({x} {ty:.3f}) scale({w/gw:.6f} {h/gh:.6f})'
  else: tr=f'matrix({w/gw:.6f} {SLOPE*w/gw:.6f} 0 {h/gh:.6f} {x} {y:.3f})'
  parts.append(f'<path id="{id}" aria-label="{g.upper()}" transform="{tr}" d="{d}"/>')
 parts+=['</g>','</svg>'];return '\n'.join(parts)

def render(path):
 png=path.with_suffix('.png')
 subprocess.run(['inkscape',str(path),'--export-type=png',f'--export-filename={png}','--export-background=white','--export-background-opacity=1'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 return png

def evaluate(source,png):
 src=np.asarray(Image.open(source).convert('L'))
 ink=np.asarray(Image.open(png).convert('L'))
 out={};all_s=np.zeros(src.shape,bool);all_r=np.zeros(src.shape,bool)
 for g,id,x,y,w,h in PLACEMENTS:
  sl=(slice(max(0,y-5),y+h+5),slice(x-4,x+w+4))
  s=src[sl]<100;r=ink[sl]<128
  out[id]={'strict_iou':round(float((s&r).sum()/(s|r).sum()),4),'source_ink_pixels':int(s.sum()),'vector_ink_pixels':int(r.sum())}
  all_s[sl]|=s;all_r[sl]|=r
 strict=float((all_s&all_r).sum()/(all_s|all_r).sum())
 # Tolerance F1 absorbs 2px scan blur. It is not an authenticity probability.
 match_s=all_s&ndimage.binary_dilation(all_r,iterations=2)
 match_r=all_r&ndimage.binary_dilation(all_s,iterations=2)
 recall=match_s.sum()/all_s.sum();precision=match_r.sum()/all_r.sum()
 out['aggregate']={'strict_iou':round(strict,4),'two_pixel_tolerance_f1':round(float(2*recall*precision/(recall+precision)),4),'threshold':100,'note':'Overlap is measured only in headline glyph regions. It does not establish typeface identity.'}
 # Cyan original, magenta reconstruction, dark overlap; gray page noise removed.
 a=all_s[260:450,:];b=all_r[260:450,:]
 colors=np.full((*a.shape,3),255,np.uint8);colors[a]=[0,170,195];colors[b]=[220,0,140];colors[a&b]=[32,30,35]
 Image.fromarray(colors).resize((1564,285)).save(png.parent/(png.stem+'-overlay.png'))
 return out

def main():
 p=argparse.ArgumentParser();p.add_argument('--revision',type=int,default=3);p.add_argument('--source',type=Path,default=DEFAULT_SOURCE);a=p.parse_args()
 target=HERE/f'headline-1921-v{a.revision}.svg';target.write_text(svg(a.revision))
 png=render(target)
 if a.source.exists():
  metrics=evaluate(a.source,png);(HERE/f'metrics-v{a.revision}.json').write_text(json.dumps(metrics,indent=2));print(json.dumps(metrics,indent=2))
 if a.revision==3:
  (HERE/'headline-1921.svg').write_text(svg(a.revision));(HERE/'headline-1921-deskewed.svg').write_text(svg(a.revision,True));render(HERE/'headline-1921-deskewed.svg');(HERE/'headline-1921-flat.svg').write_text(svg(a.revision,True,True));render(HERE/'headline-1921-flat.svg')
if __name__=='__main__':main()
