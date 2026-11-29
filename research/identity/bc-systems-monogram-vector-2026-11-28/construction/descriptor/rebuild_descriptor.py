#!/usr/bin/env python3
"""Manual monoline glyph construction; parameter fits refine geometry, never trace contours.
Run with /usr/bin/python3 (pycairo/scipy present). All dimensions are source pixels.
"""
import json, math, os, subprocess, copy
from pathlib import Path
import cairo
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.optimize import minimize
from scipy.ndimage import gaussian_filter, distance_transform_edt, binary_erosion

DIR=Path(__file__).resolve().parent
SOURCE=DIR.parents[1]/'references'/'corporate-name-reference.png'
TEXT='BRITISH COLUMBIA SYSTEMS CORPORATION'
LETTERS=TEXT.replace(' ','')
BOUNDS=[(53,76),(84,106),(115,118),(124,147),(155,157),(166,188),(196,220),(244,267),(274,300),(308,326),(333,358),(367,398),(407,429),(438,440),(447,473),(495,518),(525,550),(556,579),(585,608),(615,636),(643,674),(682,704),(728,751),(758,784),(791,814),(821,843),(849,875),(882,904),(911,937),(940,963),(970,973),(982,1007),(1015,1040)]
UNIQUE=list(dict.fromkeys(LETTERS))
TARGET=(255-np.array(Image.open(SOURCE).convert('L')))/255.

def glyph(c, shape):
    # Centerlines of hand-designed extended square sans letters. No raster paths.
    rx,ry,mid,smid,across,rtop=shape
    k=.5522847498
    # Rounded rectangle from top midpoint/edge, explicitly quadratic-free cubics.
    def roundrect():
        return [('M',rx,0),('L',1-rx,0),('C',1-rx+k*rx,0,1,ry-k*ry,1,ry),('L',1,1-ry),('C',1,1-ry+k*ry,1-rx+k*rx,1,1-rx,1),('L',rx,1),('C',rx-k*rx,1,0,1-ry+k*ry,0,1-ry),('L',0,ry),('C',0,ry-k*ry,rx-k*rx,0,rx,0),('Z',)]
    if c=='O':return roundrect()
    if c=='C':return [('M',1,.23),('L',1,ry),('C',1,ry-k*ry,1-rx+k*rx,0,1-rx,0),('L',rx,0),('C',rx-k*rx,0,0,ry-k*ry,0,ry),('L',0,1-ry),('C',0,1-ry+k*ry,rx-k*rx,1,rx,1),('L',1-rx,1),('C',1-rx+k*rx,1,1,1-ry+k*ry,1,1-ry),('L',1,.77)]
    if c=='U':return [('M',0,0),('L',0,1-ry),('C',0,1-ry+k*ry,rx-k*rx,1,rx,1),('L',1-rx,1),('C',1-rx+k*rx,1,1,1-ry+k*ry,1,1-ry),('L',1,0)]
    if c=='S':
        r=.17
        return [('M',1,.22),('L',1,ry),('C',1,ry*(1-k),1-rx*(1-k),0,1-rx,0),('L',rx,0),('C',rx*(1-k),0,0,ry*(1-k),0,ry),('L',0,smid-r),('C',0,smid-r*(1-k),rx*(1-k),smid,rx,smid),('L',1-rx,smid),('C',1-rx*(1-k),smid,1,smid+r*(1-k),1,smid+r),('L',1,1-ry),('C',1,1-ry*(1-k),1-rx*(1-k),1,1-rx,1),('L',rx,1),('C',rx*(1-k),1,0,1-ry*(1-k),0,1-ry),('L',0,.78)]
    if c in ('B','P','R'):
        bowl=[('M',0,1),('L',0,0),('L',1-rx,0),('C',1-rx*(1-k),0,1,ry*(1-k),1,ry),('L',1,mid-ry),('C',1,mid-ry*(1-k),1-rx*(1-k),mid,1-rx,mid),('L',0,mid)]
        if c=='P':return bowl
        if c=='R':return bowl+[('M',1-rx,mid),('C',1-rx*(1-k),mid,1,mid+rtop*(1-k),1,mid+rtop),('L',1,1)]
        return bowl+[('M',1-rx,mid),('C',1-rx*(1-k),mid,1,mid+ry*(1-k),1,mid+ry),('L',1,1-ry),('C',1,1-ry*(1-k),1-rx*(1-k),1,1-rx,1),('L',0,1)]
    if c=='I':return [('M',0,0),('L',0,1)]
    if c=='T':return [('M',0,0),('L',1,0),('M',.5,0),('L',.5,1)]
    if c=='H':return [('M',0,0),('L',0,1),('M',1,0),('L',1,1),('M',0,.5),('L',1,.5)]
    if c=='L':return [('M',0,0),('L',0,1),('L',1,1)]
    if c=='E':return [('M',1,0),('L',0,0),('L',0,1),('L',1,1),('M',0,.5),('L',.92,.5)]
    if c=='M':return [('M',0,1),('L',0,0),('L',.055,0),('L',.5,1),('L',.945,0),('L',1,0),('L',1,1)]
    if c=='A':return [('M',0,1),('L',.5,0),('L',1,1),('M',.5*across,1-across),('L',1-.5*across,1-across)]
    if c=='Y':return [('M',0,0),('L',.5,.54),('L',1,0),('M',.5,.54),('L',.5,1)]
    if c=='N':return [('M',0,1),('L',0,0),('L',1,1),('L',1,0)]
    raise KeyError(c)

def render_path(ctx,cmds,x,y,w,h):
    for a in cmds:
        if a[0]=='M':ctx.move_to(x+a[1]*w,y+a[2]*h)
        elif a[0]=='L':ctx.line_to(x+a[1]*w,y+a[2]*h)
        elif a[0]=='C':ctx.curve_to(*[v for i in range(1,7,2) for v in (x+a[i]*w,y+a[i+1]*h)])
        elif a[0]=='Z':ctx.close_path()

def initial():
    sw=2.25
    widths={c:float(np.median([b-a+1-sw for a,b,d in zip([v[0] for v in BOUNDS],[v[1] for v in BOUNDS],LETTERS) if d==c])) for c in UNIQUE}
    widths['I']=0
    return dict(stroke=sw,y=108.45,height=21.45,slope=.00105,widths=widths,x=[a+sw/2 for a,b in BOUNDS],shape=[.19,.19,.50,.49,.39,.18])

def char_render(c,x,y,w,h,sw,shape,box,scale=6):
    left,top,right,bottom=box
    W,H=right-left,bottom-top
    surf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W*scale,H*scale)
    ctx=cairo.Context(surf);ctx.scale(scale,scale);ctx.set_source_rgb(1,1,1);ctx.paint();ctx.set_source_rgb(0,0,0)
    ctx.set_line_width(sw);ctx.set_line_cap(cairo.LINE_CAP_BUTT if c=='A' else cairo.LINE_CAP_SQUARE);ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    render_path(ctx,glyph(c,shape),x-left,y-top,w,h);ctx.stroke()
    a=np.ndarray((H*scale,W*scale,4),dtype=np.uint8,buffer=surf.get_data())[:,:,0]
    # Supersampling integrates subpixel coverage; no filtering of shapes.
    return 1-np.asarray(Image.fromarray(a).resize((W,H),Image.Resampling.BOX))/255.

def full_render(p,scale=6,aligned=True):
    out=np.zeros((192,1124))
    for i,c in enumerate(LETTERS):
        a,b=BOUNDS[i];box=(a-4,102,b+5,138)
        x=p['x'][i];y=p['y']+p['slope']*(x-53) if aligned else p['y']
        r=char_render(c,x,y,p['widths'][c],p['height'],p['stroke'],p.get('shape_by_glyph',{}).get(c,p['shape']),box,scale)
        out[box[1]:box[3],box[0]:box[2]]=np.maximum(out[box[1]:box[3],box[0]:box[2]],r)
    return out

def loss(p):
    z=full_render(p,4); t=TARGET
    return float(np.mean((gaussian_filter(z[102:138,48:1047],.3)-gaussian_filter(t[102:138,48:1047],.3))**2))

def metrics(p):
    z=full_render(p);a=z>.5;b=TARGET>.5;b[:100]=False;b[140:]=False
    inter=(a&b).sum();union=(a|b).sum();edgea=a&~binary_erosion(a);edgeb=b&~binary_erosion(b)
    d1=distance_transform_edt(~edgeb)[edgea];d2=distance_transform_edt(~edgea)[edgeb]
    return dict(iou=float(inter/union),dice=float(2*inter/(a.sum()+b.sum())),mean_symmetric_boundary_distance_px=float((d1.sum()+d2.sum())/(len(d1)+len(d2))),grayscale_rmse=float(np.sqrt(np.mean((z[102:138,48:1047]-TARGET[102:138,48:1047])**2))),source_resolution=[1124,192],reference_threshold=128,fit_kind='Manual glyph skeletons + constrained geometric parameter fitting; no contour tracing')

def svg(p,aligned=True,tight=False):
    def pathstr(c,x,y,w,h):
        vals=[]
        for a in glyph(c,p.get('shape_by_glyph',{}).get(c,p['shape'])):
            cmd=a[0]
            if cmd=='Z':vals.append('Z');continue
            q=[]
            for j in range(1,len(a),2):q.extend([x+w*a[j],y+h*a[j+1]])
            vals.append(cmd+' '+ ' '.join(f'{qv:.5f}' for qv in q))
        return ' '.join(vals)
    vb='0 0 1124 192'
    if tight:vb=f"{min(p['x'])-p['stroke']/2:.5f} {p['y']-p['stroke']/2:.5f} {p['x'][-1]+p['widths']['N']+p['stroke']/2-(min(p['x'])-p['stroke']/2):.5f} {p['height']+p['stroke']:.5f}"
    s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">','<title>British Columbia Systems Corporation — rebuilt corporate name</title>','<desc>Hand-constructed monoline geometric lettering based on the supplied scan. Filled outlines in the production file require no fonts. This construction file retains centerlines for editing.</desc>','<g fill="none" stroke="#000000" stroke-width="'+str(p['stroke'])+'" stroke-linecap="square" stroke-linejoin="round">']
    for i,c in enumerate(LETTERS):
        x=p['x'][i];y=p['y']+(p['slope']*(x-53) if aligned else 0)
        s.append(f'<path id="glyph-{i+1}-{c}" stroke-linecap="{'butt' if c=='A' else 'square'}" d="{pathstr(c,x,y,p["widths"][c],p["height"])}"/>')
    s+=['</g>','</svg>'];return '\n'.join(s)

def overlay(p,name):
    z=full_render(p,8);ref=TARGET
    # Cyan reference; magenta reconstruction, shared regions dark charcoal.
    # Multiplicative blend preserves thin antialias edge information.
    rgb=np.ones((*z.shape,3),float)
    rgb[:,:,0]*=1-.80*ref
    rgb[:,:,1]*=(1-.76*z)
    rgb[:,:,2]*=(1-.18*np.maximum(ref,z))
    both=np.minimum(ref,z)
    rgb=rgb*(1-both[:,:,None])+.15*both[:,:,None]
    im=Image.fromarray((rgb*255).astype('uint8')).crop((44,100,1048,139)).resize((3012,117),Image.Resampling.NEAREST)
    im.save(DIR/name)

def save_stage(p,n,title):
    (DIR/f'iteration-{n:02d}.json').write_text(json.dumps({'stage':title,'parameters':p,'metrics':metrics(p)},indent=2))
    overlay(p,f'overlay-{n:02d}.png')
    (DIR/f'iteration-{n:02d}-construction.svg').write_text(svg(p))
    print(title,metrics(p),flush=True)

if __name__=='__main__':
    p=initial();save_stage(p,1,'Initial hand-built geometric lettering')
    # Shared cap height, weight, baseline, scan skew and unique-character widths.
    chars=[c for c in UNIQUE if c!='I']
    def unpack(v,base):
        q=copy.deepcopy(base);q['stroke'],q['y'],q['height'],q['slope']=v[:4];q['widths'].update(dict(zip(chars,v[4:4+len(chars)])));q['shape']=list(v[4+len(chars):]);return q
    v=[p['stroke'],p['y'],p['height'],p['slope']]+[p['widths'][c] for c in chars]+p['shape']
    bounds=[(1.6,2.9),(107.5,109.5),(20.5,22.8),(-.001,.003)]+[(p['widths'][c]-1.4,p['widths'][c]+1.4) for c in chars]+[(.10,.30),(.10,.30),(.43,.57),(.42,.57),(.29,.49),(.10,.27)]
    r=minimize(lambda v:loss(unpack(v,p)),v,method='Powell',bounds=bounds,options={'maxiter':9,'xtol':.003,'ftol':.0002})
    p=unpack(r.x,p);save_stage(p,2,'Shared glyph proportions, cap height, stroke and rounded bowls refined')
    # Fit optical spacing only; repeated letters retain one shared glyph design.
    for i,c in enumerate(LETTERS):
        a,b=BOUNDS[i];box=(a-4,102,b+5,138);t=TARGET[102:138,a-4:b+5]
        def f(v):
            x=float(v[0]);y=p['y']+p['slope']*(x-53)
            z=char_render(c,x,y,p['widths'][c],p['height'],p['stroke'],p['shape'],box,6)
            return np.mean((gaussian_filter(z,.3)-gaussian_filter(t,.3))**2)
        r=minimize(f,[p['x'][i]],method='Powell',bounds=[(p['x'][i]-1.8,p['x'][i]+1.8)],options={'maxiter':3,'xtol':.003})
        p['x'][i]=float(r.x[0])
    save_stage(p,3,'Individual letter placement refined with identical repeated glyphs')
    # Final shared geometry pass after kerning changes.
    v=[p['stroke'],p['y'],p['height'],p['slope']]+[p['widths'][c] for c in chars]+p['shape']
    r=minimize(lambda v:loss(unpack(v,p)),v,method='Powell',bounds=bounds,options={'maxiter':6,'xtol':.002,'ftol':.0001})
    p=unpack(r.x,p);save_stage(p,4,'Final shared geometry and alignment refinement')
    (DIR/'descriptor-parameters.json').write_text(json.dumps(p,indent=2))
    (DIR/'descriptor-source-coordinates-construction.svg').write_text(svg(p,True,False))
    (DIR/'descriptor-tight-construction.svg').write_text(svg(p,False,True))
    z=full_render(p,8);Image.fromarray((255*(1-z)).astype('uint8')).save(DIR/'descriptor-source-coordinates-preview.png')
    overlay(p,'descriptor-overlay.png')
    (DIR/'descriptor-metrics.json').write_text(json.dumps(metrics(p),indent=2))
