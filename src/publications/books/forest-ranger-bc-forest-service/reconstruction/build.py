#!/usr/bin/env python3
"""Rebuild the Forest Ranger front cover from the supplied photograph and fitted text paths.

Dependencies: Python 3, Pillow, NumPy, SciPy, system libpotrace, Inkscape (exports).
Run from any directory: python path/to/reconstruction/build.py
No network, embedded raster, or installed fonts are used by the finished SVG/PDF.
Text outlines are the reviewed output of the separate typography fitting process.
"""
from pathlib import Path
import hashlib, json, subprocess
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, median_filter, label
from trace_support import trace

HERE=Path(__file__).resolve().parent
BOOK=HERE.parent
W,H=560,875

def outline_bark(reference):
    rgb=np.asarray(reference).astype(float)
    r,g,b=rgb[:,:,0],rgb[:,:,1],rgb[:,:,2]
    fg=((r-g>13)&(r-b>8))|((r<111)&(g<85)&(b<85))
    fg[:,180:]=False
    cc,n=label(fg);counts=np.bincount(cc.ravel());counts[0]=0;fg=cc==counts.argmax()
    profile=[]
    for y in range(H):
        xs=np.flatnonzero(fg[y,125:178]);profile.append(125+xs[-1] if len(xs) else 158)
    profile=median_filter(np.array(profile),size=3)
    silhouette=np.indices((H,W))[1]<=profile[:,None]
    large=np.asarray(reference.resize((W*2,H*2),Image.Resampling.BICUBIC)).astype(float)
    mask=np.asarray(Image.fromarray(silhouette.astype(np.uint8)*255).resize((W*2,H*2),Image.Resampling.NEAREST))>0
    level=gaussian_filter(.8*large[:,:,0]+.1*large[:,:,1]+.1*large[:,:,2],.40)
    palette=json.loads((HERE/'bark-palette.json').read_text())
    shapes=trace(mask,turdsize=0,alphamax=1,tolerance=.13,scale=2)
    fragment='<g id="bark-illustration" inkscape:groupmode="layer" inkscape:label="Bark engraving" aria-label="Reconstructed bark engraving, seven vector tones">\n'
    fragment+='<path id="bark-field" fill="'+palette['colors'][-1]+'" fill-rule="evenodd" d="'+' '.join(p['d'] for p in shapes)+'"/>\n'
    counts=[]
    for item in palette['layers']:
        ink=(level<item['threshold'])&mask
        paths=trace(ink,turdsize=2,alphamax=1.0,tolerance=.12,scale=2)
        fragment+=f'<path id="{item["id"]}" fill="{item["fill"]}" fill-rule="evenodd" d="'+' '.join(p['d'] for p in paths)+'"/>\n'
        counts.append({'id':item['id'],'contours':len(paths),'curve_segments':sum(p['segments'] for p in paths)})
    fragment+='</g>\n'
    return fragment,counts

def run():
    registration=json.loads((HERE/'registration.json').read_text())
    source=Image.open(BOOK/'source.jpg').convert('RGB')
    reference=source.transform((W,H),Image.Transform.PERSPECTIVE,registration['destination_to_source_coefficients'],Image.Resampling.BICUBIC)
    reference.save(BOOK/'front-reference.png')
    bark,counts=outline_bark(reference)
    stops=json.loads((HERE/'background-stops.json').read_text())
    defs='<defs><linearGradient id="paper-field" x1="0" y1="0" x2="0" y2="1">'+''.join(f'<stop offset="{s["offset"]}" stop-color="{s["hex"]}"/>' for s in stops)+'</linearGradient></defs>\n'
    text=(HERE/'text-outlines.xml').read_text()
    text='<g id="lettering" inkscape:groupmode="layer" inkscape:label="Outlined lettering">\n'+text+'</g>\n'
    desc=('Front-cover reconstruction from a user-supplied photograph, received 6 December 2026. '
          'Only this cover is documented. Date, edition, original trim size, interior and original typeface remain unverified. '
          'Seven vector engraving tones approximate photographic ink transitions; they are not verified printer separations. '
          'Lettering is reconstructed from photographed letterforms using shared, regularized glyph masters and custom curves; it is not an identified font. Paper wear, stains and cast shadows are excluded. '
          'The 560 x 875 coordinate canvas is proportional, not a physical measurement.')
    svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="560" height="875" viewBox="0 0 560 875" role="img" aria-labelledby="cover-title cover-description">\n'
    svg+='<title id="cover-title">The Forest Ranger in the British Columbia Forest Service — reconstructed front cover</title>\n'
    svg+='<desc id="cover-description">'+desc+'</desc>\n'+defs
    svg+='<g id="background" inkscape:groupmode="layer" inkscape:label="Cream to green field"><rect width="560" height="875" fill="url(#paper-field)"/></g>\n'+bark+text+'</svg>\n'
    (BOOK/'front.svg').write_text(svg)
    for ext,extra in [('png',['--export-width=1120']),('pdf',[])]:
        subprocess.run(['inkscape',str(BOOK/'front.svg'),f'--export-type={ext}',f'--export-filename={BOOK/("front."+ext)}',*extra],check=True,capture_output=True)
    record={'canvas':[W,H],'source_sha256':hashlib.sha256((BOOK/'source.jpg').read_bytes()).hexdigest(),'svg_sha256':hashlib.sha256((BOOK/'front.svg').read_bytes()).hexdigest(),'bark_layers':counts,'embedded_images':0,'text_nodes':0,'method':'Measured cover homography; smooth gradient; separately fitted bark-tone curves; shared source-derived lettering with custom curve cleanup.'}
    (HERE/'build-validation.json').write_text(json.dumps(record,indent=2)+'\n')
    print(json.dumps({'output':str(BOOK/'front.svg'),'svg_bytes':len(svg.encode()),'bark_contours':sum(x['contours'] for x in counts)},indent=2))

if __name__=='__main__':run()
