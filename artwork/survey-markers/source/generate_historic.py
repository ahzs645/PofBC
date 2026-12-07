#!/usr/bin/env python3
"""Deterministic, manually reconstructed BC survey-cap specimens.

All lettering is converted to paths.  No raster tracing, embedded photos,
external images, live text, or generic crown artwork is used.  The hand drawn
crown geometry below is specific to the supplied/credited reference images.
This is a reconstruction, not verified original production artwork.

Run: python generate_historic.py [--output PATH] [--font-dir PATH] [--render]
Dependencies: fonttools; optional preview rendering: pymupdf, pillow.
Font: Liberation Sans Regular/Bold, SIL OFL 1.1 (see FONT-NOTICE.md).
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import math
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont


HERE = Path(__file__).resolve().parent
DEFAULT_FONTS = HERE / 'source-fonts'
GENERATOR_VERSION = 4
FONTS: dict[str, 'OutlinedFont'] = {}


class OutlinedFont:
    def __init__(self, path: Path):
        self.font_path = path
        self.font = TTFont(path)
        self.glyphs = self.font.getGlyphSet()
        self.cmap = self.font.getBestCmap()
        pen = BoundsPen(self.glyphs)
        self.glyphs[self.cmap[ord('H')]].draw(pen)
        self.cap_height = pen.bounds[3]

    def advance(self, char: str, height: float, squeeze: float = .78) -> float:
        return self.glyphs[self.cmap[ord(char)]].width * height / self.cap_height * squeeze

    def path(self, char: str, x: float, y: float, height: float,
             squeeze: float = .78, angle: float = 0) -> str:
        glyph = self.glyphs[self.cmap[ord(char)]]
        sx, sy = height / self.cap_height * squeeze, height / self.cap_height
        a = math.radians(angle)
        co, si = math.cos(a), math.sin(a)
        aa, bb, cc, dd = co*sx, si*sx, si*sy, -co*sy
        cx, cy = glyph.width/2, self.cap_height/2
        transform = (aa, bb, cc, dd, x-aa*cx-cc*cy, y-bb*cx-dd*cy)
        pen = SVGPathPen(self.glyphs)
        glyph.draw(TransformPen(pen, transform))
        # Three decimal places suffice for a 1000-unit face and keep outputs small.
        import re
        d = re.sub(r'-?\d+\.\d+(?:e[-+]?\d+)?', lambda m: f'{float(m[0]):.3f}'.rstrip('0').rstrip('.'), pen.getCommands())
        return f'<path d="{d}"/>'


def path(d: str, **attrs) -> str:
    at = ' '.join(f'{k.replace("_", "-")}="{html.escape(str(v))}"' for k,v in attrs.items())
    return f'<path d="{d}" {at}/>'


def circle(x: float, y: float, r: float, **attrs) -> str:
    return path(f'M {x-r:g},{y:g} a {r:g},{r:g} 0 1 0 {2*r:g},0 a {r:g},{r:g} 0 1 0 {-2*r:g},0 Z', **attrs)


def group(id: str, contents: str, **attrs) -> str:
    at = ' '.join(f'{k.replace("_", "-")}="{html.escape(str(v))}"' for k,v in attrs.items())
    return f'<g id="{id}" {at}>{contents}</g>'


def arc_text(text: str, start: float, end: float, radius: float, height: float,
             weight='bold', squeeze=.78, inward=False) -> str:
    """Angles measured clockwise from north; endpoints are glyph centres."""
    font = FONTS[weight]
    widths = [font.advance(c, height, squeeze) for c in text]
    tracking = height*.21
    positions, cursor = [], 0.
    for w in widths:
        positions.append(cursor+w/2)
        cursor += w+tracking
    extent = positions[-1]-positions[0]
    out = []
    for i, (char, pos) in enumerate(zip(text, positions)):
        if char == ' ':
            continue
        angle = start+(end-start)*(pos-positions[0])/extent
        a = math.radians(angle)
        x, y = 500+radius*math.sin(a), 500-radius*math.cos(a)
        out.append(font.path(char, x, y, height, squeeze, angle-(180 if inward else 0)))
    return ''.join(out)


def line_text(text: str, x: float, y: float, height: float, weight='regular',
              squeeze=.75, tracking=8, angle=0) -> str:
    font = FONTS[weight]
    widths = [font.advance(c, height, squeeze) for c in text]
    total = sum(widths)+tracking*(len(text)-1)
    cursor = -total/2
    out = []
    a = math.radians(angle)
    for char, w in zip(text, widths):
        dx = cursor+w/2
        if char != ' ':
            out.append(font.path(char, x+dx*math.cos(a), y+dx*math.sin(a), height, squeeze, angle))
        cursor += w+tracking
    return ''.join(out)


def crown_angular() -> str:
    """Observed angular 1963/1971 crown; native drawing in 260 x 190 units."""
    shapes = []
    # The casting has a broad solid lower band with four rounded recesses, not
    # four freestanding arches. Compound paths keep the open cells transparent.
    shapes += [path('M 11,90 Q 47,65 94,58 L 109,116 Q 130,128 148,116 L 164,58 Q 208,67 250,91 L 231,158 Q 130,169 34,157 Z '
                    'M 23,96 Q 40,82 61,77 L 65,107 Q 66,118 56,123 Q 44,121 37,133 Z '
                    'M 75,75 L 86,69 L 98,111 Q 89,110 84,101 L 79,81 Z '
                    'M 178,70 L 188,75 L 181,103 Q 177,111 165,114 Z '
                    'M 202,79 Q 221,84 238,97 L 225,134 Q 216,122 205,124 Q 194,121 195,110 Z '
                    'M 47,148 Q 49,137 58,133 Q 64,130 69,137 L 76,148 Z '
                    'M 85,149 L 92,136 Q 97,132 104,136 L 115,151 Z '
                    'M 145,152 L 151,138 Q 157,132 164,136 L 173,149 Z '
                    'M 183,149 L 190,137 Q 196,130 202,134 Q 211,137 216,147 Z',
                    fill='currentColor', fill_rule='evenodd')]
    shapes += [path('M 35,164 Q 130,174 231,163 L 246,174 Q 132,182 28,174 Z', fill='currentColor')]
    # Distinctive cross with four angular recesses and a pointed pendant.
    shapes += [path('M 107,5 Q 131,0 156,4 L 161,48 L 148,58 Q 146,68 137,73 L 132,86 L 125,73 Q 116,67 114,59 L 102,51 Z '
                    'M 118,12 L 146,11 L 133,28 Z M 112,23 L 125,34 L 111,44 Z '
                    'M 150,22 L 140,34 L 153,43 Z M 120,49 L 143,48 L 133,58 Z '
                    'M 125,64 L 138,63 L 132,70 Z', fill='currentColor', fill_rule='evenodd')]
    shapes += [path('M 122,119 L 128,109 L 134,120 L 141,128 L 135,139 L 129,145 L 120,136 L 118,127 Z', fill='currentColor')]
    # Beaded tips follow the actual sloping arches, not a generic crown contour.
    for x,y,r in [(15,81,4.6),(34,70,4.7),(54,61,4.7),(75,54,4.5),(91,51,4.4),
                  (168,50,4.3),(188,56,4.5),(209,63,4.7),(229,74,4.9),(248,84,4.9)]:
        shapes.append(path(f'M {x},{y+2} L {x+1},{y+10}', fill='none', stroke='currentColor', stroke_width=5, stroke_linecap='round'))
        shapes.append(circle(x,y,r, fill='currentColor'))
    return ''.join(shapes)


def crown_ornate() -> str:
    """1951 specimen: beaded arches, central jewelled band, dense lower fleurs."""
    out = []
    # The two beaded arches and flared sides are reconstructed from the photo.
    out.append(path('M 10,96 Q 55,67 101,60 M 145,60 Q 196,65 248,96 M 10,96 L 32,143 Q 124,160 229,143 L 248,96',
                    fill='none', stroke='currentColor', stroke_width=5.7, stroke_linecap='round', stroke_linejoin='round'))
    out.append(path('M 31,143 L 25,157 L 17,168 Q 123,177 243,168 L 231,157 L 228,143 M 26,158 Q 130,167 232,157',
                    fill='none', stroke='currentColor', stroke_width=5, stroke_linejoin='round'))
    # Ornate cross differs from the later, angular foundry drawing.
    out.append(path('M 101,4 L 124,16 L 148,3 L 145,29 L 147,48 L 126,39 L 103,49 L 105,28 Z '
                    'M 110,11 L 122,21 L 117,27 Z M 139,12 L 133,28 L 128,22 Z '
                    'M 110,34 L 120,32 L 111,41 Z M 132,32 L 140,34 L 140,41 Z', fill='currentColor', fill_rule='evenodd'))
    out.append(path('M 112,35 Q 126,27 139,35 L 136,46 Q 125,55 115,46 Z', fill='none', stroke='currentColor', stroke_width=4.5))
    out.append(path('M 111,49 L 99,126 Q 110,146 126,150 Q 143,146 151,128 L 138,49 Q 125,55 111,49 Z', fill='none', stroke='currentColor', stroke_width=5.5))
    # Three small geometric jewels are visible in the tapered central band.
    out.append(path('M 115,58 Q 126,52 137,58 L 133,69 Q 125,74 116,68 Z M 125,77 L 137,89 L 125,101 L 114,89 Z M 111,111 L 126,119 L 141,109 L 139,136 L 126,127 L 112,138 Z', fill='none', stroke='currentColor', stroke_width=4.2, stroke_linejoin='round'))
    # Four fleurs: narrow upright stems, side lobes and open pointed bases.
    for x,y,s in [(45,103,.82),(79,91,1),(173,92,.98),(207,104,.79)]:
        fleur = path('M -4,27 L -5,6 L 0,0 L 5,6 L 4,27 Q 15,17 22,27 L 26,37 Q 15,29 5,38 L 1,45 L -4,37 Q -14,29 -22,37 L -19,27 Q -13,17 -4,27 Z M 1,40 L 1,49 M -13,36 Q -16,45 -8,48 M 14,35 Q 18,43 11,48',
                     fill='none', stroke='currentColor', stroke_width=4.5, stroke_linejoin='round', stroke_linecap='round')
        out.append(f'<g transform="translate({x} {y}) scale({s})">{fleur}</g>')
    for x,y,r in [(11,84,4.5),(29,74,4.5),(47,66,4.5),(66,58,4.5),(86,52,4.5),
                  (165,52,4.4),(185,58,4.5),(205,66,4.7),(225,75,4.6),(245,85,4.5)]:
        out.append(path(f'M {x},{y+3} L {x},{y+11}', fill='none', stroke='currentColor', stroke_width=4, stroke_linecap='round'))
        out.append(circle(x,y,r,fill='currentColor'))
    return ''.join(out)


def crown_flora() -> str:
    """Small rounded Survey Branch crown/coronet; no imported heraldic symbol."""
    out = []
    out.append(path('M 15,35 Q 13,22 25,21 Q 37,23 38,35 Q 54,27 79,26 L 87,5 Q 92,0 97,6 L 101,26 Q 128,27 145,35 Q 146,23 158,22 Q 172,24 168,36 Q 160,62 146,91 L 40,91 Q 25,66 15,35 Z',
                    fill='none', stroke='currentColor', stroke_width=5.3, stroke_linecap='round', stroke_linejoin='round'))
    out.append(path('M 23,39 Q 90,21 160,40 M 85,28 L 85,89 M 98,28 L 98,89 M 40,91 Q 92,96 146,91', fill='none', stroke='currentColor', stroke_width=4.2))
    out.append(path('M 45,83 Q 36,71 43,57 Q 53,46 64,54 Q 73,62 66,73 L 56,81 M 115,82 Q 107,71 111,59 Q 119,48 131,54 Q 141,61 133,74 L 124,82',
                    fill='none', stroke='currentColor', stroke_width=6, stroke_linecap='round'))
    for x,y,r in [(47,24,5.4),(68,20,4.8),(115,21,5),(137,26,5.2)]:
        out.append(circle(x,y,r,fill='currentColor'))
    return ''.join(out)


SPECS = [
    dict(prefix='flora-1948', stem='bc-survey-branch-flora-1948', year='1948',
         title='British Columbia Survey Branch — Flora Peak specimen marked 1948', crown='flora',
         centre='543', lower='272',
         sources=[dict(title='UBC Library Research Commons — Understanding Map Projections: Datums',
                       url='https://ubc-library-rc.github.io/map-projections/content/datum.html',
                       image='https://ubc-library-rc.github.io/map-projections/images/surveyMon.jpg',
                       credit='Photograph by Maya Daurio; Flora Peak, Chilliwack Lake Provincial Park')],
         limitations=['1948 is the photographed specimen marking, not a proven design-adoption date.',
                      'The source is a small oblique photograph; tiny crown details, field-stamp forms, and the circular face are approximated.',
                      'Central 543 and lower 272 are visual transcriptions; no survey record identification is asserted.',
                      'A precise position mark is not added because it is not clearly visible in the photograph.']),
    dict(prefix='legal-1951', stem='bc-legal-survey-1951', year='1951',
         title='British Columbia Legal Survey — elaborate-crown specimen marked 1951', crown='ornate',
         centre='2301', lower=None,
         sources=[dict(title='User-supplied photograph of the 1951 cap',
                       file='857984854_10166051621546882_592787025068481056_n.jpg',
                       credit='User-supplied reference; original photographer and location not established')],
         limitations=['1951 is a specimen marking, not a proven date of adoption for this crown or cap.',
                      'The smaller number at the lower rim is obscured by pine needles and shadows and is deliberately omitted.',
                      'Thin needle shadows and surface scratches are not reproduced as surveyed boundary lines.',
                      'The detailed crown is manually reconstructed from an oblique, weathered casting; fine ornament remains interpretive.']),
    dict(prefix='angular-1963', stem='bc-legal-survey-angular-1963', year='1963',
         title='British Columbia Legal Survey — angular-crown Chuwhels Mountain specimen marked 1963', crown='angular',
         centre='1', lower='407',
         sources=[dict(title='Peakbagger — Chuwhels Mountain, British Columbia',
                       url='https://www.peakbagger.com/peak.aspx?pid=30333',
                       image='https://peakbaggerblobs.blob.core.windows.net/pbphoto/p21269L.jpg',
                       credit='Photograph by Andy Martin, 30 July 2022')],
         limitations=['1963 is a specimen date; the angular crown and warning design are not assigned an adoption date.',
                      'The marked 407 and 1 are transcribed without asserting their administrative meaning.',
                      'Raised casting, punch depth, weathering and machining marks are represented as flat vector artwork.']),
    dict(prefix='angular-1971', stem='bc-legal-survey-angular-1971', year='1971',
         title='British Columbia Legal Survey — angular-crown Grand Forks Airport specimen marked 1971', crown='angular',
         centre=None, lower='272',
         sources=[dict(title='Waymarking — British Columbia Legal Survey Marker 272, Grand Forks, BC',
                       url='https://www.waymarking.com/waymarks/WM12KA5_British_Columbia_Legal_Survey_Marker_272_Grand_Forks_BC',
                       image='https://s3.amazonaws.com/gs-waymarking-images/4511dc74-00a5-4faa-97a5-64be8b926f1e_d.jpg',
                       credit='Photographs and field transcription by ScroogieII; published 9 June 2020')],
         limitations=['1971 is a specimen marking, not a design-adoption date.',
                      'Uses the same reconstructed angular crown and fixed wording as the 1963 specimen, with distinct field stamps.',
                      'Boundary strokes and stamps are approximate visual transcriptions; they are not usable survey evidence.',
                      'No identity or location is inferred from any isolated number beyond the cited field record.']),
]


def render(spec: dict, colour: str) -> tuple[str, list[dict]]:
    p = spec['prefix']
    bronze = colour == 'bronze'
    ink = '#302318' if bronze else '#111111'
    field = '#b19069' if bronze else '#ffffff'
    parts, xml = [], []

    def add(name: str, label: str, content: str, bounds: list[int], **attrs):
        id = f'{p}-{name}'
        xml.append(group(id, content, **attrs))
        parts.append(dict(id=id, label=label, bounds=bounds))

    add('body', 'Circular cap face', circle(500,500,460,fill=field if bronze else 'none', stroke=ink, stroke_width=2.2), [39,39,922,922])

    flora = spec['crown'] == 'flora'
    crown_fn, crownbox = (crown_flora,[413,89,174,97]) if flora else ((crown_ornate,[382,63,236,160]) if spec['crown']=='ornate' else (crown_angular,[388,70,224,164]))
    width_base, height_base = (184,100) if flora else (260,190 if spec['crown']=='angular' else 177)
    x,y,w,h = crownbox
    add('crown','Observed crown artwork',f'<g transform="translate({x} {y}) scale({w/width_base:.6f} {h/height_base:.6f})">{crown_fn()}</g>',crownbox)

    weight = 'regular' if flora else 'bold'
    # Leave clear separation between the upper and lower legends. The Flora
    # face has no separator dots, but its adjoining letters must remain distinct.
    outer = arc_text('BRITISH',-82 if flora else -86,-29,405,68 if flora else 74,weight,.80)
    outer += arc_text('COLUMBIA',29,90,405,68 if flora else 74,weight,.80)
    # The large word at each lower side is read from left to right, inward-facing.
    service = arc_text('SURVEY' if flora else 'LEGAL',263 if flora else 252,207,405,66 if flora else 74,weight,.80,True)
    service += arc_text('BRANCH' if flora else 'SURVEY',166,114,405,66 if flora else 74,weight,.80,True)
    if not flora:
        outer += circle(500+405*math.sin(math.radians(261)),500-405*math.cos(math.radians(261)),7)
        outer += circle(500+405*math.sin(math.radians(102)),500-405*math.cos(math.radians(102)),7)
    add('outer-name','BRITISH COLUMBIA lettering',outer,[48,94,904,510])
    add('outer-service','SURVEY BRANCH' if flora else 'LEGAL SURVEY',service,[61,511,869,435] if flora else [61,577,869,369])

    penalty = arc_text('IMPRISONMENT FOR' if flora else 'PENALTY FOR',211,326,321,42 if flora else 53,weight,.75)
    penalty += arc_text('REMOVAL - 7 YEARS',35,169,321,42 if flora else 53,weight,.75)
    add('penalty-ring','Historical removal-warning lettering',penalty,[150,195,700,650])

    year_y = 240 if flora else 263
    year_h = 59 if flora else 64
    year = group(f'{p}-year-cast-prefix',line_text('19',438,year_y,year_h,'bold',.78,7))
    year += group(f'{p}-year-stamped-suffix',line_text(spec['year'][2:],547,year_y,year_h+2,'regular',.79,10))
    add('year','Specimen year '+spec['year'],year,[390,year_y-35,218,75])

    if spec['centre']:
        if flora:
            ct = line_text(spec['centre'],491,492,66,'regular',.76,10,2)
            cb = [411,450,170,85]
        elif spec['year']=='1951':
            ct = line_text(spec['centre'],500,461,68,'regular',.78,37,-3)
            cb = [335,413,330,93]
        else:
            ct = line_text(spec['centre'],496,623,59,'regular',.70,0,1)
            cb = [475,590,45,69]
        add('centre-stamp','Observed central stamp '+spec['centre'],ct,cb)

    if spec['year']=='1971':
        add('boundary-lines','Observed boundary-direction strokes',path('M 497,484 L 497,326 M 549,503 L 713,503',fill='none',stroke=ink,stroke_width=2.5,stroke_linecap='round'),[493,323,223,184])
        for suffix,text,x,y,h,box in [
            ('534','534',648,345,64,[561,307,179,79]),
            ('l1','L.1',639,433,65,[559,394,160,83]),
            ('r-west','R',370,385,63,[346,347,49,78]),
            ('r-south','R',597,604,63,[573,566,49,78]),
        ]:
            stamp = line_text(text,x,y,h,'regular',.74,9)
            if suffix.startswith('r-'):
                stamp += circle(x+35,y+32,4.5)
                box[2] += 18
            add('stamp-'+suffix,'Observed field stamp '+text+('.' if suffix.startswith('r-') else ''),stamp,box)

    if spec['lower']:
        y = 861 if flora else 810
        x = 446 if flora else 436
        low = line_text(spec['lower'],x,y,62 if flora else 63,'regular',.78,10,3)
        add('lower-stamp','Observed lower stamp '+spec['lower'],low,[x-92,y-40,184,82])

    if not flora:
        shape = path('M 490,501 L 506,501 L 506,518 L 490,518 Z') if spec['year']=='1951' else circle(497,500,6.5)
        add('position-mark','Observed precise-position mark',shape,[486,490,25,30])

    meta = dict(reconstruction=True, generatorVersion=GENERATOR_VERSION, specimen=spec['prefix'],
                specimenYear=spec['year'], adoptionDate=None, sources=spec['sources'],
                font='Outlined Liberation Sans Regular/Bold, horizontally adjusted; original casting typeface unidentified',
                palette='Interpretive bronze palette, not a measured colour match' if bronze else 'Monochrome reconstruction',
                method='Manual interpretation of supplied/credited photographs. Crown geometry drawn by hand; no automatic raster trace. Lettering converted from a disclosed substitute font to native SVG paths.',
                limitations=spec['limitations'])
    desc = spec['title']+'. Manual vector reconstruction. '+meta['font']+'. '+meta['palette']+'. '+' '.join(spec['limitations'])
    # CSS variables are resolved explicitly to keep renderer/export support broad.
    body = ''.join(xml).replace('var(--cap-field)', field)
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000" role="img" aria-labelledby="{p}-title {p}-desc" color="{ink}" fill="{ink}">
<title id="{p}-title">{html.escape(spec['title'])} — {colour} reconstruction</title>
<desc id="{p}-desc">{html.escape(desc)}</desc>
<metadata>{html.escape(json.dumps(meta,ensure_ascii=False,sort_keys=True,separators=(',',':')))}</metadata>
{body}
</svg>
'''
    return svg, parts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,default=HERE)
    parser.add_argument('--font-dir',type=Path,default=DEFAULT_FONTS)
    parser.add_argument('--render',action='store_true')
    args = parser.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    for weight in ('regular','bold'):
        FONTS[weight] = OutlinedFont(args.font_dir/f'LiberationSans-{weight.title()}.ttf')
    manifest = dict(version=GENERATOR_VERSION, viewBox=[0,0,1000,1000], status='reconstruction',
                    artworkLicenseNote='Original historic marks remain attributed to their issuing body; font outlines use Liberation Sans under SIL OFL 1.1. No source photographs are embedded.',
                    fonts=[dict(name='Liberation Sans '+w.title(),file=f.font_path.name,sha256=hashlib.sha256(f.font_path.read_bytes()).hexdigest(),license='SIL OFL 1.1',source='https://github.com/liberationfonts/liberation-fonts') for w,f in FONTS.items()],
                    specimens=[])
    for spec in SPECS:
        entry = dict(spec,seen=spec['year'],dateNote='Year stamped on the photographed specimen; not an adoption record.',assets={})
        for colour in ('mono','bronze'):
            svg, parts = render(spec,colour)
            filename = spec['stem']+'-'+colour+'.svg'
            (args.output/filename).write_text(svg,encoding='utf-8')
            entry['assets'][colour]=dict(file=filename,sha256=hashlib.sha256(svg.encode()).hexdigest())
            entry['parts']=parts
            if args.render:
                import fitz
                doc=fitz.open(stream=svg.encode(),filetype='svg')
                pdf=fitz.open('pdf',doc.convert_to_pdf())
                preview=args.output/'inspection'/(spec['stem']+'-'+colour+'.png')
                preview.parent.mkdir(exist_ok=True)
                pdf[0].get_pixmap(matrix=fitz.Matrix(1,1),alpha=True).save(preview)
        manifest['specimens'].append(entry)
    (args.output/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    print(f'Wrote {len(SPECS)*2} path-based SVG files and manifest to {args.output}')


if __name__=='__main__':
    main()
