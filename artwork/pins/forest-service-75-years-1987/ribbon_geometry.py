"""Manually constructed folded ribbon for the 1987 anniversary button.

The clean user-supplied reference is 2048 by 2048 pixels.  Its landmarks are
recorded here in that coordinate system for review, then converted to the
button's 1000-unit viewBox.  These are deliberately fitted cubic curves and
straight fold edges, not a pixel trace.  The original button photograph also
shows the separate date panels, front anniversary panel, and short returns.

``append_ribbon_geometry`` adds geometry only and returns a group to which the
builder can append outlined lettering.  Supply ``transform`` to register the
complete ribbon and its subsequently appended lettering as one component.
"""

from __future__ import annotations

import re
import xml.etree.ElementTree as ET


SVG_NS = "http://www.w3.org/2000/svg"
REFERENCE_SIZE = 2048.0
VIEWBOX_SIZE = 1000.0
REFERENCE_SCALE = VIEWBOX_SIZE / REFERENCE_SIZE


# Readable source-image coordinates.  The side panels sit behind the centre
# panel.  Their exposed lower tips and the separate small returns explain the
# construction without a pale stroke painted over the background trees.
PANEL_PATHS_PX = {
    "left-date-panel": (
        "M295 971 L341 965 L375 930 "
        "C400 984 432 1035 481 1074 "
        "L432 1136 Q421 1145 433 1161 "
        "C368 1125 323 1049 295 971 Z"
    ),
    "right-date-panel": (
        "M1115 972 L1067 967 L1025 932 "
        "C1007 987 966 1040 920 1078 "
        "L967 1136 Q978 1146 965 1162 "
        "C1031 1128 1087 1044 1115 972 Z"
    ),
    "left-return": (
        "M434 1148 L449 1154 L441 1162 L430 1148 Z"
    ),
    "right-return": (
        "M966 1148 L950 1155 L958 1163 L970 1148 Z"
    ),
    "centre-panel": (
        "M438 1136 L485 1077 "
        "Q495 1064 509 1073 "
        "C568 1113 632 1134 702 1134 "
        "C773 1134 836 1113 891 1076 "
        "Q904 1068 915 1081 "
        "L963 1136 Q971 1144 961 1150 "
        "C881 1203 790 1233 701 1233 "
        "C612 1233 519 1205 441 1150 "
        "Q430 1143 438 1136 Z"
    ),
}


def _normalise_path(path):
    """Convert the measured reference coordinates to the export viewBox."""
    return re.sub(
        r"-?\d+(?:\.\d+)?",
        lambda match: f"{float(match.group()) * REFERENCE_SCALE:.5f}".rstrip("0").rstrip("."),
        path,
    )


PANEL_PATHS = {key: _normalise_path(path) for key, path in PANEL_PATHS_PX.items()}

# Named controls are useful for overlays and future manual registration.  The
# first two points are outer silhouette corners, not automatic bounds from a
# bitmap segmentation.
LANDMARKS_PX = {
    "left-outer-tip": (295, 971),
    "right-outer-tip": (1115, 972),
    "left-inner-tip": (375, 930),
    "right-inner-tip": (1025, 932),
    "left-fold-shoulder": (497, 1070),
    "right-fold-shoulder": (903, 1073),
    "left-fold-base": (434, 1144),
    "right-fold-base": (968, 1144),
    "centre-top": (702, 1134),
    "centre-bottom": (701, 1233),
}
LANDMARKS = {
    key: tuple(value * REFERENCE_SCALE for value in point)
    for key, point in LANDMARKS_PX.items()
}

# x = cx + rx sin(angle), y = cy + ry cos(angle), with 0 degrees at the
# bottom.  Font outlines should rotate to the local ellipse tangent rather
# than rotate the complete word as one rigid object.
TEXT_BASELINE = {
    "cx": 703 * REFERENCE_SCALE,
    "cy": 700 * REFERENCE_SCALE,
    "rx": 456 * REFERENCE_SCALE,
    "ry": 520 * REFERENCE_SCALE,
}

# These ink measurements remain separate from a font's em size.  Fit the
# selected documented font by cap height and horizontal advance. The centre
# run has its own small baseline offset; the common arc and date runs remain
# fixed. Dates are smaller and more compact on their much shorter panels.
TEXT_RUNS = (
    {
        "text": "1912", "id": "fs75-year-1912", "centre_angle": -46.0,
        "cap_height": 27.8, "advance_width": 75.0, "tracking": 0.0,
    },
    {
        "text": "75 YEARS", "id": "fs75-anniversary", "centre_angle": -0.4,
        "cap_height": 32.5, "advance_width": 222.0, "tracking": 0.0,
        "cy_offset": -1.0,
    },
    {
        "text": "1987", "id": "fs75-year-1987", "centre_angle": 46.0,
        "cap_height": 27.8, "advance_width": 75.0, "tracking": 0.0,
    },
)


def append_ribbon_geometry(parent, *, ink="#245E2D", transform=None):
    """Append separate side panels, fold returns and a curved centre panel.

    ``parent`` is an ElementTree SVG element.  All exported identifiers use
    the fs75 prefix.  ``transform`` is optional SVG placement for the complete
    component; append the outline-lettering group to the returned group so
    that it inherits the same placement.
    """
    attrs = {"id": "fs75-ribbon", "fill": ink}
    if transform:
        attrs["transform"] = transform
    ribbon = ET.SubElement(parent, f"{{{SVG_NS}}}g", attrs)
    panels = ET.SubElement(ribbon, f"{{{SVG_NS}}}g", {"id": "fs75-ribbon-panels"})
    for suffix in ("left-date-panel", "right-date-panel", "left-return", "right-return", "centre-panel"):
        ET.SubElement(panels, f"{{{SVG_NS}}}path", {
            "id": f"fs75-ribbon-{suffix}", "d": PANEL_PATHS[suffix],
        })
    return ribbon


__all__ = [
    "append_ribbon_geometry", "PANEL_PATHS", "LANDMARKS", "LANDMARKS_PX",
    "TEXT_BASELINE", "TEXT_RUNS", "REFERENCE_SCALE",
]
