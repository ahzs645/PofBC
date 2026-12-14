"""Measure ink in the fixed rim frame. No image or part is fitted during scoring.

Run from any directory with Pillow, numpy, scipy and the project's resvg-js.
Pass a previous SVG as argv[1] to compare without the original Git history.
"""
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import xml.etree.ElementTree as ET

import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
DRAWING = "src/pins/forest-service/forest-service-75-years-1987.svg"
BASE = "1ec216b907e449df3050f9368dfd0f9f4856470e"
Y, X = np.ogrid[:1000, :1000]
ET.register_namespace("", "http://www.w3.org/2000/svg")
ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")


def rgba(image):
    with Image.open(image) as source:
        assert source.size == (1000, 1000)
        return np.asarray(source.convert("RGBA"), dtype=np.int16)


def ink(a):
    # Separate the dark green from the halftone trees, ivory paper and glare.
    r, g, _, alpha = a.transpose(2, 0, 1)
    return (r < 112) & (g - r > 12) & (alpha >= 128)


def forest(a):
    # Unobscured upper-right patch. The pale ink has less contrast in the photo.
    r, g, b, alpha = a[156:380, 529:813].transpose(2, 0, 1)
    return (r > 122) & (r < 198) & (g - r > 8) & (g - b > 4) & (alpha >= 128)


def source_masks(source):
    a = rgba(HERE / f"reference-{source}-registered.webp")
    dark = ink(a)
    # Fixed boundaries through the whitespace in each reference isolate the
    # three subjects. These boundaries never crop the candidate SVG layers.
    if source == "photo":
        oval = ((X-333)/176)**2 + ((Y-298)/209)**2 < 1
        split = np.where(X < 505, 575, 530)
    else:
        oval = ((X-343)/175)**2 + ((Y-329)/220)**2 < 1
        split = np.where(X < 510, 611, 580)
    ribbon = dark & ~oval & (Y >= 400) & (Y < split) & (X >= 120) & (X < 550)
    slogan = dark & (Y >= np.where(X < 550, split, 490)) & (Y < 825) & (X > 95) & (X < 933)
    # Recover the light lettering enclosed by the dark band. Close tiny breaks
    # from halftoning and exclude speckles or the open seams at panel edges.
    enclosed = nd.binary_fill_holes(nd.binary_closing(ribbon, iterations=2)) & ~ribbon
    labels, _ = nd.label(enclosed)
    letters = enclosed & (np.bincount(labels.ravel())[labels] >= 100)
    # Discard isolated flecks only after finding letters. Closing a broken
    # band relies on fragments of ink along the lightest fold.
    specks, _ = nd.label(ribbon)
    ribbon &= np.bincount(specks.ravel())[specks] >= 12
    return {"oval": dark & oval, "ribbon": ribbon,
            "75 YEARS": letters & (X >= 227) & (X < 452),
            "dates": letters & ((X < 227) | (X >= 452)),
            "slogan": slogan, "trees": forest(a)}


def render(svg, layer):
    root = ET.fromstring(svg)
    for child in list(root):
        if child.tag.endswith("}g") and child.get("id") != f"fs75-{layer}":
            root.remove(child)
    data = subprocess.check_output([
        "node", "-e", """const {Resvg} = require('@resvg/resvg-js')
        process.stdout.write(new Resvg(require('fs').readFileSync(0)).render().asPng())"""
    ], input=ET.tostring(root), cwd=ROOT)
    return rgba(io.BytesIO(data))


def vector_masks(svg):
    a = render(svg, "ribbon")
    letters = (a[:, :, 0] > 135) & (a[:, :, 3] >= 128)
    return {"oval": ink(render(svg, "emblem")), "ribbon": ink(a),
            "75 YEARS": letters & (X >= 227) & (X < 452),
            "dates": letters & ((X < 227) | (X >= 452)),
            "slogan": ink(render(svg, "slogan")), "trees": forest(render(svg, "trees"))}


def bounds(mask):
    y, x = np.nonzero(mask)
    return [int(x.min()), int(y.min()), int(x.max()) + 1, int(y.max()) + 1]


def score(a, b):
    return round(float((a & b).sum() / (a | b).sum()), 4)


if __name__ == "__main__":
    previous = (Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else
                subprocess.check_output(["git", "show", f"{BASE}:{DRAWING}"], cwd=ROOT))
    candidates = {"before": previous, "after": (ROOT / DRAWING).read_bytes()}
    masks = {k: vector_masks(svg) for k, svg in candidates.items()}
    result = {
        "method": "Ink intersection over union in the original 1000 x 1000 rim frame. "
                  "No per-layer alignment. Trees use only x529–813, y156–380. "
                  "Glare, perspective, halftone, the watermark and mask thresholds affect scores.",
        "sha256": {k: hashlib.sha256(svg).hexdigest() for k, svg in candidates.items()},
        "ribbonBoundsXYXYExclusive": {k: bounds(m["ribbon"]) for k, m in masks.items()},
        "overlap": {}
    }
    for source in ("photo", "clean"):
        ref = source_masks(source)
        result["ribbonBoundsXYXYExclusive"][source] = bounds(ref["ribbon"])
        result["overlap"][source] = {
            name: {k: score(m[name], target) for k, m in masks.items()}
            for name, target in ref.items()
        }
    output = json.dumps(result, indent=2, ensure_ascii=False)
    (HERE / "photo-overlap.json").write_text(output + "\n")
    print(output)
