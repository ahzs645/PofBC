#!/usr/bin/env python3
"""Reproduce the verified Gold River and Kent original-path SVG extractions.

Dependencies: PyMuPDF, lxml, Pillow, numpy. No network access is performed.

Download the two official PDFs named gold-river-brochure.pdf and kent-ocp-2025.pdf
from the URLs in the accompanying per-asset provenance JSON, then run:
  python municipal-extract.py --source-dir /path/to/pdfs --output-dir /path/to/output

The script verifies input PDF SHA-256 hashes and every final SVG SHA-256. Changed
sources or non-identical serializer output are rejected. Preview backgrounds are
for inspection only; the production SVGs retain original gold or white paths.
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
source_dir=args.source_dir.resolve()
b=args.output_dir.resolve(); b.mkdir(parents=True,exist_ok=True)
ns={'s':'http://www.w3.org/2000/svg'}
expected_sources={
 'gold-river-brochure.pdf':'626fadca42c676bf2c08d87665f1b83f95289bb8923d396d017ca20ba82607ec',
 'kent-ocp-2025.pdf':'ce4626fd3ed30beda1439c11725ca0d91856ae7b09db7a1d29b77178ab70c2a3'
}
expected_outputs={
 'gold-river-stacked-gold-2022':'e1a876d1e2bc94635888d207234957492907419730071e5b21b228acb54237d3',
 'gold-river-horizontal-rooted-in-nature-2022':'4e774cd272f50566ebc7fc897c5cccc7a92a04f4965aa8e62167e9eb5ea7cd10',
 'kent-agassiz-white-ocp-2025':'0564028a745ada1773598bb18a14a02f360ac199435396a3d45c2b46e2caae30'
}
for name,expected in expected_sources.items():
 actual=hashlib.sha256((source_dir/name).read_bytes()).hexdigest()
 if actual!=expected:
  raise ValueError(f'Source PDF hash mismatch for {name}: expected {expected}, got {actual}')
items=[
 {'id':'gold-river-stacked-gold-2022','subjectId':'municipality-gold-river','pdf':'gold-river-brochure.pdf','page':1,'url':'https://goldriver.ca/wp-content/uploads/2022/03/brochure.pdf','title':'Village of Gold River visitor brochure','publisher':'Village of Gold River','select':'gold','paths':22,'crop':[400,388,1184,776],'scale':2,'fill':'#eabe67','previewBg':[47,87,73],'label':'Gold River stacked gold wordmark with tree-ring O','relation':'Matching stacked website design; candidate preferredVector of source-recovered-municipal-gold-river-website-logo. Excludes surrounding Welcome To text and decorative separator.', 'dateNote':'Publication sighting from brochure hosted under /2022/03/. Exact publication and design-adoption dates are unverified.'},
 {'id':'gold-river-horizontal-rooted-in-nature-2022','subjectId':'municipality-gold-river','pdf':'gold-river-brochure.pdf','page':4,'url':'https://goldriver.ca/wp-content/uploads/2022/03/brochure.pdf','title':'Village of Gold River visitor brochure','publisher':'Village of Gold River','select':'gold','paths':36,'crop':[5582,2927,6598,3141],'scale':2,'fill':'#eabe67','previewBg':[47,87,73],'label':'Gold River horizontal gold Rooted in Nature signature','relation':'Separate horizontal layout with tagline, not a replacement for the stacked design.','dateNote':'Publication sighting from brochure hosted under /2022/03/. Exact publication and design-adoption dates are unverified.'},
 {'id':'kent-agassiz-white-ocp-2025','subjectId':'municipality-kent','pdf':'kent-ocp-2025.pdf','page':1,'url':'https://www.kentbc.ca/media/2m3dsbwb/official-community-plan_2025-update.pdf','title':'District of Kent Official Community Plan, 2025 update','publisher':'District of Kent','select':'last5','paths':5,'crop':[473,662,545,730],'scale':8,'fill':'#ffffff','previewBg':[0,99,81],'label':'District of Kent–Agassiz white cover signature','relation':'Separate white source colourway of the existing institutional design. Keep full-colour raster; do not derive a purported full-colour source vector by recolouring.','dateNote':'Seen on the 2025 OCP update cover. This is not an adoption date.'}
]
results=[]
for it in items:
 pdf=source_dir/it['pdf'];doc=fitz.open(pdf);page=doc[it['page']-1]
 original=E.fromstring(page.get_svg_image(text_as_path=True).encode());paths=original.xpath('.//s:path[not(ancestor::s:defs)]',namespaces=ns)
 selected=[p for p in paths if p.get('fill')==it['fill']] if it['select']=='gold' else paths[-5:]
 assert len(selected)==it['paths'];assert all(x.get('fill')==it['fill'] for x in selected)
 assert all(not n.get('transform') for x in selected for n in x.iterancestors())
 crop=fitz.Rect(it['crop']);vb=' '.join(str(float(v)).rstrip('0').rstrip('.') for v in [crop.x0,crop.y0,crop.width,crop.height])
 root=E.Element('{http://www.w3.org/2000/svg}svg',nsmap={None:ns['s']},version='1.1',viewBox=vb,width=str(crop.width),height=str(crop.height))
 E.SubElement(root,'{http://www.w3.org/2000/svg}title').text=it['label']
 E.SubElement(root,'{http://www.w3.org/2000/svg}desc').text=f"Original {it['paths']} native filled paths extracted from {it['publisher']}, {it['title']}, PDF page {it['page']}. No tracing, font replacement or recolouring; unrelated page background excluded. Original rights remain with their owner."
 for x in selected:root.append(copy.deepcopy(x))
 svg=b/(it['id']+'.svg');svg.write_bytes(E.tostring(root,xml_declaration=True,encoding='UTF-8',pretty_print=True))
 expected=expected_outputs[it['id']];actual=hashlib.sha256(svg.read_bytes()).hexdigest()
 if actual!=expected:
  raise ValueError(f'SVG hash mismatch for {it["id"]}: expected {expected}, got {actual}; verify PyMuPDF/lxml versions before accepting a new serializer result')
 sdoc=fitz.open(svg);pix=sdoc[0].get_pixmap(matrix=fitz.Matrix(it['scale'],it['scale']),alpha=True);tp=b/(it['id']+'-transparent.png');pix.save(tp)
 im=Image.open(tp).convert('RGBA');bg=Image.new('RGBA',im.size,tuple(it['previewBg'])+(255,));bg.alpha_composite(im);bg.convert('RGB').save(b/(it['id']+'-preview.png'))
 page.get_pixmap(matrix=fitz.Matrix(it['scale'],it['scale']),clip=crop).save(b/(it['id']+'-source-crop.png'))
 a=np.asarray(bg.convert('RGB'));c=np.asarray(Image.open(b/(it['id']+'-source-crop.png')).convert('RGB'));assert a.shape==c.shape
 if it['fill']=='#eabe67':ma=(a[:,:,0]>180)&(a[:,:,1]>140)&(a[:,:,2]<160);mc=(c[:,:,0]>180)&(c[:,:,1]>140)&(c[:,:,2]<160)
 else:ma=a.min(axis=2)>240;mc=c.min(axis=2)>240
 iou=int(np.count_nonzero(ma&mc))/int(np.count_nonzero(ma|mc))
 res={'id':it['id'],'subjectId':it['subjectId'],'label':it['label'],'sourceUrl':it['url'],'publisher':it['publisher'],'sourceTitle':it['title'],'pdfPage':it['page'],'sourceBytes':pdf.stat().st_size,'sourceSha256':hashlib.sha256(pdf.read_bytes()).hexdigest(),'sourcePdfMetadata':doc.metadata,'cropPdfPoints':it['crop'],'nativePathCount':it['paths'],'embeddedImageCount':0,'liveTextCount':0,'externalReferenceCount':0,'originalFill':it['fill'],'method':'PyMuPDF get_svg_image(text_as_path=True), copy only the verified native logo path elements with every original attribute unchanged. No ancestor transforms apply. Remove unrelated page content and tighten viewBox; no tracing, font substitution, shape editing or recolouring.','outputFile':svg.name,'outputBytes':svg.stat().st_size,'outputSha256':hashlib.sha256(svg.read_bytes()).hexdigest(),'sameNativeAttributes':all(dict(a.attrib)==dict(b.attrib) for a,b in zip(selected,root.xpath('./s:path',namespaces=ns))),'dateNote':it['dateNote'],'integrationNote':it['relation'],'visualValidation':{'renderer':'PyMuPDF','scale':it['scale'],'pixelSize':[a.shape[1],a.shape[0]],'artworkMaskIoU':iou,'visuallyReviewed':False},'rightsNote':'Official public publication; extraction does not establish an open licence or separate reuse permission.'}
 (b/(it['id']+'-provenance.json')).write_text(json.dumps(res,ensure_ascii=False,indent=2)+'\n');results.append(res)
 print(it['id'],svg.stat().st_size,'paths',it['paths'],'IoU',iou)
(b/'recovery-manifest.json').write_text(json.dumps({'checkedAt':'2026-12-11','assets':results},ensure_ascii=False,indent=2)+'\n')
