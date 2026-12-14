"""The 1987 ribbon, in the 1000-unit frame of the rim-registered photograph.

Build a symmetric blank, then turn the entire print by the small angle seen
between the two tips. The lettering shares that transform with all five panels.
"""

from __future__ import annotations

import xml.etree.ElementTree as ET


SVG_NS = "http://www.w3.org/2000/svg"
CENTRE = 337
# The shared oval and the folded ribbon rotate together about this centre.
BADGE_TRANSFORM = f"translate(1 0) rotate(-1.35 {CENTRE} 510)"

# The central strip rises over both tabs. The narrow unpainted seams run
# from the inner edge to a small triangular return at the bottom of each fold.
DATE_PANEL = (
    "M133 433 L156 430 L174 412 "
    "C186 440 203 461 227 478 L199 511 "
    "Q195 516 199 522 C169 504 145 469 133 433 Z"
)
RETURN = "M200 520 L210 525 L202 526 Z"
CENTRE_PANEL = (
    "M202 511 L229 479 Q233 474 240 478 "
    "C269 499 301 510 337 510 C373 510 405 499 434 478 "
    "Q441 474 445 479 L472 511 Q476 516 470 520 "
    "C431 546 384 561 337 561 C290 561 243 546 204 520 "
    "Q198 516 202 511 Z"
)

# Cap heights and total advances are measured in drawing units. Allow
# independent tracking for the small dates and the larger centre lettering.
TEXT_BASELINE = {"cx": CENTRE, "cy": 291, "rx": 237, "ry": 265}
DATE = {"cap_height": 28.5, "advance_width": 79, "tracking": 1.6}
TEXT_RUNS = (
    {**DATE, "text": "1912", "group_id": "fs75-year-1912", "centre_angle": -45.3},
    {
        "text": "75 YEARS", "group_id": "fs75-anniversary", "centre_angle": -0.05,
        "cap_height": 34, "advance_width": 228, "tracking": 2.0,
        "cy": 287.5, "kerning": {"YE": 5.3, "EA": -1.4, "AR": -1.5, "75": 1},
    },
    {**DATE, "text": "1987", "group_id": "fs75-year-1987", "centre_angle": 45.3},
)


def append_ribbon_geometry(parent, *, ink):
    ribbon = ET.SubElement(parent, f"{{{SVG_NS}}}g", {
        "id": "fs75-ribbon", "fill": ink,
        "transform": BADGE_TRANSFORM,
    })
    panels = ET.SubElement(ribbon, f"{{{SVG_NS}}}g", {"id": "fs75-ribbon-panels"})

    # The left date panel and fold are the masters for both sides. The
    # right side mirrors them around the same axis as the centre inscription.
    for name, path in (("date-panel", DATE_PANEL), ("return", RETURN)):
        master = f"fs75-ribbon-left-{name}"
        ET.SubElement(panels, f"{{{SVG_NS}}}path", {"id": master, "d": path})
        ET.SubElement(panels, f"{{{SVG_NS}}}use", {
            "id": f"fs75-ribbon-right-{name}",
            "href": f"#{master}", "{http://www.w3.org/1999/xlink}href": f"#{master}",
            "transform": f"translate({2 * CENTRE} 0) scale(-1 1)",
        })
    ET.SubElement(panels, f"{{{SVG_NS}}}path", {
        "id": "fs75-ribbon-centre-panel", "d": CENTRE_PANEL,
    })
    return ribbon
