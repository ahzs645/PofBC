"""Construct period-style condensed roman capitals from designed Bezier outlines.

The paths below are authored letter designs. They are not image contours.
The raster is used only by review.py to compare the resulting design.
"""
from pathlib import Path
import json
import fitz

HERE = Path(__file__).resolve().parent
GLYPHS = {
 'R': ('M4 0 H65 C105 0 120 18 120 49 C120 74 106 90 80 99 C96 103 103 122 114 150 L128 178 C131 183 133 184 136 184 V196 H94 C81 169 75 139 63 117 C58 108 52 104 48 104 V173 C48 181 50 183 61 184 V196 H1 V184 C11 183 13 180 13 172 V24 C13 15 11 13 4 12 Z M48 17 V89 H57 C77 89 83 73 83 49 C83 28 77 17 58 17 Z',136),
 'U': ('M0 0 H54 V12 C44 13 43 17 43 26 V137 C43 165 48 179 68 179 C91 179 99 164 99 136 V27 C99 16 95 13 86 12 V0 H134 V12 C123 13 120 18 120 28 V133 C120 179 105 199 66 199 C26 199 11 177 11 139 V25 C11 16 9 13 0 12 Z',134),
 'L': ('M3 0 H55 V12 C45 13 45 17 45 26 V178 H62 C81 178 87 165 93 148 H108 V196 H0 V184 C11 183 11 179 11 171 V25 C11 16 10 13 3 12 Z',108),
 'E': ('M1 0 H105 V43 H89 C86 22 78 17 60 17 H45 V86 H54 C65 86 67 83 71 69 H84 V119 H71 C68 104 65 101 54 101 H45 V178 H64 C87 178 93 166 99 148 H113 L113 196 H0 V184 C11 183 11 179 11 172 V24 C11 15 8 13 1 12 Z',113),
 'O': ('M68 -2 C109 -2 136 35 136 98 C136 163 109 200 68 200 C25 200 0 162 0 99 C0 36 27 -2 68 -2 Z M68 15 C43 15 37 44 37 99 C37 154 44 183 68 183 C92 183 99 155 99 99 C99 44 91 15 68 15 Z',136),
 'A': ('M70 -2 L78 3 L131 178 C133 183 138 184 143 184 V196 H85 V184 C97 183 98 181 95 171 L87 145 H44.5 L36.5 173 C34.5 181 38 183 47 184 V196 H0 V184 C11 182 13 180 15.5 169 L56.5 30 L52 22 Z M65 68 L47 129 H83.5 Z',143),
 'D': ('M3 0 H61 C108 0 135 31 135 96 C135 162 111 196 61 196 H0 V184 C11 183 14 180 14 170 V25 C14 16 11 13 3 12 Z M46 17 V178 H55 C87 178 98 151 98 98 C98 44 86 17 58 17 Z',135),
 'F': ('M3 0 H106 V45 H90 C87 22 80 17 62 17 H43 V88 H55 C68 88 72 84 74 68 H86 V125 H74 C71 108 66 103 55 103 H43 V173 C43 181 48 183 60 184 V196 H0 V184 C10 183 12 180 12 172 V25 C12 16 10 13 3 12 Z',106),
 'T': ('M0 0 H129 L132 44 H116 C112 23 109 17 92 17 H81 V172 C81 181 85 183 97 184 V196 H31 V184 C44 183 48 180 48 172 V17 H36 C19 17 17 23 13 44 H-3 Z',132),
 'H': ('M0 0 H57 V12 C46 13 43 16 43 25 V86 H87 V25 C87 16 84 13 73 12 V0 H130 V12 C119 13 117 16 117 25 V172 C117 181 119 183 130 184 V196 H73 V184 C84 183 87 180 87 172 V103 H43 V172 C43 181 46 183 57 184 V196 H0 V184 C11 183 13 180 13 172 V25 C13 16 11 13 0 12 Z',130),
}

# Optical-size variant: small OF uses a heavier left bowl and smaller counter.
GLYPHS['O-small'] = ('M68 -2 C109 -2 136 35 136 98 C136 163 109 200 68 200 C25 200 0 162 0 99 C0 36 27 -2 68 -2 Z M68 19 C47 19 42 46 42 99 C42 152 48 180 68 180 C92 180 99 153 99 99 C99 46 91 19 68 19 Z',136)

# [character, left, top, width, cap-height]. These are design placements, not contours.
PLACEMENTS = [
 ['R',92,420,130,196], ['U',225,420,131,196],
 ['L',360,420,107,196], ['E',473,420,110,197],
 ['O',661,429,53,74], ['F',722,428,44,76],
 ['T',637,536,49,76], ['H',691,536,54,77], ['E',751,536,44,77],
 ['R',848,421,132,196], ['O',985,421,134,197],
 ['A',1126,421,144,196], ['D',1274,421,132,196],
]

def contents():
    result = ['<g id="custom-condensed-roman-title" fill="#000" fill-rule="evenodd" aria-label="RULE OF THE ROAD">']
    for i,(ch,x,y,w,h) in enumerate(PLACEMENTS):
        d,emw=GLYPHS['O-small' if ch == 'O' and h < 100 else ch]
        result.append(f'<path id="title-{i}-{ch}" data-letter="{ch}" transform="translate({x} {y}) scale({w/emw:.8f} {h/196:.8f})" d="{d}"/>')
    result.append('</g>')
    return '\n'.join(result)

def main():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="1438" height="1473" viewBox="0 0 1438 1473"><title>1920 Rule of the Road: constructed display lettering</title><desc>Custom condensed roman glyphs designed with smooth Bezier curves, reused across repeated letters. No raster content or traced contours.</desc>{contents()}</svg>'
    (HERE/'headline-1920.svg').write_text(svg)
    (HERE/'glyph-design.json').write_text(json.dumps({'method':'manually designed Bezier glyphs, no raster contour extraction','placements':PLACEMENTS,'glyphs':GLYPHS},indent=2))
    doc=fitz.open(stream=svg.encode(),filetype='svg')
    doc[0].get_pixmap(matrix=fitz.Matrix(1438/doc[0].rect.width,1438/doc[0].rect.width),alpha=True).save(HERE/'headline-1920.png')

if __name__=='__main__': main()
