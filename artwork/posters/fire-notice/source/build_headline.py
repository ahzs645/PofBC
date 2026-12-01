#!/usr/bin/env python3
"""Recreate only the letterforms visible in the user-supplied FIRE NOTICE photograph.
Paths are manually constructed typography, not a bitmap trace. Coordinates use a
1000-unit cap height; glyphs intentionally omit an invented unobserved alphabet.
"""
from pathlib import Path
import json
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.svgLib.path import parse_path

OUT = Path(__file__).resolve().parents[1]
DATA = json.loads((OUT / 'source/headline-glyphs.json').read_text())
GLYPHS = DATA['glyphs']
PLACEMENTS = DATA['placements']
TOP = DATA['top']
HEIGHT = DATA['height']

def render_svg():
    lines=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 285 110" role="img" aria-labelledby="title desc">',
      '<title id="title">FIRE NOTICE! — reconstructed headline</title>',
      '<desc id="desc">Manually drawn narrow bold sans serif letters based on the supplied 285 by 380 pixel historical notice photograph. This is a new reconstruction, not an identified historical typeface.</desc>',
      '<g id="headline" fill="#191c16" fill-rule="evenodd">']
    for i,g in enumerate(PLACEMENTS):
      data=GLYPHS[g['char']]
      lines.append(f'<path id="letter-{i+1}" aria-label="{g["char"]}" transform="translate({g["x"]} {TOP}) scale({g["width"]/data["width"]:.8f} {HEIGHT/1000:.8f})" d="{data["path"]}"/>')
    lines+=['</g>','</svg>']
    return '\n'.join(lines)+'\n'

(OUT/'components/headline-source-positioned.svg').write_text(render_svg())


# Installable reconstruction font, with only observed glyphs plus a space.
# It is a convenience for editing the heading, not a claim to have found the
# original type. No new license is imposed on the project’s custom geometry.
order=['.notdef','space']+[f'uni{ord(c):04X}' for c in GLYPHS]
fb=FontBuilder(1200,isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap({32:'space',**{ord(c):f'uni{ord(c):04X}' for c in GLYPHS}})
font_glyphs={}
metrics={}
for name in order:
    pen=TTGlyphPen(None)
    if name=='.notdef':
      pen.moveTo((40,0));pen.lineTo((40,1000));pen.lineTo((440,1000));pen.lineTo((440,0));pen.closePath()
      pen.moveTo((100,60));pen.lineTo((380,60));pen.lineTo((380,940));pen.lineTo((100,940));pen.closePath()
      metrics[name]=(520,40)
    elif name=='space': metrics[name]=(330,0)
    else:
      char=chr(int(name[3:],16));g=GLYPHS[char]
      transformed=TransformPen(Cu2QuPen(pen,1.0,reverse_direction=False),(1,0,0,-1,50,1000))
      parse_path(g['path'],transformed)
      metrics[name]=(g['width']+140,50)
    font_glyphs[name]=pen.glyph()
fb.setupGlyf(font_glyphs)
fb.setupHorizontalMetrics(metrics)
fb.setupHorizontalHeader(ascent=1080,descent=-120)
fb.setupOS2(sTypoAscender=1080,sTypoDescender=-120,usWinAscent=1080,usWinDescent=120,sCapHeight=1000,usWeightClass=800,usWidthClass=2)
fb.setupNameTable({'familyName':'PofBC Fire Notice Display','styleName':'Regular','uniqueFontIdentifier':'PofBC Fire Notice Display 1.0','fullName':'PofBC Fire Notice Display','psName':'PofBCFireNoticeDisplay-Regular','version':'Version 1.000','copyright':'2026 PofBC reconstruction. Project-specific newly constructed lettering; see repository terms.','description':'A partial display font reconstructed from the FIRE NOTICE! headline in a supplied historical BC Forest Service notice photograph. Contains only ! C E F I N O R T and space. Not an identified historical typeface.','licenseDescription':'Project-specific reconstruction; no separate license grant. See the PofBC repository terms.','licenseInfoURL':'https://github.com/ahzs645/PofBC'})
fb.setupPost()
fb.setupMaxp()
fb.font['head'].created=3784233600
fb.font['head'].modified=3784233600
fb.font.recalcTimestamp=False
fb.save(OUT/'fonts/PofBC-Fire-Notice-Display.ttf')
fb.font.flavor='woff'
fb.save(OUT/'fonts/PofBC-Fire-Notice-Display.woff')
(OUT/'fonts/NOTICE.txt').write_text('PofBC Fire Notice Display\n\nNew manual reconstruction prepared for PofBC, 2026.\n\nThis custom partial font follows the repository’s existing project terms. No separate license grant is made here. The repository package is marked UNLICENSED.\n\nThis notice does not assert rights over the historical design or photograph, and does not identify its original typeface. Only the observed characters ! C E F I N O R T and space are included.\n')
print('Rebuilt source-positioned headline, partial TTF/WOFF and notice from headline-glyphs.json')
