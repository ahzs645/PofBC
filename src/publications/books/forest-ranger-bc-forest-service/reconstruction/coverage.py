"""Photograph-to-ink coverage estimates for comparable v1/v2 diagnostics."""
import numpy as np
from scipy import ndimage

LINES=[('the','The',(181,208,273,242),'red-small'),('forest','FOREST',(180,248,521,315),'red'),('ranger','RANGER',(180,324,546,390),'red'),('in-the','in the',(167,662,299,701),'dark'),('british-columbia','British Columbia',(166,711,540,752),'dark'),('forest-service','Forest Service',(165,761,488,800),'dark')]

def plane_fit(rgb,mask):
    y,x=np.indices(rgb.shape[:2]);x=x/(rgb.shape[1]-1);y=y/(rgb.shape[0]-1)
    design=np.stack([np.ones_like(x),x,y],axis=-1);coefs=np.linalg.lstsq(design[mask],rgb[mask],rcond=None)[0]
    for _ in range(3):
        est=design@coefs;error=np.linalg.norm(est-rgb,axis=2);selected=mask&(error<np.percentile(error[mask],85))
        coefs=np.linalg.lstsq(design[selected],rgb[selected],rcond=None)[0]
    return design@coefs

def coverage(crop,colour):
    rgb=np.asarray(crop).astype(float);r,g,b=rgb.transpose(2,0,1)
    if colour=='red':
        background=plane_fit(rgb,(r-g<0)&(g>110));core=ndimage.binary_erosion((r-g>40)&(r-b>40)&(g<140),iterations=1)
        ink=plane_fit(rgb,core);v=background-ink;a=np.clip(np.sum((background-rgb)*v,axis=2)/np.sum(v*v,axis=2),0,1)
        return ndimage.gaussian_filter(a,.35)
    h,w=rgb.shape[:2];yy,xx=np.mgrid[:h,:w];x=xx/w;y=yy/h;A=np.stack([np.ones_like(x),x,y,x*x,x*y,y*y],axis=-1)
    dark=((r-g>25)&(r-b>25)&(g<165)) if colour=='red-small' else ((g-r<36)&(g<133)&(r<150))
    exclude=ndimage.binary_dilation(dark,iterations=2);valid=~exclude
    for _ in range(3):
        coeff=np.linalg.lstsq(A[valid],rgb[valid],rcond=None)[0];bg=A@coeff;err=np.sqrt(np.square(bg-rgb).sum(-1))
        valid=(~exclude)&(err<max(16,float(np.percentile(err[~exclude],85))))
    inside=ndimage.binary_erosion(dark,iterations=1)
    if inside.sum()<20:inside=dark
    level=np.percentile(g[inside],35);ink=np.median(rgb[inside&(g<=level)],axis=0);v=bg-ink
    alpha=np.sum((bg-rgb)*v,axis=-1)/np.sum(v*v,axis=-1)
    return np.clip(ndimage.gaussian_filter(alpha,.32),0,1)

def clean_mask(a):
    lab,n=ndimage.label(a>.5);sizes=np.bincount(lab.ravel());keep=sizes>=5;keep[0]=False
    return keep[lab]

def metrics(source,rendered):
    inter=np.count_nonzero(source&rendered);union=np.count_nonzero(source|rendered)
    a=source^ndimage.binary_erosion(source);b=rendered^ndimage.binary_erosion(rendered)
    da=ndimage.distance_transform_edt(~a);db=ndimage.distance_transform_edt(~b);distances=np.r_[db[a],da[b]]
    return {'iou':inter/union,'precision':inter/max(1,rendered.sum()),'recall':inter/max(1,source.sum()),'mean_edge_distance_source_px':float(distances.mean()),'p95_edge_distance_source_px':float(np.percentile(distances,95))}
