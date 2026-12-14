"""Font-backed artwork for the anniversary button, shared by the two SVGs."""

import math
from bisect import bisect_left
from itertools import accumulate, groupby
from xml.etree import ElementTree as ET

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont


SVG_NS = "http://www.w3.org/2000/svg"
SLOGAN_TRANSFORM = "rotate(-9.1 500 640)"

# P052 units before fitting. Open the touching serifs while keeping the overall
# widths, the slant and the common baseline of each line. The original print
# uses enlarged capitals that drop slightly below the lowercase baseline.
SLOGAN_RUNS = (
    dict(text="Managing For", box=(167, 548, 722, 121), group_id="fs75-slogan-first",
         cap_scale=1.148, cap_drop_em=.12, tracking=-57, space_scale=.91, oblique=10.5,
         kern={"Ma": -36, "an": 34, "na": 18, "ag": -9, "gi": 22, "in": 17, "ng": -12,
               "g ": 22, "Fo": -28, "or": -25}),
    dict(text="The Future", box=(309, 650, 555, 113), group_id="fs75-slogan-second",
         cap_scale=1.174, cap_drop_em=.127, tracking=-52, space_scale=1.018, oblique=10.2,
         kern={"Th": 28, "he": -13, "e ": 18, "Fu": 5, "ut": -18, "tu": 36, "ur": 14, "re": 13}),
    dict(text="“", box=(119, 560, 54, 38), group_id="fs75-opening-quote", oblique=14),
    dict(text="”", box=(872, 657, 50, 37), group_id="fs75-closing-quote", oblique=11),
)


def number(value):
    return f"{value:.6f}".rstrip("0").rstrip(".") or "0"


def element(parent, tag, attributes, text=None):
    node = ET.SubElement(parent, f"{{{SVG_NS}}}{tag}", attributes)
    node.text = text
    return node


class FontFace:
    def __init__(self, path, weight):
        font = TTFont(path)
        self.glyphs = font.getGlyphSet()
        self.cmap = font.getBestCmap()
        self.upem = font["head"].unitsPerEm
        self.family = font["name"].getDebugName(1)
        self.weight = weight

    def glyph(self, char):
        return self.glyphs[self.cmap[ord(char)]]

    def run(self, parent, group_id, text, editable):
        attrs = {"id": group_id, "aria-label": text, "data-typeface": self.family}
        if editable:
            attrs.update({"font-family": self.family, "font-weight": str(self.weight),
                          "font-kerning": "none", "text-rendering": "geometricPrecision"})
        return element(parent, "g", attrs)

    def line(self, parent, *, text, box, group_id, oblique, editable,
             cap_scale=1, cap_drop_em=0, tracking=0, space_scale=1, kern=None):
        """One baseline and ink box for the live spans and the outline pen."""
        shear = math.tan(math.radians(oblique))
        bounds = BoundsPen(self.glyphs)
        placements = []
        cursor = 0
        for i, char in enumerate(text):
            scale = cap_scale if char.isupper() else 1
            drop = self.upem * cap_drop_em if char.isupper() else 0
            x = cursor - shear * drop
            self.glyph(char).draw(TransformPen(bounds, (scale, 0, shear * scale, scale, x, -drop)))
            placements.append((char, cursor, scale, drop))
            advance = self.glyph(char).width * (space_scale if char == " " else scale)
            cursor += advance + tracking + (kern or {}).get(text[i:i+2], 0)

        left, bottom, right, top = bounds.bounds
        x, y, width, height = box
        sx, sy = width / (right-left), height / (top-bottom)
        tx, ty = x - left*sx, y + top*sy
        group = self.run(parent, group_id, text, editable)
        if editable:
            # Keep each line as a single text object. A new span starts only
            # at a change of size or baseline. No whitespace between spans.
            matrix = " ".join(map(number, (sx, 0, -sx*shear, sy, tx, ty)))
            line = element(group, "text", {"transform": f"matrix({matrix})"})
            for (scale, drop), letters in groupby(placements, lambda p: p[2:]):
                letters = list(letters)
                element(line, "tspan", {
                    "x": " ".join(number(p[1]) for p in letters),
                    "y": number(drop), "font-size": number(scale * self.upem),
                }, "".join(p[0] for p in letters))
        else:
            pen = SVGPathPen(self.glyphs, ntos=number)
            for char, cursor, scale, drop in placements:
                self.glyph(char).draw(TransformPen(pen, (
                    sx*scale, 0, sx*shear*scale, -sy*scale,
                    tx + sx*(cursor - shear*drop), ty + sy*drop)))
            element(group, "path", {"d": pen.getCommands()})

    def curved(self, parent, *, text, group_id, centre_angle, cx, cy, rx, ry,
               cap_height, advance_width, tracking, editable, kerning=None):
        """Lay out glyphs once along an ellipse. Keep the tangent at each advance centre."""
        cap = BoundsPen(self.glyphs)
        self.glyph("H").draw(cap)
        sy = cap_height / (cap.bounds[3] - cap.bounds[1])
        gaps = [tracking + (kerning or {}).get(a+b, 0) for a, b in zip(text, text[1:])]
        sx = (advance_width - sum(gaps)) / sum(self.glyph(char).width for char in text)
        group = self.run(parent, group_id, text, editable)
        group.set("stroke-linejoin", "round")
        group.set("stroke-width", number(.02 * sy * self.upem))

        # Invert distance along the ellipse, interpolating between samples.
        step = math.pi / 2048
        angles = ((i + .5 - 1024)*step for i in range(2048))
        lengths = list(accumulate((step * math.hypot(rx*math.cos(a), ry*math.sin(a))
                                   for a in angles), initial=0))
        centre = 1024 + math.radians(centre_angle) / step
        i = int(centre)
        cursor = lengths[i] + (centre-i)*(lengths[i+1]-lengths[i]) - advance_width/2
        for char, gap in zip(text, gaps + [0]):
            advance = self.glyph(char).width * sx
            distance = cursor + advance/2
            idx = bisect_left(lengths, distance)
            portion = (distance-lengths[idx-1]) / (lengths[idx]-lengths[idx-1])
            angle = (idx-1 + portion - 1024)*step
            tangent = math.atan2(-ry*math.sin(angle), rx*math.cos(angle))
            c, s = math.cos(tangent), math.sin(tangent)
            x = cx + rx*math.sin(angle) - advance*c/2
            y = cy + ry*math.cos(angle) - advance*s/2
            cursor += advance + gap
            if char == " ":
                continue
            if editable:
                # Each letter is separately rotatable without a textPath engine.
                element(group, "text", {
                    "transform": f"translate({number(x)} {number(y)}) rotate({number(math.degrees(tangent))}) scale({number(sx/sy)} 1)",
                    "font-size": number(sy*self.upem),
                }, char)
            else:
                pen = SVGPathPen(self.glyphs, ntos=number)
                self.glyph(char).draw(TransformPen(pen, (sx*c, sx*s, sy*s, -sy*c, x, y)))
                element(group, "path", {"d": pen.getCommands()})
