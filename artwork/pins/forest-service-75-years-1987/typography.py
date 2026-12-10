"""Measured outline treatment for the supplied FS75 clean guide.

Typography is a reconstruction, not a verified historical font identification.
Run parameters assume P052-Bold.otf, URW's Palatino-compatible roman bold, with
mechanical oblique, enlarged lowered capitals and negative tracking.
"""
from __future__ import annotations
import math
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
import xml.etree.ElementTree as ET
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

SLOGAN_TRANSFORM = 'rotate(-8 488.28125 683.59375)'
SLOGAN_RUNS = [
 dict(text='Managing For', box=(173.33984375,594.23828125,698.2421875,115.234375),
      group_id='fs75-slogan-first', cap_scale=1.1438526083352225,
      cap_drop_em=0.09470366153012265, tracking_units=-57.45117609477357,
      space_scale=0.9075543137480253, oblique_deg=12.523552111891965),
 dict(text='The Future', box=(310.05859375,693.359375,529.296875,99.12109375),
      group_id='fs75-slogan-second', cap_scale=1.1743503889955416,
      cap_drop_em=0.12731116287116492, tracking_units=-52.3401668118768,
      space_scale=1.0177575757559998, oblique_deg=13.713220794832255),
]

def outlined_line(face, parent, text, box, group_id, *, element, number,
                  cap_scale=1.14, cap_drop_em=.10, tracking_units=-55,
                  space_scale=1.0, oblique_deg=13.0):
    """Add a glyph-outline run fitted to its complete ink box.

    `element` and `number` are existing builder helpers. `face` is a Face.
    Tracking is in the font's UPEM=1000 units here, not post-fit SVG units.
    """
    shear=math.tan(math.radians(oblique_deg))
    cursor=0.0; placements=[]; bounds=BoundsPen(face.glyphs)
    for char in text:
        scale=cap_scale if char.isupper() else 1.0
        dy=-cap_drop_em*face.upem if char.isupper() else 0.0
        dx=cursor+shear*dy
        transform=(scale,0,shear*scale,scale,dx,dy)
        face.glyphs[face.glyph_name(char)].draw(TransformPen(bounds,transform))
        placements.append((char,scale,dx,dy))
        advance=face.advance(char)*(scale if char!=' ' else space_scale)
        cursor += advance + tracking_units
    left,bottom,right,top=bounds.bounds
    x,y,width,height=box;sx=width/(right-left);sy=height/(top-bottom)
    run=element(parent,'g',{'id':group_id,'aria-label':text})
    pen=SVGPathPen(face.glyphs,ntos=number)
    for char,scale,dx,dy in placements:
        face.glyphs[face.glyph_name(char)].draw(TransformPen(pen,(
            sx*scale,0,sx*shear*scale,-sy*scale,
            x+(dx-left)*sx,y+(top-dy)*sy)))
    element(run,'path',{'d':pen.getCommands()})
    return run


class FontFace:
    def __init__(self, font_path):
        self.font = TTFont(font_path)
        self.glyphs = self.font.getGlyphSet()
        self.cmap = self.font.getBestCmap()
        self.upem = self.font["head"].unitsPerEm
    def glyph_name(self, char):
        return self.cmap[ord(char)]
    def advance(self, char):
        return self.font["hmtx"].metrics[self.glyph_name(char)][0]


def add_fitted_outline(parent, font_path, text, box, group_id, **params):
    """Standalone wrapper: font path, text, box, cap/space/tracking/slant."""
    def element(parent, tag, attrs):
        return ET.SubElement(parent, '{http://www.w3.org/2000/svg}'+tag, attrs)
    def number(value):
        return f'{value:.5f}'.rstrip('0').rstrip('.')
    return outlined_line(FontFace(font_path), parent, text, box, group_id,
                         element=element, number=number, **params)


QUOTE_RUNS = [{'text': '“', 'box': [132.8125, 600.09765625, 52.24609375, 34.66796875], 'group_id': 'fs75-opening-quote', 'cap_scale': 1, 'cap_drop_em': 0, 'tracking_units': 0, 'space_scale': 1, 'oblique_deg': 16.0}, {'text': '”', 'box': [849.12109375, 691.40625, 50.29296875, 34.1796875], 'group_id': 'fs75-closing-quote', 'cap_scale': 1, 'cap_drop_em': 0, 'tracking_units': 0, 'space_scale': 1, 'oblique_deg': 14.5}]
