#!/usr/bin/env python3
"""Build the 1987 Forest Service anniversary button from reusable vector parts.

Run from any directory. Requires fontTools and the two documented URW fonts.
No image tracing, bitmap embedding, or historical font identification is involved.
"""

from __future__ import annotations

import argparse
import copy
import hashlib
import math
from pathlib import Path
import xml.etree.ElementTree as ET

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SOURCE = ROOT / "src/pins/forest-service/three-billionth-tree-1993.svg"
OUTPUT = ROOT / "src/pins/forest-service/forest-service-75-years-1987.svg"
SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"
ET.register_namespace("", SVG_NS)
ET.register_namespace("xlink", XLINK_NS)

PAPER = "#F5F4E9"
INK = "#245E2D"
TREES = "#B3CBAF"


def element(parent, tag, attributes=None, text=None):
    node = ET.SubElement(parent, f"{{{SVG_NS}}}{tag}", attributes or {})
    if text is not None:
        node.text = text
    return node


def number(value):
    return f"{value:.5f}".rstrip("0").rstrip(".")


class Face:
    def __init__(self, path):
        self.path = Path(path)
        self.font = TTFont(self.path)
        self.glyphs = self.font.getGlyphSet()
        self.cmap = self.font.getBestCmap()
        self.upem = self.font["head"].unitsPerEm

    def glyph_name(self, char):
        return self.cmap[ord(char)]

    def advance(self, char):
        return self.font["hmtx"].metrics[self.glyph_name(char)][0]

    def line(self, parent, text, box, group_id):
        """Fit unhinted outline geometry to a measured rectangular ink box."""
        bounds = BoundsPen(self.glyphs)
        cursor = 0
        for char in text:
            self.glyphs[self.glyph_name(char)].draw(
                TransformPen(bounds, (1, 0, 0, 1, cursor, 0))
            )
            cursor += self.advance(char)
        left, bottom, right, top = bounds.bounds
        x, y, width, height = box
        sx, sy = width / (right - left), height / (top - bottom)
        run = element(parent, "g", {"id": group_id, "aria-label": text})
        pen = SVGPathPen(self.glyphs, ntos=number)
        cursor = 0
        for char in text:
            self.glyphs[self.glyph_name(char)].draw(
                TransformPen(pen, (sx, 0, 0, -sy,
                                   x + (cursor - left) * sx, y + top * sy))
            )
            cursor += self.advance(char)
        element(run, "path", {"d": pen.getCommands()})
        return run

    def curved(self, parent, text, centre_angle, size, group_id,
               cx=350, cy=267, rx=217, ry=265, tracking=0.5):
        """Set individually outlined characters along the lower elliptical arc."""
        scale = size / self.upem
        advances = [self.advance(char) * scale for char in text]
        length = sum(advances) + tracking * (len(text) - 1)
        centre = math.radians(centre_angle)
        # An arc-length lookup keeps the side years and central words evenly set.
        steps = 4000
        angles = [-math.pi / 2 + i * math.pi / steps for i in range(steps + 1)]
        lengths = [0.0]
        for a, b in zip(angles, angles[1:]):
            middle = (a + b) / 2
            lengths.append(lengths[-1] + (b - a) * math.hypot(
                rx * math.cos(middle), ry * math.sin(middle)))
        centre_index = round((centre + math.pi / 2) / math.pi * steps)
        start = lengths[centre_index] - length / 2
        run = element(parent, "g", {"id": group_id, "aria-label": text})
        cursor = 0.0
        for char, advance in zip(text, advances):
            desired = start + cursor + advance / 2
            idx = min(range(len(lengths)), key=lambda i: abs(lengths[i] - desired))
            angle = angles[idx]
            x, y = cx + rx * math.sin(angle), cy + ry * math.cos(angle)
            tangent = math.atan2(-ry * math.sin(angle), rx * math.cos(angle))
            cos_t, sin_t = math.cos(tangent), math.sin(tangent)
            pen = SVGPathPen(self.glyphs, ntos=number)
            # font y points up; SVG y points down. Centre each glyph on its advance.
            self.glyphs[self.glyph_name(char)].draw(TransformPen(pen, (
                scale * cos_t, scale * sin_t,
                scale * sin_t, -scale * cos_t,
                x - advance * cos_t / 2, y - advance * sin_t / 2,
            )))
            if pen.getCommands():
                element(run, "path", {"d": pen.getCommands()})
            cursor += advance + tracking


def reused_emblem(parent):
    source_root = ET.parse(SOURCE).getroot()
    original = next(node for node in source_root.iter()
                    if node.get("id") == "tbt-forest-service")
    emblem = copy.deepcopy(original)
    source_paths = [node.get("d") for node in emblem.iter()
                    if node.tag == f"{{{SVG_NS}}}path"]
    # Reuse geometry verbatim. Only identifiers, paint and placement change.
    id_map = {node.get("id"): "fs75-" + node.get("id").removeprefix("tbt-")
              for node in emblem.iter() if node.get("id")}
    id_map["tbt-forest-service"] = "fs75-emblem"
    for node in emblem.iter():
        for key, value in list(node.attrib.items()):
            if key == "id":
                node.set(key, id_map[value])
            else:
                for old_id, new_id in id_map.items():
                    value = value.replace(f"url(#{old_id})", f"url(#{new_id})")
                    if value == f"#{old_id}":
                        value = f"#{new_id}"
                value = value.replace("#24251E", INK).replace("#F3EFD9", PAPER)
                node.set(key, value)
        # The shared source is already outlined; remove leftover font presentation
        # properties so the exported asset advertises no external font dependency.
        if "style" in node.attrib and "font" in node.get("style"):
            node.attrib.pop("style")
    emblem.set("fill", INK)
    nested = next(child for child in emblem if child.tag == f"{{{SVG_NS}}}svg")
    # Flatten the source viewport into a transformed group. This is equivalent
    # to x=178, y=74, width=350, height=432 with its -10 -10 696 864 viewBox;
    # keeping a nested SVG gives some SVG consumers misleading group bounds.
    nested.tag = f"{{{SVG_NS}}}g"
    for attribute in ["viewBox", "width", "height", "x", "y", "version"]:
        nested.attrib.pop(attribute, None)
    nested.set("transform", "translate(184 79) scale(0.5)")
    # Background trees must not show inside the silhouette or lettering ring.
    emblem.insert(0, ET.Element(f"{{{SVG_NS}}}ellipse", {
        "cx": "353", "cy": "290", "rx": "172", "ry": "213", "fill": PAPER
    }))
    copied_paths = [node.get("d") for node in emblem.iter()
                    if node.tag == f"{{{SVG_NS}}}path"]
    assert source_paths == copied_paths, "Shared emblem path geometry changed"
    parent.append(emblem)
    return len(source_paths), hashlib.sha256("\n".join(source_paths).encode()).hexdigest()


def background(parent):
    trees = element(parent, "g", {
        "id": "fs75-trees", "fill": TREES, "clip-path": "url(#fs75-face-clip)"
    })
    # Increasing scale and staggered rows reproduce the photographed perspective
    # motif. Their arrangement is manually reconstructed, not photo-extracted.
    rows = [
        (-13, 25, 22, 99, 33),
        (32, 34, 29, 97, 79),
        (85, 45, 38, 99, 29),
        (149, 61, 52, 98, 78),
        (226, 83, 70, 102, 29),
        (314, 112, 91, 106, 80),
        (415, 149, 126, 133, 22),
        (535, 190, 166, 169, 95),
        (586, 245, 265, 191, 17),
    ]
    for row_number, (top, height, width, step, offset) in enumerate(rows, 1):
        row = element(trees, "g", {"id": f"fs75-tree-row-{row_number:02}"})
        for x in range(offset - 2 * step, 1000 + 2 * step, step):
            base = top + height * 0.86
            stem = width * 0.10
            # The short trunk is visible wherever it is not overlapped by the next row.
            d = (f"M{x} {top} L{x + width / 2} {number(base)} "
                 f"H{number(x + stem)} V{top + height} "
                 f"H{number(x - stem)} V{number(base)} H{x - width / 2} Z")
            element(row, "path", {"d": d})
    element(trees, "path", {"d": "M0 796 H1000 V1000 H0 Z"})


def ribbon(parent, font):
    group = element(parent, "g", {"id": "fs75-ribbon", "fill": INK})
    element(group, "path", {
        "id": "fs75-ribbon-band",
        "d": ("M146 393 Q166 402 187 379 "
              "C217 435 277 484 350 491 "
              "C426 483 488 437 519 385 Q534 405 550 402 "
              "C524 469 463 522 399 540 Q350 554 301 541 "
              "C226 522 172 463 146 393 Z")
    })
    seams = element(group, "g", {"id": "fs75-ribbon-folds", "fill": "none",
                                  "stroke": PAPER, "stroke-width": "1.4", "opacity": "0.65"})
    element(seams, "path", {"d": "M227 462 L216 499 M473 465 L484 501"})
    letters = element(group, "g", {"id": "fs75-ribbon-lettering", "fill": PAPER,
                                    "stroke": PAPER, "stroke-width": "0.7",
                                    "stroke-linejoin": "round"})
    font.curved(letters, "1912", -50, 39, "fs75-year-1912", tracking=0.1)
    font.curved(letters, "75 YEARS", 0, 44, "fs75-anniversary", tracking=0.0)
    font.curved(letters, "1987", 50, 39, "fs75-year-1987", tracking=0.1)


def build(args):
    slogan_font = Face(args.slogan_font)
    ribbon_font = Face(args.ribbon_font)
    root = ET.Element(f"{{{SVG_NS}}}svg", {
        "viewBox": "0 0 1000 1000", "width": "1000", "height": "1000",
        "role": "img", "aria-labelledby": "fs75-title fs75-description"
    })
    element(root, "title", {"id": "fs75-title"},
            "Forest Service 75 years, 1912–1987: Managing For The Future")
    element(root, "desc", {"id": "fs75-description"},
            "Modern vector reconstruction of a photographed British Columbia Forest Service "
            "anniversary button. Reuses the existing PofBC Forest Service oval path geometry. "
            "The background conifers and ribbon are constructed geometry; the slogan uses "
            "outlined Nimbus Roman Bold Italic and the ribbon outlined URW Bookman Demi, "
            "both disclosed approximations, not identified original typefaces. Colours, "
            "layout and normalization are interpreted. No embedded raster or external fonts.")
    defs = element(root, "defs", {"id": "fs75-definitions"})
    clip = element(defs, "clipPath", {"id": "fs75-face-clip"})
    element(clip, "circle", {"cx": "500", "cy": "500", "r": "500"})
    paper = element(root, "g", {"id": "fs75-paper", "fill": PAPER})
    element(paper, "circle", {"cx": "500", "cy": "500", "r": "500"})
    background(root)
    count, digest = reused_emblem(root)
    ribbon(root, ribbon_font)
    slogan = element(root, "g", {"id": "fs75-slogan", "fill": INK,
                                  "transform": "rotate(-4 510 649)"})
    slogan_font.line(slogan, "Managing For", (153, 552, 727, 112), "fs75-slogan-first")
    slogan_font.line(slogan, "The Future", (304, 661, 572, 110), "fs75-slogan-second")
    element(slogan, "path", {"id": "fs75-opening-quote",
                            "d": "M117 571 H131 L115 603 H101 Z M139 571 H153 L137 603 H123 Z"})
    element(slogan, "path", {"id": "fs75-closing-quote",
                            "d": "M889 660 H903 L887 692 H873 Z M911 660 H925 L909 692 H895 Z"})
    root.insert(2, ET.Element(f"{{{SVG_NS}}}metadata", {
        "id": "fs75-provenance",
        "data-reconstruction": "true",
        "data-source-path": SOURCE.relative_to(ROOT).as_posix(),
        "data-shared-path-count": str(count),
        "data-shared-path-sha256": digest,
    }))
    ids = [node.get("id") for node in root.iter() if node.get("id")]
    assert len(ids) == len(set(ids))
    assert all(value.startswith("fs75-") for value in ids)
    assert not any(node.tag.rsplit("}", 1)[-1] in {"image", "text", "foreignObject"}
                   for node in root.iter())
    ET.indent(root, space="  ")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    ET.ElementTree(root).write(OUTPUT, encoding="utf-8", xml_declaration=True)
    print(f"Wrote {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size:,} bytes)")
    print(f"Reused {count} shared emblem paths unchanged; SHA-256 {digest}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--slogan-font", default="/usr/share/fonts/opentype/urw-base35/NimbusRoman-BoldItalic.otf")
    parser.add_argument("--ribbon-font", default="/usr/share/fonts/opentype/urw-base35/URWBookman-Demi.otf")
    build(parser.parse_args())
