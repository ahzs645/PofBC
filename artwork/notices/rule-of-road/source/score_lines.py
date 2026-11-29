"""Score each typeset line of the finished SVGs against the scans. Review only; it shapes no artwork.

Scan ink is a local-contrast threshold (darker than its 61 px neighbourhood by 40, or darker than 120);
the 1921 scan is first deskewed by clean_y = source_y + 0.021 * (x - 521). Each line is compared inside
its measured box with a 1 px tolerant F1 of foreground pixels, and an ink ratio (vector / scan).
The ink ratio is lifted by print gain in the scans, so a ratio near 0.8 for regular-weight type is normal.

Run: python source/score_lines.py   (writes source/line-fit-scores.json)
"""
from pathlib import Path
import json
import numpy as np
import fitz
from PIL import Image
from scipy import ndimage as ndi

PACKAGE=Path(__file__).resolve().parents[1]
REPO=PACKAGE.parents[2]
SOURCES={'1920':('references/1920-source.jpg',None),'1921':('references/1921-source.png',(0.021,521))}

def scan_ink(path,deskew):
    g=np.asarray(Image.open(path).convert('L'),float)
    if deskew:
        yy,xx=np.mgrid[0:g.shape[0],0:g.shape[1]]
        g=ndi.map_coordinates(g,[yy-deskew[0]*(xx-deskew[1]),xx],order=1,cval=255)
    return (g<ndi.uniform_filter(g,61)-40)|(g<120)

def vector_ink(path,shape):
    page=fitz.open(path)[0];h,w=shape
    pm=page.get_pixmap(matrix=fitz.Matrix(w/page.rect.width,h/page.rect.height),alpha=False)
    return np.frombuffer(pm.samples,np.uint8).reshape(pm.h,pm.w,pm.n)[...,:3].mean(2)<128

def f1(scan,vec):
    p=(vec&ndi.binary_dilation(scan)).sum()/max(1,vec.sum());r=(scan&ndi.binary_dilation(vec)).sum()/max(1,scan.sum())
    return 2*p*r/max(1e-9,p+r)

def main():
    layout=json.loads((PACKAGE/'source/layout-words.json').read_text())
    out_path=PACKAGE/'source/line-fit-scores.json'
    previous=json.loads(out_path.read_text()) if out_path.exists() else {}
    out={'method':__doc__.strip().splitlines()[2:6]}
    for year,(src,deskew) in SOURCES.items():
        scan=scan_ink(PACKAGE/src,deskew)
        vec=vector_ink(REPO/'src/posters/rule-of-road'/f'rule-of-road-{year}.svg',scan.shape)
        lines={};num=den=0
        for line in layout[year]['lines']:
            x0,y0,x1,y1=line['box'];box=np.s_[y0-6:y1+6,x0-6:x1+6]
            score=f1(scan[box],vec[box]);ink=vec[box].sum()/max(1,scan[box].sum())
            lines[line['id']]={'font':line['font'],'f1':round(float(score),3),'ink_ratio':round(float(ink),2)}
            before=previous.get(year,{}).get('lines',{}).get(line['id'],{}).get('before')
            if before:lines[line['id']]['before']=before
            num+=score*scan[box].sum();den+=scan[box].sum()
        out[year]={'ink_weighted_f1':round(float(num/den),3),'lines':lines}
        if 'before' in previous.get(year,{}):out[year]['before']=previous[year]['before']
    out_path.write_text(json.dumps(out,indent=1,ensure_ascii=False)+'\n')
    for year in SOURCES:print(year,'ink-weighted line F1',out[year]['ink_weighted_f1'])

if __name__=='__main__':main()
