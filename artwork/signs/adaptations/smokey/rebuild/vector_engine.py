"""Source-guided ink paths and measurements for a layered SVG reconstruction.

Dense organic pen texture is vector-fitted; primary engineered details are authored
as separate SVG geometry. This helper does not claim those contours are hand drawn.
"""
from __future__ import annotations
import ctypes as C
from ctypes.util import find_library
from pathlib import Path
import json, subprocess, xml.etree.ElementTree as ET
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

ROOT=Path(__file__).resolve().parent.parent
SOURCE=ROOT/'reference/reference.webp'
(ROOT/'build').mkdir(exist_ok=True)
W,H=683,1076
NS='http://www.w3.org/2000/svg'
INK='http://www.inkscape.org/namespaces/inkscape'
ET.register_namespace('',NS)
ET.register_namespace('inkscape',INK)

class Point(C.Structure):
    _fields_=[('x',C.c_double),('y',C.c_double)]
class Curve(C.Structure):
    _fields_=[('n',C.c_int),('tag',C.POINTER(C.c_int)),('c',C.POINTER(Point*3))]
class PotPath(C.Structure): pass
PotPath._fields_=[('area',C.c_int),('sign',C.c_int),('curve',Curve),
                 ('next',C.POINTER(PotPath)),('childlist',C.POINTER(PotPath)),
                 ('sibling',C.POINTER(PotPath)),('priv',C.c_void_p)]
class Bitmap(C.Structure):
    _fields_=[('w',C.c_int),('h',C.c_int),('dy',C.c_int),('map',C.POINTER(C.c_ulong))]
class Progress(C.Structure):
    _fields_=[('callback',C.c_void_p),('data',C.c_void_p),('min',C.c_double),('max',C.c_double),('epsilon',C.c_double)]
class Param(C.Structure):
    _fields_=[('turdsize',C.c_int),('turnpolicy',C.c_int),('alphamax',C.c_double),('opticurve',C.c_int),('opttolerance',C.c_double),('progress',Progress)]
class State(C.Structure):
    _fields_=[('status',C.c_int),('plist',C.POINTER(PotPath)),('priv',C.c_void_p)]

lib=C.CDLL(find_library('potrace'))
lib.potrace_param_default.restype=C.POINTER(Param)
lib.potrace_trace.argtypes=[C.POINTER(Param),C.POINTER(Bitmap)]
lib.potrace_trace.restype=C.POINTER(State)
lib.potrace_state_free.argtypes=[C.POINTER(State)]
lib.potrace_param_free.argtypes=[C.POINTER(Param)]

def fmt(v):
    return f'{v:.3f}'.rstrip('0').rstrip('.')

def vector_fit(mask, alphamax=1.0, tolerance=.18, turdsize=0):
    """Fit closed cubic paths to retained black ink, including negative holes."""
    h,w=mask.shape
    bits=C.sizeof(C.c_ulong)*8
    dy=(w+bits-1)//bits
    packed=np.zeros((h,dy*bits),dtype=np.uint8)
    packed[:,:w]=mask
    packed=np.packbits(packed,axis=1,bitorder='big')
    words=np.ascontiguousarray(packed.view('>u8').astype(np.uint64))
    bm=Bitmap(w,h,dy,words.ctypes.data_as(C.POINTER(C.c_ulong)))
    param=lib.potrace_param_default()
    param.contents.turdsize=turdsize
    param.contents.alphamax=alphamax
    param.contents.opticurve=1
    param.contents.opttolerance=tolerance
    state=lib.potrace_trace(param,C.byref(bm))
    if not state or state.contents.status:
        raise RuntimeError('Ink fitting failed')
    paths=[]
    p=state.contents.plist
    while p:
        c=p.contents.curve
        prev=c.c[c.n-1][2]
        d=[f'M{fmt(prev.x)} {fmt(prev.y)}']
        for i in range(c.n):
            pts=c.c[i]
            if c.tag[i]==1:
                d.append('C'+' '.join(fmt(v) for pt in pts for v in (pt.x,pt.y)))
            else:
                d.append('L'+' '.join(fmt(v) for pt in pts[1:] for v in (pt.x,pt.y)))
        d.append('Z')
        paths.append({'d':' '.join(d),'area':p.contents.area,'sign':chr(p.contents.sign),'curves':c.n})
        p=p.contents.next
    lib.potrace_state_free(state)
    lib.potrace_param_free(param)
    return paths

def svg_root(title,desc):
    root=ET.Element('{%s}svg'%NS,{'width':str(W),'height':str(H),'viewBox':f'0 0 {W} {H}','version':'1.1'})
    ET.SubElement(root,'{%s}title'%NS).text=title
    ET.SubElement(root,'{%s}desc'%NS).text=desc
    return root

def layer(root,id,label,**attrs):
    return ET.SubElement(root,'{%s}g'%NS,{'id':id,'{%s}groupmode'%INK:'layer','{%s}label'%INK:label,**attrs})

def append_ink(parent,paths,prefix):
    """Keep each foreground contour with all immediately following hole contours.
    Compound contours stay transparent rather than painting the holes white.
    """
    components=[]
    for path in paths:
        if path['sign']=='+': components.append([path])
        elif components: components[-1].append(path)
    for i,comp in enumerate(components):
        ET.SubElement(parent,'{%s}path'%NS,{'id':f'{prefix}-{i+1:04d}',
          'd':' '.join(p['d'] for p in comp),'fill':'#000','fill-rule':'evenodd'})
    return len(components)

def save_svg(root,path):
    ET.indent(root,space='  ')
    ET.ElementTree(root).write(path,encoding='utf-8',xml_declaration=True)

def render(svg,out,scale=1,white=True):
    cmd=['inkscape',str(svg),'--export-type=png',f'--export-filename={out}',f'--export-width={round(W*scale)}']
    if white: cmd+=['--export-background=white','--export-background-opacity=1']
    p=subprocess.run(cmd,capture_output=True,text=True)
    if p.returncode: raise RuntimeError(p.stderr)

def polygon(points):
    im=Image.new('1',(W,H));ImageDraw.Draw(im).polygon(points,fill=1)
    return np.array(im,dtype=bool)

def reference():
    a=np.array(Image.open(SOURCE).convert('L'))
    raw=a<128
    clean=raw.copy()
    # A few disconnected scanner/print specks in blank paper; no marks in art.
    erased=[]
    for x0,y0,x1,y1 in [(29,81,47,98),(28,308,47,325),(466,271,484,291),
                       (541,270,553,286),(625,690,644,728),(0,718,23,739)]:
        n=int(clean[y0:y1,x0:x1].sum())
        clean[y0:y1,x0:x1]=False
        if n: erased.append({'bbox':[x0,y0,x1,y1],'pixels':n})
    return raw,clean,erased

REGIONS={
 'raised-paw':(125,30,232,204), 'hat-face':(220,90,457,343),
 'fur-torso':(126,160,497,583), 'belt':(202,555,480,633),
 'trousers-cuffs':(205,623,474,999),'shovel-hand':(447,305,635,626),
 'shovel-shaft':(531,606,576,1042),'feet-signature':(204,924,600,1064),
 'vegetation':(12,365,244,1017)
}

def metrics(ref,rendered):
    b=np.array(Image.open(rendered).convert('L'))<128
    if b.shape!=ref.shape: raise ValueError((b.shape,ref.shape))
    da=ndi.distance_transform_edt(~ref)
    db=ndi.distance_transform_edt(~b)
    inter=(ref&b).sum();union=(ref|b).sum()
    precision=float(inter/max(b.sum(),1));recall=float(inter/max(ref.sum(),1))
    return {'ink_iou':float(inter/max(union,1)),'ink_precision':precision,'ink_recall':recall,
      'reference_ink_pixels':int(ref.sum()),'vector_ink_pixels':int(b.sum()),
      'reference_ink_within_1px':float((db[ref]<=1).mean()),
      'vector_ink_within_1px':float((da[b]<=1).mean()),
      'reference_ink_within_2px':float((db[ref]<=2).mean()),
      'vector_ink_within_2px':float((da[b]<=2).mean()),
      'symmetric_mean_distance_px':float((db[ref].mean()+da[b].mean())/2),
      'regions':{key:region_metric(ref[y0:y1,x0:x1],b[y0:y1,x0:x1]) for key,(x0,y0,x1,y1) in REGIONS.items()}}

def region_metric(a,b):
    da=ndi.distance_transform_edt(~a);db=ndi.distance_transform_edt(~b)
    return {'ink_iou':float((a&b).sum()/max((a|b).sum(),1)),
            'reference_ink_within_1px':float((db[a]<=1).mean()),
            'vector_ink_within_1px':float((da[b]<=1).mean()),
            'reference_ink_within_2px':float((db[a]<=2).mean()),
            'vector_ink_within_2px':float((da[b]<=2).mean())}

def overlay(ref,rendered,out):
    """Actual thresholded, registered difference: gray agreement, red lost, blue added."""
    b=np.array(Image.open(rendered).convert('L'))<128
    a=np.full((*ref.shape,3),255,dtype=np.uint8)
    a[ref&b]=[55,61,66]
    a[ref&~b]=[222,55,63]
    a[b&~ref]=[0,151,184]
    Image.fromarray(a).save(out)
    return Image.fromarray(a)

if __name__=='__main__':
    raw,clean,erased=reference()
    root=svg_root('Ink-fitting baseline — comparison only','Automatic contour baseline used only to measure the source-guided reconstruction.')
    paths=vector_fit(clean)
    append_ink(layer(root,'baseline','Baseline'),paths,'ink')
    dest=ROOT/'build/baseline.svg';save_svg(root,dest)
    render(dest,ROOT/'build/baseline.png')
    print(json.dumps({'paths':len(paths),'erased':erased,'metrics':metrics(clean,ROOT/'build/baseline.png')},indent=2))
