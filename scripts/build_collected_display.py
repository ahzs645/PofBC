"""Builds the gallery's display copies of the collected vector logos.

The collected files are kept exactly as they were found (build-collected-marks.mjs checks each
against its checksum), so a white logo meant for a navy page, or a file with a wide margin, arrives
that way. For each collected SVG this writes a copy for the gallery to show on the page's own light
and dark grounds, and leaves the source file alone for download:

1. The copy is trimmed to the logo itself (its viewBox is cut to what it draws), so every logo is
   sized by its own extent and not by however much margin its file happened to carry.
2. For each of the two grounds, ink that would disappear into it — black lettering on the dark page,
   a white logo on the light one — is redrawn: neutral ink is reversed, as a logo's own reverse
   artwork would be, and coloured ink is lightened or darkened only as far as it needs to be read,
   keeping its hue. Only ink that meets the page is redrawn: white lettering inside a green badge
   stays white, because it reads against the badge, not the page.

The copies stay vector: they are recoloured by changing the file's own colour values. An EPS is
first drawn into SVG by Ghostscript and pdftocairo. Raster files (PNG, JPEG, GIF) are left as they
are. Per-logo settings are in collected-display-overrides.json, including a hand-chosen palette for a
ground where the automatic redraw would run a logo's overlapping parts together; the manifest (src/gallery/collectedDisplay.js) records which
copies were redrawn, so the gallery can say so.

With --fire it builds the same copies of the fire departments' vector emblems instead (see
build_fire). Run: npm run build:collected-display (Python 3 with numpy, scipy and Pillow; Node for resvg;
Ghostscript and Poppler's pdftocairo for EPS files)
"""

import json
import re
import subprocess
import sys
import tempfile
from contextlib import contextmanager
from pathlib import Path

import numpy as np
from PIL import Image, ImageColor
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT_DIR = "identity-display"
OVERRIDES = json.loads((ROOT / "scripts/collected-display-overrides.json").read_text())

# The page grounds a tile can sit on: the lighter is the light theme's tinted page (art sits on
# --page; covers on a checker no darker than it), the dark theme's card surface.
GROUNDS = {"light": "#eceae4", "dark": "#211e1a"}
MAX_HEIGHT, MAX_WIDTH = 480, 2400


# ── Colour ─────────────────────────────────────────────────────────────────────────────────────

def to_linear(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def to_srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def lin_to_oklab(rgb):
    m1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929],
                   [0.2119034982, 0.6806995451, 0.1073969566],
                   [0.0883024619, 0.2817188376, 0.6299787005]])
    m2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468],
                   [1.9779984951, -2.4285922050, 0.4505937099],
                   [0.0259040371, 0.7827717662, -0.8086757660]])
    return np.cbrt(rgb @ m1.T) @ m2.T


def oklab_to_lin(lab):
    m1 = np.array([[1, 0.3963377774, 0.2158037573],
                   [1, -0.1055613458, -0.0638541728],
                   [1, -0.0894841775, -1.2914855480]])
    m2 = np.array([[4.0767416621, -3.3077115913, 0.2309699292],
                   [-1.2684380046, 2.6097574011, -0.3413193965],
                   [-0.0041960863, -0.7034186147, 1.7076147010]])
    return ((lab @ m1.T) ** 3) @ m2.T


def oklab_to_lin_clipped(lab):
    """Back to linear RGB, giving up chroma rather than lightness or hue to stay in gamut."""
    lo = np.zeros(len(lab))
    hi = np.ones(len(lab))
    for _ in range(16):
        mid = (lo + hi) / 2
        rgb = oklab_to_lin(np.column_stack([lab[:, 0], lab[:, 1] * mid, lab[:, 2] * mid]))
        ok = np.all((rgb >= -1e-4) & (rgb <= 1 + 1e-4), axis=1)
        lo = np.where(ok, mid, lo)
        hi = np.where(ok, hi, mid)
    return np.clip(oklab_to_lin(np.column_stack([lab[:, 0], lab[:, 1] * lo, lab[:, 2] * lo])), 0, 1)


def luminance(lin):
    return lin @ np.array([0.2126, 0.7152, 0.0722])


def contrast(y, ground_y):
    return (np.maximum(y, ground_y) + 0.05) / (np.minimum(y, ground_y) + 0.05)


def smoothstep(edge0, edge1, x):
    t = np.clip((x - edge0) / (edge1 - edge0), 0, 1)
    return t * t * (3 - 2 * t)


def hex_rgb(value):
    return np.array(ImageColor.getrgb(value)[:3], dtype=float) / 255


# How faint ink must be against a ground before it is redrawn (a contrast ratio range: all of it
# redrawn below the first, none above the second), and the contrast coloured ink is taken to.
FAINT = {"dark": (2.2, 3.6), "light": (1.4, 2.0)}
TARGET = {"dark": 5.0}


def redraw(rgb, theme):
    """Each colour as it is drawn on a theme's ground, and how much it had to change (0 to 1).

    Neutral ink is reversed, as a logo's own reverse artwork is: black to near white on the dark
    page, white to near black on the light one, greys mirrored. On the dark page coloured ink keeps
    its hue and is lightened only as far as the target contrast; on the light page it is left alone,
    since a brand's yellows and light greens are printed on white as they are.
    """
    ground_y = luminance(to_linear(hex_rgb(GROUNDS[theme])))
    lin = to_linear(rgb)
    lab = lin_to_oklab(lin)
    lightness, chroma = lab[:, 0], np.hypot(lab[:, 1], lab[:, 2])
    weight = smoothstep(0.03, 0.08, chroma)
    amount = smoothstep(FAINT[theme][1], FAINT[theme][0], contrast(luminance(lin), ground_y))
    if theme == "light":
        amount = amount * (1 - weight)
        target = np.column_stack([0.16 + 0.4 * (1 - lightness), lab[:, 1], lab[:, 2]])
    else:
        lo, hi = lightness.copy(), np.ones_like(lightness)
        for _ in range(18):
            mid = (lo + hi) / 2
            y = luminance(oklab_to_lin_clipped(np.column_stack([mid, lab[:, 1], lab[:, 2]])))
            enough = contrast(y, ground_y) >= TARGET[theme]
            hi, lo = np.where(enough, mid, hi), np.where(enough, lo, mid)
        neutral = 0.97 - 0.3 * lightness
        target = np.column_stack([(1 - weight) * neutral + weight * hi, lab[:, 1], lab[:, 2]])
    mixed = lab + (target - lab) * amount[:, None]
    return to_srgb(oklab_to_lin_clipped(mixed)), amount


def facing_mask(alpha, amount, facing_share):
    """Which faint pixels belong to ink that meets the page, rather than sitting on other ink.

    Faint pixels are grouped into connected shapes. A shape is redrawn when at least
    `facing_share` of what borders it is page (transparency); a shape bordered mostly by other ink
    — lettering on a badge, a knockout inside a box — keeps its colour, since it reads against that.
    """
    faint = (amount > 0.2) & (alpha > 0.1)
    if not faint.any():
        return faint
    labels, count = ndimage.label(faint, structure=np.ones((3, 3)))
    neighbour = ndimage.grey_dilation(labels, size=(3, 3))
    ring = (neighbour > 0) & ~faint
    clear = np.bincount(neighbour[ring & (alpha <= 0.1)], minlength=count + 1)
    inked = np.bincount(neighbour[ring & (alpha > 0.1)], minlength=count + 1)
    share = clear / np.maximum(clear + inked, 1)
    redrawn = share >= facing_share
    redrawn[0] = False
    return redrawn[labels] & faint


# ── Helpers ─────────────────────────────────────────────────────────────────────────────────────

def trim_box(alpha, threshold=0.06):
    rows = np.where((alpha > threshold).any(axis=1))[0]
    cols = np.where((alpha > threshold).any(axis=0))[0]
    if not len(rows):
        return 0, 0, alpha.shape[1], alpha.shape[0]
    return cols[0], rows[0], cols[-1] + 1, rows[-1] + 1


# ── Vector files ───────────────────────────────────────────────────────────────────────────────

COLOUR_PROPERTY = re.compile(
    r"((?:fill|stroke|stop-color|flood-color)\s*(?:=\s*[\"']|:)\s*)(#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|[a-zA-Z]+)")
# With the "current-color" setting, `color` too: what a file's `currentColor` fills and strokes
# draw with. Only where asked, since counting it changes how other files' colours are judged.
CURRENT_COLOUR_PROPERTY = re.compile(
    r"((?:fill|stroke|stop-color|flood-color|(?<![\w-])color)\s*(?:=\s*[\"']|:)\s*)(#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|[a-zA-Z]+)")
ROOT_TAG = re.compile(r"<(?:\w+:)?svg\b[^>]*>", re.S)
SKIP = {"none", "currentcolor", "transparent", "inherit", "url"}


def parse_colour(value):
    """An SVG colour value as RGB from 0 to 1, including the rgb(12.5%, …) form PDF exports use."""
    if value.lower() in SKIP:
        return None
    match = re.fullmatch(r"rgba?\(\s*([^)]*)\)", value.strip())
    if match:
        parts = [p.strip() for p in re.split(r"[\s,/]+", match.group(1)) if p.strip()][:3]
        try:
            return np.array([float(p[:-1]) / 100 if p.endswith("%") else float(p) / 255 for p in parts])
        except ValueError:
            return None
    try:
        return np.array(ImageColor.getrgb(value)[:3], dtype=float) / 255
    except ValueError:
        return None


def hex_of(rgb):
    return "#%02x%02x%02x" % tuple(int(round(v * 255)) for v in np.clip(rgb, 0, 1))


def set_attribute(tag, name, value):
    pattern = re.compile(r'(\s%s\s*=\s*)(["\'])[^"\']*\2' % re.escape(name))
    if pattern.search(tag):
        return pattern.sub(lambda m: f'{m.group(1)}"{value}"', tag, count=1)
    return tag[:-1].rstrip("/") + f' {name}="{value}"' + ("/>" if tag.endswith("/>") else ">")


def view_box(tag):
    match = re.search(r'viewBox\s*=\s*["\']([^"\']+)["\']', tag)
    if match:
        return [float(v) for v in re.split(r"[\s,]+", match.group(1).strip())]
    size = [re.search(r'\s%s\s*=\s*["\']([\d.]+)' % name, tag) for name in ("width", "height")]
    return [0, 0, float(size[0].group(1)), float(size[1].group(1))]


@contextmanager
def rasterizer():
    """Keep the same Chromium session for all passes over a set of drawings."""
    command = ["node", str(ROOT / "scripts/rasterize-collected-svg.mjs"), "--stream"]
    with subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True) as browser:
        def render(jobs):
            print(json.dumps(jobs), file=browser.stdin, flush=True)
            response = browser.stdout.readline()
            if not response:
                raise RuntimeError(f"Chromium stopped while preparing {jobs[0]['src']}")
            return json.loads(response)

        try:
            yield render
        finally:
            browser.stdin.close()
    if browser.returncode:
        raise subprocess.CalledProcessError(browser.returncode, command)


def load(path):
    image = Image.open(path)
    image.load()
    return np.asarray(image.convert("RGBA"), dtype=float) / 255


def source_svg(asset, work):
    """The file's SVG. An EPS is drawn into one first, unchanged: Ghostscript turns it into a PDF
    (cropped to its bounding box) and Poppler's pdftocairo writes that PDF's paths as SVG."""
    source = PUBLIC / asset["file"]
    if asset["format"] != "eps":
        return source.read_text(encoding="utf-8")
    pdf, svg = work / f"{asset['id']}.pdf", work / f"{asset['id']}-eps.svg"
    subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-dEPSCrop", "-sDEVICE=pdfwrite",
                    "-o", str(pdf), str(source)], check=True, capture_output=True)
    subprocess.run(["pdftocairo", "-svg", str(pdf), str(svg)], check=True, capture_output=True)
    return svg.read_text(encoding="utf-8")


def drop_ground(text, asset_id):
    """The file without the rectangle of page it was cut from.

    A logo cropped out of a publication (Poppler's and PyMuPDF's PDF-to-SVG output, or a
    publisher's SVG exported with its artboard filled) can carry the page, or the band it was
    printed on, as a filled rectangle under the whole canvas. The gallery shows the mark isolated
    on its own ground; the colour of the dropped field is kept in mind through a palette where the
    mark was printed in reverse on it. The first filled <rect> covering the viewBox is removed."""
    vx, vy, vw, vh = view_box(ROOT_TAG.search(text).group(0))
    number = r"(-?[\d.]+(?:e-?\d+)?)"
    for match in re.finditer(r"<rect\b[^>]*?/?>", text):
        tag = match.group(0)
        get = lambda name: float(m.group(1)) if (m := re.search(rf"\s{name}\s*=\s*[\"']{number}", tag)) else 0.0
        x, y, w, h = get("x"), get("y"), get("width"), get("height")
        fill = re.search(r"\sfill\s*=\s*[\"']([^\"']*)", tag)
        if "transform" in tag or (fill and fill.group(1).strip() == "none"):
            continue
        tolerance = 0.01 * max(vw, vh)
        if x <= vx + tolerance and y <= vy + tolerance and x + w >= vx + vw - tolerance and y + h >= vy + vh - tolerance:
            return text[:match.start()] + text[match.end():]
    raise SystemExit(f"{asset_id}: drop-ground found no filled rectangle covering the canvas")


def fill_holes(content, settings, asset_id):
    """Fill the openings of one shape, such as a sun knocked out of a field, on one ground.

    A knockout shows whatever lies under the logo: the paper it was printed on, or the gallery's
    dark page. Each subpath of the named element is drawn solid, in the given colour, just beneath
    it, so the opening shows that colour while the shape's outline is unchanged."""
    element_id, colour = settings["id"], settings["fill"]
    match = re.search(r"<path\b[^>]*\sid\s*=\s*[\"']%s[\"'][^>]*?/?>" % re.escape(element_id), content)
    if not match:
        raise SystemExit(f"{asset_id}: fill-holes names no path {element_id!r}")
    tag = match.group(0)
    d = re.search(r"\sd\s*=\s*[\"']([^\"']*)", tag).group(1)
    if re.search(r"m", d[1:]):
        raise SystemExit(f"{asset_id}: fill-holes needs absolute subpaths in {element_id!r}")
    transform = re.search(r"\stransform\s*=\s*[\"'][^\"']*[\"']", tag)
    under = "".join(f'<path d="{part.strip()}"{transform.group(0) if transform else ""} '
                    f'style="fill:{colour};fill-rule:nonzero;stroke:none"/>'
                    for part in re.split(r"(?=M)", d) if part.strip())
    return content[:match.start()] + under + content[match.start():]


def place_centres(place, count):
    """Where each colour setting's ink lies, as the centre of what it paints, in fractions of the
    trimmed drawing's width and height (None for a setting whose ink is all covered)."""
    height, width = place.shape
    ys, xs = np.nonzero(place >= 0)
    owner = place[ys, xs]
    order = np.argsort(owner, kind="stable")
    owner, xs, ys = owner[order], xs[order], ys[order]
    bounds = np.searchsorted(owner, np.arange(count + 1))
    # The median, so that a few stray pixels where two codes blend at a clip's edge cannot move it.
    return [((np.median(xs[a:b]) + 0.5) / width, (np.median(ys[a:b]) + 0.5) / height) if b > a else None
            for a, b in zip(bounds[:-1], bounds[1:])]


def add_field(content, field, alpha, box, asset_id):
    """Set the logo on a field of its own outline, drawn first, under everything else.

    For a logo whose dark parts would vanish into the dark page and cannot be redrawn apart, this
    stands in for the paper it was printed on, cut to the logo's convex outline (optionally only
    the part inside `region`, as [x0, y0, x1, y1] fractions of the drawing) and grown by `margin`,
    a fraction of the drawing's longer side, rather than a rectangle behind the whole drawing.
    The drawing's box grows with the margin, so the field is not cut off."""
    from scipy.spatial import ConvexHull
    height, width = alpha.shape
    ink = alpha > 0.5
    x0, y0, x1, y1 = field.get("region", [0, 0, 1, 1])
    window = np.zeros_like(ink)
    window[int(round(y0 * height)):int(round(y1 * height)), int(round(x0 * width)):int(round(x1 * width))] = True
    ink &= window
    if not ink.any():
        raise SystemExit(f"{asset_id}: field region holds no ink")
    unit = max(box[2] / width, box[3] / height)
    grow = field.get("margin", 0) * max(box[2], box[3]) / unit
    if grow > 0:
        ink = ndimage.distance_transform_edt(~ink) <= grow
    edge = ink & ~ndimage.binary_erosion(ink)
    ys, xs = np.nonzero(edge)
    corners = np.concatenate([np.column_stack([xs + dx, ys + dy]) for dx in (0, 1) for dy in (0, 1)])
    hull = corners[ConvexHull(corners).vertices]
    points = [(box[0] + px * box[2] / width, box[1] + py * box[3] / height) for px, py in hull]
    if field.get("shape") == "circle":
        # A round seal or crest: the circle about the middle of its extent that holds all of it.
        xs_, ys_ = [x for x, _ in points], [y for _, y in points]
        cx, cy = (min(xs_) + max(xs_)) / 2, (min(ys_) + max(ys_)) / 2
        r = max(np.hypot(x - cx, y - cy) for x, y in points)
        d = (f"M{cx - r:.3f} {cy:.3f} A{r:.3f} {r:.3f} 0 1 0 {cx + r:.3f} {cy:.3f} "
             f"A{r:.3f} {r:.3f} 0 1 0 {cx - r:.3f} {cy:.3f} Z")
        points = [(cx - r, cy - r), (cx + r, cy + r)]
    else:
        d = "M" + " L".join(f"{x:.3f} {y:.3f}" for x, y in points) + " Z"
    root = ROOT_TAG.search(content).group(0)
    left = min(box[0], min(x for x, _ in points))
    top = min(box[1], min(y for _, y in points))
    right = max(box[0] + box[2], max(x for x, _ in points))
    bottom = max(box[1] + box[3], max(y for _, y in points))
    grown = [left, top, right - left, bottom - top]
    tag = set_attribute(root, "viewBox", " ".join(f"{v:.3f}".rstrip("0").rstrip(".") for v in grown))
    tag = set_attribute(tag, "width", f"{grown[2]:.2f}")
    tag = set_attribute(tag, "height", f"{grown[3]:.2f}")
    under = f'<path d="{d}" style="fill:{field["fill"]};fill-opacity:1;stroke:none"/>'
    return content.replace(root, tag + under, 1), grown[2] / grown[3]


def build_vector(asset, settings, work, out_dir=OUT_DIR, *, render):
    """Trim the vector and prepare a legible display copy for each gallery theme."""
    text = source_svg(asset, work)
    if settings.get("drop-ground"):
        text = drop_ground(text, asset["id"])
    # Make the default black explicit, so lettering drawn with no fill can be recoloured too.
    root_tag = ROOT_TAG.search(text).group(0)
    if not re.search(r"\sfill\s*=", root_tag):
        text = text.replace(root_tag, set_attribute(root_tag, "fill", "#000000"), 1)
        root_tag = ROOT_TAG.search(text).group(0)
    vx, vy, vw, vh = view_box(root_tag)
    staged = work / f"{asset['id']}.svg"
    staged.write_text(text, encoding="utf-8")
    smooth = render([{"src": str(staged), "out": str(work / f"{asset['id']}-aa.png"), "height": MAX_HEIGHT,
                         "maxWidth": 2400, "aspect": vw / vh}])[0]
    rgba = load(smooth["out"])
    # A badge or livery panel can cover the whole boundary. Keep that field and its
    # internal contrasts by default, and still trim and present it on the gallery's own page.
    edge_alpha = np.concatenate([rgba[0, :, 3], rgba[-1, :, 3], rgba[:, 0, 3], rgba[:, -1, 3]])
    own_field = (edge_alpha > 0.5).mean() > 0.6
    left, top, right, bottom = trim_box(rgba[..., 3])
    sx, sy = vw / rgba.shape[1], vh / rgba.shape[0]
    pad = 0.5 * max(sx, sy)
    box = [vx + left * sx - pad, vy + top * sy - pad, (right - left) * sx + 2 * pad, (bottom - top) * sy + 2 * pad]
    if settings.get("preserve-canvas"):
        box = [vx, vy, vw, vh]
    trimmed_tag = root_tag
    for name in ("x", "y"):
        trimmed_tag = re.sub(r'\s%s\s*=\s*(["\'])[^"\']*\1' % name, "", trimmed_tag)
    trimmed_tag = set_attribute(trimmed_tag, "viewBox", " ".join(f"{v:.3f}".rstrip("0").rstrip(".") for v in box))
    trimmed_tag = set_attribute(trimmed_tag, "width", f"{box[2]:.2f}")
    trimmed_tag = set_attribute(trimmed_tag, "height", f"{box[3]:.2f}")
    trimmed = text.replace(root_tag, trimmed_tag, 1)
    aspect = box[2] / box[3]

    if settings.get("preserve-ink"):
        # Tessellated PDF shading can exceed the per-drawing colour index.
        # Keep all original inks; optionally provide a contrasting preview field.
        entry, copied = {}, {}
        for theme in ("light", "dark"):
            field = settings.get(f"{theme}-preview-background")
            content = trimmed
            if field:
                if not re.fullmatch(r"#[0-9a-fA-F]{6}", field):
                    raise ValueError(f"{asset['id']}: invalid preview background")
                x, y, width, height = box
                content = trimmed.replace(trimmed_tag, trimmed_tag +
                    f'<rect x="{x}" y="{y}" width="{width}" height="{height}" fill="{field}"/>', 1)
            name = copied.get(content, f"{asset['id']}.{theme}.svg")
            if content not in copied:
                (PUBLIC / out_dir / name).write_text(content, encoding="utf-8")
                copied[content] = name
            entry[theme] = {"file": f"{out_dir}/{name}", "aspect": round(aspect, 4),
                            "recoloured": False, **({"plate": True} if settings.get(theme) == "plate" else {})}
        return entry

    # Each place the file sets a colour is decided on its own, since one colour can be both the
    # lettering beside an emblem and the emblem's outline. To see what each one paints, the file is
    # drawn once more, without anti-aliasing, with every such colour swapped for a code of its own.
    # Colours inside a mask (whose luminance is its meaning) and gradient stops keep their values;
    # what they paint is left as it is.
    masked = [m.span() for m in re.finditer(r"<(?:\w+:)?mask\b.*?</(?:\w+:)?mask>", trimmed, re.S)]
    places = []
    for match in (CURRENT_COLOUR_PROPERTY if settings.get("current-color") else COLOUR_PROPERTY).finditer(trimmed):
        colour = parse_colour(match.group(2))
        inside_mask = any(start <= match.start() < end for start, end in masked)
        if colour is not None and not inside_mask and not match.group(1).lstrip().startswith("stop-color"):
            places.append((match.start(2), match.end(2), colour))
    if len(places) > 4000:
        raise SystemExit(f"{asset['id']}: too many colour values to tell apart ({len(places)})")
    code = lambda k: ((k + 1) // 256 * 16 + 8, (k + 1) // 16 % 16 * 16 + 8, (k + 1) % 16 * 16 + 8)
    coded, last = [], 0
    for k, (start, end, _) in enumerate(places):
        coded += [trimmed[last:start], "#%02x%02x%02x" % code(k)]
        last = end
    coded.append(trimmed[last:])
    staged.write_text("".join(coded), encoding="utf-8")
    crisp = render([{"src": str(staged), "out": str(work / f"{asset['id']}-px.png"), "height": MAX_HEIGHT,
                        "maxWidth": 2400, "aspect": aspect, "antialias": False}])[0]
    pixels = load(crisp["out"])
    values = np.round(pixels[..., :3] * 255).astype(int)
    levels = np.clip(np.round((values - 8) / 16), 0, 15).astype(int)
    exact = (np.abs(values - (levels * 16 + 8)) <= 4).all(axis=2) & (pixels[..., 3] > 0.99)
    place = np.where(exact, levels[..., 0] * 256 + levels[..., 1] * 16 + levels[..., 2] - 1, -1)
    place[place >= len(places)] = -1
    alpha = pixels[..., 3]
    # For locating each setting's ink (region palettes), only pixels inside a shape count: where two
    # codes blend along a clip's anti-aliased edge the mix can land on a third setting's code, but
    # only along a line one pixel wide.
    inside = (ndimage.minimum_filter(place, size=3) == ndimage.maximum_filter(place, size=3))
    located = np.where(inside, place, -1)

    outputs = {}
    palettes = {}
    for theme in ("light", "dark"):
        name = f"{asset['id']}.{theme}.svg"
        content, recoloured = trimmed, False
        # A palette chosen by hand for a ground, as {"#source": "#shown"}: for a logo whose parts lie
        # over one another so that the automatic redraw would run them together (it would make them
        # all light on the dark page), but whose few colours can be mapped so that each part keeps
        # its contrast with its neighbours, as a printer's reverse artwork would.
        palette = {k.lower(): v for k, v in (settings.get(f"{theme}-palette") or {}).items()}
        # The same, for only the ink drawn inside one part of the logo: a wordmark set in the same
        # colour as the emblem beside it, which a palette by colour alone cannot tell apart.
        regions = [(region["region"], {k.lower(): v for k, v in region["map"].items()})
                   for region in settings.get(f"{theme}-region-palette") or []]
        if (palette or regions) and places:
            centre = place_centres(located, len(places))
            parts, last, used, used_in = [], 0, set(), [set() for _ in regions]
            for k, (start, end, colour) in enumerate(places):
                shown = None
                for n, ((x0, y0, x1, y1), mapping) in enumerate(regions):
                    if centre[k] is not None and x0 <= centre[k][0] <= x1 and y0 <= centre[k][1] <= y1 \
                            and hex_of(colour) in mapping:
                        shown = mapping[hex_of(colour)]
                        used_in[n].add(hex_of(colour))
                        break
                if DEBUG and regions:
                    print(f"  {theme} region-palette {k} {hex_of(colour)} centre={centre[k]} -> {shown}")
                if shown is None and (shown := palette.get(hex_of(colour))):
                    used.add(hex_of(colour))
                if shown:
                    parts += [trimmed[last:start], shown]
                    last = end
            parts.append(trimmed[last:])
            unused = set(palette) - used
            if unused:
                raise SystemExit(f"{asset['id']}: {theme}-palette names colours the file does not use: {sorted(unused)}")
            for n, (_, mapping) in enumerate(regions):
                if set(mapping) - used_in[n]:
                    raise SystemExit(f"{asset['id']}: {theme}-region-palette region {n} has no ink in "
                                     f"{sorted(set(mapping) - used_in[n])}")
            content, recoloured = "".join(parts), True
            palettes[theme] = True
        elif settings.get(theme) == "all" and places:
            # Every colour too faint for this ground takes the redraw's rule, wherever it lies: for a
            # file whose lettering is drawn letter by letter in clipped fills (as Poppler and some
            # PDF exports write it), where the facing test sees each letter as ink on ink and
            # reverses only some of them.
            new_colours, amounts = redraw(np.array([colour for _, _, colour in places]), theme)
            swap = [amounts[k] > 0.05 for k in range(len(places))]
            if any(swap):
                parts, last = [], 0
                for k, (start, end, _) in enumerate(places):
                    if swap[k]:
                        parts += [trimmed[last:start], hex_of(new_colours[k])]
                        last = end
                parts.append(trimmed[last:])
                content, recoloured = "".join(parts), True
        elif settings.get(theme, not own_field) is True and places:
            new_colours, amounts = redraw(np.array([colour for _, _, colour in places]), theme)
            amount = np.where(place >= 0, amounts[np.maximum(place, 0)], 0)
            mask = facing_mask(alpha, amount, settings.get("facing", 0.5))
            faint = np.bincount(place[(amount > 0.2) & (place >= 0)], minlength=len(places))
            facing = np.bincount(place[mask & (place >= 0)], minlength=len(places))
            swap = [faint[k] > 0 and facing[k] >= 0.5 * faint[k] and amounts[k] > 0.05 for k in range(len(places))]
            if DEBUG:
                for k, (start, end, colour) in enumerate(places):
                    if faint[k]:
                        print(f"  {theme} {trimmed[start:end]:>32} faint={faint[k]:6d} facing={facing[k]:6d} -> {hex_of(new_colours[k]) if swap[k] else 'kept'}")
            if any(swap):
                parts, last = [], 0
                for k, (start, end, _) in enumerate(places):
                    if swap[k]:
                        parts += [trimmed[last:start], hex_of(new_colours[k])]
                        last = end
                parts.append(trimmed[last:])
                content, recoloured = "".join(parts), True
        # Some source files use the same CSS class for exposed lettering and white shield details.
        # SVG style overrides can target the lettering without changing the underlying class.
        if css := settings.get(f"{theme}-css"):
            content = content.replace(trimmed_tag, trimmed_tag + f"<style>{css}</style>", 1)
            recoloured = True
            palettes[theme] = True
        if holes := settings.get(f"{theme}-fill-holes"):
            content = fill_holes(content, holes, asset["id"])
            recoloured = True
        shown_aspect = aspect
        if field := settings.get(f"{theme}-field"):
            content, shown_aspect = add_field(content, field, alpha, box, asset["id"])
            recoloured = True
        outputs[theme] = (name, content, recoloured, shown_aspect)
    if outputs["dark"][1] == outputs["light"][1]:
        outputs["dark"] = outputs["light"]
    entry = {}
    for theme, (name, content, recoloured, shown_aspect) in outputs.items():
        (PUBLIC / out_dir / name).write_text(content, encoding="utf-8")
        entry[theme] = {"file": f"{out_dir}/{name}", "aspect": round(shown_aspect, 4), "recoloured": recoloured}
        if asset.get("placement"):
            # Placement measures ink height before the half-pixel anti-aliasing border.
            entry[theme]["inkInset"] = round(pad / box[3], 8)
        # A logo whose parts lie over one another so that no recolouring keeps them apart is shown
        # in its own colours on a light plate of its own on that ground.
        if settings.get(theme) == "plate":
            entry[theme]["plate"] = True
        if settings.get("preserve-canvas"):
            entry[theme]["preserveCanvas"] = True
        if palettes.get(theme):
            entry[theme]["palette"] = True
        if settings.get(f"{theme}-fill-holes"):
            entry[theme]["fillsHoles"] = True
        if settings.get(f"{theme}-field"):
            entry[theme]["field"] = True
        if settings.get("drop-ground"):
            entry[theme]["dropsGround"] = True
    return entry


def collected_assets():
    script = ("import { allCollectedDisplayAssets } from './src/gallery/collectedBodies.js';"
              "console.log(JSON.stringify(allCollectedDisplayAssets()))")
    result = subprocess.run(["node", "--input-type=module", "-e", script], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(result.stdout)


DEBUG = False


def fire_assets():
    """The fire departments' vector emblems: every SVG in public/fire-departments/logos that draws
    its emblem in paths, plus the separately identified reconstructions of published artwork."""
    logos = PUBLIC / "fire-departments/logos"
    originals = [{"id": path.stem, "file": f"fire-departments/logos/{path.name}", "format": "svg", "path": path}
                 for path in sorted(logos.glob("*.svg")) if "<image" not in path.read_text(encoding="utf-8")]
    redraws = [{"id": f"redraw-{path.stem}", "file": f"fire-departments/redraws/{path.name}", "format": "svg", "path": path}
               for path in sorted((PUBLIC / "fire-departments/redraws").glob("*.svg"))]
    return originals + redraws


def build_fire():
    """Display copies of the fire departments' vector emblems, for the Fire Departments view: the
    same trimming and legibility redraw as the gallery's, written to public/fire-departments/display
    with a manifest (src/fire/fireDisplay.js) that records each source file's SHA-256, so the
    department build can tell when a copy is out of date."""
    import hashlib
    out_dir = "fire-departments/display"
    (PUBLIC / out_dir).mkdir(exist_ok=True)
    manifest = {}
    with tempfile.TemporaryDirectory() as tmp, rasterizer() as render:
        work = Path(tmp)
        for asset in fire_assets():
            entry = build_vector(asset, {}, work, out_dir, render=render)
            entry["source"] = hashlib.sha256(asset["path"].read_bytes()).hexdigest()
            manifest[asset["id"] + ".svg"] = entry
            print(asset["id"], "light-redrawn" if entry["light"]["recoloured"] else "", "dark-redrawn" if entry["dark"]["recoloured"] else "")
    (ROOT / "src/fire/fireDisplay.js").write_text(
        "// Generated by scripts/build_collected_display.py --fire: each vector emblem's display copies for the\n"
        "// light and dark page, trimmed to the artwork and, where needed, redrawn for legibility.\n"
        f"export const FIRE_DISPLAY = {json.dumps(manifest, indent=1)}\n")
    keep = {Path(e[t]["file"]).name for e in manifest.values() for t in ("light", "dark")}
    for stale in (PUBLIC / out_dir).iterdir():
        if stale.name not in keep:
            stale.unlink()


def main():
    global DEBUG
    DEBUG = "--debug" in sys.argv
    if "--fire" in sys.argv:
        return build_fire()
    only = set(sys.argv[1:]) - {"--debug"}
    if not only or any(asset_id.startswith("cleanbc-") for asset_id in only):
        subprocess.run(["node", str(ROOT / "scripts/build-cleanbc-artwork.mjs")], cwd=ROOT, check=True)
    subprocess.run(["node", str(ROOT / "scripts/build-gallery-vector-variants.mjs")], cwd=ROOT, check=True)
    assets = collected_assets()
    unknown = set(OVERRIDES) - {a["id"] for a in assets} - {"_comment"}
    if unknown:
        raise SystemExit(f"Overrides name unknown assets: {sorted(unknown)}")
    (PUBLIC / OUT_DIR).mkdir(exist_ok=True)
    manifest_path = ROOT / "src/gallery/collectedDisplay.js"
    manifest = {}
    if only and manifest_path.exists():
        manifest = json.loads(manifest_path.read_text().split("= ", 1)[1])
    with tempfile.TemporaryDirectory() as tmp, rasterizer() as render:
        work = Path(tmp)
        for asset in assets:
            if only and asset["id"] not in only:
                continue
            settings = OVERRIDES.get(asset["id"], {})
            # A publisher may supply distinct artwork for each ground. Keep the source inks
            # intact on their intended ground while allowing per-file overrides.
            if ground := asset.get("sourceGround"):
                settings = {ground: False, **settings}
            # Every SVG and EPS, including an SVG that embeds a photograph (Innovate BC's disc).
            if asset["format"] not in ("svg", "eps") or settings.get("skip"):
                continue
            entry = build_vector(asset, settings, work, render=render)
            manifest[asset["id"]] = entry
            print(asset["id"],
                  "light-redrawn" if entry["light"]["recoloured"] else "", "dark-redrawn" if entry["dark"]["recoloured"] else "")
    ordered = {asset["id"]: manifest[asset["id"]] for asset in assets if asset["id"] in manifest}
    manifest_path.write_text(
        "// Generated by scripts/build_collected_display.py: each collected file's display copies for the\n"
        "// light and dark page — trimmed to the artwork and, where needed, redrawn for legibility.\n"
        f"export const COLLECTED_DISPLAY = {json.dumps(ordered, indent=1)}\n")
    keep = {Path(e[t]["file"]).name for e in ordered.values() for t in ("light", "dark")}
    for stale in (PUBLIC / OUT_DIR).iterdir():
        if stale.name not in keep and not only:
            stale.unlink()


if __name__ == "__main__":
    main()
