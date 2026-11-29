#!/usr/bin/env python3
"""Rebuild two ASI layouts from the institute's native eight-path artwork.

There is no tracing or contour extraction. Every path is copied verbatim from
the published March 2000 ASI Exchange registration form. Only component
placement, scale and the sampled magenta change. --fit repeats numerical
registration of those fixed components to the small published rasters.
"""
from __future__ import annotations

import argparse
from copy import deepcopy
import hashlib
import json
from pathlib import Path
import xml.etree.ElementTree as ET

import fitz
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, distance_transform_edt
from scipy.optimize import minimize

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
ASSET_DIR = ROOT / 'public/identity-collected/advanced-systems-institute-of-bc'
NATIVE = ASSET_DIR / 'exchange-square-2000.svg'
NS = 'http://www.w3.org/2000/svg'
SOURCE_PATHS = list(ET.parse(NATIVE).getroot())
GLYPH_LEFTS = [440.908, 447.4, 453.836]

CASES = {
    'letterhead': {
        'reference': 'letterhead-colour.png',
        'output': 'letterhead-reconstructed.svg',
        'label': 'ASI letterhead: small widely spaced initials',
        'colour': '#ad4273',
        'initial': [12., 5., 3.3, 3.3, 12., 33., 56., 86., 1.6, 1.6],
        'symbol_roi': [7, 0, 77, 71], 'letters_roi': [7, 80, 65, 104],
        'source_url': 'https://web.archive.org/web/20030721000541id_/http://asi.bc.ca/pdfs/PDF__ATIF_Guidelines.pdf',
        'source_locator': 'ASI Guide to the Programs, Germination Family of Funds, page 1, upper right; original embedded 77 × 104 pixel image, object 37',
        'specimen_date': '2000-12',
    },
    'press-square': {
        'reference': 'press-square.png',
        'output': 'press-square-reconstructed.svg',
        'label': 'ASI press masthead: initials beside the square emblem',
        'colour': '#a60f5e',
        'initial': [60., 2., 2.1, 2.1, 1., 20.5, 39.8, 14.3, 3., 3.],
        'symbol_roi': [53, 0, 100, 43], 'letters_roi': [0, 8, 49, 43],
        'source_url': 'https://web.archive.org/web/20030717142211id_/http://asi.bc.ca/news/press_releases/ASI_Jan1403_Exchange.pdf',
        'source_locator': 'ASI Exchange news release, January 14, 2003, page 1, left end of masthead; original embedded 100 × 43 pixel RGB image, object 20',
        'specimen_date': '2003-01-14',
    },
}


def svg(case, p, component='all'):
    im = Image.open(ASSET_DIR / case['reference'])
    width, height = im.size
    sx, sy = p[2:4]
    items = []
    if component in ('all', 'symbol'):
        for i, original in enumerate(SOURCE_PATHS[:5]):
            path = deepcopy(original)
            path.attrib['transform'] = f'matrix({sx:.9f},0,0,{-sy:.9f},{p[0]-440.904*sx:.9f},{p[1]+756.45*sy:.9f})'
            path.attrib['fill'] = case['colour'] if i < 4 else '#000000'
            items.append(path)
    if component in ('all', 'letters'):
        gx, gy = p[8:10]
        for i, original in enumerate(SOURCE_PATHS[5:]):
            path = deepcopy(original)
            path.attrib['transform'] = f'matrix({gx:.9f},0,0,{-gy:.9f},{p[4+i]-GLYPH_LEFTS[i]*gx:.9f},{p[7]+731.532*gy:.9f})'
            path.attrib['fill'] = case['colour'] if case is CASES['press-square'] else '#000000'
            items.append(path)
    ET.register_namespace('', NS)
    root = ET.Element(f'{{{NS}}}svg', {'viewBox': f'0 0 {width} {height}', 'width': str(width), 'height': str(height)})
    ET.SubElement(root, f'{{{NS}}}title').text = case['label'] + ' — component reconstruction'
    ET.SubElement(root, f'{{{NS}}}desc').text = 'Reconstruction from unchanged native ASI symbol and initial outlines. Component scale, placement and magenta fitted to a small published raster. Not an original publisher master.'
    root.extend(items)
    return ET.tostring(root, encoding='unicode') + '\n'


def render(text, size, scale=4):
    doc = fitz.open(stream=text.encode(), filetype='svg')
    pdf = fitz.open(stream=doc.convert_to_pdf(), filetype='pdf')
    pix = pdf[0].get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
    im = Image.frombytes('RGB', [pix.width, pix.height], pix.samples)
    return im.resize(size, Image.Resampling.LANCZOS)


def ink(im):
    arr = np.asarray(im.convert('RGB'), dtype=float)
    # Soft foreground coverage, ignoring the source's very pale JPEG noise.
    return np.clip((245 - arr.min(axis=2)) / 210, 0, 1)


def magenta(im):
    a=np.asarray(im.convert('RGB'),dtype=float)
    return (a[:,:,0]>80)&(a[:,:,0]-a[:,:,1]>35)&(a[:,:,2]-a[:,:,1]>10)&(a.min(2)<180)


def magenta_coverage(im, colour):
    a=np.asarray(im.convert('RGB'),dtype=float)
    r,g,b=[int(colour[i:i+2],16) for i in (1,3,5)]
    return np.clip((a[:,:,0]-a[:,:,1])/max(r-g,1),0,1)


def region(arr, bounds):
    x0, y0, x1, y1 = bounds
    return arr[y0:y1, x0:x1]


def fit(case, p):
    ref = Image.open(ASSET_DIR / case['reference']).convert('RGB')
    target = ink(ref)
    result = p.copy()
    fits = []
    # The symbol and the three original letters are fitted separately so the
    # large square cannot hide errors in the smaller initials.
    for component, indexes, bounds in (
        ('symbol', [0,1,2], [(p[0]-2,p[0]+2),(p[1]-2,p[1]+2),(p[2]*.92,p[2]*1.08)]),
        ('letters', list(range(4,9)), [(p[i]-2,p[i]+2) for i in range(4,8)] + [(p[8]*.85,p[8]*1.15)]),
    ):
        roi = case['symbol_roi' if component == 'symbol' else 'letters_roi']
        wanted = gaussian_filter(region(target, roi), .35)
        wanted_magenta=gaussian_filter(region(magenta_coverage(ref,case['colour']),roi),.35)
        def loss(v):
            q = result.copy()
            for ix, value in zip(indexes, v): q[ix] = value
            q[3]=q[2];q[9]=q[8]  # Preserve source proportions, including the square.
            rendering=render(svg(case,q,component),ref.size)
            actual = gaussian_filter(region(ink(rendering), roi), .35)
            error=float(np.mean((actual-wanted)**2))
            if component=='symbol':
                actual_magenta=gaussian_filter(region(magenta_coverage(rendering,case['colour']),roi),.35)
                error=.7*error+.3*float(np.mean((actual_magenta-wanted_magenta)**2))
            return error
        start = [result[i] for i in indexes]
        res = minimize(loss, start, method='Powell', bounds=bounds,
                       options={'maxiter': 30, 'xtol': .003, 'ftol': 1e-5})
        for ix, value in zip(indexes, res.x): result[ix] = float(value)
        result[3]=result[2];result[9]=result[8]
        fits.append({'component':component, 'loss':float(res.fun),'iterations':int(res.nit),'success':bool(res.success)})
    return result, fits


def metrics(reference, actual, roi, magenta_only=False):
    a = region(magenta(reference) if magenta_only else np.asarray(reference).min(2)<180, roi)
    b = region(magenta(actual) if magenta_only else np.asarray(actual).min(2)<180, roi)
    union = int((a|b).sum()); intersection = int((a&b).sum())
    return {
        'iou_at_180': intersection / union if union else 1,
        'source_ink_pixels': int(a.sum()), 'reconstruction_ink_pixels': int(b.sum()),
        'precision': intersection / int(b.sum()) if b.any() else 0,
        'recall': intersection / int(a.sum()) if a.any() else 0,
        'mean_nearest_ink_distance_source_pixels': float((distance_transform_edt(~a)[b].mean()+distance_transform_edt(~b)[a].mean())/2) if a.any() and b.any() else None,
    }


def comparison(case, ref, before, after, dest):
    # Source/native-size measurements are separate from this enlarged review.
    w, h = ref.size
    panel_w, panel_h = 420, 500
    canvas = Image.new('RGB', (4*panel_w, panel_h), '#e8e6e0')
    draw = ImageDraw.Draw(canvas)
    mask_a = np.asarray(ref).min(2)<180
    mask_b = np.asarray(after).min(2)<180
    mag_a=magenta(ref);mag_b=magenta(after)
    overlay = np.full((h,w,3),255,dtype=np.uint8)
    overlay[mask_a & mask_b]=[35,35,35]
    overlay[mag_a & mag_b]=[100,35,70]
    overlay[mask_a & ~mask_b]=[20,150,210]
    overlay[mask_b & ~mask_a]=[220,60,125]
    overlay[mag_a & ~mag_b]=[20,150,210]
    overlay[mag_b & ~mag_a]=[220,60,125]
    for i,(title,img) in enumerate(zip(['Published raster', 'Initial component layout', 'Refined reconstruction', 'Overlay: dark = agreement'],[ref,before,after,Image.fromarray(overlay)])):
        draw.text((i*panel_w+18,16),title,fill='#27231d')
        f = min((panel_w-40)/w, (panel_h-105)/h)
        up=img.resize((round(w*f),round(h*f)),Image.Resampling.NEAREST if i in [0,3] else Image.Resampling.LANCZOS)
        canvas.paste(up,(i*panel_w+(panel_w-up.width)//2,60+(panel_h-105-up.height)//2))
    draw.text((18,panel_h-32),f"{case['label']} | source {w} x {h} px | cyan = source-only, magenta = reconstruction-only",fill='#27231d')
    canvas.save(dest)


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--fit',action='store_true')
    args=parser.parse_args()
    construction_path=HERE/'construction.json'
    construction=json.loads(construction_path.read_text()) if construction_path.exists() else {}
    output=[]
    for key, case in CASES.items():
        original=case['initial']
        params=construction.get(key,{}).get('parameters',original)
        if args.fit:
            params, steps=fit(case,original)
            construction[key]={'parameters':params,'optimization':steps}
        ref=Image.open(ASSET_DIR/case['reference']).convert('RGB')
        initial=svg(case,original); final=svg(case,params)
        before=render(initial,ref.size); after=render(final,ref.size)
        (ASSET_DIR/case['output']).write_text(final)
        (HERE/'review'/f'{key}-initial.svg').write_text(initial)
        after.resize((ref.width*8,ref.height*8),Image.Resampling.LANCZOS).save(HERE/'review'/f'{key}-preview.png')
        comparison(case,ref,before,after,HERE/'review'/f'{key}-comparison.png')
        regions={'all':[0,0,*ref.size],'symbol':case['symbol_roi'],'lettering':case['letters_roi']}
        measured={name:{'before':metrics(ref,before,roi),'after':metrics(ref,after,roi)} for name,roi in regions.items()}
        measured['magenta_symbol']={'before':metrics(ref,before,case['symbol_roi'],True),'after':metrics(ref,after,case['symbol_roi'],True)}
        root=ET.fromstring(final)
        assert len(root.findall(f'{{{NS}}}path'))==8
        assert not root.findall(f'.//{{{NS}}}image') and not root.findall(f'.//{{{NS}}}text')
        for i, pth in enumerate(root.findall(f'{{{NS}}}path')):
            assert pth.attrib['d']==SOURCE_PATHS[i].attrib['d']
        output.append({
            'case':key,'asset':str((ASSET_DIR/case['output']).relative_to(ROOT)),
            'reference':str((ASSET_DIR/case['reference']).relative_to(ROOT)),
            'reference_size':list(ref.size),'source_url':case['source_url'],
            'source_locator':case['source_locator'],'specimen_date':case['specimen_date'],
            'sha256':hashlib.sha256(final.encode()).hexdigest(),'bytes':len(final.encode()),
            'metrics':measured,'path_count':8,'unchanged_native_paths':8,'embedded_images':0,'live_text':0,
            'reconstruction':True,'colour':case['colour'],
            'limits':'Source pixels are small, antialiased and compressed. Registration and sampled magenta are reconstruction choices, not publisher specifications. Font family is not asserted: original ASI glyph outlines are reused.',
        })
    construction_path.write_text(json.dumps(construction,indent=2)+'\n')
    (HERE/'validation.json').write_text(json.dumps({'native_component_file':str(NATIVE.relative_to(ROOT)),'native_component_sha256':hashlib.sha256(NATIVE.read_bytes()).hexdigest(),'method':'Fixed native paths; uniform scaling, component placement and sampled colour only. No tracing, font substitution or invented contours.','metrics_note':'IoU at minimum RGB channel threshold 180 at the original raster resolution. Separate symbol/lettering regions and magenta-only symbol masks prevent the square dominating the assessment. These are reference-pixel comparisons, not proof of historical exactness.','results':output},indent=2)+'\n')
    versions=[]
    for r in output:
        key=r['case'];original='asi-letterhead' if key=='letterhead' else 'asi-press-square'
        versions.append({
            'id':original+'-component-reconstruction','variantOf':original,'derivedFrom':original,
            'label':'ASI '+('letterhead: square emblem over spaced initials' if key=='letterhead' else 'press masthead: initials beside square emblem'),
            'versionLabel':'Reconstruction · native components','file':r['asset'].removeprefix('public/'),
            'format':'svg','isVector':True,'containsRaster':False,'reconstruction':True,'supplied':False,
            'publisher':'BC Advanced Systems Institute (published references)','sourcePage':r['source_url'],'sourceUrl':r['source_url'],
            'sourceLocator':r['source_locator'],'sourceDate':r['specimen_date'],'observedDate':'2026-11-28',
            'dateNote':'Date of the cited specimen, not a documented logo adoption date. Reconstruction produced 28 November 2026.',
            'evidenceType':'native-component-layout-reconstruction','provenance':'reconstructed','sourceGround':'light',
            'sha256':r['sha256'],'bytes':r['bytes'],
            'notes':'Independent reconstruction of this layout using the unchanged symbol and ASI glyph outlines from the institute’s March 2000 registration form. The original raster remains available.',
            'fidelityNote':f"Eight native source paths reused with uniform scaling and component placement; no automatic tracing or substitute font. Magenta sampled from this raster, not an authoritative colour specification. Final source-resolution overlap: {r['metrics']['all']['after']['iou_at_180']:.2%} overall, {r['metrics']['lettering']['after']['iou_at_180']:.2%} lettering, {r['metrics']['magenta_symbol']['after']['iou_at_180']:.2%} magenta symbol details. Tiny {r['reference_size'][0]} × {r['reference_size'][1]} raster limits subpixel certainty.",
            'reconstructionRecord':'artwork/reconstructions/vector-readiness-2026-11-28/asi/validation.json',
        })
    (HERE/'proposed-assets.json').write_text(json.dumps({'additions':{'advanced-systems-institute-of-bc':versions}},indent=2,ensure_ascii=False)+'\n')
    print(json.dumps({r['case']:{k:round(v['after']['iou_at_180'],4) for k,v in r['metrics'].items()} for r in output},indent=2))


if __name__=='__main__':main()
