"""Manually designed low-node lettering; no contour tracing or font files.

Coordinates are geometric construction controls. Optimization measures only the
placement, scale and a small set of design parameters against the scan.
"""
from pathlib import Path
import ctypes as ct
import json
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
from scipy.optimize import minimize
from svgpathtools import parse_path, Line, CubicBezier, QuadraticBezier, Arc

ROOT=Path(__file__).resolve().parent
SOURCE=ROOT.parents[1]/'references'/'logo-reference.png'

lib=ct.CDLL('libcairo.so.2')
def decl(name,restype,argtypes):
    f=getattr(lib,name);f.restype=restype;f.argtypes=argtypes;return f
ptr=ct.c_void_p; dbl=ct.c_double; integer=ct.c_int
surf=decl('cairo_image_surface_create',ptr,[integer,integer,integer])
ctx=decl('cairo_create',ptr,[ptr]);destroy=decl('cairo_destroy',None,[ptr])
sdestroy=decl('cairo_surface_destroy',None,[ptr]);flush=decl('cairo_surface_flush',None,[ptr])
data=decl('cairo_image_surface_get_data',ct.POINTER(ct.c_ubyte),[ptr])
stride=decl('cairo_image_surface_get_stride',integer,[ptr])
scale=decl('cairo_scale',None,[ptr,dbl,dbl]);translate=decl('cairo_translate',None,[ptr,dbl,dbl])
move=decl('cairo_move_to',None,[ptr,dbl,dbl]);line=decl('cairo_line_to',None,[ptr,dbl,dbl])
curve=decl('cairo_curve_to',None,[ptr,dbl,dbl,dbl,dbl,dbl,dbl]);close=decl('cairo_close_path',None,[ptr])
fill=decl('cairo_fill',None,[ptr]);save=decl('cairo_save',None,[ptr]);restore=decl('cairo_restore',None,[ptr])
fill_rule=decl('cairo_set_fill_rule',None,[ptr,integer]);rgba=decl('cairo_set_source_rgba',None,[ptr,dbl,dbl,dbl,dbl])

def parsed(d):
    paths=[]
    for sp in parse_path(d).continuous_subpaths():
        ops=[('M',[sp.start.real,sp.start.imag])]
        for seg in sp:
            if isinstance(seg,Line): ops.append(('L',[seg.end.real,seg.end.imag]))
            elif isinstance(seg,CubicBezier): ops.append(('C',[seg.control1.real,seg.control1.imag,seg.control2.real,seg.control2.imag,seg.end.real,seg.end.imag]))
            elif isinstance(seg,QuadraticBezier):
                c1=seg.start+(seg.control-seg.start)*2/3;c2=seg.end+(seg.control-seg.end)*2/3
                ops.append(('C',[c1.real,c1.imag,c2.real,c2.imag,seg.end.real,seg.end.imag]))
            else: raise TypeError(type(seg))
        if sp.isclosed():ops.append(('Z',[]))
        paths+=ops
    return paths

def render(items,box=(90,140,346,63),ss=3):
    x0,y0,w,h=box;S=surf(0,w*ss,h*ss);C=ctx(S)
    scale(C,ss,ss);translate(C,-x0,-y0);rgba(C,0,0,0,1);fill_rule(C,1)
    for item in items:
        save(C);translate(C,item.get('x',0),item.get('y',0));scale(C,item.get('sx',1),item.get('sy',1))
        for op,v in item['ops']:
            if op=='M':move(C,*v)
            elif op=='L':line(C,*v)
            elif op=='C':curve(C,*v)
            else:close(C)
        fill(C);restore(C)
    flush(S);s=stride(S)
    buf=np.ctypeslib.as_array(data(S),shape=(h*ss*s,)).reshape(h*ss,s)
    a=buf[:,:w*ss*4].reshape(h*ss,w*ss,4)[:,:,3].copy()
    destroy(C);sdestroy(S)
    return a.reshape(h,ss,w,ss).mean(axis=(1,3))/255

def s_glyph(v=None):
    # Upper and lower bowls, linked by one smooth diagonal waist.
    if v is None:v=[7.6,10.2,14.3,25.2,27.1,31.6,37.4,49.2]
    inner_top,top_terminal,waist,lower_waist,bottom_terminal,inner_bottom,height,width=v
    return f'''M47.5 {top_terminal}
    C46.5 2.6 36 -0.4 24.2 0
    C10.4 -0.5 1.8 3.9 0.9 13.4
    C0.2 21.3 7.5 23.8 23.5 {lower_waist}
    C30 {lower_waist+.7} 32 {lower_waist+1.4} 31.7 28.8
    C31.3 {inner_bottom-.4} 27.6 {inner_bottom+.3} 23.8 {inner_bottom}
    C18.7 {inner_bottom-.3} 16.6 {bottom_terminal+2.6} 16.1 {bottom_terminal}
    L0.1 {bottom_terminal}
    C.8 {height-2.7} 9.7 {height} 24 {height}
    C39 {height} {width-.1} 33.1 {width} 24.8
    C{width+.1} 17.6 42.6 15.7 26.6 {waist}
    C20 {waist-.6} 17.8 {waist-1.2} 18 10.7
    C18.1 {inner_top+.9} 20.8 {inner_top-.1} 24.7 {inner_top}
    C28.5 {inner_top-.1} 30.9 {inner_top+.9} 31.6 {top_terminal} Z'''

def y_glyph(v=None):
    if v is None:v=[16.5,25,23.5,32.5,49,32.6,44,17.7,30.7]
    a,b,c,d,e,f,g,h,i=v
    return f'''M0 0 H{a} L{b} {c} L{d} 0 H{e} L{d} {f}
    C27.4 {g-1.2} 23 {g} 10 {g}
    C6 {g} 3.8 {g-.1} .8 {g-1} L3.8 33
    C5.6 33.9 8 34.5 10.8 34.5 C14.2 34.5 17 33.3 {h} {i} Z'''

def t_glyph(v=None):
    if v is None:v=[3,18,10,18,23,44,31]
    a,b,bar0,bar1,r,h,stem=v
    return f'''M{a} 3 L{b} 0 V{bar0} H{r} V{bar1} H{b} V{stem}
    C{b} 35 {b+.3} 36 {r} 35 V{h}
    C9 {h+3} {a} {h-1} {a} 34 V{bar1} H0 V{bar0} H{a} Z'''

def e_glyph(v=None):
    if v is None:v=[49,23,16,30.3,37.5,26.5,38,25.6,8,34,14]
    w,bar,left,inside_bottom,tail_x,tail_y,h,c,top,ctr_r,ctr_b=v
    return f'''M{w} {bar} H{left}
    C{left+.7} 28.2 22 {inside_bottom} 28.2 {inside_bottom}
    C33.1 {inside_bottom} {tail_x-1} {tail_y+2} {tail_x} {tail_y} H{w}
    C46.1 34.2 37 {h} 26 {h} C10 {h} 0 30.3 0 20
    C0 7.7 10.6 0 {c} 0 C41.6 0 {w} 9.1 {w} 20 Z
    M{left} {ctr_b} H{ctr_r} C{ctr_r-.6} 10.2 31 {top} 25 {top}
    C20.6 {top} 17 {top+2.2} {left} {ctr_b} Z'''

def m_glyph(v=None):
    if v is None:v=[15,33,48,65,80,35,16,9,5]
    l,m1,m2,r,w,h,stem,inner,notch=v
    return f'''M0 0 H{l} V{notch}
    C18 1 25 -1 31 -1 C41 -1 45 1.8 {m2} 6
    C53 1 60 -1 67 -1 C77 -1 {w} 4 {w} 13 V{h} H{r} V{stem}
    C{r} 11 62 {inner} 57 {inner} C51 {inner} {m2} 12 {m2} {stem} V{h} H{m1} V{stem}
    C{m1} 11 30 {inner} 25 {inner} C19 {inner} {l} 12 {l} {stem} V{h} H0 Z'''

GLYPH_FUNCS={'s':s_glyph,'y':y_glyph,'t':t_glyph,'e':e_glyph,'m':m_glyph}
INITIAL_DESIGNS={
    's':[7.6,10.2,14.3,25.2,27.1,31.6,37.4,49.2],
    'y':[16.5,25,23.5,32.5,49,32.6,44,17.7,30.7],
    't':[3,18,10,18,23,44,31],
    'e':[49,23,16,30.3,37.5,26.5,38,25.6,8,34,14],
    'm':[15,33,48,65,80,35,16,9,5]
}
INITIAL_PLACEMENTS=[['s',94,152.4,1,1],['y',139,154,1,1],['s',182.2,152.4,1,1],['t',230,144.3,1,1],['e',254.2,152.4,1,1],['m',306,154,0.96,1],['s',382.7,152.4,1,1]]

def make_items(designs,placements):
    glyphs={k:{'d':GLYPH_FUNCS[k](v),'ops':parsed(GLYPH_FUNCS[k](v))} for k,v in designs.items()}
    return [dict(glyphs[k],glyph=k,x=x,y=y,sx=sx,sy=sy) for k,x,y,sx,sy in placements]

def source_mask():
    raw=1-np.array(Image.open(SOURCE).convert('L'))/255.
    # Estimate broad ink silhouette; only this QA copy is denoised.
    sm=ndi.gaussian_filter(raw,.65)
    yy,xx=np.indices(raw.shape)
    region=((xx>=92)&(xx<=435)&(yy>=150)&(yy<=192))|((xx>=135)&(xx<=190)&(yy>=151)&(yy<=200))|((xx>=228)&(xx<=255)&(yy>=141)&(yy<=192))
    raw=np.where(region,raw,0);sm=np.where(region,sm,0)
    mask=sm>.34
    mask=ndi.binary_fill_holes(mask) if False else mask
    # Original contains isolated scan dots and part of the symbol; region excludes them.
    return raw[140:203,90:436],mask[140:203,90:436],sm[140:203,90:436]

def score(pred,target):
    a=pred>.5;b=target
    inter=(a&b).sum();union=(a|b).sum()
    ea=a^ndi.binary_erosion(a);eb=b^ndi.binary_erosion(b)
    da=ndi.distance_transform_edt(~ea);db=ndi.distance_transform_edt(~eb)
    dist=np.concatenate([da[eb],db[ea]])
    return {'silhouette_iou':float(inter/union),'dice':float(2*inter/(a.sum()+b.sum())),
            'mean_boundary_distance_source_px':float(dist.mean()),'boundary_p95_source_px':float(np.percentile(dist,95))}

def write_iteration(name,designs,placements):
    items=make_items(designs,placements)
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 504 280"><title>BC Systems wordmark: custom outline reconstruction</title><g fill="#000" fill-rule="evenodd">'
    for i,item in enumerate(items):
        svg+=f'<path id="letter-{i}-{item["glyph"]}" transform="translate({item["x"]:.5f} {item["y"]:.5f}) scale({item["sx"]:.6f} {item["sy"]:.6f})" d="{item["d"]}"/>'
    svg+='</g></svg>'
    (ROOT/f'{name}.svg').write_text(svg)
    pred=render(items,ss=4);raw,target,sm=source_mask()
    overlay=np.ones((*pred.shape,3),float)
    # cyan=source; magenta=rebuilt; neutral/dark=agreement.
    source=np.clip(sm/.72,0,1)
    overlay[:,:,0]*=1-.76*source
    overlay[:,:,1]*=1-.76*pred
    overlay[:,:,2]*=1-.2*np.maximum(source,pred)
    Image.fromarray((overlay*255).astype('uint8')).resize((1384,252)).save(ROOT/f'{name}_overlay.png')
    Image.fromarray(((1-pred)*255).astype('uint8')).resize((1384,252)).save(ROOT/f'{name}_preview.png')
    met=score(pred,target)
    (ROOT/f'{name}.json').write_text(json.dumps({'designs':designs,'placements':placements,'metrics':met,'paths':items},indent=2))
    print(name,json.dumps(met),flush=True)
    return met

def fit_placements(designs,placements):
    raw,target,sm=source_mask();target_float=ndi.gaussian_filter(target.astype(float),.35)
    start=np.array([p[1:] for p in placements]);x0=start.flatten()
    bounds=[]
    for p in start:bounds.extend([(p[0]-1.8,p[0]+1.8),(p[1]-1.4,p[1]+1.4),(p[2]*.95,p[2]*1.05),(p[3]*.94,p[3]*1.06)])
    def obj(v):
        coords=v.reshape(-1,4)
        pl=[[placements[i][0],*coords[i]] for i in range(7)]
        pred=render(make_items(designs,pl),ss=2)
        return float(np.mean((pred-target_float)**2))
    out=minimize(obj,x0,method='Powell',bounds=bounds,options={'maxiter':6,'ftol':1e-5,'xtol':.015})
    return [[placements[i][0],*out.x.reshape(-1,4)[i]] for i in range(7)]

def fit_design(designs,placements,glyph):
    raw,target,sm=source_mask();target_float=ndi.gaussian_filter(target.astype(float),.35)
    v=np.array(designs[glyph],float)
    # Limit changes to deliberate design controls, never sample the source contour.
    ranges={'s':[1.3,1.3,1.4,1.1,1.2,1.2,1.0,1.5],
            'y':[1.4,1.8,1.8,1.5,1.2,1.6,1.3,1.2,1.7],
            't':[.8,1,1,1,1.2,1.5,2],
            'e':[1,1.8,1.7,1.5,2,1.6,1,1.6,1.4,1.4,1.3],
            'm':[1.2,1.4,1.4,1.4,1.2,1,1.5,1.4,1.2]}[glyph]
    bounds=[(x-r,x+r) for x,r in zip(v,ranges)]
    cached={k:dict(d=GLYPH_FUNCS[k](z),ops=parsed(GLYPH_FUNCS[k](z))) for k,z in designs.items()}
    def obj(z):
        d=GLYPH_FUNCS[glyph](z);cached[glyph]={'d':d,'ops':parsed(d)}
        it=[dict(cached[k],glyph=k,x=x,y=y,sx=sx,sy=sy) for k,x,y,sx,sy in placements]
        pred=render(it,ss=3)
        return float(np.mean((pred-target_float)**2))
    out=minimize(obj,v,method='Powell',bounds=bounds,options={'maxiter':7,'ftol':1e-6,'xtol':.01})
    designs[glyph]=out.x.tolist()
    return designs

if __name__=='__main__':
    import sys,copy
    stage=sys.argv[1] if len(sys.argv)>1 else 'initial'
    if stage=='initial':write_iteration('01_constructed',INITIAL_DESIGNS,INITIAL_PLACEMENTS)
    elif stage=='fit':
        designs=copy.deepcopy(INITIAL_DESIGNS);placements=copy.deepcopy(INITIAL_PLACEMENTS)
        placements=fit_placements(designs,placements);write_iteration('02_spacing',designs,placements)
        for g in ['s','y','e','m','t']:
            designs=fit_design(designs,placements,g);print('fit design',g,flush=True)
        write_iteration('03_curves',designs,placements)
        placements=fit_placements(designs,placements);write_iteration('04_refined',designs,placements)
    elif stage=='polish':
        prev=json.loads((ROOT/'04_refined.json').read_text());designs=prev['designs'];placements=prev['placements']
        designs['s'][3]-=.25
        designs['s'][5]+=.2
        # A single s master at a single size and common baseline, repeated three times.
        indices=[0,2,6];group=np.array([placements[i][1:] for i in indices])
        v0=np.r_[group[:,0],group[:,1:].mean(axis=0)]
        raw,target,sm=source_mask();tf=ndi.gaussian_filter(target.astype(float),.35)
        def group_pl(v):
            p=copy.deepcopy(placements)
            for j,i in enumerate(indices):p[i]=['s',v[j],v[3],v[4],v[5]]
            return p
        def cost(v):return np.mean((render(make_items(designs,group_pl(v)),ss=4)-tf)**2)
        ranges=[.8,.8,.8,.5,.012,.008]
        out=minimize(cost,v0,method='Powell',bounds=[(a-b,a+b) for a,b in zip(v0,ranges)],options={'maxiter':5,'xtol':.003,'ftol':1e-6})
        placements=group_pl(out.x)
        write_iteration('05_polished',designs,placements)
