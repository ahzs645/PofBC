"""Rebuild the Rule of the Road notices from type, measured layout and vector components.

No image-to-vector conversion is performed. The source images are review references only.
Run: python source/build_notices.py (within the delivered package).
"""
from pathlib import Path
from collections import defaultdict
from functools import lru_cache
import argparse, base64, copy, hashlib, io, json, re, statistics
import xml.etree.ElementTree as ET
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
import fitz

SVG='http://www.w3.org/2000/svg'
INK='http://www.inkscape.org/namespaces/inkscape'
ET.register_namespace('',SVG)
ET.register_namespace('inkscape','http://www.inkscape.org/namespaces/inkscape')

FONT_FILES={
 'century':'C059-Roman.otf',
 'century-bold':'C059-Bold.otf',
 'bookman-demi':'URWBookman-Demi.otf',
 'bookman-light':'URWBookman-Light.otf',
 'old-standard':'OldStandard-Regular.ttf',
 'old-standard-bold':'OldStandard-Bold.ttf',
 'archivo-black':'ArchivoBlack-Regular.ttf',
 'barlow-black':'BarlowCondensed-Black.ttf',
 # Variable sources are kept unchanged; the build takes the named static instance.
 'franklin-black':('LibreFranklin-VF.ttf',{'wght':900}),
 'besley-black':('Besley-VF.ttf',{'wght':900}),
 'besley-extrabold':('Besley-VF.ttf',{'wght':800}),
 'caslon-bold':('LibreCaslonText-VF.ttf',{'wght':700}),
 'pt-serif-bold':'PTSerif-Bold.ttf',
}
FONT_FAMILIES={
 'century':('C059','normal'), 'century-bold':('C059','bold'),
 'bookman-demi':('URW Bookman','600'), 'bookman-light':('URW Bookman','300'),
 'old-standard':('Old Standard TT','normal'), 'old-standard-bold':('Old Standard TT','bold'),
 'archivo-black':('Archivo Black','normal'), 'barlow-black':('Barlow Condensed','900'),
 'franklin-black':('Libre Franklin','900'), 'besley-black':('Besley','900'), 'besley-extrabold':('Besley','800'),
 'caslon-bold':('Libre Caslon Text','bold'), 'pt-serif-bold':('PT Serif','bold'),
}
# Word placement keeps each face's letter proportions consistent across a line. A line may take one
# set width (like an expanded or condensed cut) from its words' median; each word's measured width is
# then met by letter spacing, and only what spacing cannot absorb by a small per-word residual.
LINE_WIDTH_LIMITS=(0.90,1.10) # one horizontal scale per line
TRACK_LIMITS=(-0.03,0.30)     # letter spacing per gap, in ems
WORD_WIDTH_LIMITS=(0.97,1.03) # per-word residual on top of the line's set width
FONT_DIR=Path(__file__).resolve().parents[1]/'fonts'
GROUP_ORDER=['coat-of-arms','department-heading','main-title','body-copy','traffic-instructions','imprint']

def el(tag,attrs=None,text=None):
    e=ET.Element(f'{{{SVG}}}{tag}',attrs or {})
    if text is not None:e.text=text
    return e

@lru_cache(maxsize=24)
def font(key):
    spec=FONT_FILES[key]
    name,axes=spec if isinstance(spec,tuple) else (spec,None)
    f=TTFont(str(FONT_DIR/name))
    if axes:f=instantiateVariableFont(f,axes)
    return f

@lru_cache(maxsize=24)
def font_bytes(key):
    spec=FONT_FILES[key]
    if not isinstance(spec,tuple):return (FONT_DIR/spec).read_bytes()
    out=io.BytesIO();font(key).save(out);return out.getvalue()

@lru_cache(maxsize=2048)
def word_outline(key,text,track=0.0):
    f=font(key); gs=f.getGlyphSet(); cmap=f.getBestCmap(); pen=SVGPathPen(gs); bp=BoundsPen(gs)
    advance=0; kern={}
    if 'kern' in f:
        for st in f['kern'].kernTables:
            if st.version==0:kern.update(st.kernTable)
    prev=None
    for ch in text:
        gn=cmap.get(ord(ch))
        if gn is None:raise ValueError(f'Missing glyph {ch!r} in {key}')
        if prev:advance+=kern.get((prev,gn),0)+track
        gs[gn].draw(TransformPen(pen,(1,0,0,1,advance,0)))
        gs[gn].draw(TransformPen(bp,(1,0,0,1,advance,0)))
        advance+=f['hmtx'].metrics[gn][0];prev=gn
    return pen.getCommands(),bp.bounds,f['head'].unitsPerEm

def word_box(word):
    return word.get('normalized_box') or word.get('box') or word.get('ink_box')

def set_line(line):
    """Place a line's words at one size on one baseline, each in its face's own proportions."""
    key=line['font']
    words=line.get('words') or [{'text':line['text'],'box':line['box']}]
    natural=[word_outline(key,w['text'])[1] for w in words]
    upem=font(key)['head'].unitsPerEm
    scale=statistics.median((word_box(w)[3]-word_box(w)[1])/(b[3]-b[1]) for w,b in zip(words,natural))
    # Centre each word's ink on its measured box, so a size error splits evenly above and below.
    baseline=statistics.median((word_box(w)[1]+word_box(w)[3])/2+scale*(b[1]+b[3])/2 for w,b in zip(words,natural))
    ratios=[(word_box(w)[2]-word_box(w)[0])/(scale*(b[2]-b[0])) for w,b in zip(words,natural)]
    line_hx=min(max(statistics.median(ratios),LINE_WIDTH_LIMITS[0]),LINE_WIDTH_LIMITS[1])
    placed=[]
    for w,(xmin,ymin,xmax,ymax) in zip(words,natural):
        x0,_,x1,_=word_box(w); target=x1-x0; gaps=len(w['text'])-1
        track=0.0
        if gaps:
            track=(target/(scale*line_hx)-(xmax-xmin))/gaps
            track=min(max(track,TRACK_LIMITS[0]*upem),TRACK_LIMITS[1]*upem)
        d,(xmin,_,xmax,_),_=word_outline(key,w['text'],round(track,3))
        hx=line_hx*min(max(target/(scale*line_hx*(xmax-xmin)),WORD_WIDTH_LIMITS[0]),WORD_WIDTH_LIMITS[1])
        width=scale*hx*(xmax-xmin)
        tx=x0+(target-width)/2-scale*hx*xmin
        placed.append({'text':w['text'],'d':d,'track':round(track,3),'line_hx':line_hx,'sx':scale*hx,'sy':scale,'tx':tx,'ty':baseline,'upem':upem})
    return placed

def inject_component(parent,path,transform=None,prefix='component'):
    root=ET.parse(path).getroot()
    g=el('g',{'transform':transform} if transform else {})
    for child in root:
        if child.tag.rsplit('}',1)[-1] not in ['title','desc','metadata']:
            g.append(copy.deepcopy(child))
    # Components can contain common IDs; namespace every internal identifier.
    ids={e.get('id'):prefix+'-'+e.get('id') for e in g.iter() if e.get('id')}
    for e in g.iter():
        if e.get('id'):e.set('id',ids[e.get('id')])
        for key,value in list(e.attrib.items()):
            if key=='id':continue
            for old,new in ids.items():
                value=value.replace('url(#'+old+')','url(#'+new+')')
                if key.rsplit('}',1)[-1]=='href' and value=='#'+old:value='#'+new
            e.set(key,value)
    parent.append(g)

def build(package,year,layout,editable=False):
    width=layout['width'];height=layout['height']
    svg=el('svg',{'width':str(width),'height':str(height),'viewBox':f'0 0 {width} {height}',
      'version':'1.1','role':'img','aria-labelledby':'notice-title notice-desc'})
    svg.append(el('title',{'id':'notice-title'},f'Rule of the Road — Department of Public Works — {year} reconstruction'))
    desc=('Constructed vector reconstruction from the supplied notice. Main headlines are custom Bezier letterforms; '
      'body copy is re-typeset with documented substitute typefaces and measured word placement. '
      'Coat of arms reuses the manually reconstructed 1960 Museum version held in PofBC; '
      'this is not the exact engraving printed in 1920 or 1921. No source bitmap, paper texture or raster tracing is present. '
      + ('Body words remain editable text; install the bundled fonts for desktop editing.' if editable else 'All visible lettering is outlined and needs no installed fonts.'))
    svg.append(el('desc',{'id':'notice-desc'},desc))
    metadata={'year':year,'reconstruction':True,'original_typeface_confirmed':False,
      'source_notice': 'B2-11_rule-of-road_1920.jpg' if year=='1920' else 'B2-11_rule-of-road-1921.png',
      'printed_date':'1920-06-10' if year=='1920' else '1921-12-01',
      'effective_date':'1920-07-15' if year=='1920' else '1922-01-01T06:00:00',
      'arms_source':'PofBC/artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg',
      'arms_source_commit':'bbc92b8e64bb67c206508a672323a0a666b869ea',
      'font_substitutes':sorted(set(x['font'] for x in layout['lines'])),
      'source_deskew':{'slope':0.021,'pivot_x':521} if year=='1921' else None}
    svg.append(el('metadata',text=json.dumps(metadata,ensure_ascii=False)))
    if editable:
        rules=[]
        for key in sorted(set(x['font'] for x in layout['lines'])):
            spec=FONT_FILES[key];name=spec[0] if isinstance(spec,tuple) else spec
            mime='font/otf' if name.endswith('.otf') else 'font/ttf'
            weight=FONT_FAMILIES[key][1]
            rules.append(f'@font-face{{font-family:"RR-{key}";font-weight:{weight};src:url(data:{mime};base64,{base64.b64encode(font_bytes(key)).decode()})}}')
        svg.append(el('style',text='\n'.join(rules)))
    svg.append(el('rect',{'id':'paper','x':'0','y':'0','width':str(width),'height':str(height),'fill':'#fff'}))
    groups={}
    for gid in GROUP_ORDER:
        g=el('g',{'id':gid,'fill':'#000'});svg.append(g);groups[gid]=g
    x,y,w,h=(569,16,351,257) if year=='1920' else (411,17,230,172)
    inject_component(groups['coat-of-arms'],package/'components/coat-of-arms-reused.svg',
      f'translate({x} {y}) scale({w/206.75:.8f} {h/175.081:.8f})','arms')
    title_path=package/'components'/f'headline-{year}.svg'
    inject_component(groups['main-title'],title_path,prefix=f'title-{year}')
    for line in layout['lines']:
        lg=el('g',{'id':line['id'],'aria-label':line['text'],'data-font-substitute':line['font']})
        groups[line['group']].append(lg)
        for wi,w in enumerate(set_line(line)):
            text=w['text'];sx,sy,tx,ty=w['sx'],w['sy'],w['tx'],w['ty']
            attrs={'id':f'{line["id"]}-word-{wi+1}','data-word':text}
            if editable:
                fam,weight=FONT_FAMILIES[line['font']]
                attrs.update({'x':'0','y':'0','font-size':str(w['upem']),'font-family':f'"RR-{line["font"]}", "{fam}"',
                  'font-weight':weight,'transform':f'matrix({sx:.8f} 0 0 {sy:.8f} {tx:.5f} {ty:.5f})',
                  'font-kerning':'normal','style':'font-variant-ligatures:none;font-synthesis:none'})
                if w['track']:attrs['letter-spacing']=f'{w["track"]:g}'
                lg.append(el('text',attrs,text))
            else:
                attrs.update({'d':w['d'],'transform':f'matrix({sx:.8f} 0 0 {-sy:.8f} {tx:.5f} {ty:.5f})'})
                lg.append(el('path',attrs))
    if year=='1920':
        for yy in [860,960]:
            groups['traffic-instructions'].append(el('rect',{'x':'735','y':str(yy),'width':'601','height':'7','fill':'#000'}))
    # Inkscape layer names remain semantic without relying on namespaced attributes.
    for gid,g in groups.items():
        g.set('{http://www.inkscape.org/namespaces/inkscape}groupmode','layer')
        g.set('{http://www.inkscape.org/namespaces/inkscape}label',gid.replace('-',' ').title())
    return ET.tostring(svg,encoding='unicode',xml_declaration=True).replace('fill="#111"','fill="#000"').replace('fill="#111111"','fill="#000"')

def render(svg,png,pdf=None,width=None):
    doc=fitz.open(stream=svg.encode(),filetype='svg')
    w=width or float(ET.fromstring(svg).get('width'))
    page=doc[0];m=fitz.Matrix(w/page.rect.width,w/page.rect.width)
    page.get_pixmap(matrix=m,alpha=False).save(png)
    if pdf:
        native=fitz.open('pdf',doc.convert_to_pdf())
        out=fitz.open()
        # A documented working width, not an assertion of the original sheet dimensions.
        pdfw=210/25.4*72
        p=out.new_page(width=pdfw,height=pdfw*native[0].rect.height/native[0].rect.width)
        p.show_pdf_page(p.rect,native,0)
        out.set_metadata({'title':ET.fromstring(svg).find(f'{{{SVG}}}title').text,
          'author':'PofBC reconstruction project','subject':'Vector reconstruction; substitute type; reused historical arms'})
        out.save(pdf,garbage=4,deflate=True)

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--package',type=Path,default=Path(__file__).resolve().parents[1]);args=parser.parse_args()
    package=args.package
    global FONT_DIR;FONT_DIR=package/'fonts'
    layout_path=package/'source/layout-words.json'
    if not layout_path.exists():layout_path=package/'source/layout-lines.json'
    layouts=json.loads(layout_path.read_text())
    for folder in ['svg','pdf','png']:(package/folder).mkdir(parents=True,exist_ok=True)
    summary={}
    for year,layout in layouts.items():
        if year not in ['1920','1921']:continue
        for editable in [False,True]:
            svg=build(package,year,layout,editable)
            stem=f'rule-of-road-{year}'+('-editable-text' if editable else '')
            path=package/'svg'/f'{stem}.svg';path.write_text(svg)
            if not editable:
                render(svg,package/'png'/f'{stem}.png',package/'pdf'/f'{stem}.pdf')
                root=ET.fromstring(svg)
                summary[year]={'sha256':hashlib.sha256(svg.encode()).hexdigest(),
                  'paths':len(root.findall(f'.//{{{SVG}}}path')),'images':len(root.findall(f'.//{{{SVG}}}image')),
                  'text_objects':len(root.findall(f'.//{{{SVG}}}text')),'word_count':sum(len(x.get('words') or [1]) for x in layout['lines']),
                  'viewBox':root.get('viewBox')}
    combined=fitz.open()
    for year in ['1920','1921']:
        with fitz.open(package/'pdf'/f'rule-of-road-{year}.pdf') as part:combined.insert_pdf(part)
    combined.set_metadata({'title':'Rule of the Road - 1920 and 1921 vector reconstructions','author':'PofBC reconstruction project',
        'subject':'Two scalable vector notices. Working page width 210 mm; original physical dimensions unconfirmed.'})
    combined.save(package/'Rule_of_the_Road_Notices.pdf',garbage=4,deflate=True)
    (package/'source/build-verification.json').write_text(json.dumps(summary,indent=2))
    print(json.dumps(summary,indent=2))

if __name__=='__main__':main()
