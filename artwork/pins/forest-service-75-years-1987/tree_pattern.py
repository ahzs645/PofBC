#!/usr/bin/env python3
"""Reusable conifer pattern for the 1987 Forest Service anniversary button.

The SVG has ONE conifer path in <defs>, then two <use>s inside each row's
<pattern>. A finite rectangle paints each row. A single two-dimensional tile
cannot describe the guide's changing tree sizes, vertical gaps and lower solid
field, so ten horizontal row patterns share the one master shape instead.

``tree-pattern.json`` contains the editable source-space measurements. ``top``,
``width``, ``crownHeight``, ``trunkHeight`` and repeat ``pitch`` / ``phase`` are in
the supplied 2048-pixel guide's coordinates. A row's ``phase`` is a fraction of
the horizontal pitch: 0 and 0.5 make alternating staggered rows. ``target`` maps
those measurements to the pin's 1000-unit SVG viewBox. The source's slight
per-tree distortions are intentionally regularized by the repeating pattern.
Two trees share a tile so the measured 207.5-pixel pitch becomes a whole
415-pixel tile at the production 2048-pixel texture size. This avoids resvg's
fractional-tile rounding without replacing the reusable vector definition.

The master path has unit width and unit crown height. Its trunk is long enough
for every row; each finite painted row clips that same trunk to the row's
requested length. This keeps measured trunk lengths editable without adding
another tree path or changing the crown geometry.

Integration::

    from tree_pattern import append_tree_pattern, load_tree_pattern_params
    params = load_tree_pattern_params()
    append_tree_pattern(root, defs, SVG_NS, params)

The caller supplies ``fs75-face-clip``. ``fs75-trees`` remains the visible group
for the viewer's existing spotlight and overlay layers. Every identifier is
namespaced with ``fs75-`` and there are no images, external resources or fonts.

Run this module with an output filename to export the pattern by itself.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
from pathlib import Path
from typing import Any, Mapping
import xml.etree.ElementTree as ET


HERE = Path(__file__).resolve().parent
PARAMETER_FILE = HERE / "tree-pattern.json"
SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"


def load_tree_pattern_params(path: str | Path = PARAMETER_FILE) -> dict[str, Any]:
    """Read the small editable parameter file; do not mutate caller data."""
    return json.loads(Path(path).read_text(encoding="utf-8"))


def _number(value: float) -> str:
    return f"{value:.6f}".rstrip("0").rstrip(".") or "0"


def _finite(value: Any, label: str, *, minimum: float | None = None) -> float:
    result = float(value)
    if not math.isfinite(result) or (minimum is not None and result < minimum):
        raise ValueError(f"Invalid {label}: {value!r}")
    return result


def append_tree_pattern(
    root: ET.Element,
    defs: ET.Element,
    namespace: str = SVG_NS,
    params: Mapping[str, Any] | None = None,
) -> dict[str, Any]:
    """Append shared definitions and the clipped visible pattern group.

    Return stable IDs and normalized row measurements for build provenance or
    inspection. The definitions and their uses are fully self-contained in the
    resulting SVG, including both SVG 2 ``href`` and SVG 1.1 ``xlink:href``.
    """
    params = load_tree_pattern_params() if params is None else params
    if params.get("schemaVersion") != 1:
        raise ValueError("Unsupported tree-pattern.json schemaVersion")
    if any(node.get("id") == "fs75-trees" for node in root.iter()):
        raise ValueError("The SVG already contains fs75-trees")

    source, target, repeat = params["source"], params["target"], params["repeat"]
    sw = _finite(source["width"], "source width", minimum=0.000001)
    sh = _finite(source["height"], "source height", minimum=0.000001)
    tx = _finite(target.get("x", 0), "target x")
    ty = _finite(target.get("y", 0), "target y")
    tw = _finite(target["width"], "target width", minimum=0.000001)
    th = _finite(target["height"], "target height", minimum=0.000001)
    sx, sy = tw / sw, th / sh
    pitch = _finite(repeat["pitch"], "repeat pitch", minimum=0.000001)
    phase = _finite(repeat["phase"], "repeat phase")
    tile_repeats = _finite(repeat.get("tileRepeats", 2), "tile repeats", minimum=1)
    if not tile_repeats.is_integer():
        raise ValueError("tileRepeats must be an integer")
    tile_repeats = int(tile_repeats)
    stem = _finite(params["tree"]["trunkWidthRatio"], "trunk width", minimum=0)
    if stem > 1:
        raise ValueError("trunkWidthRatio must not exceed the crown width")
    fill = str(params["fill"])

    rows = []
    for index, row in enumerate(params["rows"], 1):
        rows.append({
            "top": _finite(row["top"], f"row {index} top"),
            "width": _finite(row["width"], f"row {index} width", minimum=0.000001),
            "crownHeight": _finite(row["crownHeight"], f"row {index} crown height",
                                   minimum=0.000001),
            "trunkHeight": _finite(row["trunkHeight"], f"row {index} trunk height",
                                   minimum=0),
            "phase": _finite(row["phase"], f"row {index} phase"),
        })
    if not rows:
        raise ValueError("At least one finite tree row is required")

    def element(parent: ET.Element, tag: str, attributes: Mapping[str, str]) -> ET.Element:
        return ET.SubElement(parent, f"{{{namespace}}}{tag}", attributes)

    # Only this path defines conifer geometry. Row rectangles trim the lower stem.
    master_id = "fs75-tree-master"
    stem_bottom = 1 + max(row["trunkHeight"] / row["crownHeight"] for row in rows)
    element(defs, "path", {
        "id": master_id,
        "d": (f"M0 0 L.5 1 H{_number(stem / 2)} V{_number(stem_bottom)} "
              f"H{_number(-stem / 2)} V1 H-.5 Z"),
    })
    group = element(root, "g", {
        "id": "fs75-trees", "fill": fill,
        "clip-path": "url(#fs75-face-clip)",
        "data-pattern-source": "tree-pattern.json",
    })
    pattern_ids, row_ids, normalized_rows = [], [], []
    for index, row in enumerate(rows, 1):
        pattern_id = f"fs75-tree-pattern-{index:02}"
        row_id = f"fs75-tree-row-{index:02}"
        px = tx + (phase + pitch * row["phase"] - pitch / 2) * sx
        py = ty + row["top"] * sy
        pw = pitch * sx
        tile_width = pw * tile_repeats
        ph = (row["crownHeight"] + row["trunkHeight"]) * sy
        # Repeat only horizontally within the painted band. A full-face vertical
        # tile leaves blank space above the next copy and avoids rasterizers
        # sampling the preceding copy's trunk across the band's top boundary.
        tile_height = max(th, row["crownHeight"] * sy * stem_bottom + 1)
        pattern = element(defs, "pattern", {
            "id": pattern_id,
            "patternUnits": "userSpaceOnUse",
            "x": _number(px), "y": _number(py),
            "width": _number(tile_width), "height": _number(tile_height),
            "viewBox": f"0 0 {_number(tile_width)} {_number(tile_height)}",
            "preserveAspectRatio": "none", "overflow": "hidden",
        })
        for repeat_index in range(tile_repeats):
            element(pattern, "use", {
                "href": f"#{master_id}",
                f"{{{XLINK_NS}}}href": f"#{master_id}",
                "transform": (f"translate({_number(pw * (repeat_index + .5))} 0) "
                              f"scale({_number(row['width'] * sx)} "
                              f"{_number(row['crownHeight'] * sy)})"),
                "fill": fill,
            })
        element(group, "rect", {
            "id": row_id, "x": _number(tx), "y": _number(py),
            "width": _number(tw), "height": _number(ph),
            "fill": f"url(#{pattern_id})",
            "shape-rendering": "crispEdges",
        })
        pattern_ids.append(pattern_id)
        row_ids.append(row_id)
        normalized_rows.append({
            "id": row_id, "top": py, "width": row["width"] * sx,
            "crownHeight": row["crownHeight"] * sy,
            "trunkHeight": row["trunkHeight"] * sy,
            "pitch": pw, "phase": (phase + pitch * row["phase"]) * sx,
        })

    ground_top = ty + _finite(params["solidFrom"], "solid field top") * sy
    ground_height = ty + th - ground_top
    if ground_height > 0:
        element(group, "rect", {
            "id": "fs75-tree-ground", "x": _number(tx), "y": _number(ground_top),
            "width": _number(tw), "height": _number(ground_height),
            "shape-rendering": "crispEdges",
        })

    digest = hashlib.sha256(json.dumps(params, sort_keys=True).encode()).hexdigest()
    return {
        "master_id": master_id, "group_id": "fs75-trees",
        "pattern_ids": pattern_ids, "row_ids": row_ids,
        "rows": normalized_rows, "solid_from": ground_top,
        "source_space": [sw, sh], "uses_per_pattern": tile_repeats,
        "params_sha256": digest,
    }


def _standalone(output: Path, params_path: Path, paper: str) -> None:
    params = load_tree_pattern_params(params_path)
    target = params["target"]
    x, y = float(target.get("x", 0)), float(target.get("y", 0))
    width, height = float(target["width"]), float(target["height"])
    ET.register_namespace("", SVG_NS)
    ET.register_namespace("xlink", XLINK_NS)
    root = ET.Element(f"{{{SVG_NS}}}svg", {
        "viewBox": " ".join(_number(value) for value in (x, y, width, height)),
        "width": _number(width), "height": _number(height),
        "role": "img", "aria-label": "Reusable Forest Service conifer pattern",
    })
    defs = ET.SubElement(root, f"{{{SVG_NS}}}defs", {"id": "fs75-definitions"})
    clip = ET.SubElement(defs, f"{{{SVG_NS}}}clipPath", {"id": "fs75-face-clip"})
    circle = {"cx": _number(x + width / 2), "cy": _number(y + height / 2),
              "r": _number(min(width, height) / 2)}
    ET.SubElement(clip, f"{{{SVG_NS}}}circle", circle)
    ET.SubElement(root, f"{{{SVG_NS}}}circle", {**circle, "id": "fs75-paper", "fill": paper})
    metadata = append_tree_pattern(root, defs, SVG_NS, params)
    ET.indent(root, space="  ")
    output.parent.mkdir(parents=True, exist_ok=True)
    ET.ElementTree(root).write(output, encoding="utf-8", xml_declaration=True)
    print(f"Wrote {output} with one master conifer and {len(metadata['row_ids'])} row patterns")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Standalone SVG output filename")
    parser.add_argument("--params", type=Path, default=PARAMETER_FILE)
    parser.add_argument("--paper", default="#F3F5ED")
    args = parser.parse_args()
    _standalone(args.output, args.params, args.paper)
