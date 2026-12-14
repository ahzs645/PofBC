#!/usr/bin/env python3
"""Build the 1987 Forest Service anniversary button from reusable vector parts.

Run from any directory. Requires fontTools, P052 Bold and the included OFL-licensed Lilita One font.
No image tracing, bitmap embedding, or historical font identification is involved.
"""

from __future__ import annotations

import argparse
import copy
import hashlib
from pathlib import Path
import xml.etree.ElementTree as ET

from ribbon_geometry import append_ribbon_geometry, BADGE_TRANSFORM, CENTRE, TEXT_BASELINE, TEXT_RUNS
from tree_pattern import append_tree_pattern
from typography import element, FontFace, SLOGAN_RUNS, SLOGAN_TRANSFORM, SVG_NS


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SOURCE = ROOT / "src/pins/forest-service/three-billionth-tree-1993.svg"
OUTPUT = ROOT / "src/pins/forest-service/forest-service-75-years-1987.svg"
EDITABLE = ROOT / "public/pins/forest-service-75-years-1987-editable.svg"
INKSCAPE = "http://www.inkscape.org/namespaces/inkscape"
ET.register_namespace("inkscape", INKSCAPE)
XLINK_NS = "http://www.w3.org/1999/xlink"
ET.register_namespace("", SVG_NS)
ET.register_namespace("xlink", XLINK_NS)

PAPER = "#F3F5ED"
INK = "#1D4727"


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
    # Register the visible frame, not the surrounding viewport. In the source
    # group the painted oval is centred at (353.17, 289.49). Its visible
    # radii after the lighter keyline are 162.84 and 206.73.
    emblem.set("transform", f"{BADGE_TRANSFORM} translate({CENTRE} 297.5) scale(1.062 0.994) translate(-353.17 -289.49)")
    layers = {child.get("data-layer"): child for child in emblem.iter()}
    for path in emblem.iter(f"{{{SVG_NS}}}path"):
        if path.get("stroke-width") == "1.406":
            path.set("stroke-width", "1.18")
    # The specimen has a higher inner scene and thinner letters. Adjust
    # placement and paint on the reused groups, leaving every path intact.
    layers["scene"].set("transform", "translate(0 -13)")
    lettering = layers["live-lettering"]
    lettering.set("stroke", PAPER)
    lettering.set("stroke-width", "3.6")
    lettering.set("stroke-linejoin", "round")
    # The smaller diamonds stay centred on the two original x positions.
    for diamond, x in zip(layers["separators"], (72.8978, 603.83482)):
        diamond.set("transform", f"translate({x} 374.65) scale(.55) translate(-{x} -397.65)")
    lettering[0].set("transform", "translate(1.5 -5.5) scale(1 .979)")
    lettering[1].set("transform", "translate(-1 -15) scale(1 1.009)")
    nested = next(child for child in emblem if child.tag == f"{{{SVG_NS}}}svg")
    # Flatten the source viewport into a transformed group. This is equivalent
    # to x=178, y=74, width=350, height=432 with its -10 -10 696 864 viewBox;
    # keeping a nested SVG gives some SVG consumers misleading group bounds.
    nested.tag = f"{{{SVG_NS}}}g"
    for attribute in ["viewBox", "width", "height", "x", "y", "version"]:
        nested.attrib.pop(attribute, None)
    nested.set("transform", "translate(184 79) scale(0.5)")
    # The source frame already paints an opaque paper oval.
    copied_paths = [node.get("d") for node in emblem.iter()
                    if node.tag == f"{{{SVG_NS}}}path"]
    assert source_paths == copied_paths, "Shared emblem path geometry changed"
    parent.append(emblem)
    return len(source_paths), hashlib.sha256("\n".join(source_paths).encode()).hexdigest()


def ribbon(parent, font, editable):
    group = append_ribbon_geometry(parent, ink=INK)
    letters = element(group, "g", {"id": "fs75-ribbon-lettering", "fill": PAPER, "stroke": PAPER})
    for run in TEXT_RUNS:
        font.curved(letters, **{**TEXT_BASELINE, **run}, editable=editable)


def build(slogan_font, ribbon_font, output, *, editable=False):
    root = ET.Element(f"{{{SVG_NS}}}svg", {
        "viewBox": "0 0 1000 1000", "width": "1000", "height": "1000",
        "role": "img", "aria-labelledby": "fs75-title fs75-description"
    })
    element(root, "title", {"id": "fs75-title"},
            "Forest Service 75 years, 1912–1987: Managing For The Future")
    treatment = ("Editable lettering requires P052 Bold and Lilita One. "
                 "Kabel Black is preserved in the shared oval outlines." if editable else
                 "P052 Bold, Lilita One and the shared Kabel Black lettering are outlined.")
    element(root, "desc", {"id": "fs75-description"},
            "Modern reconstruction of a British Columbia Forest Service anniversary button. "
            "The layout follows the photographed button. The modern guide supplies the palette. "
            "The shared Forest Service oval, a repeating conifer and mirrored ribbon ends "
            "are reusable vector components. " + treatment +
            " The original printing fonts are unverified.")
    defs = element(root, "defs", {"id": "fs75-definitions"})
    clip = element(defs, "clipPath", {"id": "fs75-face-clip"})
    element(clip, "circle", {"cx": "500", "cy": "500", "r": "500"})
    paper = element(root, "g", {"id": "fs75-paper", "fill": PAPER})
    element(paper, "circle", {"cx": "500", "cy": "500", "r": "500"})
    pattern = append_tree_pattern(root, defs, SVG_NS)
    count, digest = reused_emblem(root)
    ribbon(root, ribbon_font, editable)
    slogan = element(root, "g", {"id": "fs75-slogan", "fill": INK,
                                  "transform": SLOGAN_TRANSFORM})
    for run in SLOGAN_RUNS:
        slogan_font.line(slogan, **run, editable=editable)
    if editable:
        labels = {"fs75-paper": "Paper", "fs75-trees": "Conifers",
                  "fs75-emblem": "Forest Service oval", "fs75-ribbon": "Anniversary ribbon",
                  "fs75-slogan": "Managing For The Future"}
        for layer in root:
            if layer.get("id") in labels:
                layer.set(f"{{{INKSCAPE}}}groupmode", "layer")
                layer.set(f"{{{INKSCAPE}}}label", labels[layer.get("id")])
    root.insert(2, ET.Element(f"{{{SVG_NS}}}metadata", {
        "id": "fs75-provenance",
        "data-reconstruction": "true",
        "data-source-path": SOURCE.relative_to(ROOT).as_posix(),
        "data-shared-path-count": str(count),
        "data-shared-path-sha256": digest,
        "data-tree-pattern-sha256": pattern['params_sha256'],
        "data-layout-reference": "qa/reference-photo-registered.webp",
    }))
    ids = [node.get("id") for node in root.iter() if node.get("id")]
    assert len(ids) == len(set(ids))
    assert all(value.startswith("fs75-") for value in ids)
    assert bool(list(root.iter(f"{{{SVG_NS}}}text"))) == editable
    assert not any(node.tag.rsplit("}", 1)[-1] in {"image", "foreignObject"} for node in root.iter())
    ET.indent(root, space="  ")
    # Pretty-printing must not introduce spaces between editable glyph spans.
    for line in root.iter(f"{{{SVG_NS}}}text"):
        if len(line):
            line.text = None
            for span in line:
                span.tail = None
    output.parent.mkdir(parents=True, exist_ok=True)
    ET.ElementTree(root).write(output, encoding="utf-8", xml_declaration=True)
    print(f"Wrote {output.relative_to(ROOT)} ({output.stat().st_size:,} bytes)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--slogan-font", default="/usr/share/fonts/opentype/urw-base35/P052-Bold.otf")
    parser.add_argument("--ribbon-font", default=str(HERE / 'fonts/LilitaOne-Regular.ttf'))
    args = parser.parse_args()
    slogan = FontFace(args.slogan_font, 700)
    lettering = FontFace(args.ribbon_font, 400)
    build(slogan, lettering, OUTPUT)
    build(slogan, lettering, EDITABLE, editable=True)
