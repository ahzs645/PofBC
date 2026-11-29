"""Parametric rebuild of three typographic bands; no bitmap contour extraction.
All coordinates are hand-designed curve anchors/handles in the supplied scan frame.
The source is used only for alignment metrics and diagnostic overlays.
"""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, label, binary_erosion, distance_transform_edt

OUT=Path(__file__).parent
SRC=OUT.parents[1]/'references'/'logo-reference.png'
W,H=504,280

def paths_to_svg(paths, color='#777777', viewbox='0 0 504 280'):
    lines=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" width="504" height="280" role="img"><title>British Columbia Systems Corporation reconstructed monogram</title><desc>Three manually constructed cubic Bezier bands based on the supplied scan. No embedded raster and no auto-traced contours.</desc>']
    for key,cmds in paths.items():
        ds=' '.join(c+' '+ ' '.join(f'{v:.3f}'.rstrip('0').rstrip('.') for v in a) for c,a in cmds)
        lines.append(f'<path id="{key}" fill="{color}" d="{ds}"/>')
    lines.append('</svg>')
    return '\n'.join(lines)

def sampled(cmds):
    points=[];pos=None;start=None
    for c,a in cmds:
        if c=='M': pos=np.array(a);start=pos.copy();points.append(tuple(pos))
        elif c=='L': pos=np.array(a);points.append(tuple(pos))
        elif c=='C':
            p1,p2,p3=np.array(a).reshape(3,2);ts=np.linspace(0,1,65)[1:,None];u=1-ts
            ps=u**3*pos+3*u**2*ts*p1+3*u*ts**2*p2+ts**3*p3
            points.extend(map(tuple,ps));pos=p3
        elif c=='Z': points.append(tuple(start));pos=start
    return points

def render(paths,scale=4):
    im=Image.new('L',(W*scale,H*scale),0)
    d=ImageDraw.Draw(im)
    for cmds in paths.values():d.polygon([(x*scale,y*scale) for x,y in sampled(cmds)],fill=255)
    return np.array(im.resize((W,H),Image.Resampling.LANCZOS))/255

# Iteration 1: concentric, nearly circular first construction.
v1={
 'outer-stem-and-lower-arc': [('M',[35,59]),('L',[51,59]),('L',[51,170]),('C',[51,204,78,232,112,232]),('C',[125,232,138,228,149,221]),('L',[160,235]),('C',[146,245,130,250,112,250]),('C',[69,250,35,215,35,171]),('Z',[])],
 'upper-stem-and-arc': [('M',[58,59]),('L',[75,59]),('L',[75,102]),('C',[86,96,99,92,112,92]),('C',[130,92,147,99,160,111]),('L',[149,124]),('C',[138,115,125,110,112,110]),('C',[92,110,72,121,58,141]),('Z',[])],
 'inner-c': [('M',[146,129]),('L',[136,142]),('C',[129,136,121,133,112,133]),('C',[91,133,75,150,75,171]),('C',[75,192,91,209,112,209]),('C',[121,209,130,206,137,201]),('L',[146,215]),('C',[136,222,124,226,112,226]),('C',[82,226,58,201,58,171]),('C',[58,141,82,116,112,116]),('C',[125,116,136,121,146,129]),('Z',[])]}
# Iteration 2: measured stem positions and band widths; reduced inner terminals.
v2={
 'outer-stem-and-lower-arc': [('M',[34.4,59]),('L',[50.2,59]),('L',[50.2,169.4]),('C',[50.2,204.8,77,231.6,111.4,231.6]),('C',[125.3,231.6,138.3,227.5,148.2,220.6]),('L',[158.8,234.8]),('C',[146.4,244.1,129.2,249,112,249]),('C',[69,249,34.4,215.3,34.4,171.4]),('Z',[])],
 'upper-stem-and-arc': [('M',[57.4,59.5]),('L',[74,59.5]),('L',[74,102]),('C',[85,96,98.3,91.8,111.8,91.8]),('C',[129.5,91.8,146.2,98.3,159.8,110.5]),('L',[148.6,122.8]),('C',[138,114.5,125.4,109,111.8,109]),('C',[91.7,109,72,120.5,57.4,140]),('Z',[])],
 'inner-c': [('M',[144.2,128.3]),('L',[135.1,141.3]),('C',[128.4,135.8,120,132.8,110.7,132.8]),('C',[90.6,132.8,74.5,149.8,74.5,170.9]),('C',[74.5,191.7,90.5,208.5,110.7,208.5]),('C',[120.1,208.5,128.7,205.5,135.7,200.6]),('L',[144.1,214.8]),('C',[134.5,221.8,122.8,225.1,111,225.1]),('C',[81.3,225.1,57.7,201,57.7,170.9]),('C',[57.7,140.6,81.3,116.1,111,116.1]),('C',[123.8,116.1,135.1,120.8,144.2,128.3]),('Z',[])]}

# v3/v4 updates are produced by hand after inspecting the error plots.
v3={
 'outer-stem-and-lower-arc': [('M',[34.15,59]),('L',[49.85,59]),('L',[49.85,172]),('C',[49.85,205.2,76,232.5,112,232.5]),('C',[125.9,232.5,138.5,228,148.2,220.6]),('L',[158.0,234.0]),('C',[144.9,244.0,129.2,249,112,249]),('C',[66.5,249,34.15,215.3,34.15,172.5]),('Z',[])],
 'upper-stem-and-arc': [('M',[57.4,59.5]),('L',[74,59.5]),('L',[74,102]),('C',[85,96,98.3,91.8,111.8,91.8]),('C',[129.5,91.8,146.2,98.3,159.8,110.5]),('L',[149.1,122.8]),('C',[138,114.5,125.4,108.5,111.8,108.5]),('C',[91.7,108.5,71.6,119.3,57.4,140]),('Z',[])],
 'inner-c': [('M',[144.2,128.3]),('L',[135.1,141.3]),('C',[128.4,135.8,120,132.8,110.7,132.8]),('C',[90.6,132.8,74.25,149.8,74.25,170.9]),('C',[74.25,191.7,91.7,208.5,112,208.5]),('C',[120.8,208.5,128.7,206,135.0,201.4]),('L',[143.1,214.8]),('C',[134.0,221.8,122.8,225.1,111,225.1]),('C',[81.3,225.1,58.1,201,58.1,170.9]),('C',[58.1,140.6,81.8,116.5,111,116.5]),('C',[123.8,116.5,135.1,120.8,144.2,128.3]),('Z',[])]}


def source_mask():
    a=1-np.asarray(Image.open(SRC).convert('L'),dtype=float)/255
    m=gaussian_filter(a,.8)>.275
    m[:50]=0;m[255:]=0;m[:,:25]=0;m[:,165:]=0
    labs,n=label(m)
    keep=[]
    for k in range(1,n+1):
        yy,xx=np.where(labs==k)
        if len(xx)>1000 and xx.min()<65: keep.append(k)
    return np.isin(labs,keep)

def metrics(ref, pred):
    p=pred>.5
    inter=(ref&p).sum();union=(ref|p).sum()
    e1=ref&~binary_erosion(ref);e2=p&~binary_erosion(p)
    ds=np.concatenate([distance_transform_edt(~e1)[e2],distance_transform_edt(~e2)[e1]])
    return {'intersection_over_union':float(inter/union),'dice':float(2*inter/(ref.sum()+p.sum())), 'mean_symmetric_edge_distance_px':float(ds.mean()), '95th_percentile_edge_distance_px':float(np.quantile(ds,.95)), 'reference_area_px':int(ref.sum()),'vector_area_px':int(p.sum()),'symmetric_difference_px':int((ref^p).sum())}

def overlay(ref,pred):
    p=pred>.5
    im=np.full((H,W,3),255,dtype=np.uint8)
    im[ref&p]=[50,55,65]
    im[ref&~p]=[230,60,90]
    im[p&~ref]=[0,158,190]
    return Image.fromarray(im)

def main():
    ref=source_mask();Image.fromarray((ref*255).astype('uint8')).save(OUT/'reference-symbol-mask.png')
    record=[]
    for name,paths in [('v1',v1),('v2',v2),('v3',v3)]:
        (OUT/f'symbol-{name}.svg').write_text(paths_to_svg(paths))
        pred=render(paths)
        m=metrics(ref,pred);m['iteration']=name;record.append(m)
        Image.fromarray((255-pred*136).astype('uint8')).convert('RGB').save(OUT/f'symbol-{name}.png')
        overlay(ref,pred).crop((25,50,170,258)).resize((580,832),Image.Resampling.NEAREST).save(OUT/f'overlay-{name}.png')
    (OUT/'symbol-paths.json').write_text(json.dumps(v3,indent=2))
    (OUT/'symbol-metrics.json').write_text(json.dumps({'reference_preprocessing':'Gaussian sigma 0.8 px, ink threshold 0.275, three separated symbol components. Metrics evaluate a denoised silhouette, not raw halftone dots.','iterations':record},indent=2))
    print(json.dumps(record,indent=2))

if __name__=='__main__':main()
