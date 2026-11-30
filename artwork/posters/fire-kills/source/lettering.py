"""Reconstructed lettering for the PDP05348 Fire Kills poster.

All returned paths use original photograph coordinates (946 x 616).  The
headline is newly constructed block lettering with hand-authored Bezier curves
for R and S.  Footer glyphs are outlined Nimbus Sans, fitted independently to
measured reference boxes; its R is also reconstructed to preserve the source's
straight diagonal leg.  No raster-to-vector tracing is used.

The functions return path geometry only; the caller owns colour, separation
outlines, page rectification, and presentation.  Compound glyph contours use
opposite winding, so either the default nonzero or evenodd fill rule works.
"""

from functools import lru_cache
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont


FONT_ROOT = Path("/usr/share/fonts/opentype/urw-base35")


def title_paths():
    """Return (id, path_d) pairs for the nine black title glyphs."""
    return [
        (
            "title-fire-f",
            "M239 88 H268.5 V95.3 H248.8 V103.3 H261.8 V110.6 "
            "H248.8 V127 H239 Z",
        ),
        ("title-fire-i", "M278 88 H288.6 V127 H278 Z"),
        (
            "title-fire-r",
            "M299.5 88 H316.8 C327.5 88 334 92.1 334 99.9 "
            "C334 105.4 330.8 109.2 325.2 111.6 "
            "L335 127 H324.1 L314.1 112.1 H309.1 V127 H299.5 Z "
            "M309.1 95.5 V104.6 H316.8 "
            "C322 104.6 324.3 103 324.3 99.9 "
            "C324.3 96.9 321.9 95.5 317 95.5 Z",
        ),
        (
            "title-fire-e",
            "M345.6 88 H375.7 V95.3 H355 V103.4 H368.8 V110.7 "
            "H355 V119.1 H375.7 V127 H345.6 Z",
        ),
        (
            "title-kills-k",
            "M239 136 H248.6 V149.1 L261.7 136 H272.1 "
            "L256.8 151.4 L272.4 173 H261.6 L250.8 157.3 "
            "L248.6 159.7 V173 H239 Z",
        ),
        ("title-kills-i", "M284 135.8 H294 V173 H284 Z"),
        (
            "title-kills-l1",
            "M305.5 135.8 H315.1 V165.7 H335 V173 H305.5 Z",
        ),
        (
            "title-kills-l2",
            "M344 135.8 H353.6 V165.7 H373.7 V173 H344 Z",
        ),
        (
            "title-kills-s",
            "M413.8 142.3 "
            "C407 137.1 400.3 135.1 393 136.9 "
            "C386.1 138.5 381.8 143 382.1 148.7 "
            "C382.4 154.8 388.2 158.2 397.9 160 "
            "C404 161 406.6 162.3 406.4 164.6 "
            "C406.2 167.2 402.5 168.4 399.3 167.9 "
            "C394.8 167.3 391.1 165.6 388.2 163.4 "
            "L381.7 168.8 "
            "C387 174.1 392.6 176.3 399.4 176 "
            "C409.7 175.8 415.4 172 415.8 164.4 "
            "C416.2 157.6 410.1 154.4 400.5 152.6 "
            "C393.9 151.4 390.9 150.1 391.2 147.3 "
            "C391.4 144.6 394.4 143.5 398 143.9 "
            "C401.6 144.2 404.1 145.4 406.4 146.9 Z",
        ),
    ]


@lru_cache(maxsize=2)
def _font(style):
    return TTFont(FONT_ROOT / f"NimbusSans-{style}.otf")


def _fitted_glyph(char, bbox, style):
    font = _font(style)
    glyphs = font.getGlyphSet()
    name = font.getBestCmap()[ord(char)]
    glyph = glyphs[name]
    bounds_pen = BoundsPen(glyphs)
    glyph.draw(bounds_pen)
    x0, y0, x1, y1 = bounds_pen.bounds
    x, y, width, height = bbox
    sx, sy = width / (x1 - x0), height / (y1 - y0)
    pen = SVGPathPen(glyphs)
    transform = TransformPen(pen, (sx, 0, 0, -sy, x - sx * x0, y + sy * y1))
    glyph.draw(transform)
    return pen.getCommands()


def footer_paths():
    """Return (id, path_d, colour_role) pairs for both footer lines.

    BE CAREFUL is green according to the reference's horizontal colour leader.
    B.C. Forest Service is black according to the separate BLACK LETTERS note.
    """
    slogan = [
        ("B", (304.4, 518.3, 18.3, 18.5)),
        ("E", (329.1, 518.3, 14.6, 18.5)),
        ("C", (368.2, 517.9, 18.4, 19.6)),
        ("A", (392.7, 518.3, 18.0, 18.6)),
        ("R", (417.4, 518.3, 17.1, 18.6)),
        ("E", (440.5, 518.3, 15.0, 18.6)),
        ("F", (462.6, 518.1, 14.8, 18.6)),
        ("U", (483.2, 518.2, 16.7, 19.3)),
        ("L", (507.4, 518.3, 14.6, 18.4)),
    ]
    attribution = [
        ("B", (381.5, 543.7, 6.4, 7.1)),
        (".", (391.4, 549.4, 1.3, 1.3)),
        ("C", (397.0, 543.5, 5.9, 7.3)),
        (".", (407.3, 549.4, 1.3, 1.3)),
        ("F", (417.7, 543.7, 5.4, 7.1)),
        ("o", (425.4, 545.2, 5.5, 5.6)),
        ("r", (433.8, 545.2, 3.3, 5.6)),
        ("e", (440.1, 545.2, 5.3, 5.6)),
        ("s", (448.1, 545.2, 4.7, 5.6)),
        ("t", (455.6, 543.9, 2.8, 6.9)),
        ("S", (471.2, 543.4, 6.0, 7.4)),
        ("e", (479.9, 545.2, 5.6, 5.6)),
        ("r", (489.1, 545.2, 3.2, 5.6)),
        ("v", (495.5, 545.3, 4.7, 5.5)),
        ("i", (503.6, 543.7, 1.1, 7.1)),
        ("c", (509.4, 545.2, 4.8, 5.6)),
        ("e", (518.0, 545.2, 5.4, 5.6)),
    ]
    result = []
    for i, (char, bbox) in enumerate(slogan):
        if char == "R":
            # Nimbus Sans has a curved R leg.  The poster's R is diagonal,
            # so construct its bowl, counter, stem, and leg explicitly.
            path = (
                "M417.4 518.3 H425.8 "
                "C431.7 518.3 434.3 520.4 434.3 524.1 "
                "C434.3 526.8 432.8 528.4 429.6 529.2 "
                "L434.5 536.9 H429.4 L424.7 529.7 H421.8 "
                "V536.9 H417.4 Z "
                "M421.8 521.8 V526.3 H425.8 "
                "C428.6 526.3 429.8 525.6 429.8 524.1 "
                "C429.8 522.6 428.6 521.8 425.8 521.8 Z"
            )
        else:
            path = _fitted_glyph(char, bbox, "Bold")
        result.append((f"footer-slogan-{i}-{char}", path, "green"))
    for i, (char, bbox) in enumerate(attribution):
        label = "period" if char == "." else char
        result.append((f"footer-attribution-{i}-{label}", _fitted_glyph(char, bbox, "Regular"), "black"))
    return result
