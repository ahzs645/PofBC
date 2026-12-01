"""Regularized mitred hatch-rule frame for the Paul Bunyan newspaper notice.

Constructive vector geometry only. Parallel black bars are clipped against four
mitred trapezoids so their terminal marks shorten at a diagonal white seam.
No clipping paths, masks, overpaint, raster references or traced contours are
needed in the resulting SVG. The source's ink damage is not reconstructed.
"""
from math import sqrt
import xml.etree.ElementTree as ET

SVG='http://www.w3.org/2000/svg'

def _fmt(v):
    return f'{v:.6f}'.rstrip('0').rstrip('.') if v else '0'

def _cross(a,b):
    return a[0]*b[1]-a[1]*b[0]

def _subtract(a,b):
    return (a[0]-b[0],a[1]-b[1])

def _inside(p,a,b):
    return _cross(_subtract(b,a),_subtract(p,a))>=-1e-9

def _intersection(p,q,a,b):
    edge=_subtract(b,a);travel=_subtract(q,p)
    denom=_cross(travel,edge)
    if abs(denom)<1e-12:return q
    t=_cross(_subtract(a,p),edge)/denom
    return (p[0]+t*travel[0],p[1]+t*travel[1])

def _clip_polygon(points,clip):
    """Sutherland–Hodgman clipping against a convex, positive-area polygon."""
    out=points
    for a,b in zip(clip,clip[1:]+clip[:1]):
        if not out:return []
        inp=out;out=[];previous=inp[-1]
        for current in inp:
            inside=_inside(current,a,b);was_inside=_inside(previous,a,b)
            if inside:
                if not was_inside:out.append(_intersection(previous,current,a,b))
                out.append(current)
            elif was_inside:out.append(_intersection(previous,current,a,b))
            previous=current
    # Consecutive edge vertices can coincide after two clipping boundaries.
    clean=[]
    for pt in out:
        if not clean or abs(pt[0]-clean[-1][0])+abs(pt[1]-clean[-1][1])>1e-8:
            clean.append(pt)
    if len(clean)>1 and abs(clean[0][0]-clean[-1][0])+abs(clean[0][1]-clean[-1][1])<1e-8:clean.pop()
    return clean


def append_hatched_frame(parent,width,height,*,prefix='pb',center_inset=15.0,
                         band_width=13.4,hatch_width=3.3,count_x=145,count_y=266,
                         mitre_gap=2.8):
    """Append a direct-geometry frame and return its measurable parameters.

    `mitre_gap` is perpendicular white distance between the two 45° cuts.
    The 2.8-unit default is ~21% of the 13.4-unit band, matching the clearer
    user-provided bottom-left detail. It is a regularization, not a claim that
    every damaged printed corner has a perfectly uniform measured seam.
    """
    if min(width,height)<=2*center_inset+2*band_width:raise ValueError('Frame is too small.')
    if not 0<=mitre_gap<band_width:raise ValueError('Invalid mitre gap.')
    half=band_width/2;delta=mitre_gap/sqrt(2)
    left=top=center_inset;right=width-center_inset;bottom=height-center_inset
    ol,ot,orr,ob=left-half,top-half,right+half,bottom+half
    il,it,ir,ib=left+half,top+half,right-half,bottom-half
    # Each side is bounded by two parallel band edges and two inset 45° cuts.
    clips={
      'top':[(ol+delta,ot),(orr-delta,ot),(ir-delta,it),(il+delta,it)],
      'right':[(orr,ot+delta),(orr,ob-delta),(ir,ib-delta),(ir,it+delta)],
      'bottom':[(ol+delta,ob),(il+delta,ib),(ir-delta,ib),(orr-delta,ob)],
      'left':[(ol,ot+delta),(il,it+delta),(il,ib-delta),(ol,ob-delta)],
    }
    counts={'rectangles':0,'clipped_polygons':0,'omitted_marks':0}
    for side in ['top','right','bottom','left']:
        group=ET.SubElement(parent,f'{{{SVG}}}g',{'id':f'{prefix}-frame-{side}','fill':'#000000'})
        horizontal=side in ['top','bottom'];number=count_x if horizontal else count_y
        span=(right-left) if horizontal else (bottom-top)
        for i in range(number+1):
            if horizontal:
                center=left+i*span/number
                x=center-hatch_width/2;y=(top if side=='top' else bottom)-half
                w=hatch_width;h=band_width
            else:
                center=top+i*span/number
                x=(left if side=='left' else right)-half;y=center-hatch_width/2
                w=band_width;h=hatch_width
            points=[(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
            clip=clips[side];all_inside=all(_inside(p,a,b) for p in points for a,b in zip(clip,clip[1:]+clip[:1]))
            identifier=f'{prefix}-frame-{side}-{i:03d}'
            if all_inside:
                ET.SubElement(group,f'{{{SVG}}}rect',{'id':identifier,'x':_fmt(x),'y':_fmt(y),'width':_fmt(w),'height':_fmt(h)})
                counts['rectangles']+=1
            else:
                polygon=_clip_polygon(points,clip)
                area=abs(sum(_cross(a,b) for a,b in zip(polygon,polygon[1:]+polygon[:1])))/2 if len(polygon)>2 else 0
                if area<1e-8:counts['omitted_marks']+=1;continue
                ET.SubElement(group,f'{{{SVG}}}polygon',{'id':identifier,'points':' '.join(f'{_fmt(px)},{_fmt(py)}' for px,py in polygon)})
                counts['clipped_polygons']+=1
    return {'centerline_inset':center_inset,'band_width':band_width,'hatch_width':hatch_width,
            'horizontal_pitch':(right-left)/count_x,'vertical_pitch':(bottom-top)/count_y,
            'mitre_angle_degrees':45,'mitre_gap_perpendicular':mitre_gap,
            'gap_as_fraction_of_band':mitre_gap/band_width,
            'outer_bounds':[ol,ot,orr,ob],'inner_bounds':[il,it,ir,ib],
            'side_clip_polygons':clips,'elements':counts,
            'method':'Geometric clipping of designed bars; direct closed SVG polygons and rectangles. No live clip paths or masks.'}
