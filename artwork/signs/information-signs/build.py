"""Rebuild the caution, warning and danger information signs as vector drawings.

The Province's design specification shows each template only as a raster (see README.md). This
script redraws each one from its raster. It measures the panel geometry and fits every line of
lettering in Myriad Pro. The BC mark is drawn from the B.C. Design System's horizontal mark. Both
editions are fitted, each to its own raster, and drawn in one shared frame. That frame is the
Version 4 caution raster's pixel grid (1224 × 1222).

    uv run --with fonttools --with uharfbuzz --with pillow --with numpy --with freetype-py \\
      artwork/signs/information-signs/build.py \\
      --myriad-bold /path/to/MyriadPro-Bold.otf \\
      --myriad-variable /path/to/MyriadVariableConcept-Roman.otf

Myriad Pro is licensed and is never committed. Pass --myriad-black instead of --myriad-variable
if a static Myriad Pro Black is available. The drawings carry the fitted glyphs as outlines.
"""

import argparse
import io
import json
import math
import re
from pathlib import Path

import numpy as np
import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.freetypePen import FreeTypePen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SOURCE = HERE / 'source'
OUT_SRC = ROOT / 'src/signs/information-signs'
OUT_PUBLIC = ROOT / 'public/sign-reconstructions/information-signs'
WIDTH, HEIGHT = 1224, 1222

EDITIONS = {
    'v4': {'folder': 'version-4-2026', 'label': 'Version 4 · March 2026'},
    'v2': {'folder': 'version-2-2024', 'label': 'Version 2 · May 2024'},
}
SIGNS = {
    'caution-sign': {'file': 'caution.png', 'word': 'CAUTION'},
    'warning-sign': {'file': 'warning.png', 'word': 'WARNING'},
    'danger-sign': {'file': 'danger.png', 'word': 'DANGER'},
}
# The lettering below the signal word. 'bold' is Myriad Pro Bold and 'black' is Myriad Pro Black.
# Each line's weight is the one whose fitted outlines best overlap the raster (see VALIDATION.json).
LINES = [
    ('message', [('Area contains contaminated soil and/or water', 'bold')]),
    ('message', [('RESTRICTED AREA', 'black')]),
    ('message', [('AUTHORIZED PERSONNEL ONLY', 'black')]),
    ('message', [('Contaminants may be health hazards', 'bold')]),
    ('instruction', [('DO NOT PLAY, RECREATE, OR DISTURB THIS AREA', 'black')]),
    ('contact', [('For more information, contact the Crown Contaminated', 'bold')]),
    ('contact', [('Site Program at ', 'bold'), ('contaminated.sites@gov.bc.ca', 'black')]),
    ('contact', [('or through Front Counter BC at ', 'bold'), ('1-877-855-3222.', 'black')]),
    ('notice', [('IT IS ILLEGAL, WITHOUT LAWFUL AUTHORITY, TO REMOVE, ALTER, DESTROY OR DEFACE THIS SIGN.', 'black')]),
]
WHITE = '#ffffff'


# ── Fonts ──────────────────────────────────────────────────────────────────────────────────────

class Face:
    def __init__(self, data, name):
        self.name = name
        self.tt = TTFont(io.BytesIO(data))
        self.hb = hb.Font(hb.Face(data))
        self.glyphs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self._bounds = {}

    def bounds(self, glyph):
        if glyph not in self._bounds:
            pen = BoundsPen(self.glyphs)
            self.glyphs[glyph].draw(pen)
            self._bounds[glyph] = pen.bounds
        return self._bounds[glyph]


def load_faces(args):
    bold = Face(Path(args.myriad_bold).read_bytes(), 'Myriad Pro Bold')
    if args.myriad_black:
        black = Face(Path(args.myriad_black).read_bytes(), 'Myriad Pro Black')
    else:
        font = instantiateVariableFont(TTFont(args.myriad_variable), {'wght': 900, 'wdth': 100})
        buffer = io.BytesIO()
        font.save(buffer)
        black = Face(buffer.getvalue(), 'Myriad Black (Myriad Variable Concept, wght 900, wdth 100)')
    return {'bold': bold, 'black': black}


def shape(runs, faces, tracking=0.0):
    """Lay out [(text, weight)] at 1 unit per font unit. Returns glyphs and their ink box (y up)."""
    x = 0.0
    placed = []
    for text, weight in runs:
        face = faces[weight]
        buffer = hb.Buffer()
        buffer.add_str(text)
        buffer.guess_segment_properties()
        hb.shape(face.hb, buffer, {'kern': True, 'liga': True})
        for info, pos in zip(buffer.glyph_infos, buffer.glyph_positions):
            placed.append((face, face.order[info.codepoint], x + pos.x_offset, pos.y_offset))
            x += pos.x_advance + tracking
    box = [math.inf, math.inf, -math.inf, -math.inf]
    for face, glyph, gx, gy in placed:
        b = face.bounds(glyph)
        if b:
            box = [min(box[0], b[0] + gx), min(box[1], b[1] + gy), max(box[2], b[2] + gx), max(box[3], b[3] + gy)]
    return placed, box


def words_of(runs):
    words, current = [], []
    for text, weight in runs:
        for i, part in enumerate(text.split(' ')):
            if i > 0 and current:
                words.append(current)
                current = []
            if part:
                current.append((part, weight))
    if current:
        words.append(current)
    return words


# ── Raster measurement ─────────────────────────────────────────────────────────────────────────

class Raster:
    def __init__(self, path):
        self.rgb = np.asarray(Image.open(path).convert('RGB')).astype(float)
        self.h, self.w, _ = self.rgb.shape
        mid_x = self.w // 2
        blue = self.rgb[:, :, 2]
        grey = self.rgb.mean(2)
        # The panel: dark band on top, the coloured field under a white gap, white board around.
        cy = int(self.h * 0.5)
        row = grey[cy]
        self.left = self._edge(row, 0, 1)
        self.right = self._edge(row, self.w - 1, -1)
        self.top = self._edge(grey[:, mid_x], 0, 1)
        # The band's foot and the white gap, read on a column left of the signal word.
        col = grey[:, int(self.left) + 20]
        band_end = int(self.h * 0.12)
        while col[band_end] <= 250:
            band_end += 1
        self.band_bottom = band_end - 1 + self._coverage(col[band_end - 1], 255, col[band_end - 4])
        gap_end = band_end
        while col[gap_end] > 250:
            gap_end += 1
        self.panel_top = gap_end + 1 - self._coverage(col[gap_end], 255, col[gap_end + 3])
        self.field = self.rgb[cy, int(self.left) + 6]
        self.ink_band = self.rgb[int(self.top) + 8, mid_x - 300 if mid_x > 300 else 20]
        # Bottom of the coloured field, found by climbing the white board left of the BC mark.
        x = int(self.left) + 60
        y = self.h - 1
        while np.abs(self.rgb[y, x] - self.field).sum() >= 60:
            y -= 1
        self.bottom = y + 1 + self._coverage(self.rgb[y + 1, x].mean(), 255, self.field.mean())
        self.top_radius = self._radius('top')
        self.bottom_radius = self._radius('bottom')
        # Lettering on the field is dark or light; the signal word is always light on the band.
        field_lum = self.field.mean()
        region = self.rgb[int(self.panel_top) + 10:int(self.bottom) - 10, int(self.left) + 40:int(self.right) - 40]
        far = np.abs(region - self.field).sum(2) > 150
        self.light_text = region[far].mean() > field_lum
        text_pixels = region[far]
        lum = text_pixels.mean(1)
        extreme = text_pixels[lum >= np.percentile(lum, 90)] if self.light_text else text_pixels[lum <= np.percentile(lum, 10)]
        self.text_colour = extreme.mean(0)

    @staticmethod
    def _coverage(value, background, ink):
        return float(np.clip((background - value) / (background - ink), 0, 1)) if background != ink else 0.0

    def _edge(self, profile, start, step):
        i = start
        while profile[i] > 250:
            i += step
        cover = self._coverage(profile[i], 255, profile[i + 2 * step])
        return i + (1 - cover) if step > 0 else i + cover

    def _radius(self, which):
        """Fit a circular corner to the left edge's inset near the top or bottom of the panel."""
        grey = self.rgb.mean(2)
        ys, insets = [], []
        span = 70
        for k in range(span):
            y = int(self.top) + k if which == 'top' else int(self.bottom) - 1 - k
            line = grey[y, :int(self.left) + 100]
            ink = np.clip((255 - line) / (255 - min(line.min(), 250)), 0, 1)
            inset = len(line) - ink.sum() - self.left
            centre = y + 0.5
            d = centre - self.top if which == 'top' else self.bottom - centre
            ys.append(d)
            insets.append(inset)
        ys, insets = np.array(ys), np.array(insets)
        best = (math.inf, 0.0)
        for r in np.arange(0, 80.25, 0.25):
            model = np.where(ys < r, r - np.sqrt(np.clip(r * r - (r - ys) ** 2, 0, None)), 0)
            err = ((model - insets) ** 2)[ys > 1.5].sum()
            best = min(best, (err, r))
        return float(best[1])

    def coverage(self, box, light):
        x0, y0, x1, y1 = box
        if light:
            reg = self.rgb[y0:y1, x0:x1, 1]
        else:
            reg = self.rgb[y0:y1, x0:x1, 0]
        lo, hi = np.percentile(reg, 1), np.percentile(reg, 99)
        c = (reg - lo) / (hi - lo) if light else (hi - reg) / (hi - lo)
        return np.clip(c, 0, 1)

    def bands(self):
        """Rows of lettering and rules on the field, top to bottom."""
        x0, x1 = int(self.left) + 30, int(self.right) - 30
        y0, y1 = int(self.panel_top) + 4, int(self.bottom) - 4
        cov = self.coverage((x0, y0, x1, y1), self.light_text)
        rows = cov.max(1) > 0.5
        out, y = [], 0
        while y < len(rows):
            if rows[y]:
                s = y
                while y < len(rows) and rows[y]:
                    y += 1
                filled = (cov[s:y].max(0) > 0.5).mean()
                out.append({'y0': y0 + s, 'y1': y0 + y, 'rule': filled > 0.9})
            y += 1
        return out


# ── Fitting ────────────────────────────────────────────────────────────────────────────────────

def ink_box(raster, y0, y1, light, x0=None, x1=None):
    x0 = int(raster.left) + 30 if x0 is None else x0
    x1 = int(raster.right) - 30 if x1 is None else x1
    cov = raster.coverage((x0, y0, x1, y1), light)
    ink = cov > 0.5
    rows, cols = np.where(ink.any(1))[0], np.where(ink.any(0))[0]
    return (x0 + int(cols[0]), y0 + int(rows[0]), x0 + int(cols[-1]) + 1, y0 + int(rows[-1]) + 1)


def word_segments(raster, box, count, light):
    cov = raster.coverage(box, light)
    columns = cov.max(0) > 0.25
    gaps, x = [], 0
    while x < len(columns):
        if not columns[x]:
            s = x
            while x < len(columns) and not columns[x]:
                x += 1
            gaps.append((x - s, s, x))
        x += 1
    cuts = sorted(sorted(gaps, reverse=True)[:count - 1], key=lambda g: g[1])
    if len(cuts) != count - 1:
        raise ValueError(f'found {len(cuts) + 1} words where {count} were expected')
    segments, start = [], 0
    for _, s, e in cuts:
        segments.append((box[0] + start, box[0] + s))
        start = e
    segments.append((box[0] + start, box[2]))
    return segments


def layout_line(raster, runs, faces, box, light, scale_from):
    words = words_of(runs)
    segments = word_segments(raster, box, len(words), light)
    _, (a, b, c, d) = shape(runs, faces)
    if scale_from == 'height':
        s = (box[3] - box[1]) / (d - b)
    else:
        widths = [shape(word, faces)[1] for word in words]
        s = sum(e - st for st, e in segments) / sum(w[2] - w[0] for w in widths)
    baseline = box[1] + s * d
    glyphs, tracks = [], []
    for word, (sx, ex) in zip(words, segments):
        placed, (wa, _, wc, _) = shape(word, faces)
        n = len(placed)
        t = ((ex - sx) / s - (wc - wa)) / (n - 1) if n > 1 else 0.0
        placed, (wa, _, wc, _) = shape(word, faces, tracking=t)
        tracks.append(t)
        ox = (sx + ex) / 2 - s * (wa + wc) / 2
        glyphs += [(face, glyph, ox + s * gx, baseline - s * gy, s) for face, glyph, gx, gy in placed]
    return {'glyphs': glyphs, 'size': s * 1000, 'baseline': baseline, 'tracking': tracks, 'scaleFrom': scale_from}


def overlap(raster, glyphs, box, light, pad=6):
    x0, y0, x1, y1 = box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad
    w, h = x1 - x0, y1 - y0
    pen = FreeTypePen(None)
    for face, glyph, x, y, s in glyphs:
        face.glyphs[glyph].draw(TransformPen(pen, (s, 0, 0, s, x - x0, h - (y - y0))))
    ours = pen.array(width=w, height=h, contain=False)
    ref = raster.coverage((x0, y0, x1, y1), light)
    return float(np.minimum(ours, ref).sum() / np.maximum(ours, ref).sum())


def fit_line(raster, runs, faces, box, light):
    best = None
    for scale_from in ('height', 'width'):
        line = layout_line(raster, runs, faces, box, light, scale_from)
        line['iou'] = overlap(raster, line['glyphs'], box, light)
        if best is None or line['iou'] > best['iou']:
            best = line
    return best


# ── The BC mark ────────────────────────────────────────────────────────────────────────────────

def mark_elements():
    svg = (SOURCE / 'bc-mark-horizontal.svg').read_text()
    return [(tag, dict(re.findall(r'([\w-]+)="([^"]*)"', attrs))) for tag, attrs in re.findall(r'<(path|rect|polygon)\b([^>]*)/>', svg)]


def draw_element(tag, attrs, pen):
    if tag == 'path':
        parse_path(attrs['d'], pen)
    elif tag == 'rect':
        x, y, w, h = (float(attrs[k]) for k in ('x', 'y', 'width', 'height'))
        pen.moveTo((x, y)); pen.lineTo((x + w, y)); pen.lineTo((x + w, y + h)); pen.lineTo((x, y + h)); pen.closePath()
    elif tag == 'polygon':
        pts = [float(v) for v in re.split(r'[\s,]+', attrs['points'].strip())]
        pairs = list(zip(pts[::2], pts[1::2]))
        pen.moveTo(pairs[0])
        for p in pairs[1:]:
            pen.lineTo(p)
        pen.closePath()


def fit_mark(raster):
    elements = mark_elements()
    pen = BoundsPen(None)
    for tag, attrs in elements:
        if attrs['fill'] != WHITE:
            draw_element(tag, attrs, pen)
    mx0, my0, mx1, my1 = pen.bounds
    y0 = int(raster.bottom) + 8
    cov = raster.coverage((0, y0, raster.w, raster.h), False)
    ink = cov > 0.5
    rows, cols = np.where(ink.any(1))[0], np.where(ink.any(0))[0]
    box = (int(cols[0]), y0 + int(rows[0]), int(cols[-1]) + 1, y0 + int(rows[-1]) + 1)
    sx = (box[2] - box[0]) / (mx1 - mx0)
    sy = (box[3] - box[1]) / (my1 - my0)
    s = (sx + sy) / 2
    tx = (box[0] + box[2]) / 2 - s * (mx0 + mx1) / 2
    ty = (box[1] + box[3]) / 2 - s * (my0 + my1) / 2
    # Overlap: draw the mark's ink, then its white knockouts, at the fitted placement.
    pad = 6
    x0, yy0, x1, yy1 = box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad
    w, h = x1 - x0, yy1 - yy0
    # Painted in the drawing's order, white shapes covering what is under them.
    ours = np.zeros((h, w))
    for tag, attrs in elements:
        p = FreeTypePen(None)
        draw_element(tag, attrs, TransformPen(p, (s, 0, 0, -s, tx - x0, h - (ty - yy0))))
        alpha = p.array(width=w, height=h, contain=False)
        ours = ours * (1 - alpha) + (0 if attrs['fill'] == WHITE else alpha)
    ref = raster.coverage((x0, yy0, x1, yy1), False)
    iou = float(np.minimum(ours, ref).sum() / np.maximum(ours, ref).sum())
    return {'scale': s, 'tx': tx, 'ty': ty, 'box': box, 'iou': iou, 'aspectError': sx / sy - 1}


# ── Drawing ────────────────────────────────────────────────────────────────────────────────────

def hexcolour(rgb):
    return '#' + ''.join(f'{int(round(v)):02x}' for v in rgb)


def fmt(v):
    return f'{v:.2f}'.rstrip('0').rstrip('.')


class Frame:
    """Maps a raster's pixels into the shared drawing frame, panel edge to panel edge."""

    def __init__(self, raster, canon):
        self.ax = (canon.right - canon.left) / (raster.right - raster.left)
        self.ay = (canon.bottom - canon.top) / (raster.bottom - raster.top)
        self.bx = canon.left - raster.left * self.ax
        self.by = canon.top - raster.top * self.ay

    def x(self, v):
        return self.ax * v + self.bx

    def y(self, v):
        return self.ay * v + self.by

    def box(self, b):
        return {'x': round(self.x(b[0]), 1), 'y': round(self.y(b[1]), 1), 'w': round(self.x(b[2]) - self.x(b[0]), 1), 'h': round(self.y(b[3]) - self.y(b[1]), 1)}


def glyph_paths(glyphs, frame, fill):
    pen = SVGPathPen(None, ntos=fmt)
    for face, glyph, x, y, s in glyphs:
        face.glyphs[glyph].draw(TransformPen(pen, (s * frame.ax, 0, 0, -s * frame.ay, frame.x(x), frame.y(y))))
    return f'<path fill="{fill}" d="{pen.getCommands()}"/>'


def rounded(x0, y0, x1, y1, top_r, bottom_r):
    t, b = top_r, bottom_r
    parts = [f'M{fmt(x0)} {fmt(y0 + t)}']
    if t:
        parts.append(f'A{fmt(t)} {fmt(t)} 0 0 1 {fmt(x0 + t)} {fmt(y0)}')
    parts.append(f'H{fmt(x1 - t)}')
    if t:
        parts.append(f'A{fmt(t)} {fmt(t)} 0 0 1 {fmt(x1)} {fmt(y0 + t)}')
    parts.append(f'V{fmt(y1 - b)}')
    if b:
        parts.append(f'A{fmt(b)} {fmt(b)} 0 0 1 {fmt(x1 - b)} {fmt(y1)}')
    parts.append(f'H{fmt(x0 + b)}')
    if b:
        parts.append(f'A{fmt(b)} {fmt(b)} 0 0 1 {fmt(x0)} {fmt(y1 - b)}')
    parts.append('Z')
    return ' '.join(parts)


def build_sign(sign_id, edition, raster, canon, fit, editable=False):
    frame = Frame(raster, canon)
    field, band, ink = fit['colours']['field'], fit['colours']['band'], fit['colours']['text']
    x0, x1 = frame.x(raster.left), frame.x(raster.right)
    top, band_bottom = frame.y(raster.top), frame.y(raster.band_bottom)
    panel_top, bottom = frame.y(raster.panel_top), frame.y(raster.bottom)
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}">']
    word = SIGNS[sign_id]['word']
    out.append(f'  <title>{word.title()} sign template · {EDITIONS[edition]["label"]}</title>')
    out.append('  <desc>Reconstruction of the generic ' + word.lower() + ' information sign template in the B.C. Government Communications and Public Engagement design specification, Warning, Caution &amp; Danger Information Signs, '
               + EDITIONS[edition]['label'].replace(' · ', ', ') + '. Panel geometry and colours are measured from the published raster. The lettering is '
               + ('live text in Myriad Pro, set at the fitted sizes and positions' if editable else 'Myriad Pro outlines fitted word by word to the raster')
               + '. The BC mark is the B.C. Design System horizontal mark in one colour. See artwork/signs/information-signs/README.md.</desc>')
    out.append(f'  <g id="{sign_id}-panel">')
    out.append(f'    <rect fill="{WHITE}" width="{WIDTH}" height="{HEIGHT}"/>')
    out.append(f'    <path fill="{band}" d="{rounded(x0, top, x1, band_bottom, fit["corners"]["top"], 0)}"/>')
    out.append(f'    <path fill="{field}" d="{rounded(x0, panel_top, x1, bottom, 0, fit["corners"]["bottom"])}"/>')
    out.append('  </g>')

    def lettering(line, fill, label):
        if not editable:
            return f'<g aria-label="{label}">{glyph_paths(line["glyphs"], frame, fill)}</g>'
        size = line['size'] * frame.ay
        spacing = np.mean(line['tracking']) * line['size'] / 1000 * frame.ax
        centre = frame.x((line['box'][0] + line['box'][2]) / 2)
        spans = ''.join(f'<tspan font-weight="{900 if weight == "black" else 700}">{text.replace("&", "&amp;")}</tspan>' for text, weight in line['runs'])
        return (f'<text x="{fmt(centre)}" y="{fmt(frame.y(line["baseline"]))}" fill="{fill}" font-family="\'Myriad Pro\', Myriad, sans-serif" '
                f'font-size="{fmt(size)}" letter-spacing="{fmt(spacing)}" text-anchor="middle">{spans}</text>')

    out.append(f'  <g id="{sign_id}-signal">{lettering(fit["signal"], WHITE, word)}</g>')
    groups = {}
    for (part, runs), line in zip(LINES, fit['lines']):
        groups.setdefault(part, []).append(lettering(line, ink, ''.join(t for t, _ in runs).strip()))
    rules = [f'<rect fill="{ink}" x="{fmt(frame.x(r["x0"]))}" y="{fmt(frame.y(r["y0"]))}" width="{fmt(frame.x(r["x1"]) - frame.x(r["x0"]))}" height="{fmt(frame.y(r["y1"]) - frame.y(r["y0"]))}"/>' for r in fit['rules']]
    groups['instruction'] = [rules[0], *groups['instruction'], rules[1]]
    for part in ('message', 'instruction', 'contact', 'notice'):
        out.append(f'  <g id="{sign_id}-{part}">')
        out += ['    ' + item for item in groups[part]]
        out.append('  </g>')
    m = fit['mark']
    ms_x, ms_y = m['scale'] * frame.ax, m['scale'] * frame.ay
    out.append(f'  <g id="{sign_id}-mark" transform="matrix({ms_x:.6f} 0 0 {ms_y:.6f} {fmt(frame.x(m["tx"]))} {fmt(frame.y(m["ty"]))})">')
    for tag, attrs in mark_elements():
        fill = WHITE if attrs['fill'] == WHITE else fit['colours']['mark']
        rest = ' '.join(f'{k}="{v}"' for k, v in attrs.items() if k != 'fill')
        out.append(f'    <{tag} fill="{fill}" {rest}/>')
    out.append('  </g>')
    out.append('</svg>\n')
    return '\n'.join(out)


# ── Fit one raster ─────────────────────────────────────────────────────────────────────────────

def fit_raster(raster, faces, word):
    light = raster.light_text
    bands = raster.bands()
    rules = [b for b in bands if b['rule']]
    text = [b for b in bands if not b['rule']]
    if len(rules) != 2 or len(text) != len(LINES):
        raise ValueError(f'found {len(text)} lines and {len(rules)} rules')
    lines = []
    for (part, runs), band in zip(LINES, text):
        box = ink_box(raster, band['y0'] - 2, band['y1'] + 2, light)
        line = fit_line(raster, runs, faces, box, light)
        line.update(box=box, runs=runs, part=part)
        lines.append(line)
    rule_boxes = []
    for r in rules:
        cov = raster.coverage((int(raster.left) + 20, r['y0'] - 3, int(raster.right) - 20, r['y1'] + 3), light)
        # Coverage-weighted extent and centre along each axis give the rule's edges to a fraction of a pixel.
        def span(profile, origin):
            weight = profile / profile.max()
            length = weight.sum()
            centre = (weight * (np.arange(len(weight)) + 0.5)).sum() / length
            return origin + centre - length / 2, origin + centre + length / 2
        y0, y1 = span(cov.mean(1), r['y0'] - 3)
        x0, x1 = span(cov.mean(0), int(raster.left) + 20)
        rule_boxes.append({'x0': float(x0), 'x1': float(x1), 'y0': float(y0), 'y1': float(y1)})
    # The signal word, white on the band.
    hb_box = ink_box(raster, int(raster.top) + 6, int(raster.band_bottom) - 2, True, int(raster.left) + 40, int(raster.right) - 40)
    signal = fit_line(raster, [(word, 'black')], faces, hb_box, True)
    signal.update(box=hb_box, runs=[(word, 'black')])
    return lines, rule_boxes, signal


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--myriad-bold', required=True)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--myriad-black')
    group.add_argument('--myriad-variable')
    args = parser.parse_args()
    faces = load_faces(args)
    canon = Raster(SOURCE / EDITIONS['v4']['folder'] / SIGNS['caution-sign']['file'])
    OUT_SRC.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC.mkdir(parents=True, exist_ok=True)
    report = {'frame': {'width': WIDTH, 'height': HEIGHT, 'basis': 'Version 4 caution raster, panel edge to panel edge'},
              'fonts': {k: f.name for k, f in faces.items()}, 'signs': {}}
    layout = {}
    for sign_id, sign in SIGNS.items():
        report['signs'][sign_id] = {}
        for edition, info in EDITIONS.items():
            raster = Raster(SOURCE / info['folder'] / sign['file'])
            frame = Frame(raster, canon)
            lines, rules, signal = fit_raster(raster, faces, sign['word'])
            mark = fit_mark(raster)
            ink = raster.text_colour if not raster.light_text else (255, 255, 255)
            fit = {
                'colours': {'field': hexcolour(raster.field), 'band': hexcolour(raster.ink_band), 'text': hexcolour(ink) if not raster.light_text else WHITE,
                            'mark': hexcolour(raster.ink_band)},
                'corners': {'top': round(raster.top_radius * frame.ay, 1), 'bottom': round(raster.bottom_radius * frame.ay, 1)},
                'lines': lines, 'rules': rules, 'signal': signal, 'mark': mark,
            }
            outlined = build_sign(sign_id, edition, raster, canon, fit)
            editable = build_sign(sign_id, edition, raster, canon, fit, editable=True)
            name = f'{sign_id}-{edition}'
            (OUT_PUBLIC / f'{name}.svg').write_text(outlined)
            (OUT_PUBLIC / f'{name}-editable.svg').write_text(editable)
            entry = layout.setdefault(sign_id, {'editions': {}})
            entry['editions'][edition] = {**fit['colours'], 'lightText': bool(raster.light_text), 'corners': fit['corners']}
            if edition == 'v4':
                (OUT_SRC / f'{sign_id}.svg').write_text(outlined)
                Image.open(SOURCE / info['folder'] / sign['file']).save(OUT_SRC / f'{sign_id}.reference.png', optimize=True)
                entry.update({
                    'reference': {'x': round(frame.bx, 2), 'y': round(frame.by, 2), 'w': round(raster.w * frame.ax, 2), 'h': round(raster.h * frame.ay, 2)},
                    'boxes': {
                        'signal': frame.box(signal['box']),
                        'message': frame.box(_union([l['box'] for l in lines if l['part'] == 'message'])),
                        'instruction': frame.box(_union([lines[4]['box'], *[(r['x0'], r['y0'], r['x1'], r['y1']) for r in rules]])),
                        'contact': frame.box(_union([l['box'] for l in lines if l['part'] == 'contact'])),
                        'notice': frame.box(lines[8]['box']),
                        'mark': frame.box(mark['box']),
                    },
                })
            report['signs'][sign_id][edition] = {
                'raster': f'source/{info["folder"]}/{sign["file"]}', 'size': [raster.w, raster.h],
                'colours': fit['colours'], 'lightText': bool(raster.light_text), 'corners': fit['corners'],
                'signal': {'size': round(signal['size'], 2), 'tracking': [round(t, 1) for t in signal['tracking']], 'iou': round(signal['iou'], 3)},
                'lines': [{'text': ''.join(t for t, _ in l['runs']), 'weights': sorted({w for _, w in l['runs']}), 'size': round(l['size'], 2),
                           'scaleFrom': l['scaleFrom'], 'tracking': [round(t, 1) for t in l['tracking']], 'iou': round(l['iou'], 3)} for l in lines],
                'rules': [{k: round(v, 2) for k, v in r.items()} for r in rules],
                'mark': {'iou': round(mark['iou'], 3), 'aspectError': round(mark['aspectError'], 4), 'scale': round(mark['scale'], 5)},
            }
            print(f'{name}: signal {signal["iou"]:.3f}, lines ' + ' '.join(f'{l["iou"]:.2f}' for l in lines) + f', mark {mark["iou"]:.3f}')
    (HERE / 'VALIDATION.json').write_text(json.dumps(report, indent=2) + '\n')
    (OUT_SRC / 'layout.json').write_text(json.dumps(layout, indent=2) + '\n')


def _union(boxes):
    return (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))


if __name__ == '__main__':
    main()
