"""Measure the sign against manual scan landmarks and the reconstructed poster's silhouettes.

Run beside forest-poster.svg and landmarks.csv with Python 3, NumPy, Pillow and Inkscape 1.2+.
An optional first argument selects an explicit path to the PofBC sign SVG.
"""
import csv
import hashlib
import io
import json
import subprocess
import sys
from pathlib import Path
from xml.etree import ElementTree as ET

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
SIGN = HERE / "reference/pofbc-sign.svg"
if not SIGN.is_file():
    SIGN = HERE / "../../../../src/posters/forest-service/enjoy-protect-forests.svg"
POSTER = HERE / "forest-poster.svg"
W, H, SCALE = 747, 950, 4
SVG = "{http://www.w3.org/2000/svg}"
ET.register_namespace("", SVG[1:-1])
ET.register_namespace("inkscape", "http://www.inkscape.org/namespaces/inkscape")
OLD_ART = ["smiling-tree", "forest-character", "flowers"]
NEW_ART = ["evergreen", "tree-face", "visitor", "embrace", "portrait", "flowers"]
HEAD = ["reconstructed-headline"]
SHA = "b02a8b2a7bae894294513d6b6bda2747640eedf2244b5aed2dd28d77ccca324e"


def read_svg(filename, ids, matrix):
    """Isolate opaque vector elements, with no paper, in common poster coordinates."""
    root = ET.parse(filename).getroot()
    cropped = ET.Element(SVG+"svg", width=str(W), height=str(H), viewBox=f"0 0 {W} {H}")
    group = ET.SubElement(cropped, SVG+"g", transform="matrix(%s)" % " ".join(map(str, matrix)))
    for id_ in ids:
        part = root.find(f".//*[@id='{id_}']")
        if part is None:
            raise ValueError(id_)
        group.append(part)
    return ET.tostring(cropped, encoding="utf-8")


def footprint(filename, ids, matrix):
    """Render to a temporary in-memory alpha mask. Never extract contours or write artwork."""
    result = subprocess.run(
        ["inkscape", "--pipe", "--export-type=png", "--export-filename=-",
         "--export-background-opacity=0", f"--export-width={W*SCALE}"],
        input=read_svg(filename, ids, matrix), capture_output=True, check=True)
    with Image.open(io.BytesIO(result.stdout)) as im:
        assert im.size == (W*SCALE, H*SCALE)
        return np.asarray(im.getchannel("A")) >= 128


def compare(sign_ids, poster_ids, transforms, bottom=H):
    poster = footprint(POSTER, poster_ids, [1, 0, 0, 1, 0, 0])[:bottom*SCALE]
    results = {}
    for name, matrix in transforms.items():
        sign = footprint(SIGN, sign_ids, matrix)[:bottom*SCALE]
        both = int(np.count_nonzero(sign & poster))
        union = int(np.count_nonzero(sign | poster))
        results[name] = dict(intersection=both, union=union, iou=round(both/union, 6))
    return results


def calculate():
    if hashlib.sha256(SIGN.read_bytes()).hexdigest() != SHA:
        raise ValueError("This sign differs from the measured PofBC file. Check the landmarks first.")
    with (HERE/"landmarks.csv").open(encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    points = np.array([[float(r[k]) for k in ("sign_x","sign_y","scan_x","scan_y")] for r in rows])
    src = np.column_stack([points[:, :2], np.ones(len(rows))])
    target = points[:, 2:]
    groups = np.array([r["set"] for r in rows])
    fit = groups == "fit"
    matrix = np.linalg.lstsq(src[fit], target[fit], rcond=None)[0]
    predicted = src @ matrix
    residual = np.linalg.norm(predicted-target, axis=1)
    data = dict(sign_sha256=SHA, poster_sha256=hashlib.sha256(POSTER.read_bytes()).hexdigest(),
                grid=[W, H], samples_per_axis=SCALE, alpha_cutoff=128,
                renderer=subprocess.check_output(["inkscape","--version"], text=True).strip(),
                affine_svg=matrix.flatten().round(9).tolist())
    for name in ("fit","check","layout"):
        errors = residual[groups == name]
        data[name] = dict(n=len(errors), median_px=round(float(np.median(errors)),3),
                          rms_px=round(float(np.mean(errors**2)**.5),3),
                          max_px=round(float(errors.max()),3))
    data["landmarks"] = [
        dict(**row, aligned_x=round(float(x),2), aligned_y=round(float(y),2), error_px=round(float(e),2))
        for row, (x,y), e in zip(rows, predicted, residual)]
    # Fit the complete sign headline to the poster headline box as a single object.
    page = [W/1122,0,0,H/1402,0,0]
    sx, sy = (703.1-33.8)/914, 65/87
    title = [sx,0,0,sy,33.8-105*sx,5-109*sy]
    data["page_svg"] = page
    data["headline_svg"] = title
    data["illustration"] = compare(OLD_ART, NEW_ART, {"sheet":page,"crown":data["affine_svg"]})
    data["upper_crown"] = compare(OLD_ART, NEW_ART, {"crown": data["affine_svg"]}, bottom=475)
    data["headline"] = compare(HEAD, HEAD, {"box":title})
    data["badge"] = dict(sign_width=round(882*.147856,2),poster_width=round(882*.054,2))
    return data


if __name__ == "__main__":
    if len(sys.argv) > 1:
        SIGN = Path(sys.argv[1]).resolve()
    print(json.dumps(calculate(), ensure_ascii=False, indent=2))
