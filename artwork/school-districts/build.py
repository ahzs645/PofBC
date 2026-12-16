"""Compose district signatures in specimen coordinates. Inputs are vector parts only."""

from pathlib import Path
from xml.sax.saxutils import escape
import hashlib
import json
import re
from lxml import etree as et

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from math import sin, cos, degrees
from functools import lru_cache
import subprocess


@lru_cache
def load_font(family):
    return TTFont(subprocess.check_output(["fc-match", "-f", "%{file}", family], text=True))


def lettering(text, x, baseline, w, h, fill, family="Liberation Serif:style=Bold", radius=None, tracking=0):
    font = load_font(family)
    glyphs = font.getGlyphSet()
    letters = [glyphs[font.getBestCmap()[ord(c)]] for c in text]
    sy = h / font["glyf"][font.getBestCmap()[ord("H")]].yMax
    sx = (w - (len(text) - 1) * tracking) / sum(g.width for g in letters)
    pos = -w / 2
    paths = []
    for g in letters:
        pen = SVGPathPen(glyphs)
        g.draw(pen)
        half = sx * g.width / 2
        center = pos + half
        if radius:
            angle = center / radius
            left = x + radius * sin(angle)
            top = baseline + radius * (1 - cos(angle))
        else:
            angle, left, top = 0, x + center, baseline
        d = pen.getCommands()
        if d:
            paths.append(
                f'<path transform="translate({left:.4f} {top:.4f}) rotate({degrees(angle):.4f}) scale({sx:.9f} {-sy:.9f}) translate({-g.width/2:g} 0)" d="{d}"/>'
            )
        pos += 2 * half + tracking
    return f'<g aria-label="{escape(text)}" fill="#{fill}">\n' + "\n".join(paths) + "\n</g>"


ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public"
MASTERS = {
    1: "education/school-districts/logos/recovered/sd10-unframed-tree-2024.svg",
    3: "education/school-districts/logos/recovered/sd20-values-2020.svg",
    4: "education/school-districts/logos/recovered/sd33-mountain-reconstruction.svg",
    6: "education/school-districts/logos/recovered/sd43-directions2030-signature.svg",
    7: "education/school-districts/logos/school-district-44-stacked-leaf-signature.svg",
    13: "identity-collected/reconstructions/sd54-plain-feather-blue-observed-2013.svg",
    20: "education/school-districts/logos/recovered/sd72-historical-emblem-2003-native.svg",
    22: "education/school-districts/logos/school-district-74-strategic-plan-gold-trail.svg",
    23: "education/school-districts/logos/recovered/sd75-mission-2012-black.svg",
    26: Path(__file__).with_name("cowichan-lettering.svg").resolve(),
    35: "education/school-districts/logos/school-district-84-strategic-plan-reverse.svg",
    36: "identity-collected/reconstructions/school-district-85-logo-current.svg",
    37: "education/school-districts/logos/school-district-87-stikine-number-sign.svg",
    38: "education/school-districts/logos/school-district-93-illustrated-book-annual-report-reverse.svg",
}
# Number on the review sheet, archive id and original canvas.
DESIGNS = {
    1: ("school-district-10-logo-current", 234, 235),
    2: ("sd10-tree-slogan-2017", 609, 427),
    3: ("school-district-20-logo-current", 1691, 321),
    4: ("school-district-33-logo-current", 235, 91),
    5: ("sd41-1991-letterhead", 834, 284),
    6: ("school-district-43-logo-current", 430, 300),
    7: ("school-district-44-logo-current", 956, 211),
    8: ("sd45-1991-lighthouse", 1138, 309),
    10: ("sd50-primary-2023-banner", 800, 337),
    11: ("school-district-53-logo-current", 378, 181),
    12: ("sd53-learning-today", 195, 98),
    13: ("sd54-plain-feather-emblem-observed-2013", 253, 277),
    14: ("sd57-primary-black", 375, 458),
    15: ("sd57-primary-reverse", 378, 458),
    16: ("sd59-peace-river-south-1991", 2001, 476),
    17: ("sd64-historical-landscape-2023", 466, 177),
    18: ("sd64-historical-landscape-colour-2021", 270, 108),
    19: ("school-district-72-logo-current", 372, 96),
    20: ("sd72-two-people-emblem-2009", 146, 104),
    21: ("sd72-current-vertical", 1366, 845),
    22: ("school-district-74-logo-current", 174, 174),
    23: ("school-district-75-logo-current", 1530, 340),
    24: ("sd75-1991-mountain-ring", 493, 425),
    25: ("sd79-approved-variant-p12-1", 1710, 1010),
    26: ("sd79-approved-variant-p12-2", 901, 901),
    27: ("sd79-approved-variant-p12-3", 901, 901),
    28: ("sd79-approved-variant-p12-4", 1710, 1009),
    29: ("sd79-approved-variant-p12-5", 1710, 1010),
    30: ("sd79-approved-variant-p12-6", 901, 901),
    31: ("sd79-approved-variant-p13-1", 621, 474),
    32: ("sd79-approved-variant-p13-2", 976, 270),
    33: ("sd79-approved-variant-p13-3", 621, 474),
    34: ("sd79-approved-variant-p13-4", 976, 270),
    35: ("school-district-84-logo-current", 277, 345),
    36: ("sd85-flat-oval-2022", 252, 157),
    37: ("school-district-87-logo-current", 1618, 1291),
    38: ("school-district-93-sd093-observed-2010-2011", 486, 94),
    39: ("school-district-79-logo-current", 887, 676),
    40: ("sd79-full-colour-landscape-2022", 976, 270),
}

BLACK = "000000"
WHITE = "ffffff"
SANS = "Liberation Sans"
BOLD = SANS + ":style=Bold"
SERIF = "Liberation Serif"
HEAVY = "DejaVu Sans:style=Bold"


def path(d, fill=BLACK, stroke=None, width=1):
    paint = fill if fill == "none" or fill.startswith("url") else "#" + fill
    border = f' stroke="#{stroke}" stroke-width="{width}"' if stroke else ""
    return f'<path d="{d}" fill="{paint}"{border}/>'


def line(d, stroke=BLACK, width=1):
    return path(d, "none", stroke, width)


def oval(x, y, rx, ry, ink):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#{ink}"/>'


def gradient(name, *colors):
    stops = "".join(f'<stop offset="{i/(len(colors)-1):g}" stop-color="#{ink}"/>' for i, ink in enumerate(colors))
    return f'<defs><linearGradient id="{name}" x2="0" y2="1">{stops}</linearGradient></defs>'


def group(content, transform):
    return f'<g transform="{transform}">{content}</g>'


def fit(content, src, dst):
    a, b, w, h = src
    x, y, W, H = dst
    return group(content, f"translate({x} {y}) scale({W/w:.9f} {H/h:.9f}) translate({-a} {-b})")


def xml(node):
    return re.sub(r' xmlns(:xlink)?="[^"]+"', "", et.tostring(node, encoding="unicode"))


def master(k):
    return et.parse(PUBLIC / MASTERS[k]).getroot()


def definitions(k):
    return "".join(xml(v) for v in master(k) if v.tag.endswith("}defs"))


def parts(k, start, stop, box, dest, ink=None):
    """Fit an identified run of native paths measured in the master viewport."""
    root = master(k)
    x, y, *_ = map(float, root.get("viewBox").split())
    scale = 4 / 3 if root.get("width", "").endswith("pt") else 1
    content = "".join(xml(v) for v in root[start:stop])
    if ink:
        content = re.sub(r'fill="(?:rgb\([^)]+\)|#[a-fA-F0-9]{6})"', f'fill="#{ink}"', content)
    return fit(group(content, f"scale({scale}) translate({-x} {-y})"), box, dest)


records = {}


def save(k, drawing, note):
    id, w, h = DESIGNS[k]
    file = f"identity-collected/reconstructions/{id}.svg"
    markup = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">\n'
        f"<title>{id} — reconstruction</title>\n<desc>{escape(note)}</desc>\n{drawing}\n</svg>\n"
    )
    root = et.fromstring(markup.encode())
    ids = root.xpath("//@id")
    assert len(ids) == len(set(ids)) and all(v in ids for v in re.findall(r"url\(#([^)]+)\)", markup))
    assert not re.search(r"<(?:image|text|script|foreignObject)\b|href=", markup)
    (PUBLIC / file).write_text(markup)
    records[id] = dict(
        sourceId=id,
        file=file,
        sha256=hashlib.sha256(markup.encode()).hexdigest(),
        darkBackground=k in (4, 10, 15, 29, 30, 31, 32, 33, 34),
        reconstructionDate="2026-12-16",
        alignedWithSource=True,
        notes=note,
        fidelityNote=note,
    )


def arrow_lakes():
    save(
        1,
        '<circle cx="117" cy="117" r="113.8" fill="none" stroke="#3faaaa" stroke-width="6.2"/>'
        + parts(1, 0, 33, (0.785, 1.41, 67.634, 69.87), (41, 33, 152, 157)),
        "The branch and SD10 outlines come from the district’s unframed signature. The circle and spacing follow the round specimen.",
    )
    art = parts(1, 0, 26, (0.785, 1.41, 67.634, 57.756), (146, 37, 314, 267))
    art += parts(1, 26, 30, (12.513, 61.248, 33.175, 9.96), (201, 313, 154, 47))
    for i, (word, w) in enumerate([("SCHOOL", 78), ("DISTRICT 10", 118), ("ARROW LAKES", 139)]):
        art += lettering(word, 364 + w / 2, 325 + 16.5 * i, w, 12, "346734", HEAVY, tracking=1.35)
    art += lettering("World Class Learning in a Rural Environment", 305, 389, 516, 16, "5b7b31", BOLD)
    save(
        2,
        art,
        "The original tree and SD10 outlines are set in the earlier layout. The three-line name and rural learning motto use fitted lettering.",
    )


def kootenay():
    art = definitions(3)
    for a, b, ink in [(3, 4, "58595b"), (4, 5, "ff9015"), (5, 8, "58595b"), (8, 26, "ff9015")]:
        art += parts(3, a, b, (3.453, 3.715, 258.762, 165.974), (16, 24, 416, 275), ink)
    art += lettering("KOOTENAY - COLUMBIA", 1087, 145, 1173, 58, "171717", SERIF, tracking=6)
    art += lettering("School District No. 20", 1023, 266, 1044, 66, "171717", SANS, tracking=6)
    save(
        3,
        art,
        "The mountain, rays and open book are native paths from the district values graphic. The two lines of type and the orange ink are approximations.",
    )


def chilliwack():
    mark = parts(4, 2, 3, (15.683, 15.422, 204.549, 204.549), (3, 3, 85, 85))
    art = oval(45.5, 45.5, 45.5, 45.5, WHITE) + mark
    art += parts(4, 3, 4, (265.633, 71.126, 316.325, 110.447), (106, 26, 129, 46), WHITE)
    save(
        4,
        art,
        "The archive’s mountain and lettering reconstruction is reset in white with the circular keyline and spacing of the small website signature.",
    )


def burnaby():
    ink = "282828"
    art = path(
        "M26 192L95 96L116 121L93 150H99L120 118L146 119V149H164V193H147V240H96V193Z M173 190V146L194 117H248V240H196V161Z",
        ink,
    )
    for x in (138, 222):
        art += path(f"M{x+22} 73a25 28 0 1 0 0 18q-28-1 -28-9t28-9Z", ink)
    art += lettering("BURNABY", 542, 193, 525, 76, ink, SERIF, tracking=6)
    art += lettering("SCHOOL DISTRICT 41", 542, 240, 525, 30, ink, SERIF, tracking=6)
    save(
        5,
        art,
        "The two figures share the strokes of 41. The figures and spaced serif lettering were rebuilt from the letterhead. The worn print texture is omitted.",
    )


def coquitlam():
    ink = "009390"
    art = line("M9.6 225V8.7H422", BLACK, 5.8)
    art += parts(6, 2, 6, (4.923, 3.336, 22.703, 34.837), (45, 23, 142, 209), BLACK)
    art += parts(6, 6, 8, (1.913, 32.841, 18.537, 15.775), (24, 188, 120, 106), ink)
    art += parts(6, 13, 28, (29.36, 2.408, 28.856, 9.462), (211, 25, 211, 69), BLACK)
    art += path("M209 103.5H424.5V293.5H209Z", ink)
    art += path(
        "M232 215L277 129Q287 131 298 129V213H312Q310 225 312 235H298V271Q287 269 275 271V235H232Q234 225 232 215ZM244 213H275V152Z",
        WHITE,
    )
    art += path(
        "M327 149C341 117 395 123 395 161Q396 186 372 195C417 203 404 273 360 273Q335 273 324 256L337 237C346 281 375 261 375 231Q375 200 347 203V192Q371 194 370 162C369 131 344 128 341 164Z",
        WHITE,
    )
    save(
        6,
        art,
        "Figures, book and district lettering use native Directions 2030 outlines. The frame and the white numerals were drawn for this teal layout.",
    )


def north_vancouver():
    art = definitions(7) + parts(7, 51, 52, (70.901, 3.462, 65.953, 29.225), (519, 0, 216, 96), "76a821")
    art += parts(7, 1, 15, (1.464, 37.354, 152.078, 14.078), (0, 110, 501, 48), "766340")
    art += parts(7, 15, 29, (0.906, 55.385, 152.005, 16.688), (517, 110, 439, 48), "766340")
    art += parts(7, 29, 51, (1.464, 78.719, 152.635, 11.781), (516, 177, 440, 34), "76a821")
    save(
        7,
        art,
        "The district’s stacked leaf, word outlines and motto were individually positioned against the horizontal signature.",
    )


def west_vancouver():
    ink = "282828"
    art = '<rect x="22" y="44" width="324" height="230" rx="41" stroke="#282828" stroke-width="5" fill="none"/>'
    art += path(
        "M47 251V170L110 161L114 130L74 122L153 64L176 85L184 82L229 126L170 131L176 160L322 182V251Z M255 125L289 98L321 123Z",
        ink,
    )
    art += path(
        "M116 128 Q141 91 169 128Q141 114 116 128ZM127 125H157V153H127ZM116 131L125 128V154L111 159Z M160 130L168 135L173 160L160 156Z M128 180Q142 153 181 182Z M99 250L112 226V250ZM116 250V199L111 187L117 185L122 193L155 192V250ZM175 250V201Q184 191 196 192L183 208V250Z",
        WHITE,
    )
    art += line("M120 139H170M123 199V250", ink, 2.3)
    art += lettering("WEST  VANCOUVER", 715, 165, 612, 46, ink, BOLD, tracking=3)
    art += lettering("SCHOOL  DISTRICT  #45", 739, 233, 662, 41, ink, BOLD, tracking=4)
    save(
        8,
        art,
        "The lighthouse, headland, peaks and corner radii were drawn from the scanned letterhead. The two lines of lettering use fitted bold capitals.",
    )


def haida_gwaii():
    # The white island and shell forms need genuine holes in the reverse signature.
    shell = line(
        "M32 122L15 33Q13 25 25 18L56 2C73-4 92 22 135 15S246-16 270 39Q278 58 278 85L292 128V197Q289 213 262 218Q306 241 258 255Q282 260 281 271Q284 293 227 295Q260 309 246 324Q236 340 186 319Q201 338 158 335L69 281C18 251-30 182 32 122Z",
        WHITE,
        2,
    )
    shell += path(
        "M20 41Q19 25 62 7Q82 15 109 18C69 23 27 54 39 90Q45 116 83 104L152 66Q164 39 125 19L162 32L159 69L85 112L144 154Q99 129 72 122L42 122Z M42 89Q30 54 85 31Q115 14 141 36C103 24 48 69 58 88Z",
        WHITE,
    )
    shell += line(
        "M47 87C32 51 133 13 125 47C123 59 49 104 47 87ZM135 17C226-9 226 46 160 69M28 130Q77 123 101 140M88 278L152 316M109 265L203 300M128 257L240 277M151 237L262 254M164 218L239 232M176 205L268 215",
        WHITE,
        3,
    )
    shell += group(oval(90, 59, 33, 13, WHITE), "rotate(-32 90 59)")
    shell += path(
        "M76 273C-7 247-29 118 89 137C229 164 132 275 76 273ZM73 240C129 251 164 166 104 160C49 151 19 221 73 240Z",
        WHITE,
    ).replace("<path", '<path fill-rule="evenodd"')
    shell += group(oval(98, 208, 40, 17, WHITE), "rotate(-47 98 208)")
    shell += path(
        "M113 108L190 68C265 29 328 120 274 174C222 224 155 169 113 123Q105 115 113 108ZM120 111Q138 111 169 161Q152 117 182 76ZM170 125A59 59 0 1 0 288 125A59 59 0 1 0 170 125Z",
        WHITE,
    ).replace("<path", '<path fill-rule="evenodd"')
    shell += path(
        "M180 91L191 94L202 86L206 99L213 84L218 85L219 96L235 77L229 92L228 114L210 133L197 128L202 119L191 112Z M211 136L229 122L236 143L230 145L245 157L235 159L243 169L229 184L221 164L211 158L215 150L203 142Z",
        WHITE,
    )
    shell += oval(246, 177, 4, 4, WHITE)
    art = fit(shell, (0, 0, 295, 337), (1, 1, 293, 335))
    art += lettering("School District No. 50", 535, 116, 468, 41, WHITE, SANS, tracking=-2.2)
    art += lettering("Haida Gwaii", 551, 209, 508, 81, WHITE, SANS, tracking=-5)
    save(
        10,
        art,
        "The reverse banner was drawn in white with open counters. Island edges, shell details and lettering are approximate.",
    )


def okanagan():
    art = ""
    for i in range(6):
        blade = path(
            "M98 79C90 36 104 37 114 18C119 17 113 32 117 48Q118 60 101 79Z", "567f50" if i % 2 == 0 else "006a8f"
        )
        blade += group(oval(138, 37, 11.4, 8.3, "dc6424"), "rotate(-40 138 37)")
        blade += path(
            "M127 24C131 14 150 2 154 9C158 16 143 8 127 24ZM144 53C157 49 162 37 166 41Q172 49 144 54Z", "006a8f"
        )
        art += group(blade, f"rotate({60*i} 95.3 90.4)")
    for word, w, base in [("Okanagan", 137, 78), ("Similkameen", 173, 109), ("SD53", 69, 140)]:
        art += lettering(word, 204 + w / 2, base, w, 20, "3e3d40", BOLD, tracking=0.65)
    save(
        11,
        art,
        "Six rotated figures share a centre. The alternating petals, orange heads, gestures and three-line name are fitted to the compact district mark.",
    )
    art = path("M0 0H195V83H0Z", "1b4138") + path("M0 83H195V98H0Z")
    art += '<defs><clipPath id="land"><ellipse cx="99" cy="34" rx="59" ry="33"/></clipPath></defs><g clip-path="url(#land)">'
    art += oval(99, 34, 59, 33, "ef992b") + path(
        "M37 35L60 22L83 39V33L105 46L113 32L137 28L150 19V37H159V72H37Z", "b08b35"
    )
    art += path("M40 65Q57 52 60 22L93 44L116 22Q137 31 161 31V70H40Z", "1b4138")
    art += path("M93 42Q86 45 104 51Q115 57 103 69H90Q108 55 91 51Q80 47 93 42Z", "626f9f") + "</g>"
    art += '<ellipse cx="99" cy="34" rx="59" ry="33" fill="none" stroke="white" stroke-width="1.8"/>'
    for t in ["translate(0 0)", "translate(200 0) scale(-1 1)"]:
        art += group(
            line(
                "M-6 50H5Q33 12 45 27M38 21Q26 15 30 5C34 -4 49 1 38 20Q33 22 37 49Q32 67 13 83M37 49Q43 54 42 83",
                WHITE,
                1.85,
            ),
            t,
        )
    art += lettering("LEARNING TODAY", 100, 79, 97, 8, WHITE, BOLD) + lettering(
        "FOR LIVING TOMORROW", 100, 94, 131, 8, "00554a", BOLD
    )
    save(
        12,
        art,
        "The landscape, two figures and motto were rebuilt as separate elements. The two rectangular colour fields belong to this design.",
    )


def bulkley():
    art = definitions(13) + parts(13, 3, 4, (15.638, 21.861, 114.113, 132.897), (45, 19, 194, 240))
    save(
        13,
        art.replace("#2669ad", "#000000"),
        "The feather vanes and 54 monogram reuse the archive’s blue reconstruction, resized and set in black for this specimen.",
    )


def prince_george():
    for k, ink in [(14, "00203d"), (15, WHITE)]:
        art = ""
        for x, y, w, h, r, sw in [(68, 20, 244, 353, 122, 11), (83, 35, 214, 323, 107, 12)]:
            art += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="none" stroke="#{ink}" stroke-width="{sw}"/>'
        art += '<defs><clipPath id="window"><rect x="83" y="35" width="214" height="323" rx="107"/></clipPath></defs><g clip-path="url(#window)">'
        art += path(
            "M110 161Q159 121 155 36L166 34L166 102Q213 72 207 31H217L214 101Q237 78 253 49L261 56L240 84Q280 100 302 80V92Q267 110 231 94L210 113Q273 134 301 108V120L258 145L298 166V178Q219 134 128 165ZM146 144Q196 121 205 111V84Q184 106 160 117ZM169 146Q204 142 236 151L251 141L193 130Z",
            ink,
        ).replace("<path", '<path fill-rule="evenodd"')
        art += line(
            "M119 55Q140 82 160 92M93 85Q116 109 150 128M81 151Q123 155 168 184M83 184Q198 166 300 231M84 213C147 229 266 321 300 254M83 249Q108 248 189 296L246 348M168 353Q151 320 200 301M119 325Q112 301 138 295L89 253",
            ink,
            10,
        )
        art += path(
            "M87 179C164 190 250 270 296 217V232Q263 281 87 189Z M92 248C160 250 259 347 292 281L286 304Q255 343 92 258Z",
            ink,
        )
        art += oval(206, 332, 6, 6, ink) + "</g>"
        art += oval(26, 223, 6, 6, ink) + oval(354, 227, 6, 6, ink)
        art += lettering("SCHOOL DISTRICT 57", 190, 441, 544, 33, ink, HEAVY, -183, 1.8)
        save(
            k,
            art,
            "The paired borders, branches, water and circular inscription share one construction for both inks. The letterforms and wave crossings are approximate.",
        )


def fir(x, y, w, h, ink):
    tree = path(
        "M0 0L-9 14L-5 13L-18 28L-12 26L-28 43L-18 41L-38 61L-22 58L-46 76L-31 74L-50 91L-4 86V100H4V86L49 92L27 73L44 78L23 57L38 61L16 40L29 44L10 25L18 28L5 13L10 15Z",
        ink,
    )
    return fit(tree, (-50, 0, 100, 100), (x - w / 2, y, w, h))


def peace_river():
    ink = "282828"
    art = line(
        "M235 260Q309 220 373 258H396L440 210L461 230L490 201L541 240Q551 205 582 251L629 280L696 303V326Q566 363 242 346ZM251 261L421 278L482 278L441 234L484 261L558 268L634 291M465 227L514 230M418 237L465 239",
        ink,
        4,
    )
    for i, (x, y) in enumerate([(93, 291), (114, 276), (139, 256), (177, 235), (220, 196)]):
        art += fir(x, y, 40 + i * 15, 119 - y + 200 + 9 * i, ink)
    # Three stalks with opposite ranks of grains.
    for x, angle, length in [(480, -53, 270), (532, -31, 221), (583, -10, 202)]:
        wheat = line(f"M0 0Q18 -59 0 -{length}", ink, 4)
        for i in range(6):
            for sign in [-1, 1]:
                grain = path("M0 0Q-4 -18 19 -28Q22 -11 0 0Z", WHITE, ink, 4) + line("M16 -24L26 -58", ink, 3)
                wheat += group(grain, f"translate({7-i} {-68-i*16}) scale({sign} 1)")
        art += group(wheat, f"translate({x} 406) rotate({angle})")
    for i, (s, x, w) in enumerate(
        [
            ("SCHOOL  DISTRICT  #59  (PEACE  RIVER  SOUTH)", 1246, 1321),
            ("929 - 106 AVENUE", 1351, 507),
            ("DAWSON CREEK, B.C.   V1G 2N9", 1333, 891),
            ("Telephone:  (604) 782-8571", 1380, 724),
            ("Fax:  (604) 782-3204", 1450, 534),
        ]
    ):
        art += lettering(s, x, 136 + 66.7 * i, w, 39, ink, BOLD, tracking=2)
    save(
        16,
        art,
        "The 1991 print was rebuilt with a mountain skyline, stepped firs, three individually angled wheat ears and five lines of outlined type. Fine print details are approximate.",
    )


def gulf_islands():
    for k in (17, 18):
        mono = k == 17
        far, near, sky, water = (
            ("252525", BLACK, ("acacac", "ababab", "606060"), ("606060", "f5f5f5", WHITE))
            if mono
            else ("163317", "340906", ("ed7350", "fa5826", "b1491c"), ("ffce90", "fedfc4", WHITE))
        )
        art = gradient("sky", *sky) + gradient("reflection", *water)
        art += path("M3 5H464V66H3Z", "url(#sky)") + path("M3 65H464V151H3Z", "url(#reflection)")
        art += oval(180, 49, 29, 29, WHITE) + path("M155 65H205V142H155Z", WHITE)
        art += path("M145 79L251 58L301 43L349 39L400 16L464 22V86L158 84Z", "606060" if mono else "876526")
        art += path("M3 29L50 54L58 47L75 57L121 55L150 72L171 86L187 88L203 100L112 102L130 113L3 117Z", far)
        art += path(
            "M97 152L122 141L135 128L187 112L216 114L255 104L265 110L287 99L350 93L372 83L395 99L403 77L464 77V152Z",
            near,
        )
        for x, y, w in [(308, 75, 29), (331, 62, 44), (364, 46, 49), (401, 27, 51), (437, 40, 42), (451, 53, 32)]:
            art += fir(x, y, w, 113 - y, near)
        art += line("M3 117V5H464V152", near, 2.4)
        art += lettering("64", 441, 120, 39, 32, "838383" if mono else "e29c62", SANS)
        art += lettering("Gulf Islands School District", 314, 151, 294, 27, WHITE, SANS, tracking=0.8)
        art += lettering(
            "A Community of Learners", 373, 176, 173, 14, "666666" if mono else "472715", SANS + ":style=Italic"
        )
        if not mono:
            art = fit(art, (0, 0, 466, 177), (5, 6, 260, 98))
        save(
            k,
            art,
            "The landscape was constructed from layered ridges, fir silhouettes and a sun with reflected light. The condensed title, colours and motto approximate the published artwork.",
        )


def campbell_river():
    # Use the upright publication's coordinates for both arrangements.
    ink, blue, red = "191718", "20a5be", "e3332b"
    art = path(
        "M400 137Q481 82 535 37Q580 57 639 56Q733 37 808 108C844 146 898 148 912 177C939 223 905 233 879 215C902 267 899 311 918 358Q961 461 980 482C958 497 957 470 925 477Q859 492 852 410Q838 481 790 468C747 458 758 490 724 466C788 389 833 301 734 242Q702 221 649 233Q663 238 694 237Q587 267 590 338Q608 380 628 389C632 482 531 523 444 453Q360 381 397 253Q421 188 400 137Z",
        ink,
    )
    art += path(
        "M420 205Q423 146 434 138C562 39 521 82 631 58Q530 77 420 205ZM529 121C596 79 661 58 677 96C706 153 636 156 587 184Q593 112 529 121ZM752 80C819 120 848 169 817 185Q808 190 781 174Q760 159 734 155Q769 129 752 80Z",
        WHITE,
    )
    art += path(
        "M529 121C564 97 630 74 644 110C663 151 621 156 587 184C622 149 581 144 638 112L597 126Q568 103 529 121ZM752 80Q803 115 806 145C808 180 758 160 734 155Q751 156 767 138L798 151L772 125Q774 99 752 80Z",
        blue,
    )
    art += path(
        "M398 311Q410 221 477 171C506 153 566 182 486 260Q428 261 398 311ZM492 257C626 133 756 139 823 231C865 294 842 273 907 329Q892 304 841 312Q804 314 794 344Q815 266 751 228C658 171 688 239 644 224C591 188 565 219 492 257Z M506 261Q580 223 597 248Q618 266 600 287L582 319Q561 271 506 261Z",
        WHITE,
    )
    art += path("M398 311C448 166 519 181 486 260Q453 257 480 209Q456 254 435 261Q414 274 398 311Z", blue)
    art += path(
        "M401 321Q426 277 479 277C521 277 496 308 556 301Q573 302 581 319C546 290 500 339 521 389Q555 474 473 468C495 442 463 423 447 401C424 365 441 320 401 321Z M564 334Q598 408 621 390C617 442 559 442 545 386Q528 337 564 334Z",
        WHITE,
    )
    art += path("M432 357C423 286 512 267 513 360Q514 383 526 407C500 371 501 298 463 313Q442 319 432 357Z", blue)
    art += oval(486, 397, 32, 32, ink) + oval(488, 401, 22, 22, WHITE) + oval(491, 409, 13, 13, ink)
    art += oval(561, 451, 12, 12, WHITE) + path("M578 364Q586 376 593 383A24.5 24.5 0 1 1 578 364Z", red)
    art += oval(695.5, 332, 67, 67, red) + oval(695.5, 315, 48, 49, WHITE) + oval(696, 298, 30, 30, ink)
    art += line("M649 330Q651 309 676 321M715 322Q735 311 742 328", ink, 3)
    art += path(
        "M809 360Q807 329 851 329Q901 330 899 360Q897 386 854 384Q809 384 809 360ZM791 355Q791 408 852 409Q841 444 803 438Q767 434 791 355ZM853 409Q922 410 918 358Q947 438 894 438Q868 442 853 409Z",
        WHITE,
    )
    art += path("M817 346Q817 329 851 329Q885 329 885 347Q888 364 852 364Q817 364 817 346Z", red)
    for k in [19, 21]:
        stack = k == 21
        colour = ink if stack else "363638"
        logo = art if stack else fit(art.replace("#" + ink, "#" + colour), (385, 37, 595, 451), (0, 1, 125, 95))
        logo += lettering(
            "CAMPBELL RIVER",
            681 if stack else 248,
            658 if stack else 56,
            1238 if stack else 211,
            105 if stack else 21,
            colour,
            HEAVY,
            tracking=5 if stack else 0.7,
        )
        logo += line("M37 695.5H1328" if stack else "M126 63H371", blue, 6 if stack else 1)
        logo += lettering(
            "School District 72",
            682 if stack else 248,
            806 if stack else 84,
            1238 if stack else 210,
            69 if stack else 14,
            colour,
            "DejaVu Sans",
            tracking=22 if stack else 4,
        )
        save(
            k,
            logo,
            "The curved emblem was rebuilt from separate silhouettes, coloured insets and circular features. Both layouts share that drawing. Letter shapes and fine curves are approximate.",
        )
    frame = '<rect x="5" y="5" width="136" height="94" rx="13" fill="none" stroke="#c9cacc"/>'
    frame += line("M0 15Q5 0 18 0H126Q141 0 146 12M0 89Q4 104 18 104H127Q142 104 146 91", "c9cacc", 1.6)
    figures = parts(20, 2, 6, (4.55, 3.844, 44.498, 32.186), (9, 8, 123, 88))
    save(
        20,
        frame + figures.replace('fill="#231f20"', 'fill="none" stroke="#c9cacc" stroke-width="2.3"'),
        "Native figure outlines from the older emblem were reset with pale strokes and a double rounded frame to match the faint specimen.",
    )


def gold_trail():
    art = definitions(22) + parts(22, 2, 9, (6.333, 6, 104.062, 104.755), (0, 0, 174, 174))
    art += lettering("GOLD TRAIL-SCHOOL DISTRICT 74", 92, 16, 190, 8.5, "164572", SERIF, 73)
    save(
        22,
        art,
        "The horses, terrain and rings are from the strategic plan. The historical inscription was reset on the upper curve.",
    )


def mission():
    art = parts(23, 23, 24, (0.5, 0.5, 39.415, 14.14), (2, 0, 684, 247), "79a32b")
    art += parts(23, 22, 23, (0.742, 7.69, 40.866, 12.223), (6, 128, 708, 212), "004b91")
    art += parts(23, 2, 9, (44.752, 6.492, 23.214, 5.273), (768, 108, 406, 94), "004b91")
    art += parts(23, 9, 22, (44.993, 13.682, 43.768, 5.273), (769, 234, 760, 95), "004b91")
    save(
        23,
        art,
        "Both mountain bands and the two lines of lettering use the district’s black signature paths with the proportions and inks of the colour specimen.",
    )
    ink = "282828"
    art = lettering("MISSION SCHOOL DISTRICT", 252, 48, 455, 22, ink, SANS, 169, tracking=2)
    art += lettering("LEARNING FOR A LIFETIME", 252, 405, 403, 18, ink, BOLD, -185, tracking=1.7)
    art += lettering("75", 252, 138, 85, 58, ink, HEAVY, tracking=-3)
    art += path(
        "M67 225Q117 273 159 227L197 102L252 214L304 106L347 240C359 264 369 226 390 241Q414 255 437 222L432 258Q413 270 394 260C366 251 363 277 327 260L298 175L252 277L202 172L183 232Q159 295 71 257Z",
        ink,
    )
    art += path(
        "M165 235L197 118L244 219L233 219L201 156L179 228H173Z M260 220L304 120L335 222L325 216L298 158L268 219Z",
        WHITE,
    )
    art += line("M224 163Q248 153 279 163", ink, 5)
    art += path(
        "M73 264Q165 311 192 225L204 184L252 289L298 184L330 283Q334 299 359 290Q385 284 394 294L378 315Q370 303 345 313Q321 320 316 305L295 237L252 336L206 237L193 268Q156 320 83 296Z M330 268C359 279 366 258 395 266Q411 271 430 264L423 285C397 297 391 277 371 281Q346 293 335 283Z M321 319C348 329 360 304 378 319L348 346Q322 349 321 319Z",
        ink,
    )
    save(
        24,
        art,
        "The 1991 ring uses individually drawn mountain folds, a 75 and two circular inscriptions. The type and wave ends are approximate.",
    )


def cowichan():
    # The colour variants share a single geometry. Work in the p13 portrait frame.
    disk = (
        "M164 204A163 163 0 1 1 441 304L451 275Q471 255 472 218"
        "Q474 182 378 184Q473 159 476 194Q473 141 465 121"
        "Q447 176 351 176Q275 162 321 96Q245 154 205 112L201 155"
        "L182 168Q174 199 178 220Z "
        "M225 66Q240 88 302 52Q246 105 225 66Z "
        "M207 86Q220 119 316 65Q226 139 207 86Z "
        "M315 43Q368 39 423 74Q360 44 334 74Q342 53 315 43Z "
        "M375 80Q474 90 401 155Q441 104 375 80Z"
    )
    for k in (*range(25, 35), 39, 40):
        ink = WHITE if 29 <= k <= 34 else BLACK
        grad = k in (31, 32, 39, 40)
        tone = "url(#sun)" if grad else "dcddde" if k in (27, 28, 29, 30) else "ef8828" if k >= 33 else "f5821f"
        sun = (
            gradient("sun", "ffd800", "f68520", "f13a25").replace(
                'x2="0" y2="1"', 'gradientUnits="userSpaceOnUse" x2="0" y1="24" y2="305"'
            )
            if grad
            else ""
        )
        # Negative spaces between the three sweeps and the circular eye.
        sun += '<defs><clipPath id="sun-disc"><circle cx="327" cy="187" r="163"/></clipPath></defs>'
        sun += '<g clip-path="url(#sun-disc)">'
        eye = "M326 124a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z"
        sun += path(disk + eye, tone).replace("<path", '<path fill-rule="evenodd"')
        sun += path(
            "M203 123Q266 153 342 163L373 184Q455 190 468 248Q422 192 210 181L229 172L201 165Z M222 182Q451 196 466 273L440 292Q432 239 222 182Z",
            tone,
        )
        sun += "</g>"
        boat = path(
            "M92 176L113 172L113 165L119 165L119 160L131 157Q157 198 191 219Q320 251 424 271Q448 277 467 268L441 305H191Q147 191 94 190Z",
            ink,
        )
        for x, y, s in [(235, 147, 1), (310, 191, 0.74), (374, 213, 0.65), (434, 226, 0.57)]:
            paddler = path(
                "M-8 2Q-3 -1 8 2L18 29L36 37H15Q13 46 9 48Q34 52 32 65L29 110H-34V64Q-34 52 -10 49L-16 37H-35L-18 29Z",
                ink,
            )
            paddler += path("M-44 85L-43 9Q-52 -17 -32 -80Q-25 -20 -38 10L-40 85Z", ink)
            boat += group(paddler, f"translate({x} {y}) scale({s})")
        boat += path(
            "M234 148L233 139Q195 145 206 132Q223 129 235 136Q253 100 258 109Q258 122 237 137L243 151Z", ink
        )
        portrait = k in (26, 27, 30, 31, 33, 39)
        if portrait:
            logo = sun + boat + parts(26, 2, 5, (15.204, 116.59, 194.386, 43), (27, 324, 567, 126), ink)
            if k == 39:
                logo = fit(logo, (27, 24, 567, 426), (42, 37, 802, 601))
            elif k < 31:
                logo = fit(logo, (27, 24, 567, 426), (42, 145, 816, 611))
        else:
            logo = fit(sun + boat, (92, 24, 397, 281), (38, 23, 319, 224))
            logo += parts(26, 2, 5, (15.204, 116.59, 194.386, 43), (379, 117, 560, 130), ink)
            if k < 31:
                logo = fit(logo, (38, 23, 901, 224), (159, 330, 1392, 350))
        save(
            k,
            logo,
            "The canoe, four figures, paddles and sun were built as shared shapes for both layouts. The lettering reuses the archive’s outlined approximations of Roboto Condensed Bold and Roboto Light. The illustration and colours are approximate.",
        )


def vancouver_island_west():
    box = (0.557, 1.083, 143.61, 191.969)
    dst = (22, 19, 229, 309)
    art = definitions(35) + path(
        "M39 211H57V128A76 76 0 0 1 209 128V211H228A95 95 0 0 1 39 211Z", WHITE, "48413a", 1.6
    )
    art += parts(35, 2, 12, box, dst) + parts(35, 12, 53, box, dst, "211e1c")
    save(
        35,
        art,
        "The district’s reverse strategic plan artwork supplies the lettering and landscape. The dark ink and fine outside rule follow the colour specimen.",
    )


def vancouver_island_north():
    art = '<ellipse cx="126" cy="78.5" rx="124.4" ry="77" fill="#022a94" stroke="#647ab3" stroke-width="3"/>'
    art += gradient("light", "fffdf4", "ffdfbf", "baddea") + gradient("sea", "5a9dd6", "f7ce9b")
    art += '<defs><clipPath id="inlet"><ellipse cx="126" cy="78.5" rx="94" ry="47.5"/></clipPath></defs><g clip-path="url(#inlet)">'
    art += path("M30 30H222V104H30Z", "url(#light)") + path("M30 91H222V130H30Z", "url(#sea)")
    art += path("M41 91Q70 71 84 70Q109 49 130 51L161 59L133 77L176 53L217 42L225 91Z", "24661e")
    art += path("M29 57L60 96L66 106L74 110L56 124L24 111Z", "133c05")
    for i in range(12):
        art += fir(35 + i * 2.45, 57 + i * 3, 6, 42 - 1.7 * i, "133c05")
    art += line("M54 43Q77 32 95 48Q99 35 136 38M77 51Q88 41 99 32M79 47Q91 47 97 52Q100 46 110 45", "21628a", 1)
    art += path("M120 92Q126 75 154 75Q160 64 166 63L164 78Q189 86 190 111C176 102 167 98 148 96Q150 109 136 94Z")
    art += path(
        "M120 92Q130 86 138 94L144 96L147 102L140 100L136 95Z M149 95Q166 86 180 99L181 105Z M154 80L165 78Q164 86 154 80Z",
        WHITE,
    ) + oval(130, 87, 2.7, 1.3, WHITE)
    art += '</g><ellipse cx="126" cy="78.5" rx="96" ry="49" fill="none" stroke="#7697b5" stroke-width="3"/>'
    art += oval(17, 77, 3.4, 3.4, "6297b7") + oval(235, 77, 3.4, 3.4, "6297b7")
    art += fit("".join(xml(c) for c in master(36)[3][3:]), (0, 0, 240, 149), (0, 0, 252, 157))
    save(
        36,
        art,
        "The oval, inlet, trees, birds and orca were rebuilt for the flat colour version. The rim uses the lettering from the archive’s other oval reconstruction.",
    )


def stikine():
    source = master(37)
    # This PDF groups the entire inscription in one compound path. The two
    # contours immediately before the 8 are the number sign and its counter.
    lettering_path = source[84][0]
    sections = lettering_path.get("d").split("M")
    assert len(sections) == 25 and sections[11].strip().startswith("38.74088")
    lettering_path.set("d", "M".join(sections[:11] + sections[13:]))
    lettering_path.set("fill", "#050505")
    art = "".join(xml(c) for c in source)
    art = fit(art, (0.427, 0.4575, 90.752, 72.987), (6, 3, 1610, 1286))
    save(
        37,
        art,
        "The numbered signature supplies the original illustration and curved lettering. The number sign was removed to match the unprefixed 87 in this specimen.",
    )


def francophone():
    art = gradient("dawn", "fff697", "e6a633", "19488e") + gradient("inlet", "55bdec", "173786")
    art += '<defs><clipPath id="coast"><ellipse cx="66" cy="50" rx="56" ry="40"/></clipPath></defs><g clip-path="url(#coast)">'
    art += path("M9 8H123V55H9Z", "url(#dawn)") + path("M9 52H123V91H9Z", "url(#inlet)")
    art += path("M9 47L21 24L36 29L48 35L68 21L82 45L123 56H9Z", "195812")
    art += line("M35 20L47 34L44 14L49 31L56 15L51 34L65 21", "ee701a", 1.6)
    for i in range(3):
        art += line(f"M8 {50+i*2}q6 3 12 0t12 0t12 0t12 0", "ad102b" if i % 2 == 0 else "004080", 2)
    art += '</g><ellipse cx="66" cy="50" rx="56" ry="40" fill="none" stroke="#211f1e" stroke-width="2"/>'
    art += definitions(38) + parts(38, 1, 27, (20.068, 6.417, 56.171, 39.312), (42, 14, 103, 73))
    art += parts(38, 27, 77, (84.834, 9.469, 174.303, 28.338), (157, 22, 316, 51), "0a245b")
    save(
        38,
        art,
        "The book, figures and French lettering use district report outlines. The coastal oval was redrawn. The blue page behind the published mark is omitted.",
    )


def build():
    arrow_lakes()
    kootenay()
    chilliwack()
    burnaby()
    coquitlam()
    north_vancouver()
    west_vancouver()
    haida_gwaii()
    okanagan()
    bulkley()
    prince_george()
    peace_river()
    gulf_islands()
    campbell_river()
    gold_trail()
    mission()
    cowichan()
    vancouver_island_west()
    vancouver_island_north()
    stikine()
    francophone()
    assert len(records) == len(DESIGNS)
    catalogue = ROOT / "src/gallery/rasterReconstructions.json"
    data = json.loads(catalogue.read_text())
    data.update(records)
    catalogue.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--display", action="store_true", help="Also rebuild the gallery previews")
    refresh_previews = parser.parse_args().display
    build()
    if refresh_previews:
        subprocess.run(
            [
                "python3",
                "scripts/build_collected_display.py",
                *("redrawn-" + key for key in records),
                "sd33-mountain-reconstruction",
                "sd48-sea-to-sky-reconstruction",
                "sd53-people-circle-reconstruction",
            ],
            cwd=ROOT,
            check=True,
        )
