#!/usr/bin/env python3
"""Reproduce the verified BCRTC white corporate SVG from its pinned official PDF.

Dependencies: PyMuPDF, lxml, Pillow, numpy. No network access is performed.

Download the official source URL recorded in the accompanying provenance JSON as
bcrtc-2019-board.pdf, then run:
  python bcrtc-extract.py --source-dir /path/to/pdfs --output-dir /path/to/output

Both the input PDF SHA-256 and final SVG SHA-256 are required to match the
reviewed recovery. A changed source or different serializer stops the script.
Output includes the original SVG, source crop, proof render, and fresh metadata.
"""
import argparse
from pathlib import Path
from lxml import etree as E
from PIL import Image
import fitz,copy,hashlib,json,numpy as np
parser=argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument('--source-dir',type=Path,required=True)
parser.add_argument('--output-dir',type=Path,required=True)
args=parser.parse_args()
b=args.output_dir.resolve(); b.mkdir(parents=True,exist_ok=True)
pdf=args.source_dir.resolve()/'bcrtc-2019-board.pdf'
expected_source='83db0d47f57b3b95d16ff255a73beaeb161ba9d5d5092acb505e754f51052c38'
actual_source=hashlib.sha256(pdf.read_bytes()).hexdigest()
if actual_source!=expected_source:
 raise ValueError(f'Source PDF hash mismatch: expected {expected_source}, got {actual_source}')
doc=fitz.open(pdf);page=doc[11]
ns={'s':'http://www.w3.org/2000/svg'}
original=E.fromstring(page.get_svg_image(text_as_path=True).encode())
g=original.xpath('./s:g[@clip-path="url(#clip_2)"]',namespaces=ns)[0]
paths=g.xpath('./s:path',namespaces=ns)
assert len(paths)==56
selected=paths[-38:]
assert all(p.get('fill')=='#ffffff' for p in selected)
crop=fitz.Rect(1277.25,769.75,1541.25,842.25)
root=E.Element('{http://www.w3.org/2000/svg}svg',nsmap={None:ns['s']},version='1.1',viewBox='1277.25 769.75 264 72.5',width='264',height='72.5')
E.SubElement(root,'{http://www.w3.org/2000/svg}title').text='BCRTC — An Integrated Rapid Transit Company, official white signature'
E.SubElement(root,'{http://www.w3.org/2000/svg}desc').text='Original 38 filled paths extracted from TransLink Board presentation, 6 December 2019, PDF page 12; no tracing, raster imagery, live text or recolouring. Original rights remain with their owner.'
for p in selected:root.append(copy.deepcopy(p))
svg=b/'bcrtc-white-corporate-2019.svg';svg.write_bytes(E.tostring(root,xml_declaration=True,encoding='UTF-8',pretty_print=True))
expected_output='99dbb63431ec7e78b9bd2c9a64a63fc2056fdfd230c47fca244021cea77b7a6f'
actual_output=hashlib.sha256(svg.read_bytes()).hexdigest()
if actual_output!=expected_output:
 raise ValueError(f'SVG hash mismatch: expected {expected_output}, got {actual_output}; verify PyMuPDF/lxml versions before accepting a new serializer result')
render=fitz.open(svg);pix=render[0].get_pixmap(matrix=fitz.Matrix(4,4),alpha=True);pix.save(b/'bcrtc-white-corporate-2019-transparent.png')
im=Image.open(b/'bcrtc-white-corporate-2019-transparent.png').convert('RGBA');bg=Image.new('RGBA',im.size,(0,53,95,255));bg.alpha_composite(im);bg.convert('RGB').save(b/'bcrtc-white-corporate-2019-preview.png')
source=page.get_pixmap(matrix=fitz.Matrix(4,4),clip=crop);source.save(b/'bcrtc-white-corporate-2019-source-crop.png')
# Compare white artwork masks at equal scale and crop; not page background or glyph rasterization.
a=np.array(bg.convert('RGB'));c=np.array(Image.open(b/'bcrtc-white-corporate-2019-source-crop.png').convert('RGB'))
assert a.shape==c.shape
ma=a.min(axis=2)>180;mc=c.min(axis=2)>180
intersection=np.count_nonzero(ma & mc);union=np.count_nonzero(ma | mc)
result={
 'id':'bcrtc-white-corporate-2019','subjectId':'british-columbia-rapid-transit-company',
 'sourceUrl':'https://www.translink.ca/-/media/translink/documents/about-translink/governance-and-board/board-of-directors/board-minutes-and-reports/2019/december/19_12_06_master_presentation_final.pdf',
 'publisher':'TransLink','sourceTitle':'Quarterly Board Meeting presentation, December 6, 2019',
 'pdfPage':12,'sourceSha256':hashlib.sha256(pdf.read_bytes()).hexdigest(),'sourceBytes':pdf.stat().st_size,
 'sourceLocator':'PDF page 12, bottom-right white BCRTC corporate signature. Second clipped foreground group, last 38 native filled paths; background-layer duplicate excluded.',
 'sourceColourway':'white reverse','date':'2019-12-06','datePrecision':'day','dateKind':'sighting',
 'method':'PyMuPDF get_svg_image(text_as_path=True), select the 38 original BCRTC <path> nodes from the second foreground clipping group; retain d, transform, fill and fill-rule attributes unchanged. Tight viewBox only; source navy slide background excluded.',
 'cropPdfPoints':list(crop),'nativePathCount':38,'embeddedImageCount':0,'liveTextCount':0,'externalReferenceCount':0,
 'outputFile':svg.name,'outputBytes':svg.stat().st_size,'outputSha256':hashlib.sha256(svg.read_bytes()).hexdigest(),
 'sameNativeAttributes':all(dict(a.attrib)==dict(b.attrib) for a,b in zip(selected,root.xpath('./s:path',namespaces=ns))),
 'visualValidation':{'renderer':'PyMuPDF at 4×, source clip and SVG aligned to PDF pixel grid','pixelSize':[a.shape[1],a.shape[0]],'whiteArtworkMaskThreshold':180,'intersectionOverUnion':intersection/union,'pdfWhitePixels':int(mc.sum()),'svgWhitePixels':int(ma.sum()),'visuallyReviewed':True},
 'integrationNote':'Add as separately documented white native colourway/variant. It matches the corporate layout, not the SkyTrain service icon or TransLink identity. Do not recolour it to claim a source green-and-grey vector. Keep existing green/grey raster selectable. Use existing display pipeline for light-background treatment.',
 'rightsNote':'Original corporate artwork; no open licence or separate reuse permission established by this extraction.'
}
(b/'bcrtc-white-corporate-2019-provenance.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
