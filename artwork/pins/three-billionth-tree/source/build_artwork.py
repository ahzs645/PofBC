"""Rebuild the photographed 1993 button as fitted vector paths and the shared oval.

Run from any directory. Requires Pillow, NumPy, SciPy, matplotlib, lxml and Inkscape.
The affine normalization, colour separation and curve fitting are interpretations
of a domed photograph, not recovery of a measured original printing master.
"""
from copy import deepcopy
import hashlib
import json
import math
from pathlib import Path
import subprocess
import tempfile

import numpy as np
from PIL import Image
from scipy import ndimage
from matplotlib.figure import Figure
from lxml import etree as ET

HERE = Path(__file__).resolve().parent
ART = HERE.parent
REPO = ART.parents[2]
OUT = REPO / 'src/pins/forest-service/three-billionth-tree-1993.svg'
QA = ART / 'qa'
NS = 'http://www.w3.org/2000/svg'
PAPER, GREEN, DARK = '#F3EFD9', '#709B3F', '#24251E'
CENTRE = np.array([692., 679.])
DIAMETER = np.array([1188., 1180.])
ANGLE = math.radians(3.5)
ROTATION = np.array([[math.cos(ANGLE), -math.sin(ANGLE)], [math.sin(ANGLE), math.cos(ANGLE)]])


def element(tag, **attrs):
    return ET.Element(f'{{{NS}}}{tag}', {k.replace('_', '-'): str(v) for k, v in attrs.items()})


def normalize(points):
    return ((points - CENTRE) * (1000 / DIAMETER)) @ ROTATION.T + 500


def unit(v):
    return v / max(np.linalg.norm(v), 1e-12)


def evaluate(curve, u):
    u = np.asarray(u)[:, None]
    return (1-u)**3*curve[0] + 3*(1-u)**2*u*curve[1] + 3*(1-u)*u**2*curve[2] + u**3*curve[3]


def generate(points, u, left, right):
    b1, b2 = 3*(1-u)**2*u, 3*(1-u)*u**2
    a1, a2 = b1[:, None]*left, b2[:, None]*right
    target = points - ((1-u)**3+b1)[:, None]*points[0] - (u**3+b2)[:, None]*points[-1]
    c = np.array([[np.sum(a1*a1), np.sum(a1*a2)], [np.sum(a1*a2), np.sum(a2*a2)]])
    x = np.array([np.sum(a1*target), np.sum(a2*target)])
    distance = np.linalg.norm(points[-1]-points[0])
    try:
        alpha = np.linalg.solve(c, x)
    except np.linalg.LinAlgError:
        alpha = np.array([distance/3, distance/3])
    if np.any(alpha < 1e-5*distance) or np.any(alpha > max(distance*4, 3)):
        alpha[:] = distance/3
    return np.array([points[0], points[0]+alpha[0]*left, points[-1]+alpha[1]*right, points[-1]])


def fit(points, left, right, error=0.85):
    if len(points) == 2:
        d = np.linalg.norm(points[1]-points[0])/3
        return [np.array([points[0], points[0]+d*left, points[1]+d*right, points[1]])]
    lengths = np.linalg.norm(np.diff(points, axis=0), axis=1)
    u = np.r_[0, np.cumsum(lengths)]
    u /= max(u[-1], 1e-12)
    curve = generate(points, u, left, right)
    residual = np.sum((evaluate(curve, u)-points)**2, axis=1)
    split = int(np.argmax(residual))
    if residual[split] <= error**2:
        return [curve]
    split = max(1, min(len(points)-2, split))
    tangent = unit(points[split-1]-points[split+1])
    return fit(points[:split+1], left, tangent, error) + fit(points[split:], -tangent, right, error)


def path_for_contour(points):
    if np.linalg.norm(points[0]-points[-1]) < 1e-8:
        points = points[:-1]
    if len(points) < 4:
        return '', 0
    p = normalize(points)
    split = int(np.argmax(np.linalg.norm(p-p[0], axis=1)))
    tangent = unit(p[1]-p[-1])
    middle = unit(p[(split+1) % len(p)]-p[split-1])
    curves = fit(p[:split+1], tangent, -middle) + fit(np.vstack([p[split:], p[0]]), middle, -tangent)
    text = f'M {p[0,0]:.3f} {p[0,1]:.3f}'
    for curve in curves:
        text += ' C ' + ' '.join(f'{v:.3f}' for v in curve[1:].ravel())
    return text+' Z', len(curves)


def clean(mask, hole_limit=15):
    labels, _ = ndimage.label(mask)
    sizes = np.bincount(labels.ravel())
    mask &= sizes[labels] >= 18
    holes = ndimage.binary_fill_holes(mask) & ~mask
    labels, _ = ndimage.label(holes)
    sizes = np.bincount(labels.ravel())
    mask |= holes & (sizes[labels] <= hole_limit)
    return ndimage.gaussian_filter(mask.astype(float), 1.15)


def contours(mask):
    fig = Figure()
    ax = fig.subplots()
    paths = ax.contour(mask, levels=[0.5]).allsegs[0]
    result = []
    for p in paths:
        area = abs(np.sum(p[:, 0]*np.roll(p[:, 1], -1)-p[:, 1]*np.roll(p[:, 0], -1)))/2
        if area >= 8:
            result.append(p)
    fig.clear()
    return result


def document(groups):
    svg = ET.Element(f'{{{NS}}}svg', nsmap={None: NS}, viewBox='0 0 1000 1000', width='1000', height='1000')
    title = ET.SubElement(svg, f'{{{NS}}}title')
    title.text = 'The Three Billionth Tree'
    desc = ET.SubElement(svg, f'{{{NS}}}desc')
    desc.text = 'Modern reconstruction from supplied photographs. Fitted vector lettering and seedling; requested shared Forest Service oval. Colours and normalization are interpreted.'
    svg.append(element('circle', id='tbt-paper', cx=500, cy=500, r=500, fill=PAPER))
    for group in groups:
        svg.append(deepcopy(group))
    return svg


def render(svg, dest):
    with tempfile.TemporaryDirectory(prefix='tree-vector-') as directory:
        source = Path(directory)/'art.svg'
        source.write_bytes(ET.tostring(svg, xml_declaration=True, encoding='utf-8'))
        subprocess.run(['inkscape', str(source), '--export-type=png', '--export-width=1000', f'--export-filename={dest}'], check=True, capture_output=True)


def main():
    QA.mkdir(exist_ok=True)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    photo = Image.open(ART/'reference-front.webp').convert('RGB')
    rgb = np.asarray(photo).astype(float)
    y, x = np.mgrid[:rgb.shape[0], :rgb.shape[1]]
    q = y+0.06*x
    # Green excess tolerates the warm cast and glare in the rightmost numerals.
    green = (rgb[:,:,1]-(rgb[:,:,0]+rgb[:,:,2])/2 > 18) & (rgb[:,:,1]-rgb[:,:,0] > -5) & (rgb[:,:,0]-rgb[:,:,2] > 20)
    dark = (rgb.max(axis=2) < 115) & ~green
    masks = {
        'seedling': green & (x>145) & (x<560) & (y>225) & (y<1070),
        'the': dark & (x>495) & (x<812) & (q>265) & (q<390),
        'three': dark & (x>495) & (x<995) & (q>=390) & (q<490),
        'billionth': dark & (x>495) & (x<1210) & (q>=490) & (q<600),
        'tree': dark & (x>500) & (x<900) & (q>600) & (q<705),
        'planted': green & (x>560) & (x<1260) & (y>675) & (y<860),
    }
    a,b = DIAMETER[0]/1000*math.cos(ANGLE), DIAMETER[0]/1000*math.sin(ANGLE)
    d,e = -DIAMETER[1]/1000*math.sin(ANGLE), DIAMETER[1]/1000*math.cos(ANGLE)
    affine = (a,b,CENTRE[0]-500*(a+b),d,e,CENTRE[1]-500*(d+e))
    rectified = photo.transform((1000,1000), Image.Transform.AFFINE, affine, Image.Resampling.BICUBIC)
    rectified.save(QA/'reference-rectified.webp', quality=94)
    groups, fitted, comparison = [], {}, {}
    overlay = np.zeros((1000,1000,4),dtype=np.uint8)
    overlay[:,:,:] = [243,239,217,255]
    for name, source_mask in masks.items():
        mask = clean(source_mask.copy(), 512 if name == 'seedling' else 15)
        paths = contours(mask)
        group = element('g', id=f'tbt-{name}', fill=GREEN if name in ['seedling','planted'] else DARK, fill_rule='evenodd')
        data, count = '', 0
        for contour in paths:
            piece, n = path_for_contour(contour)
            data += piece+' '
            count += n
        group.append(element('path', d=data.strip()))
        groups.append(group)
        fitted[name] = data.strip()
        with tempfile.TemporaryDirectory(prefix='tree-mask-') as directory:
            path=Path(directory)/'mask.png'
            render(document([group]),path)
            rendered=np.asarray(Image.open(path).convert('RGBA'))
        vector_mask = (rendered[:,:,0] < 180) & (rendered[:,:,3] > 128)
        expected=np.asarray(Image.fromarray((source_mask*255).astype('uint8')).transform((1000,1000),Image.Transform.AFFINE,affine,Image.Resampling.NEAREST))>127
        union=np.logical_or(vector_mask,expected)
        overlap=np.logical_and(vector_mask,expected)
        comparison[name]={'contours':len(paths),'cubicCurves':count,'intersectionOverUnion':round(float(overlap.sum()/max(union.sum(),1)),5),'referenceInkPixels':int(expected.sum()),'renderedInkPixels':int(vector_mask.sum())}
        overlay[expected & ~vector_mask]=[215,75,66,255]
        overlay[vector_mask & ~expected]=[35,130,210,255]
        overlay[overlap]=[40,58,48,255]
    oval=ET.parse(str(HERE/'shared-forest-service-outlined.svg')).getroot()
    ids={node.get('id'):f'tbt-oval-{node.get("id")}' for node in oval.iter() if node.get('id')}
    for node in oval.iter():
        if ET.QName(node).localname == 'title' and node.text:
            node.text = node.text.replace('—', '·').replace(' - ', ' · ')
        for key,value in list(node.attrib.items()):
            if key=='id':
                node.set(key,ids[value])
            elif key in ('aria-labelledby', 'aria-describedby'):
                node.set(key, ' '.join(ids.get(token, token) for token in value.split()))
            else:
                for old,new in ids.items():
                    value=value.replace(f'url(#{old})',f'url(#{new})')
                    if value==f'#{old}': value=f'#{new}'
                node.set(key,value.replace('#ffffff',PAPER).replace('#FFFFFF',PAPER).replace('#000000',DARK))
    oval.set('x','389'); oval.set('y','639'); oval.set('width','228'); oval.set('height','289')
    oval.set('id','tbt-shared-oval')
    oval_group=element('g',id='tbt-forest-service')
    oval_group.append(oval)
    groups.append(oval_group)
    svg=document(groups)
    data=ET.tostring(svg,xml_declaration=True,encoding='utf-8',pretty_print=True)
    OUT.write_bytes(data)
    (HERE/'fitted-paths.json').write_text(json.dumps(fitted,indent=2)+'\n')
    render(svg,QA/'front-vector.png')
    Image.fromarray(overlay).save(QA/'ink-overlay.png')
    report={'artifact':'three-billionth-tree-1993','method':'Colour-separated source ink masks, affine normalization, noise cleanup and fitted cubic Bezier paths; shared Forest Service vector composited separately.','referenceSha256':hashlib.sha256((ART/'reference-front.webp').read_bytes()).hexdigest(),'artworkSha256':hashlib.sha256(data).hexdigest(),'referenceTransform':{'centre':CENTRE.tolist(),'sourceDiameter':DIAMETER.tolist(),'clockwiseCorrectionDegrees':3.5,'outputSize':[1000,1000]},'sharedOval':{'source':'https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service','variant':'Black & white','font':'Kabel Black','outlineSnapshotSha256':hashlib.sha256((HERE/'shared-forest-service-outlined.svg').read_bytes()).hexdigest(),'excludedFromPixelMatch':True},'paths':comparison,'limitations':['The photograph has dome and perspective distortion; the affine registration is an estimate.','Colour is not calibrated.','Pixel agreement is against masks used to derive the reconstruction, not an independent validation.','The requested shared oval intentionally differs from the printed specimen and is excluded from headline/seedling comparison.']}
    (QA/'artwork-validation.json').write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps({'svg':str(OUT),'groups':comparison},indent=2))


if __name__ == '__main__':
    main()
