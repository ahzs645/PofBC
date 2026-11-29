"""Copy the native 4VI reverse logo from its archived 2023 report."""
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
EXPECTED = "ab16eecd39e5d06de306bf997e9a18b6952248a7b0801db86f84a8f66263e8d1"
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == EXPECTED
SVG = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG)
ns = {"s": SVG}
doc = fitz.open(SOURCE)
page = doc[37]
assert len(page.get_drawings()) == 8
assert not page.get_image_info()
full = ET.fromstring(page.get_svg_image(text_as_path=True))
out = ET.Element(f"{{{SVG}}}svg", {
    "version": "1.1", "width": "68", "height": "29",
    "viewBox": "272 675 68 29", "role": "img", "aria-labelledby": "title desc"
})
ET.SubElement(out, f"{{{SVG}}}title", {"id": "title"}).text = "4VI — 2023 published reverse logo"
ET.SubElement(out, f"{{{SVG}}}desc", {"id": "desc"}).text = (
    "Seven original native path objects from page 38 of 4VI's 2022–2023 Impact "
    "Report, preserved in an Internet Archive capture of the publisher PDF. "
    "White lettering and lowest wave; teal, orange and purple upper waves. "
    "Original paths, transforms, clipping and source colours; no tracing or redrawing."
)
skipped_background = False
for child in full:
    if child.tag == f"{{{SVG}}}path" and child.get("fill") == "#003b49":
        assert not skipped_background
        skipped_background = True
        continue
    out.append(copy.deepcopy(child))
assert skipped_background
rendered_paths = len([p for p in out.findall(".//s:path",ns) if p.get("fill")])
assert rendered_paths == 7
assert not out.findall(".//s:image",ns)
target = ROOT / "4vi-2023-native-reverse.svg"
target.write_text(ET.tostring(out,encoding="unicode")+"\n")
matrix=fitz.Matrix(8,8)
clip=fitz.Rect(272,675,340,704)
page.get_pixmap(matrix=matrix,clip=clip).save(ROOT/"4vi-2023-reference.png")
s=fitz.open(target);s[0].get_pixmap(matrix=matrix,alpha=True).save(ROOT/"4vi-2023-transparent.png")
im=Image.open(ROOT/"4vi-2023-transparent.png").convert("RGBA")
bg=Image.new("RGBA",im.size,(0,59,73,255));bg.alpha_composite(im);bg=bg.convert("RGB")
bg.save(ROOT/"4vi-2023-vector.png")
ref=Image.open(ROOT/"4vi-2023-reference.png").convert("RGB")
assert ref.size==bg.size
Image.blend(ref,bg,.5).save(ROOT/"4vi-2023-overlay.png")
diff=ImageChops.difference(ref,bg);diff.save(ROOT/"4vi-2023-difference.png")
def ink(im):
    return [sum(abs(c-v) for c,v in zip(p,(0,59,73)))>40 for p in im.getdata()]
a,b=ink(ref),ink(bg)
iou=sum(x and y for x,y in zip(a,b))/sum(x or y for x,y in zip(a,b))
qa={"page":38,"bounds":list(clip),"paths":7,"rasterElements":0,"textElements":0,"renderDpi":576,"inkMaskIoU":iou,"sourceSha256":hashlib.sha256(SOURCE.read_bytes()).hexdigest(),"sourceBytes":SOURCE.stat().st_size,"outputSha256":hashlib.sha256(target.read_bytes()).hexdigest(),"outputBytes":target.stat().st_size,"method":"Copy native SVG-converted PDF path objects; remove only page background, retain original logo colours and clipping."}
(ROOT/"4vi-2023-qa.json").write_text(json.dumps(qa,indent=2)+"\n")
print(json.dumps(qa,indent=2))
