"""Recover the former BCCDC Foundation mark from original PDF path objects.

The source's logo is already a self-contained clipped vector group. This script
copies that group and its clipping path from MuPDF's SVG export, without replacing
fonts, fitting curves, recolouring, or tracing pixels. Source SHA and group
structure are checked so another PDF cannot silently produce unrelated artwork.
"""
from pathlib import Path
import argparse
import copy
import hashlib
import json
import xml.etree.ElementTree as ET
import fitz
from PIL import Image, ImageChops

parser = argparse.ArgumentParser()
parser.add_argument('--source', type=Path, required=True)
parser.add_argument('--out', type=Path, required=True)
args = parser.parse_args()
ROOT = args.out.resolve()
ROOT.mkdir(parents=True, exist_ok=True)
SOURCE = args.source.resolve()
EXPECTED = "9ed195e0b6a2eabcdb843cc442f17c2a2badd9627aaa4bf9462e744f6e957a65"
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == EXPECTED
SVG = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG)
ns = {"s": SVG}
pdf = fitz.open(SOURCE)
page = pdf[19]
full = ET.fromstring(page.get_svg_image(text_as_path=True))
groups = [g for g in full.findall(".//s:g", ns) if g.get("clip-path") == "url(#clip_10)"]
assert len(groups) == 1
group = groups[0]
assert len(group.findall(".//s:path", ns)) == 44
assert not group.findall(".//s:image", ns)
assert not group.findall(".//s:use", ns)
clip = full.find(".//s:clipPath[@id='clip_10']", ns)
assert clip is not None
bounds = fitz.Rect(247, 668, 365, 738)
out = ET.Element(f"{{{SVG}}}svg", {
    "version": "1.1", "width": "118", "height": "70",
    "viewBox": "247 668 118 70", "role": "img",
    "aria-labelledby": "title desc"
})
ET.SubElement(out, f"{{{SVG}}}title", {"id": "title"}).text = "BCCDC Foundation for Public Health — 2019 report logo"
ET.SubElement(out, f"{{{SVG}}}desc", {"id": "desc"}).text = (
    "Original 44 native PDF paths from the Foundation's 2018–19 Annual Report, "
    "PDF page 20. Blue and green dotted symbol with outlined grey serif lettering. "
    "Path data, transforms, clipping and source colours retained. No tracing or redrawing."
)
defs = ET.SubElement(out, f"{{{SVG}}}defs")
defs.append(copy.deepcopy(clip))
out.append(copy.deepcopy(group))
target = ROOT / "bccdc-foundation-2019-native.svg"
target.write_text(ET.tostring(out, encoding="unicode") + "\n")

matrix = fitz.Matrix(4, 4)
reference = page.get_pixmap(matrix=matrix, clip=bounds, alpha=False)
reference.save(ROOT / "bccdc-foundation-2019-reference.png")
svgdoc = fitz.open(target)
render = svgdoc[0].get_pixmap(matrix=matrix, alpha=False)
render.save(ROOT / "bccdc-foundation-2019-vector.png")
ref_img = Image.open(ROOT / "bccdc-foundation-2019-reference.png").convert("RGB")
vec_img = Image.open(ROOT / "bccdc-foundation-2019-vector.png").convert("RGB")
assert ref_img.size == vec_img.size
mask_ref = ref_img.convert("L").point(lambda p: 255 if p < 245 else 0)
mask_vec = vec_img.convert("L").point(lambda p: 255 if p < 245 else 0)
inter = sum(1 for a,b in zip(mask_ref.getdata(), mask_vec.getdata()) if a and b)
union = sum(1 for a,b in zip(mask_ref.getdata(), mask_vec.getdata()) if a or b)
Image.blend(ref_img, vec_img, .5).save(ROOT / "bccdc-foundation-2019-overlay.png")
diff = ImageChops.difference(ref_img, vec_img)
diff.save(ROOT / "bccdc-foundation-2019-difference.png")
qa = {
    "source": SOURCE.name, "sourceSha256": EXPECTED, "page": 20,
    "bounds": list(bounds), "paths": 44, "rasterElements": 0,
    "textElements": 0, "method": "Copy native clipped PDF logo group from MuPDF SVG export",
    "renderDpi": 288, "renderSize": list(ref_img.size),
    "inkMaskThreshold": 245, "inkMaskIoU": inter / union,
    "pixelExact": diff.getbbox() is None,
    "output": target.name, "bytes": target.stat().st_size,
    "sha256": hashlib.sha256(target.read_bytes()).hexdigest()
}
(ROOT / "bccdc-foundation-2019-qa.json").write_text(json.dumps(qa, indent=2) + "\n")
print(json.dumps(qa, indent=2))
