#!/usr/bin/env python3
"""Build the 1987 Forest Service anniversary button from reusable vector parts.

Run from any directory. Requires fontTools, P052 Bold and the included OFL-licensed Lilita One font.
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
from ribbon_geometry import append_ribbon_geometry, TEXT_BASELINE, TEXT_RUNS
from tree_pattern import append_tree_pattern
from typography import outlined_line, SLOGAN_RUNS, QUOTE_RUNS, SLOGAN_TRANSFORM


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SOURCE = ROOT / "src/pins/forest-service/three-billionth-tree-1993.svg"
OUTPUT = ROOT / "src/pins/forest-service/forest-service-75-years-1987.svg"
SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"
ET.register_namespace("", SVG_NS)
ET.register_namespace("xlink", XLINK_NS)

PAPER = "#F3F5ED"
INK = "#1D4727"
TREES = "#A2BFA3"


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
               cx=350, cy=267, rx=217, ry=265, tracking=0.5,
               cap_height=None, advance_width=None, weight_radius_em=0):
        """Set individually outlined characters along the lower elliptical arc."""
        scale = size / self.upem
        if cap_height is not None:
            cap = BoundsPen(self.glyphs)
            self.glyphs[self.glyph_name('H')].draw(cap)
            scale = cap_height / (cap.bounds[3] - cap.bounds[1])
        scale_x = scale
        if advance_width is not None:
            scale_x = (advance_width - tracking * (len(text)-1)) / sum(self.advance(char) for char in text)
        advances = [self.advance(char) * scale_x for char in text]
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
        if weight_radius_em:
            run.set('stroke', PAPER)
            run.set('stroke-width', number(2 * weight_radius_em * self.upem * scale))
            run.set('stroke-linejoin', 'round')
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
                scale_x * cos_t, scale_x * sin_t,
                scale * sin_t, -scale * cos_t,
                x - advance * cos_t / 2, y - advance * sin_t / 2,
            )))
            if pen.getCommands():
                element(run, "path", {"d": pen.getCommands()})
            cursor += advance + tracking


def reused_emblem(parent, box=(170.0, 111.8, 346.6, 434.1)):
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
    # The source paths remain unchanged. Fit their complete existing visible
    # bounds to the clean guide's measured oval, rather than redrawing the mark.
    x, y, width, height = box
    sx, sy = width / 344, height / 426
    emblem.set('transform', f'translate({number(x-181*sx)} {number(y-77*sy)}) scale({number(sx)} {number(sy)})')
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


def ribbon(parent, font):
    group = append_ribbon_geometry(parent, ink=INK)
    letters = element(group, "g", {"id": "fs75-ribbon-lettering", "fill": PAPER})
    for run in TEXT_RUNS:
        baseline = {**TEXT_BASELINE, 'cy': TEXT_BASELINE['cy'] + run.get('cy_offset', 0)}
        font.curved(letters, run['text'], run['centre_angle'], 44, run['id'],
                    **baseline, tracking=run['tracking'],
                    cap_height=run['cap_height'], advance_width=run['advance_width'],
                    weight_radius_em=.015)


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
            "The conifer field uses one shared vector tree and ten parameterized SVG row patterns. "
            "Folded ribbon panels are constructed geometry. The slogan uses outlined P052 Bold "
            "with fitted oblique, enlarged lowered capitals and tracking; ribbon lettering uses "
            "outlined Lilita One. These are measured approximations, not historical font IDs. "
            "The user-supplied clean guide controls this layout; original photos remain evidence. "
            "No embedded raster or external fonts.")
    defs = element(root, "defs", {"id": "fs75-definitions"})
    clip = element(defs, "clipPath", {"id": "fs75-face-clip"})
    element(clip, "circle", {"cx": "500", "cy": "500", "r": "500"})
    paper = element(root, "g", {"id": "fs75-paper", "fill": PAPER})
    element(paper, "circle", {"cx": "500", "cy": "500", "r": "500"})
    pattern = append_tree_pattern(root, defs, SVG_NS)
    count, digest = reused_emblem(root)
    ribbon(root, ribbon_font)
    slogan = element(root, "g", {"id": "fs75-slogan", "fill": INK,
                                  "transform": SLOGAN_TRANSFORM})
    for run in SLOGAN_RUNS:
        outlined_line(slogan_font, slogan, **run, element=element, number=number)
    for run in QUOTE_RUNS:
        outlined_line(slogan_font, slogan, **run, element=element, number=number)
    rim = element(root, 'g', {'id':'fs75-rim', 'fill':'none', 'stroke':INK, 'stroke-width':'8'})
    element(rim, 'circle', {'cx':'500','cy':'500','r':'496'})
    root.insert(2, ET.Element(f"{{{SVG_NS}}}metadata", {
        "id": "fs75-provenance",
        "data-reconstruction": "true",
        "data-source-path": SOURCE.relative_to(ROOT).as_posix(),
        "data-shared-path-count": str(count),
        "data-shared-path-sha256": digest,
        "data-tree-pattern-sha256": pattern['params_sha256'],
        "data-layout-reference": "reference-clean-guide.webp",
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
    parser.add_argument("--slogan-font", default="/usr/share/fonts/opentype/urw-base35/P052-Bold.otf")
    parser.add_argument("--ribbon-font", default=str(HERE / 'fonts/LilitaOne-Regular.ttf'))
    build(parser.parse_args())
