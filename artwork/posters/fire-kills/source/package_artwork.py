"""Render/export and document the constructed Fire Kills vector."""
from pathlib import Path
import json
import shutil
import subprocess
import zipfile
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFont
from lxml import etree
import fitz

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'output'/'fire-kills'
WORK=ROOT/'work'
REFERENCE=ROOT/'upload'/'PDP05348.jpeg'

def font(size, bold=False):
    path='/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf'
    return ImageFont.truetype(path,size)

def wrap(draw,text,x,y,width,size=22,fill='#3D473F',spacing=9,bold=False):
    face=font(size,bold)
    words=text.split();line=''
    for word in words:
        trial=(line+' '+word).strip()
        if draw.textlength(trial,font=face)>width and line:
            draw.text((x,y),line,font=face,fill=fill);y+=size+spacing;line=word
        else:line=trial
    if line:
        draw.text((x,y),line,font=face,fill=fill);y+=size+spacing
    return y

def main():
    ref=Image.open(REFERENCE).convert('RGB').crop((193,48,713,568))
    ref.save(WORK/'reference-trim.png')
    grey=np.array(ref.convert('L'))
    labels,_=ndimage.label(grey<125)
    ids=[int(labels[y-48,x-193]) for x,y in [(260,460),(680,160),(690,540)]]
    refmask=np.isin(labels,ids)
    vecmask=np.array(Image.open(WORK/'flames-only.png').convert('L').resize((520,520),Image.Resampling.LANCZOS))<128
    inter=int((refmask&vecmask).sum());union=int((refmask|vecmask).sum())
    metrics={
        'method':'Binary flame silhouettes only; source crop x193 y48 width520 height520. Source grayscale threshold <125, vector threshold <128 after high-resolution rasterization and downsampling. Three connected source components selected by interior points. No registration optimisation. Typography and colours are excluded from this measure.',
        'first_pass_iou':0.9708861019877812,
        'final_flame_iou':inter/union,
        'final_flame_dice':2*inter/(int(refmask.sum())+int(vecmask.sum())),
        'source_only_pixels':int((refmask&~vecmask).sum()),
        'vector_only_pixels':int((vecmask&~refmask).sum()),
        'limitations':'Photo resolution, photographic distortion, antialiasing, and threshold selection affect these values. IoU is a silhouette-area overlap measure, not a claim of original-artwork or colour accuracy.'
    }
    (OUT/'comparison-metrics.json').write_text(json.dumps(metrics,indent=2)+'\n')
    diff=np.ones((520,520,3),dtype=np.uint8)*255
    diff[refmask&vecmask]=[54,61,56]
    diff[refmask&~vecmask]=[230,76,100]
    diff[vecmask&~refmask]=[5,168,200]
    diffim=Image.fromarray(diff)
    diffim.resize((1560,1560),Image.Resampling.NEAREST).save(OUT/'flame-difference.png')

    # A readable comparison sheet; individual vector files remain pure vector.
    sheet=Image.new('RGB',(2400,1770),'#F6F4EE')
    d=ImageDraw.Draw(sheet)
    d.text((70,48),'FIRE KILLS',font=font(56,True),fill='#17261D')
    d.text((72,121),'B.C. Forest Service  /  Vector reconstruction from PDP05348',font=font(24),fill='#526055')
    d.line((70,174,2330,174),fill='#CBD0C7',width=2)
    d.text((70,203),'01  SUPPLIED ARTWORK',font=font(25,True),fill='#17261D')
    d.text((1250,203),'02  RECONSTRUCTED COLOUR',font=font(25,True),fill='#17261D')
    d.text((70,246),'Trimmed to the square poster area',font=font(21),fill='#59685D')
    d.text((1250,246),'Editable paths with the reference colour assignments',font=font(21),fill='#59685D')
    n=1035
    sheet.paste(ref.resize((n,n),Image.Resampling.LANCZOS),(70,291))
    color=Image.open(OUT/'fire-kills-colour.png').convert('RGB')
    sheet.paste(color.resize((n,n),Image.Resampling.LANCZOS),(1250,291))
    d.rectangle((69,290,1105,1326),outline='#D2D6CD',width=1)
    d.rectangle((1249,290,2285,1326),outline='#D2D6CD',width=1)
    d.text((70,1370),'COLOUR REFERENCE',font=font(24,True),fill='#17261D')
    rows=[('#B83E24','Flames','#B83E24'),('#57982E','BE CAREFUL','#57982E'),('#000000','Title + attribution','#000000')]
    yy=1417
    for swatch,label,value in rows:
        d.rounded_rectangle((72,yy,108,yy+36),radius=3,fill=swatch)
        d.text((125,yy+2),label,font=font(22,True),fill='#17261D')
        d.text((445,yy+3),value,font=font(21),fill='#526055');yy+=56
    wrap(d,'RGB values are sampled approximations of the photographed swatches. The original printing inks and exact historical typeface are unverified.',72,1602,1015,21)
    d.text((1250,1370),'OVERLAY CHECK',font=font(24,True),fill='#17261D')
    sheet.paste(diffim.resize((275,275),Image.Resampling.NEAREST),(1250,1416))
    x=1552
    d.text((x,1418),f'{metrics["final_flame_iou"]*100:.2f}% flame silhouette overlap',font=font(25,True),fill='#17261D')
    wrap(d,'Intersection over union at the reference resolution; lettering and colour are excluded.',x,1463,715,21)
    yy=1544
    for c,txt in [('#363D38','Matched area'),('#E64C64','Reference only'),('#05A8C8','Reconstruction only')]:
        d.rectangle((x,yy+4,x+19,yy+23),fill=c)
        d.text((x+33,yy),txt,font=font(21),fill='#526055');yy+=40
    sheet.save(OUT/'fire-kills-comparison.png',optimize=True)

    # Vector-only print export, with nominal dimensions distinct from history.
    pdf=OUT/'fire-kills-colour.pdf'
    subprocess.run(['inkscape',str(OUT/'fire-kills-colour.svg'),'--export-type=pdf',f'--export-filename={pdf}','--export-text-to-path'],check=True,capture_output=True)
    doc=fitz.open(pdf)
    assert len(doc)==1
    assert len(doc[0].get_images())==0, 'Print PDF must contain no raster artwork'
    doc[0].get_pixmap(matrix=fitz.Matrix(1,1)).save(WORK/'final-pdf-check.png')
    # SVG checks: XML validity, unique IDs, no embedded bitmap or text nodes.
    for name in ['fire-kills-colour.svg','fire-kills-black-proof.svg']:
        tree=etree.parse(str(OUT/name));ns={'s':'http://www.w3.org/2000/svg'}
        assert not tree.findall('.//s:image',ns)
        assert not tree.findall('.//s:text',ns)
        ids=tree.xpath('//@id');assert len(ids)==len(set(ids))

    notes=f'''# FIRE KILLS - B.C. Forest Service

## Reconstruction

An editable vector recreation of the artwork in the user-supplied photograph
`PDP05348.jpeg` (946 x 616 pixels). Prepared 29 November 2026.

The finished poster is cropped to the square artwork. The mounting board,
blue production notes and leaders, photographic scale, and colour swatches
are documentary material and are omitted from the finished poster.

## Colour assignments established from the reference

| Element | Colour | Reference evidence |
| --- | --- | --- |
| All three flame shapes | Red-orange, #B83E24 | Orange swatch marked FLAMES; leaders point into the flame regions. |
| BE CAREFUL | Green, #57982E | Green swatch marked LETTERS; horizontal leader ends immediately to the right of BE CAREFUL. |
| FIRE KILLS | Black, #000000 | Upper-left BLACK LETTERS note points to both headline lines. |
| B.C. Forest Service | Black, #000000 | Lower-left BLACK LETTERS note points to the small attribution. |
| Background and negative spaces | White, #FFFFFF | No colour callout indicates a coloured background. |

The orange and green are approximate sRGB samples of the photographed swatches,
not verified original ink specifications. The photograph has paper ageing and
lighting effects; no Pantone, historic ink formula, CMYK separation, production
date, or artist is claimed. White is a clean-paper interpretation.

## Construction and editability

- Three flame paths are authored with cubic Bezier geometry. The internal
  opening in the large flame is a compound-path cut-out.
- The nine FIRE KILLS glyphs are constructed individually. The headline uses
  solid black lettering, a white separation gap, and a thin outer black keyline.
- BE CAREFUL uses individually fitted outlined Nimbus Sans Bold glyphs, with
  a constructed diagonal-leg R. The attribution uses fitted outlined Nimbus
  Sans Regular glyphs with a small weight adjustment. The exact historical
  typeface has not been identified.
- All visible lettering is paths: opening the SVG does not require a font.
  Letter shapes are editable as nodes, not as live text.
- Named layers separate the background, flames, title, green slogan, and
  black attribution. Change each group's fill to recolour it.
- The SVG contains no embedded bitmap. The print PDF also contains no raster
  artwork. No automatic raster-to-vector tracing was used.
- The nominal page size is 300 x 300 mm. This is an export size, not an
  assertion of the original poster dimensions. Scale proportionally as needed.

## Comparison and corrections

The source and reconstruction were checked at the same square crop
(x193, y48, 520 x 520 pixels). After the first overlay, the upper flame tips,
left opening, large lower opening, underside, and lower-right curl were
adjusted. The title separation and small attribution weight were also refined.

Flame-only silhouette intersection-over-union improved from 97.09% to
{metrics['final_flame_iou']*100:.2f}%. This is an area-overlap measurement at the
photograph's resolution, not a claim of complete design accuracy. It excludes
lettering and colours and is affected by threshold choice, the photographed
edges, and optical distortion. See `comparison-metrics.json` for the method.

`flame-difference.png` uses dark grey for matched area, pink for reference-only
area, and cyan for reconstruction-only area. Thin coloured edges show the
remaining differences. The supplied source is low resolution, so very small
letterform and curve details remain interpretive.

## Files

- `fire-kills-colour.svg`: primary layered vector artwork.
- `fire-kills-colour.pdf`: single-page vector print export, 300 mm square.
- `fire-kills-colour.png`: 2080 x 2080 pixel colour preview.
- `fire-kills-black-proof.svg` and `.png`: monochrome comparison version.
- `fire-kills-comparison.png`: reference, recreation, colour notes, and
  silhouette-difference comparison sheet.
- `flame-difference.png`: enlarged difference image.
- `palette.json`: colour values and assignments.
- `comparison-metrics.json`: measurement method and results.
- `source/`: reconstruction scripts and supplied reference photograph.

## Rebuilding

The finished SVG is standalone. Rebuilding is optional and requires Python,
FontTools, Inkscape, and Nimbus Sans OTF fonts in the standard URW font folder.
The packaging/comparison script also uses Pillow, NumPy, SciPy, lxml, and
PyMuPDF. The `source` folder preserves the working scripts with their original
relative layout documented in `source/README.md`.
'''
    (OUT/'README.md').write_text(notes,encoding='utf-8')
    source=OUT/'source';source.mkdir(exist_ok=True)
    for name in ['reconstruct.py','lettering.py','package_artwork.py']:
        shutil.copy2(WORK/name,source/name)
    shutil.copy2(REFERENCE,source/'PDP05348.jpeg')
    (source/'README.md').write_text('''# Optional rebuild layout

Place `reconstruct.py`, `lettering.py`, and `package_artwork.py` in a `work/`
folder. Place `PDP05348.jpeg` in a sibling `upload/` folder. From their parent
directory, run:

```sh
python work/reconstruct.py
python work/package_artwork.py
```

The scripts write `output/fire-kills/` and the complete ZIP package. Python
dependencies: fonttools, Pillow, numpy, scipy, lxml, pymupdf. Inkscape and
NimbusSans-Regular.otf / NimbusSans-Bold.otf in
`/usr/share/fonts/opentype/urw-base35/` are required for rebuilding only.
The delivered SVG/PDF do not require the scripts or fonts.
''',encoding='utf-8')
    archive=OUT.parent/'fire-kills-vector-package.zip'
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for path in sorted(OUT.rglob('*')):
            if path.is_file():z.write(path,Path('fire-kills')/path.relative_to(OUT))
    print(json.dumps({'flame_iou':metrics['final_flame_iou'],'pdf_pages':len(doc),'pdf_raster_images':len(doc[0].get_images()),'zip':str(archive),'zip_bytes':archive.stat().st_size,'file_count':len(list(OUT.rglob('*')))},indent=2))

if __name__=='__main__':main()
