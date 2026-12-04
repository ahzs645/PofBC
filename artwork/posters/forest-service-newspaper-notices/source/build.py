#!/usr/bin/env python3
"""Build two 1946 Forest Service advertisements from editable geometry and type.

Art uses designed glyphs, licensed fonts and a documented related arms component.
Pixels are read only for source registration and review, never for tracing.
"""
from pathlib import Path
from functools import lru_cache
from copy import deepcopy
import base64
import hashlib
import json
import math
import xml.etree.ElementTree as ET

import fitz
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from border_refinement import append_hatched_frame

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parents[2]
SOURCE = ROOT / 'source'
APP = REPO / 'src/posters/forest-service'
SVG = 'http://www.w3.org/2000/svg'
INKSCAPE = 'http://www.inkscape.org/namespaces/inkscape'
ET.register_namespace('', SVG)
ET.register_namespace('inkscape', INKSCAPE)
PDF_URL = 'https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf'
CONFIG = json.loads((SOURCE / 'font-config.json').read_text())
GLYPHS = json.loads((SOURCE / 'headline-glyphs.json').read_text())
FIT_LOG = {}
WORD_BOXES = {slug: json.loads((SOURCE / f'{slug}-word-boxes.json').read_text())
              for slug in ['paul-bunyan', 'hold-that-match']}
# Registered body-word positions from refine_registration.py. That script turns this off to
# measure the plainly justified setting, so its measurements do not feed back on themselves.
USE_WORD_REGISTRATION = True


def registration_record(slug):
    path = SOURCE / f'{slug}-word-registration.json'
    return json.loads(path.read_text()) if path.exists() and USE_WORD_REGISTRATION else {}


def word_registration(slug):
    return registration_record(slug).get('lines', {})


def line_offset(slug, key):
    return registration_record(slug).get('line_offsets', {}).get(key, {}).get('shift', [0.0, 0.0])


def element(tag, attributes=None, text=None):
    node = ET.Element(f'{{{SVG}}}{tag}', attributes or {})
    if text is not None:
        node.text = text
    return node


def layer(root, prefix, key, label):
    node = element('g', {'id': f'{prefix}-{key}', 'fill': '#000000',
                         f'{{{INKSCAPE}}}groupmode': 'layer',
                         f'{{{INKSCAPE}}}label': label})
    root.append(node)
    return node


def fmt(value):
    return f'{value:.4f}'.rstrip('0').rstrip('.') if value else '0'


def scale_fmt(value):
    return f'{value:.9f}'.rstrip('0').rstrip('.') if value else '0'


@lru_cache(maxsize=8)
def font(key):
    setting = CONFIG[key]
    path = REPO / setting['source']
    f = TTFont(path, recalcTimestamp=False)
    if setting.get('weight') is not None:
        f = instantiateVariableFont(f, {'wght': setting['weight']})
    return f


@lru_cache(maxsize=1500)
def outline(text, key):
    f = font(key)
    glyph_set = f.getGlyphSet()
    cmap = f.getBestCmap()
    path = SVGPathPen(glyph_set, ntos=fmt)
    bounds = BoundsPen(glyph_set)
    advance = 0
    for char in text:
        name = cmap.get(ord(char))
        if name is None:
            raise ValueError(f'Missing glyph {char!r} in {key}')
        transform = (1, 0, 0, 1, advance, 0)
        glyph_set[name].draw(TransformPen(path, transform))
        glyph_set[name].draw(TransformPen(bounds, transform))
        advance += f['hmtx'].metrics[name][0]
    return path.getCommands(), bounds.bounds, advance


def prepare_fonts():
    for key, setting in CONFIG.items():
        if setting.get('ready'):
            continue
        f = deepcopy(font(key))
        options = subset.Options()
        options.name_IDs = ['*']
        options.name_legacy = True
        options.name_languages = ['*']
        sub = subset.Subsetter(options=options)
        sub.populate(unicodes=list(range(0x20, 0x180)) + list(range(0x2000, 0x2070)) + [0x20ac])
        sub.subset(f)
        family = setting['family']
        names = {1: family, 2: 'Regular', 3: family + ' 1.0; reconstruction derivative',
                 4: family, 6: family.replace(' ', ''), 16: family, 17: 'Regular',
                 10: setting['description']}
        for record in f['name'].names:
            if record.nameID in names:
                record.string = names[record.nameID].encode(record.getEncoding(), errors='replace')
        f.recalcTimestamp = False
        f.save(ROOT / 'fonts' / setting['file'])


def mapping(slug):
    return json.loads((SOURCE / f'{slug}-registration.json').read_text())


def point(H, x, y):
    result = H @ np.array([x, y, 1.0])
    return result[:2] / result[2]


def refinement_field(refinement, x, y):
    """The smooth residual displacement, in working units, of the archive after the four-corner
    homography: the scan's content for working point p lies at p + field(p)."""
    u = 2*np.asarray(x, float)/refinement['working_size'][0] - 1
    v = 2*np.asarray(y, float)/refinement['working_size'][1] - 1
    result = []
    for component in ['dx', 'dy']:
        terms = refinement[component]
        result.append(sum(c*u**i*v**j for (i, j), c in zip(terms['terms'], terms['coefficients'])))
    return result


def rectified(slug, scale=1, refine=True, step=16):
    """The archival scan in working space at `scale` pixels per unit: the recorded four-corner
    homography, then, when the registration records one, its smooth residual refinement."""
    reg = mapping(slug)
    w, h = reg['working_size']
    W, Hh = round(w*scale), round(h*scale)
    source = Image.open(ROOT/'references'/f'{slug}-summerland-1946-source.png').convert('L')
    inverse = np.linalg.inv(reg['archive_to_working_homography'])
    refinement = reg.get('working_refinement') if refine else None

    def archive(u, v):
        x, y = u/scale, v/scale
        if refinement:
            dx, dy = refinement_field(refinement, x, y)
            x, y = x+dx, y+dy
        q = inverse @ np.array([x, y, 1.0])
        return float(q[0]/q[2]), float(q[1]/q[2])

    mesh = []
    for y0 in range(0, Hh, step):
        for x0 in range(0, W, step):
            x1, y1 = min(W, x0+step), min(Hh, y0+step)
            quad = (*archive(x0, y0), *archive(x0, y1), *archive(x1, y1), *archive(x1, y0))
            mesh.append(((x0, y0, x1, y1), quad))
    return source.transform((W, Hh), Image.Transform.MESH, mesh, Image.Resampling.BICUBIC, fillcolor=255)


def mapped_line(line, H):
    x, baseline = point(H, line['x'], line['baseline'])
    x2, _ = point(H, line['x'] + line['width'], line['baseline'])
    _, top = point(H, line['x'], line['baseline'] - line['cap_height'])
    return float(x), float(baseline), float(x2-x), float(baseline-top)


def placements(line, H, slug):
    if line.get('working_ink_box'):
        # An independently measured initial is fitted to its actual ink box,
        # including the glyph's own overshoot rather than the H cap metric.
        x,top,width,height = line['working_ink_box']
        d,bounds,_ = outline(line['text'],line['font'])
        sx=width/(bounds[2]-bounds[0]); sy=height/(bounds[3]-bounds[1])
        FIT_LOG[f'{slug}/{line["id"]}']={'mode':'measured initial ink footprint','box':line['working_ink_box']}
        return [(line['text'],d,sx,sy,x-bounds[0]*sx,top+bounds[3]*sy)]
    x, baseline, width, cap_height = mapped_line(line, H)
    key = line['font']
    cap = outline('H', key)[1][3]
    sy = cap_height / cap
    mode = line['mode']
    result = []
    registered = word_registration(slug).get(line['id']) if USE_WORD_REGISTRATION else None
    if registered:
        # Body words at their registered positions on the refined archive, each at the font's
        # natural width (with the paragraph's documented horizontal scale) on one straight baseline.
        # The paragraph's type height, measured from row profiles, scales the layout cap height.
        words = registered['words']
        assert [word['text'] for word in words] == line['text'].split()
        sy *= registered['height_scale']
        baseline += registered['baseline_shift']
        for word in words:
            d,bounds,_ = outline(word['text'],key)
            sx = word['working_width']/(bounds[2]-bounds[0]) if 'working_width' in word else sy*registered['width_scale']
            result.append((word['text'],d,sx,sy,word['working_x']-bounds[0]*sx,baseline))
        FIT_LOG[f'{slug}/{line["id"]}'] = {'mode':'registered body words; natural word metrics',
                                            'cap_height':round(cap_height*registered['height_scale'],3),
                                            'width_ratio':registered['width_scale'],'baseline_shift':registered['baseline_shift']}
        return result
    if mode == 'positioned-words':
        words = line['word_positions']
        assert ' '.join(word['text'] for word in words) == ' '.join(line['text'].split())
        ratios = []
        for word in words:
            d,bounds,_ = outline(word['text'],key)
            sx = word['working_width']/(bounds[2]-bounds[0]) if 'working_width' in word else sy
            result.append((word['text'],d,sx,sy,word['working_x']-bounds[0]*sx,baseline))
            ratios.append(round(sx/sy,4))
        FIT_LOG[f'{slug}/{line["id"]}'] = {
            'mode':'source word starts; natural word metrics except documented AD width',
            'width_ratios':ratios,
        }
        return result
    if line['id'] in WORD_BOXES[slug]:
        ratios = []
        for word in WORD_BOXES[slug][line['id']]:
            if word.get('letters'):
                for char in word['letters']:
                    wx, _ = point(H,char['x'],line['baseline'])
                    wx2, _ = point(H,char['x']+char['width'],line['baseline'])
                    d,bounds,_=outline(char['char'],key)
                    sx=(wx2-wx)/(bounds[2]-bounds[0])
                    result.append((char['char'],d,sx,sy,wx-bounds[0]*sx,baseline))
                    ratios.append(round(sx/sy,4))
                continue
            wx, _ = point(H, word['x'], line['baseline'])
            wx2, _ = point(H, word['x']+word['width'], line['baseline'])
            shapes=[outline(c,key) for c in word['text']]
            gap_source = 1.5 if line['id']=='department' else 1.3
            gap = point(H,word['x']+gap_source,line['baseline'])[0]-wx
            natural=sum(b[2]-b[0] for _,b,_ in shapes)
            sx=(wx2-wx-gap*(len(shapes)-1))/natural
            cursor=wx
            for char,(d,bounds,_) in zip(word['text'],shapes):
                result.append((char,d,sx,sy,cursor-bounds[0]*sx,baseline))
                cursor+=(bounds[2]-bounds[0])*sx+gap
            ratios.append(round(sx/sy,4))
        FIT_LOG[f'{slug}/{line["id"]}'] = {'mode':'measured words and reviewed letter spacing','width_ratios':ratios}
        return result
    if mode == 'fit':
        d, bounds, advance = outline(line['text'], key)
        sx = width / (bounds[2]-bounds[0])
        result = [(line['text'], d, sx, sy, x-bounds[0]*sx, baseline)]
        FIT_LOG[f'{slug}/{line["id"]}'] = {'mode': mode, 'width_ratio': round(sx/sy, 4)}
        return result
    if mode == 'track':
        # Even tracking retains one consistent letter shape per line.
        units = list(line['text'])
        shapes = [outline(c, key) for c in units]
        natural = sum(a for _, _, a in shapes)
        first_bearing = shapes[0][1][0]
        last_bearing = shapes[-1][2] - shapes[-1][1][2]
        sx = sy
        gap = (width - (natural-first_bearing-last_bearing)*sx) / max(1,len(units)-1)
        if gap < -0.12*cap_height:
            sx = width/(natural-first_bearing-last_bearing)
            gap = 0
        cursor = x - first_bearing*sx
        for char, (d,bounds,advance) in zip(units, shapes):
            if d:
                result.append((char,d,sx,sy,cursor,baseline))
            cursor += advance*sx + gap
    else:
        units = line['text'].split()
        shapes = [outline(word, key) for word in units]
        natural = sum(b[2]-b[0] for _,b,_ in shapes)
        sx = sy*line.get('width_scale',1.0)
        gap = (width - natural*sx) / max(1,len(units)-1)
        minimum = 0.32*cap_height
        if gap < minimum:
            sx = (width-minimum*(len(units)-1)) / natural
            gap = minimum
        cursor = x
        for word, (d,bounds,advance) in zip(units, shapes):
            result.append((word,d,sx,sy,cursor-bounds[0]*sx,baseline))
            cursor += (bounds[2]-bounds[0])*sx + gap
    FIT_LOG[f'{slug}/{line["id"]}'] = {'mode': mode, 'width_ratio': round(sx/sy, 4), 'spacing': round(gap,3)}
    return result


def add_type(parent, line, H, slug, editable):
    group = element('g', {'id': f'{slug}-{line["id"]}', 'aria-label': line['text']})
    parent.append(group)
    key = line['font']
    ox, oy = line_offset(slug, line['id'])
    for text, d, sx, sy, tx, baseline in placements(line, H, slug):
        tx, baseline = tx+ox, baseline+oy
        if editable:
            group.append(element('text', {
                'transform': f'matrix({scale_fmt(sx)} 0 0 {scale_fmt(sy)} {fmt(tx)} {fmt(baseline)})',
                'font-family': f'"{CONFIG[key]["family"]}"',
                'font-weight': str(CONFIG[key].get('css_weight',400)),
                'font-style': CONFIG[key].get('css_style','normal'),
                'font-size': str(font(key)['head'].unitsPerEm),
                '{http://www.w3.org/XML/1998/namespace}space': 'preserve'}, text))
        else:
            group.append(element('path', {'d': d,
                'transform': f'matrix({scale_fmt(sx)} 0 0 {scale_fmt(-sy)} {fmt(tx)} {fmt(baseline)})'}))


def build_svg(layout, editable=False):
    slug = layout['id']
    prefix = layout['prefix']
    width, height = layout['viewbox'][2:]
    H = np.array(mapping(slug)['supplied_to_working_homography'])
    drop_cap = next(line for line in layout['lines'] if line['id']=='drop-cap')
    page = element('svg', {'viewBox': f'0 0 {width} {height}', 'width': str(width), 'height': str(height),
                          'role': 'img', 'aria-labelledby': f'{prefix}-title {prefix}-description'})
    page.append(element('title', {'id': f'{prefix}-title'}, layout['title']))
    page.append(element('desc', {'id': f'{prefix}-description'},
        f'A clean vector reconstruction of the British Columbia Forest Service advertisement in The Summerland Review, '
        f'{layout["publication_date"]}, printed page {layout["printed_page"]}. Custom partial display letters, fitted licensed serif '
        'substitutes and related historical British Columbia arms. Original typefaces and exact engraving are not identified. '
        'The newspaper date is a publication sighting, not a claimed design-adoption date.'))
    page.append(element('metadata', text=json.dumps({
        'status': 'reconstruction', 'source': PDF_URL+f'#page={layout["pdf_page"]}',
        'archive': 'Summerland Museum and Archives', 'publication': 'The Summerland Review',
        'publication_date': layout['publication_date'], 'printed_page': layout['printed_page'],
        'pdf_page': layout['pdf_page'], 'adoption_date': None, 'editable_text': editable,
        'physical_size': 'Not measured; viewBox is a working canvas',
        'headline': 'PofBC Forest Newspaper Display: manually constructed partial alphabet',
        'body': CONFIG['body']['description'], 'display_serif': CONFIG['display-serif']['description'],
        'drop_cap': {
            'character':drop_cap['text'], 'family':CONFIG[drop_cap['font']]['family'],
            'placement':'Separate font glyph explicitly placed within the opening paragraph layer; source footprint retained',
            'source_screenshot_box':{key:drop_cap[key] for key in ['x','baseline','width','cap_height']},
            'working_ink_box_override':drop_cap.get('working_ink_box'),
        },
        'crest': 'Related PofBC reconstruction of 1960 museum-report arms; exact 1946 engraving unverified',
        'caption': 'Editorial reading of two small lines in the archived scan; damaged letters regularized',
        'source_processing': 'Complete 300 dpi composited PDF crop, with a recorded four-corner projective registration and a smooth page-warp refinement; body words registered on the refined scan',
        'uncertainties': ['original foundry faces', 'exact engraved heraldic block', 'first publication/creation dates', 'original physical dimensions'],
    }, ensure_ascii=False)))
    if editable:
        css = ['text{font-kerning:none;font-variant-ligatures:none;font-feature-settings:"kern" 0,"liga" 0,"clig" 0;text-rendering:geometricPrecision;}']
        for setting in list(CONFIG.values()) + [{'family':'PofBC Forest Newspaper Display','file':'PofBC-Forest-Newspaper-Display.ttf'}]:
            blob = base64.b64encode((ROOT/'fonts'/setting['file']).read_bytes()).decode()
            is_otf=setting['file'].endswith('.otf')
            mime='otf' if is_otf else 'ttf'
            format_name='opentype' if is_otf else 'truetype'
            css.append(f'@font-face{{font-family:"{setting["family"]}";src:url(data:font/{mime};base64,{blob}) format("{format_name}");font-weight:{setting.get("css_weight",400)};font-style:{setting.get("css_style","normal")};}}')
        page.append(element('style', text='\n'.join(css)))
    groups = {}
    for key, label in [
        ('paper','Paper — clean white'),('border','Printed frame — regularized'),
        ('crest','Historical arms and government caption — interpreted'),('headline','Custom headline'),
        ('subhead','Display subtitle'),('opening','Opening paragraph and drop capital'),
        ('timber','Timber and consequences'),('action','Prevent forest fires'),
        ('precautions','Individual precautions'),('rangers','Forest rangers and individual care'),
        ('ornaments','Printed ornaments'),('issuer','Forest Service and department'),('address','Victoria address')]:
        if slug=='paul-bunyan' and key=='rangers':
            continue
        if slug=='hold-that-match' and key in ['subhead','precautions']:
            continue
        groups[key] = layer(page,prefix,key,label)
    groups['paper'].append(element('rect', {'width': str(width), 'height': str(height), 'fill':'#ffffff'}))
    if layout['border']=='plain-rule':
        groups['border'].append(element('rect',{'x':'15','y':'15','width':str(width-30),'height':str(height-30),'fill':'none','stroke':'#000000','stroke-width':'2.4'}))
    else:
        # Direct polygons shorten the terminal marks at four white mitre seams.
        append_hatched_frame(groups['border'], width, height, prefix=prefix)
    # Related held vector; do not promote it to a recovered exact 1946 engraving.
    cx,cy,cw,ch=layout['source_crest_box']
    left,top=point(H,cx,cy)
    right,bottom=point(H,cx+cw,cy+ch)
    source=ET.parse(ROOT/'components/related-historical-arms.svg').getroot()
    nested=element('g',{'transform':f'translate({fmt(left)} {fmt(top)}) scale({fmt((right-left)/206.75)} {fmt((bottom-top)/175.081)})'})
    for child in source:
        if child.tag.split('}')[-1] in ['title','desc','metadata']:
            continue
        copy=deepcopy(child)
        def adjust(node,motto=False):
            identifier=node.get('id','')
            motto=motto or identifier.startswith('letter')
            if not motto and node.get('stroke')=='#000000' and node.get('stroke-width'):
                node.set('stroke-width',fmt(max(0.45,float(node.get('stroke-width'))*1.4)))
            if identifier:
                node.set('id',prefix+'-arms-'+identifier)
            for sub in node:
                adjust(sub,motto)
        adjust(copy)
        nested.append(copy)
    groups['crest'].append(nested)
    headline=json.loads((SOURCE/f'{slug}-placements.json').read_text())['placements']
    tops=[point(H,p['x'],p['y'])[1] for p in headline]
    baselines=[point(H,p['x'],p['y']+p['height'])[1] for p in headline]
    # The clean sheet straightens local scan warp to one baseline/cap height.
    top=float(np.mean(tops)); baseline=float(np.mean(baselines)); sy=(baseline-top)/1000
    ox,oy=line_offset(slug,'headline'); top+=oy; baseline+=oy
    groups['headline'].set('fill-rule','evenodd')
    for i,p in enumerate(headline):
        glyph=GLYPHS['glyphs'][p['char']]
        x=point(H,p['x'],p['y']+p['height'])[0]+ox
        x2=point(H,p['x']+p['width'],p['y']+p['height'])[0]+ox
        sx=(x2-x)/glyph['width']
        if editable:
            groups['headline'].append(element('text',{'id':f'{prefix}-headline-letter-{i+1}',
                'transform':f'matrix({scale_fmt(sx)} 0 0 {scale_fmt(sy)} {fmt(x-45*sx)} {fmt(baseline)})',
                'font-family':'"PofBC Forest Newspaper Display"','font-size':'1200'},p['char']))
        else:
            groups['headline'].append(element('path',{'id':f'{prefix}-headline-letter-{i+1}','aria-label':p['char'],
                'd':glyph['path'],'transform':f'translate({fmt(x)} {fmt(top)}) scale({scale_fmt(sx)} {scale_fmt(sy)})'}))
    for line in layout['lines']:
        add_type(groups[line['group']],line,H,slug,editable)
    if layout.get('stars'):
        for x,y,r in layout['stars']:
            x,y=point(H,x,y); r*=float(H[0,0])
            points=[]
            for j in range(10):
                angle=-math.pi/2+j*math.pi/5
                radius=r*(1 if j%2==0 else .43)
                points.append(f'{fmt(x+radius*math.cos(angle))},{fmt(y+radius*math.sin(angle))}')
            groups['ornaments'].append(element('polygon',{'points':' '.join(points)}))
    if layout.get('bullet'):
        x,y,r=layout['bullet']; center=point(H,x,y); edge=point(H,x+r,y)
        groups['ornaments'].append(element('circle',{'cx':fmt(center[0]),'cy':fmt(center[1]),'r':fmt(edge[0]-center[0])}))
    x,y,r=layout['address_dot']; center=point(H,x,y); edge=point(H,x+r,y)
    groups['address'].append(element('circle',{'cx':fmt(center[0]),'cy':fmt(center[1]),'r':fmt(edge[0]-center[0])}))
    return page


def save_svg(svg,path):
    ET.indent(svg,space='  ')
    ET.ElementTree(svg).write(path,encoding='utf-8',xml_declaration=True)


def render(path):
    svg=fitz.open(stream=path.read_bytes(),filetype='svg')
    pdf=fitz.open('pdf',svg.convert_to_pdf())
    pix=pdf[0].get_pixmap(alpha=False)
    return Image.frombytes('RGB',(pix.width,pix.height),pix.samples)


def review(layout):
    slug=layout['id']; w,h=layout['viewbox'][2:]
    reference=rectified(slug)
    reference.save(APP/f'{slug}.reference.webp',quality=94)
    reference.save(ROOT/'review'/f'{slug}-rectified-source.png')
    vector=render(APP/f'{slug}.svg')
    vector.quantize(colors=128).save(ROOT/'review'/f'{slug}-preview.png',optimize=True)
    sheet=Image.new('RGB',(w*2+72,h+124),'#f4f3ed')
    draw=ImageDraw.Draw(sheet)
    label=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',25)
    small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',19)
    draw.text((24,18),'ARCHIVED NEWSPAPER · RECTIFIED',font=label,fill='#252a28')
    draw.text((w+48,18),'VECTOR RECONSTRUCTION',font=label,fill='#252a28')
    draw.text((24,54),f'The Summerland Review · {layout["publication_date"]} · p. {layout["printed_page"]}',font=small,fill='#555c56')
    draw.text((w+48,54),'Custom headline · fitted serif type · related arms',font=small,fill='#555c56')
    sheet.paste(reference.convert('RGB'),(24,98)); sheet.paste(vector,(w+48,98))
    sheet.thumbnail((1500,1600))
    sheet.quantize(colors=256).save(ROOT/'review'/f'{slug}-source-and-vector.png',optimize=True)
    a=np.asarray(reference)<128; b=np.asarray(vector.convert('L'))<128
    overlay=np.full((h,w,3),255,dtype=np.uint8)
    overlay[a]=[0,156,180]; overlay[b]=[212,54,155]; overlay[a&b]=[38,42,43]
    Image.fromarray(overlay).quantize(colors=8).save(ROOT/'review'/f'{slug}-ink-overlay.png',optimize=True)


def validate(layout):
    slug=layout['id']; path=APP/f'{slug}.svg'; tree=ET.parse(path).getroot()
    counts={tag:len(tree.findall('.//'+f'{{{SVG}}}'+tag)) for tag in ['path','rect','circle','polygon','text','image']}
    ids=[node.get('id') for node in tree.iter() if node.get('id')]
    assert counts['text']==0 and counts['image']==0
    assert len(ids)==len(set(ids))
    return {'id':slug,'viewBox':tree.get('viewBox'),'elements':counts,'unique_ids':True,
            'layers':[node.get('id') for node in tree if node.get(f'{{{INKSCAPE}}}groupmode')=='layer'],
            'svg_sha256':hashlib.sha256(path.read_bytes()).hexdigest(),
            'svg_bytes':path.stat().st_size,'status':'Outlined artwork; no embedded raster or live lettering'}


def main():
    prepare_fonts()
    reports=[]
    for slug in ['paul-bunyan','hold-that-match']:
        layout=json.loads((SOURCE/f'{slug}-layout.json').read_text())
        save_svg(build_svg(layout),APP/f'{slug}.svg')
        save_svg(build_svg(layout,editable=True),ROOT/f'{slug}-editable.svg')
        review(layout)
        reports.append(validate(layout))
        print(slug,reports[-1]['elements'],reports[-1]['svg_bytes'])
    (SOURCE/'validation.json').write_text(json.dumps(reports,indent=2)+'\n')
    (SOURCE/'line-fit.json').write_text(json.dumps(FIT_LOG,indent=2)+'\n')


if __name__=='__main__':
    main()
