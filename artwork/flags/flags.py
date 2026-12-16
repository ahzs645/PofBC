"""Build flat flag drawings from named vector elements and constructed geometry."""

from pathlib import Path
from math import sin, cos, radians, degrees, pi
from xml.sax.saxutils import escape
import json, hashlib, re, subprocess
from lxml import etree as et
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from functools import lru_cache

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "src/flags/data"
PUBLIC = ROOT / "public"
OUT = PUBLIC / "flags/reconstructed"
SOURCES = {
    v["id"]: v
    for name in ["existing", "imported", "tourism"]
    for v in json.loads((DATA / (name + ".json")).read_text())
}
# Explicit review order. A solution is tied to a specific record, never an array position in the live catalogue.
IDS = {
    1: "cha-1321-flag-2",  # Town of Creston
    2: "cha-1321-flag-3",  # Town of Creston
    3: "commons-duncan-flag-2012",  # City of Duncan
    4: "cha-345-flag-3",  # City of Fernie
    5: "cha-576-flag-2",  # City of Abbotsford
    6: "cha-756-flag-2",  # City of Armstrong
    7: "cha-612-flag-2",  # City of Castlegar
    8: "cha-474-flag-2",  # City of Langford
    9: "cha-1606-flag-2",  # City of New Westminster
    10: "cha-158-flag-2",  # City of Penticton
    11: "cha-1312-flag-2",  # City of Pitt Meadows
    12: "cha-1644-flag-2",  # City of Port Coquitlam
    13: "cha-1501-flag-2",  # City of White Rock
    14: "cha-447-flag-2",  # City of Merritt
    15: "cha-662-flag-2",  # City of Rossland
    16: "cha-1844-flag-2",  # District of North Cowichan
    17: "cha-1655-flag-2",  # District of Abbotsford
    18: "cha-1502-flag-2",  # City of Burnaby
    19: "cha-1690-flag-2",  # City of Chilliwack
    20: "cha-1458-flag-2",  # City of Coquitlam
    21: "cha-822-flag-2",  # District of Maple Ridge
    22: "cha-1564-flag-2",  # District of Mission
    23: "cha-1449-flag-2",  # District of North Vancouver
    24: "cha-621-flag-2",  # District of Sechelt
    25: "cha-36-flag-2",  # District of Sooke
    26: "cha-2277-flag-2",  # District of Taylor
    27: "cha-1558-flag-2",  # District of Tumbler Ridge
    28: "cha-1353-flag-2",  # Town of Lake Cowichan
    29: "cha-523-flag-2",  # Town of Oliver
    30: "cha-686-flag-1",  # Town of Sidney
    31: "cha-748-flag-2",  # Township of Langley
    32: "cha-914-flag-1",  # Union of British Columbia Municipalities
    33: "cha-499-flag-2",  # Village of Belcarra
    34: "cha-675-flag-2",  # Village of Port Alice
    35: "cha-1541-flag-2",  # Village of Sayward
    36: "commons-flag-of-hudson-s-hope-british-columbia",  # District of Hudson’s Hope
    37: "commons-flag-of-kamloops-canada",  # City of Kamloops
    38: "commons-flag-of-kent-canada",  # District of Kent
    39: "cha-1202-flag-2",  # Village of Lions Bay
    40: "commons-port-clements-flag",  # Village of Port Clements
    41: "commons-powell-river-flag-5653240331",  # City of Powell River
    42: "commons-flag-of-prince-rupert-british-columbia",  # City of Prince Rupert
    43: "commons-quesnel-flag",  # City of Quesnel
    44: "commons-flag-of-surrey-canada",  # City of Surrey
    45: "commons-flag-of-victoria-canada",  # City of Victoria
    46: "cha-1507-flag-2",  # District of West Vancouver
    47: "cha-1508-flag-1",  # District of West Vancouver
    48: "commons-ca-bc-fg",  # Regional District of Fraser-Fort George
    49: "commons-ca-bckst",  # Regional District of Kitimat-Stikine
    50: "cha-1338-flag-2",  # Kwantlen Polytechnic University
    51: "cha-2499-flag-2",  # Langara College
    52: "cha-610-flag-2",  # British Columbia Institute of Technology
    53: "cha-2209-flag-2",  # B.C. Sheriff Service
    54: "cha-616-flag-2",  # College of New Caledonia
    55: "cha-357-flag-2",  # Conservation Officer Service
    56: "cha-2322-flag-1",  # Delta Police Department
    57: "cha-1397-flag-2",  # Emily Carr University of Art and Design
    58: "cha-94-flag-2",  # Justice Institute of British Columbia
    59: "cha-1394-flag-1",  # Nelson Police Department
    60: "cha-350-flag-1",  # Port Moody Police Department
    61: "cha-3642-flag-2",  # Saanich Police Department
    62: "cha-1363-flag-2",  # Metro Vancouver Transit Police
    63: "cha-3366-flag-2",  # Surrey Police Service
    64: "cha-1739-flag-2",  # University of Northern British Columbia
    65: "cha-2903-flag-2",  # University of the Fraser Valley
    66: "cha-2052-flag-2",  # Victoria Police Department
    67: "cha-2275-flag-1",  # West Vancouver Police Department
    68: "cha-449-flag-2",  # Thompson Rivers University
    69: "cha-3027-flag-2",  # Vancouver Island University
    70: "bc150-anniversary-flag",  # Province of British Columbia · BC150
    71: "bc-confederation-centennial-1971",  # British Columbia Centennial Committee
    72: "commons-flag-of-harrison-hot-springs",  # Village of Harrison Hot Springs
    73: "spirit-of-bc-community-committees-flag",  # Spirit of BC Community Committees
    74: "spirit-of-bc-campaign-flag",  # 2010 Legacies Now · Province of British Columbia
    75: "travel-infocentre-mr-pg",  # Province of British Columbia · Travel InfoCentre network
}

PARTS = {
    0: "src/arms/artwork/abbotsford-shield.svg",
    1: "src/arms/artwork/burnaby-full.svg",
    2: "src/arms/artwork/kamloops-full.svg",
    3: "src/arms/artwork/institution-kpu-full-arms-colour-source.svg",
    4: "src/arms/artwork/institution-unbc-full-arms-monochrome-source.svg",
    5: "identity-recovered/municipalities/hudson-s-hope/website-logo.svg",
    9: "identity-collected/bc-150-years/bc-150-years.svg",
    13: "identity-collected/police/delta-police-badge.svg",
    14: "identity-collected/reconstructions/nelson-police-website-crest.svg",
    15: "identity-collected/reconstructions/port-moody-police-colour-crest.svg",
    16: "identity-collected/police/saanich-police-crest-2024-native.svg",
    17: "identity-collected/reconstructions/victoria-police-wordmark.svg",
    18: "identity-collected/reconstructions/west-vancouver-police-website-crest.svg",
    20: "src/arms/artwork/province-shield-fry1989.svg",
    19: "identity-municipal/prince-rupert/prince-rupert-website-black.svg",
    "rupert-arch": "identity-municipal/prince-rupert/community-assessment-2024-logo.svg",
    "quesnel": "pins/svg/quesnel.svg",
    "spirit": "pins/svg/spirit.svg",
}


@lru_cache
def load_font(family):
    return TTFont(subprocess.check_output(["fc-match", "-f", "%{file}", family], text=True))


def text(text, x, baseline, w, h, fill, family="Liberation Serif:style=Bold", radius=None, tracking=0):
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
    return f'<g aria-label="{escape(text)}" fill="{fill}">\n' + "\n".join(paths) + "\n</g>"


W = "#ffffff"
K = "#151823"
N = "none"
B = "#163e95"
A = "#0065ab"
G = "#f3bb42"
Y = "#ffda48"
R = "#cf2727"
V = "#006442"
S = "#9a6025"
D = "#083667"
SANS = "Liberation Sans"
HEAVY = "DejaVu Sans:style=Bold"
BOLD = SANS + ":style=Bold"
records = {}


def paint(c, s=None, t=2):
    return f' fill="{c}"' + (f' stroke="{s}" stroke-width="{t}"' if s else "")


def p(d, c=K, s=None, t=2):
    return f'<path d="{d}"{paint(c,s,t)}/>'


def line(d, c=K, t=2):
    return p(d, N, c, t)


def rect(x, y, w, h, c, s=None, t=2):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}"{paint(c,s,t)}/>'


def circle(x, y, r, c, s=None, t=2):
    return f'<circle cx="{x}" cy="{y}" r="{r}"{paint(c,s,t)}/>'


def ellipse(x, y, a, b, c, s=None, t=2):
    return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}"{paint(c,s,t)}/>'


def group(art, tr):
    return f'<g transform="{tr}">{art}</g>'


def at(art, x, y, z=1, rot=0, sy=None):
    return group(art, f"translate({x:g} {y:g}) rotate({rot:g}) scale({z:g} {z if sy is None else sy:g})")


def fit(art, box, dest):
    u, v, w, h = box
    x, y, a, b = dest
    return group(art, f"translate({x} {y}) scale({a/w:.8g} {b/h:.8g}) translate({-u} {-v})")


def clip(name, boundary, art):
    return f'<defs><clipPath id="{name}">{boundary}</clipPath></defs><g clip-path="url(#{name})">{art}</g>'


def repeat(art, n):
    return "".join(group(art, f"rotate({i*360/n:g})") for i in range(n))


def wave(x, y, w, cycles, h):
    a = w / (cycles * 4)
    return f"M{x} {y}" + (f"q{a:g} {-2*h} {a*2:g} 0t{a*2:g} 0") * cycles


def waves(x, y, w, count, gap, cycles, h, c, t, edge=None):
    d = "".join(wave(x, y + i * gap, w, cycles, h) for i in range(count))
    return (line(d, edge, t + 4) if edge else "") + line(d, c, t)


def star(x, y, r, c=Y, n=5, inner=0.39, edge=None):
    coords = []
    for i in range(2 * n):
        a = pi * i / n
        length = r * (inner if i % 2 else 1)
        coords.append(f"{x+length*sin(a):.2f},{y-length*cos(a):.2f}")
    return p("M" + " ".join(coords) + "Z", c, edge, 2)


def sun(c=G, edge=S, face=False):
    rays = repeat(
        p("M-10-47L0-100L10-47Z", c, edge, 1.9) + p("M8-50C36-66 13-72 38-92C26-68 53-69 29-39Z", c, edge, 1.9), 8
    )
    faceart = (
        line(
            "M-34-9Q-23-19-10-11M10-11Q22-19 35-9M-31-6Q-23 2-13-6Q-21-13-31-6M13-6Q21 2 31-6Q22-13 13-6M1-8L-5 10L6 10M-15 23Q0 28 16 23",
            edge,
            2.2,
        )
        if face
        else ""
    )
    return rays + circle(0, 0, 52, c, edge, 2) + circle(0, 0, 46, N, edge, 1.2) + faceart


def flower(c=W, edge=K, n=5):
    petal = p("M0 0Q-43-23-34-63Q-27-85-5-91L0-85L6-91Q45-81 35-44Q27-14 0 0Z", c, edge, 4)
    return repeat(petal, n) + circle(0, 0, 24, Y, edge, 3) + repeat(circle(0, -14, 3, S), 7)


def dogwood(c=W):
    return repeat(p("M0-6Q-47-48-30-70L-4-92L0-85L6-92L32-69Q43-47 0-6Z", c, "#74451a", 4), 6) + circle(
        0, 0, 25, G, S, 4
    )


def maple(c=R, edge=None):
    return p(
        "M-5 94L-3 52L-56 60L-49 44L-99 3L-80-3L-87-37L-57-31L-50-46L-29-19L-39-78L-19-69L0-105L19-69L39-78L29-19L50-46L57-31L87-37L80-3L99 3L49 44L56 60L3 52L5 94Z",
        c,
        edge,
        3,
    )


def fir(c=V):
    return p(
        "M0-100L-18-63L-10-65L-32-29L-18-34L-44 2L-26-4L-55 36L-33 30L-63 70L-6 58V100H6V58L63 70L33 30L55 36L26-4L44 2L18-34L32-29L10-65L18-63Z",
        c,
    )


def book():
    return (
        p("M-102-58L0-44L102-58V63Q54 51 0 71Q-60 51-102 63Z", S, K, 4)
        + p("M-90-66Q-36-80 0-52Q36-80 90-66V48Q41 36 0 61Q-40 36-90 48Z", W, K, 3)
        + line("M0-52V61M-81-61V37Q-38 30-9 49M81-61V37Q38 30 9 49", "#be9b52", 3)
    )


def crown():
    return (
        p("M-82 37L-99-37L-55-5L-44-50L-14-9L0-65L14-9L44-50L55-5L99-37L82 37Z", G, K, 3)
        + ellipse(0, 37, 82, 12, S, K, 3)
        + line("M-84 18Q0 0 84 18", K, 4)
        + "".join(circle(x, y, 8, Y, K, 2) for x, y in [(-99, -37), (-44, -50), (0, -65), (44, -50), (99, -37)])
    )


def fish(body=R, edge=K, fin=None):
    fin = fin or body
    return (
        p("M-38-12L-22-41Q3-55 28-26L54-12L42 20L18 19L23 39L-10 25L-18 14Z", fin, edge, 2)
        + p("M-100 3Q-67-38-14-29Q28-25 64-4L100-29Q85-3 98 23L64 6Q17 29-34 19Q-78 18-100 3Z", body, edge, 2.3)
        + line("M-98 3Q-84 7-69 3M-62-17Q-50-8-61 15M-54 2Q-32-9-5-3L49 2", edge, 2)
        + p("M-43 1Q-17 2-12 16Q-30 16-43 1", fin, edge, 1.5)
        + circle(-76, -5, 4, W, edge, 1.7)
        + circle(-77, -5, 2, edge)
    )


def shield(art, x, y, w, h, base=W, edge=K, name="shield"):
    outline = "M0 0H240V112Q240 229 120 293Q0 229 0 112Z"
    return fit(
        p(outline, base) + clip(name, p(outline), art) + line(outline, edge, 5), (0, 0, 240, 293), (x, y, w, h)
    )


def ship():
    art = p("M-110 37H95L70 76H-73Z", S, K, 3) + line("M-94 49H83M-81 63H78", G, 4)
    for x in [-60, -4, 51]:
        y = -88 if x == -4 else -68
        art += line(f"M{x} {y}V43", K, 4) + p(f"M{x} {y}l-35 -5l3 11h32Z", R)
        for j in [y + 13, y + 47]:
            art += p(f"M{x-21} {j}h40q-10 16 4 30h-51q-2-20 7-30Z", W, S, 2)
    return (
        art
        + line("M-110 37L-60-59L-4-80L51-57L107 37M48 38L119 21", K, 1.7)
        + waves(-111, 82, 222, 2, 9, 4, 4, A, 5)
    )


@lru_cache
def master(n):
    return et.parse(
        ROOT / ("" if PARTS[n].startswith(("artwork/", "src/")) else "public") / PARTS[n],
        et.XMLParser(remove_comments=True),
    ).getroot()


def xml(v):
    return et.tostring(v, encoding="unicode", with_tail=False)


def native(n, dest, box=None, choose=None):
    # Preserve the selected outlines' parent coordinate systems, styles and local definitions.
    root = master(n)
    x, y, w, h = map(float, root.get("viewBox", "0 0 1448.9257 1539.7173").split())
    if choose is None:
        content = "".join(
            xml(e) for e in root if et.QName(e).localname not in ("metadata", "namedview", "title", "desc")
        )
    else:
        all_nodes = list(root.iter())
        content = "".join(xml(e) for e in root if et.QName(e).localname in ("defs", "style"))
        if n in (3, 4):
            content = ""
        for i in choose:
            el = all_nodes[i]
            piece = xml(el)
            for ancestor in el.iterancestors():
                if ancestor is root:
                    break
                if ancestor.get("transform"):
                    piece = group(piece, ancestor.get("transform"))
            content += piece
    if n == 0:
        content = re.sub(r"[^{}<>]*[{][^{}<>]*path2875_2_[^{}<>]*[}]", "", content)
        content = "\n".join(row.rstrip() for row in content.splitlines())
    content = group(content, f"translate({-x:g} {-y:g})")
    return fit(content, box or (0, 0, w, h), dest)


COMPONENTS = {v["file"]: v for v in json.loads((DATA / "components.json").read_text())}
AUTHORS = {
    2: "ConfidentBobcat",
    5: "District of Hudson’s Hope",
    13: "Delta Police Department",
    14: "Nelson Police Department",
    15: "Port Moody Police Department",
    16: "Saanich Police Department",
    17: "Victoria Police Department",
    18: "West Vancouver Police Department",
    19: "City of Prince Rupert",
}


def attribution(n):
    file = PARTS[n]
    if file.startswith("pins/"):
        return dict(
            credit="PofBC pin artwork · " + master(n).findtext("{*}title"),
            sourceUrl="https://projects.ahmadjalil.com/PofBC/?view=pins&pin=" + n,
            license="Rights in the original design are retained.",
            file=file,
            sha256=hashlib.sha256((PUBLIC / file).read_bytes()).hexdigest(),
        )
    if n in (19, "rupert-arch"):
        page = 118 if n == 19 else 1
        return dict(
            credit=f"City of Prince Rupert · Complete Community Assessment & Plan, page {page}",
            sourceUrl=f"https://princerupert.ca/sites/7/files/2024-12/PR%20Complete%20Community%20Assessment%20%26%20Plan.pdf#page={page}",
            license="Rights in the original design are retained.",
            file=file,
            sha256=hashlib.sha256((PUBLIC / file).read_bytes()).hexdigest(),
        )
    if file in COMPONENTS:
        return {k: COMPONENTS[file].get(k) for k in ["credit", "sourceUrl", "license", "licenseUrl"]}
    if n == 2:
        return dict(
            credit=AUTHORS[n],
            sourceUrl="https://commons.wikimedia.org/wiki/File:Kamloops_Arms.svg",
            license="CC BY-SA 4.0",
            licenseUrl="https://creativecommons.org/licenses/by-sa/4.0",
        )
    return dict(
        credit=AUTHORS[n] + " (archived artwork)",
        sourceUrl="https://github.com/ahzs645/PofBC/blob/main/public/" + file,
        license="Rights retained. No open licence asserted.",
    )


def save(n, field, art, note, w=1000, h=600, parts=()):
    key = IDS[n]
    flag = SOURCES[key]
    title = escape(flag["title"])
    evidence = flag["artwork"]
    used = [attribution(k) for k in parts]
    credits = [evidence, *used]
    rights = " ".join(
        " · ".join(str(i[k]) for k in ["credit", "sourceUrl", "license", "licenseUrl"] if i.get(k))
        for i in credits
    )
    body = rect(0, 0, w, h, field) + art
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {w} {h}" stroke-linejoin="round">\n'
        f"<title>{title} — reconstruction</title>\n<desc>PofBC reconstruction. {escape(note)} Reference and artwork credits — {escape(rights)}</desc>\n{body}\n</svg>\n"
    )
    doc = et.fromstring(svg.encode())
    ids = doc.xpath("//@id")
    assert len(ids) == len(set(ids)), key
    assert not re.search(r"<(?:[\w-]+:)?(?:image|text|script|foreignObject)\b|data:image", svg, re.I), key
    refs = set(re.findall(r'(?:href="|url\()#([^)"]+)', svg))
    assert refs.issubset(ids), (n, refs - set(ids))
    filename = key + ".svg"
    (OUT / filename).write_text(svg)
    records[key] = dict(
        sha256=hashlib.sha256(svg.encode()).hexdigest(),
        referenceSha256=evidence["sha256"],
        width=w,
        height=h,
        method=note,
        **({"elements": used} if used else {}),
    )


def elk():
    half = p(
        "M-21-6Q-76-13-97-79Q-78-46-61-40L-69-88Q-50-43-47-39Q-28-32-36-72L-18-41L-12-85Q-4-68-7-27L-27-30L-42-30L-21-19Z",
        G,
        K,
    )
    half += p("M0-13Q-16-22-33-10L-63-18Q-54 4-30 2L-18 27L-14 66Q-20 81 0 79Z", G, K)
    half += line("M-27 4L-10 11L-21 13Z M-27-11L-12-2L-8 43M-47-11L-29-4", S, 3)
    return half + at(half, 0, 0, -1, 0, 1) + ellipse(0, 60, 14, 8, K) + line("M-11 72H11", K)


def orca():
    return (
        p(
            "M-72-3C-66-32-20-40 2-27Q24-43 31-65Q36-50 29-19L69 7Q76 0 98-1L82 14L86 32Q71 25 65 13Q30 9 3 15L-25 44L-25 20Q-74 19-72-3Z",
            K,
        )
        + p(
            "M-69 1Q-43 10-31 2Q-7-6 21 3L55 8Q3 5-4 13L-22 28L-18 14Q-64 17-69 1M-38-14Q-24-28-17-18L-22-13Z M11-19Q13-8 30-11L13-25Z",
            W,
        )
        + circle(-49, -7, 2, W)
    )


def duncan_fish():
    shape = p(
        "M-85 4C-77-32-22-44 18-31Q41-27 54-13L91-29L77-7L94 19L52 8L42 21L22 17L-12 38L-13 16Q-76 33-85 4Z", K
    )
    shape += p(
        "M-25-31Q-34-12-28-2Q-19 9-42 18Q-34 6-40-8Q-42-24-25-31ZM4-31Q-7-21-5-10Q4 10-24 18Q-13 4-19-9Q-19-25 4-31ZM29-24Q15-20 15-9Q20 4 1 9Q8 5 4-10Q7-22 29-24ZM34-19L44-11L38-1L25-8ZM57-8L83-23L74-7L86 13Z",
        W,
    )
    return shape + ellipse(-62, -8, 10, 9, W) + circle(-64, -9, 6, K) + line("M-78 5Q-65 15-57 7", W, 2)


def crestons():
    blue = "#3354b2"
    swan = p(
        "M-132-33Q-114-78-70-92Q-34-135 4-96C68-25-79-15-69 43Q-21-18 66 16Q92 25 152 18L135 32L164 34L137 52L145 61Q87 55 29 80C-92 119-167 63-109 3C-92-14-1-60-42-76L-75-68Z",
        W,
        K,
        4,
    )
    swan += (
        p("M-132-32L-108-70L-77-87L-69-69L-97-59Z")
        + circle(-61, -87, 5, K)
        + line("M-65 54Q-3-11 86 37L128 44L67 47L94 54Q38 49-1 68M-89 11Q-157 75-35 80", "#9295a3", 3)
    )
    quarters = (
        rect(500, 0, 500, 350, G)
        + rect(0, 350, 500, 350, G)
        + p("M0 300H450V0H500V350H0ZM500 350H1000V400H550V700H500Z", W)
        + p("M500 0H550V300H1000V350H500ZM500 350V700H450V400H0V350Z", blue)
    )
    save(
        1,
        blue,
        quarters + circle(500, 350, 210, blue, K, 4) + at(swan, 490, 360, 1.08),
        "Quartered cross and central swan drawn from the Creston grant.",
        h=700,
    )
    blossom = ellipse(-13, -256, 26, 51, V, K, 2) + at(flower("#ffa6bb", "#962454"), 0, -257, 0.42)
    save(
        2,
        blue,
        at(repeat(blossom, 24), 500, 335) + at(swan, 490, 335, 1.12),
        "Swan with a separately constructed circlet of apple blossoms.",
        h=670,
    )
    island = p("M380 251L426 214L458 202L481 209L520 192L601 218L629 221V378H380Z", V)
    island += p(
        "M456 390V300L508 287V225H501L526 185L551 225H544V264L559 252L580 274L588 266L603 276L622 250V395Z",
        "#030c13",
    )
    save(
        3,
        "#106844",
        rect(0, 250, 1000, 250, "#214485")
        + circle(500, 250, 123, W)
        + clip("mill", circle(500, 250, 123, K), island)
        + circle(500, 250, 123, N, K, 7)
        + at(repeat(at(duncan_fish(), 0, -163, -0.76, 0, 0.76), 5), 500, 250, 1, -22),
        "City Hall and Mount Prevost surrounded by five stylized fish. The interior markings are interpreted.",
        h=500,
    )
    canton = rect(0, 0, 500, 300, A, K, 5) + p(
        "M0 180L83 92L166 180L250 92L334 180L417 92L500 180V205H0Z", G, K, 4
    )
    canton += "".join(at(p("M0-38L31 0L0 38L-31 0Z"), x, 151) for x in [83, 250, 417])
    save(
        4,
        G,
        canton + p("M760 244L865 396L760 549L655 396Z") + at(elk(), 760, 407, 0.74, 0, 0.98),
        "Fernie canton, lozenges and elk badge reconstructed from the grant.",
    )


def abbotsford():
    for n, base, h, t in [(5, "#005e30", 600, 77), (17, "#071e60", 500, 52)]:
        bars = f"M0 0L1000 {h}M0 {h}L1000 0M0 {h//2}H1000M500 0V{h}"
        art = (
            line(bars, G, t)
            + line(bars, B if n == 5 else base, t * 0.46)
            + circle(500, h // 2, 162 if n == 5 else 123, G)
        )
        if n == 5:
            art += native(0, (338, 138, 324, 324), (153.43, 156.23, 293.14, 293.14), [11, 12])
        else:
            art += at(repeat(at(fir(V), 0, -53, 0.49), 6) + dogwood(), 500, h // 2, 1.12)
        save(
            n,
            base,
            art,
            "Voided cross and saltire with the dogwood roundel."
            + (
                " Central device from the archived Abbotsford shield."
                if n == 5
                else " Earlier district colours and flower reconstructed separately."
            ),
            h=h,
            parts=[0] if n == 5 else [],
        )


def tower():
    t = p("M-28 38L-23-26H-29V-50H-15V-40H-7V-50H7V-40H15V-50H29V-26H23L28 38Z", B, G, 2)
    t += line("M-24-24H23M-25-5H25M-25 16H25M-16-24V-5M13-24V-5M0 16V-5M-16 16V38M16 16V38", G, 2)
    return t + rect(-6, -16, 12, 12, G) + p("M-8 38V25A8 8 0 0 1 8 25V38Z", G)


def cities():
    crestons()
    abbotsford()
    band = (
        rect(58, 55, 884, 530, Y)
        + rect(58, 259, 884, 122, V)
        + rect(58, 287, 884, 11, G)
        + rect(58, 342, 884, 11, G)
    )
    band += "".join(rect(58 + i * 88, y, 44, 23, V) for y in [238, 378] for i in range(10))
    horn = (
        p("M-51-28Q59-78 56-2Q49 48 23 45Q47 6 18 10L-33 24Z", G, S, 3)
        + ellipse(-37, -2, 25, 37, Y, S, 4)
        + line("M-21-41Q14-26-3 14M7-44Q32-24 22 10M33-42Q56-23 39 13", S, 3)
    )
    horn += (
        p("M-69-36L-37-10L-50-46L-34-39L-24 9L-53-7Z", Y, S)
        + ellipse(-42, 22, 31, 14, G, S, 3)
        + ellipse(-24, 38, 30, 11, Y, S, 3)
    )
    save(
        6,
        V,
        band
        + circle(316, 151, 83, V)
        + at(sun(Y, S, True), 316, 151, 0.72)
        + circle(684, 489, 83, V)
        + at(horn, 684, 489, 1.1),
        "Bretessed band, sun and horn of plenty with cheese and celery.",
        h=640,
    )
    art = "".join(
        at(waves(-34, 0, 648, 1, 1, 4, 19, G, 66) + waves(-34, 0, 648, 1, 1, 4, 19, B, 25), x, y, 1, ang)
        for x, y, ang in [(0, 0, 31), (0, 600, -31), (1000, 0, 149), (1000, 600, -149)]
    )
    castle = (
        rect(-73, -21, 146, 90, B)
        + at(tower(), 0, -46, 1.4)
        + at(tower(), -64, 14, 1.5)
        + at(tower(), 64, 14, 1.5)
        + p("M-17 70V30A17 17 0 0 1 17 30V70", G)
    )
    save(
        7,
        B,
        art + line("M500 0V600M0 300H1000", G, 105) + circle(500, 300, 130, G) + at(castle, 500, 309, 0.91),
        "Double wavy saltire, cross and three masoned towers.",
    )
    pale = rect(0, 0, 240, 100, B)
    for j in range(3):
        x = 40 + j * 80
        pale += circle(x, 50, 33, W) + clip(
            f"f{j}", circle(x, 50, 33, K), waves(x - 38, 32, 76, 3, 18, 1, 4, B, 9)
        )
        pale += rect(j * 80, 100, 40, 91, R) + p(f"M{j*80+40} 190h40q-17 24 0 52t0 52h-40q17-24 0-52t0-52Z", R)
    save(
        8,
        G,
        rect(0, 300, 1000, 300, R) + shield(pale, 350, 101, 300, 398, G),
        "Langford paly shield with three heraldic fountains on a bicolour.",
    )
    plow = p("M150 89L186 48L218 39L185 85Z", "#ddd", K, 3) + line(
        "M172 70L191 30L209 14M187 71L204 36L225 12M161 68L195 73", K, 5
    )
    arms = (
        line("M120 0V294M0 124H240", D, 29)
        + at(ship(), 54, 54, 0.45)
        + plow
        + at(fir(), 74, 199, 0.55)
        + at(fish(), 170, 191, 0.43, 61)
        + at(fish(), 170, 191, 0.43, 119)
    )
    save(
        9,
        D,
        rect(250, 0, 500, 500, W) + shield(arms, 325, 36, 350, 428, W, D),
        "New Westminster shield with ship, plough, Douglas fir and two crossed salmon.",
        h=500,
    )
    art = p("M0 500L1000 0V500Z", G)
    ripples = "".join(
        at(waves(-18, 0, 505, 1, 1, 5, 12, B, 52, K), x, 500 - x / 2, 1, 60) for x in [363, 476, 589, 702]
    )
    save(
        10,
        B,
        art + clip("bend", p("M0 500L1000 0V500Z"), ripples) + at(sun(G, K, True), 306, 175, 1.75),
        "Sun in splendour with four wavy bendlets on the gold division.",
        h=500,
    )
    orle = (
        rect(89, 100, 822, 400, N, G, 29)
        + "".join(rect(52 + 67 * i, y, 34, 39, G) for y in [55, 506] for i in range(14))
        + "".join(rect(x, 71 + 67 * i, 38, 34, G) for x in [51, 911] for i in range(7))
    )
    bird = p(
        "M209 336L405 211Q476 116 560 161Q627 175 705 132Q641 181 557 176Q633 191 690 224Q773 272 833 240Q749 280 654 219L567 196C683 265 514 370 603 433L522 415L477 475L454 408L379 448C419 352 563 303 553 237Q502 277 431 239Z",
        G,
        K,
        5,
    )
    bird += (
        line(
            "M222 329L438 218Q525 250 549 207Q451 268 431 222M403 210Q503 137 534 181M453 392Q558 323 579 267M476 195Q523 162 563 191",
            S,
            4,
        )
        + circle(509, 192, 15, Y, K, 3)
        + circle(509, 192, 7, K)
    )
    save(11, "#480e59", orle + bird, "Erased heron head with swept crest feathers and embattled gold orle.")
    canton = rect(0, 0, 500, 297, W) + at(fish("#da6d36", S), 250, 60, 1.63, 0, 1.03) + rect(0, 138, 500, 23, V)
    canton += "".join(at(fir(), x, y, 0.218, rot) for x in range(14, 501, 32) for y, rot in [(123, 0), (175, 180)])
    canton += at(circle(0, 0, 32, N, S, 13) + repeat(line("M0 0V-32", S, 6), 10), 250, 242)
    save(
        12,
        "#004729",
        canton
        + circle(750, 350, 132, W)
        + at(repeat(at(fish("#ce5526", S), 0, -62, -0.82, 0, 0.78), 3), 750, 350),
        "Tree-lined canton with salmon and wheel. Three interlocking salmon in the fly.",
    )
    rock = p(
        "M305 420Q311 339 343 327Q336 280 378 271Q390 224 443 230Q480 202 527 233Q598 220 616 285Q675 290 665 347Q718 356 710 432Z",
        W,
        K,
        6,
    )
    rock += line(
        "M324 359L391 365L431 395L466 361L549 370L572 342L634 361L667 347M391 365L406 320L366 296M406 320L470 328L506 284L578 305L591 267M549 370L536 330L578 305L631 318M392 260L447 274L468 236",
        "#727580",
        5,
    )
    motif = (
        p("M288 121Q232 20 345 37L488 64L692 37Q763 32 715 87Q771 135 655 153Q436 184 288 146Z", D)
        + line("M286 109Q395 126 453 109L461 77M479 76L520 136L548 78L583 134L620 76L705 54M626 124L703 94", A, 10)
        + ellipse(352, 82, 37, 23, N, A, 9)
        + circle(352, 82, 12, A)
    )
    save(
        13,
        "#071264",
        rect(0, 0, 1000, 199, W) + motif + rock + waves(-50, 465, 1100, 2, 91, 5, 18, W, 49),
        "White boulder, waves and a stylized fish device. Internal lines are interpretive.",
    )
    save(
        14,
        G,
        rect(0, 300, 1000, 300, V) + shield(at(sun(G, K, True), 120, 131, 1.09), 71, 32, 179, 243, V),
        "Bicolour and green shield with a golden sun.",
    )
    skier = circle(125, 121, 9, R, K) + p(
        "M121 128Q138 115 157 151L173 168L164 181L136 191L164 214L155 220L114 192L135 166L119 150L103 164L82 148L86 142L103 151Z",
        R,
        K,
    )
    skier += line("M59 145L177 233Q188 241 193 236M88 141L164 199M121 113L150 168", K, 3)
    pale = p("M0 150L120 68L240 150V300H0Z", R) + p(
        "M60 0H180V110L120 68L60 110ZM60 110L120 68L180 110V300H60Z", W
    )
    pale += p("M60 0H180V110L120 68L60 110Z", R) + at(crown(), 120, 42, 0.46) + skier
    pale += "".join(rect(x, y, 8, 15, Y) for x in [16, 37, 195, 216] for y in [148, 178, 208])
    save(
        15,
        "#07176c",
        shield(pale, 335, 52, 330, 396, W, G),
        "Counterchanged pale and chevron with a maple coronet and downhill skier.",
        h=500,
    )
    fess = waves(-10, 53, 260, 2, 147, 2, 7, B, 27) + rect(0, 95, 240, 69, V)
    fess += "".join(
        at(p("M0 0L14-14H30L16 0Z", V), x, y, 1, rot)
        for x in range(0, 251, 37)
        for y, rot in [(96, 0), (162, 180)]
    )
    fess += at(fish(W, V), 120, 130, 0.61) + at(dogwood(), 35, 130, 0.255) + at(dogwood(), 205, 130, 0.255)
    save(
        16,
        G,
        rect(300, 0, 400, 580, V) + shield(fess, 355, 117, 290, 340, G),
        "Salmon and two dogwoods between blue wavy bars.",
        h=580,
    )
    band = p(wave(-50, 100, 1100, 5, 20) + "V620H-50Z", G) + p(wave(-50, 504, 1100, 5, 20) + "V620H-50Z", D)
    save(
        18,
        D,
        band + native(1, (235, 110, 530, 372), (565, 845, 376, 264), [698]),
        "Wavy gold band with the eagle from the archived Burnaby arms.",
        parts=[1],
    )


def border(w, h, t, num, rows, c1, c2, start=True, all_sides=True):
    art = ""
    for i in range(num):
        c = c1 if (i % 2) == start else c2
        art += rect(w * i / num, 0, w / num + 0.2, t, c) + rect(w * i / num, h - t, w / num + 0.2, t, c)
    for i in range(rows):
        c = c2 if (i % 2) == start else c1
        y = t + (h - 2 * t) * i / rows
        art += rect(w - t, y, t, (h - 2 * t) / rows + 0.2, c)
        if all_sides:
            art += rect(0, y, t, (h - 2 * t) / rows + 0.2, c)
    return art


def fleur(c=B):
    return p(
        "M-7 28C-30-12-67-20-59 18Q-100 0-73-32Q-41-63-13 7Q-17-27-23-40Q-30-65 0-96Q28-68 24-42Q14-20 13 7Q43-64 74-32Q100-2 59 18Q67-19 30-12 7 28Q14 54 48 52Q36 72 16 64L0 91L-16 64Q-40 73-48 52Q-19 54-7 28",
        c,
        K,
        4,
    ) + rect(-27, 19, 54, 13, c, K, 3)


def districts():
    green = "#1b4d03"
    heart = p("M0 0C-29-36-107-80-78-125Q-49-162 0-125Q49-162 78-125C107-80 29-36 0 0", green)
    save(
        19,
        green,
        line("M365 0V560M0 280H1000", W, 113)
        + circle(365, 280, 144, W, green, 4)
        + circle(365, 280, 121, N, green, 8)
        + at(repeat(heart, 4), 365, 280, 0.84),
        "Four conjoined hearts in a green ring at the centre of an offset cross.",
        h=560,
    )
    blue = "#31558a"
    art = rect(0, 0, 1000, 177, blue) + "".join(rect(i * 154, 175, 77, 36, blue) for i in range(7))
    art += at(dogwood(), 191, 102, 0.82) + at(dogwood(), 809, 102, 0.82) + at(flower(), 500, 101, 0.8)
    art += (
        waves(-40, 361, 1080, 1, 1, 7, 10, blue, 153, K)
        + waves(-40, 322, 1080, 2, 78, 7, 10, W, 10, K)
        + waves(-40, 361, 1080, 1, 1, 7, 10, G, 37, K)
        + at(fleur(blue), 500, 520, 0.79)
    )
    save(20, W, art, "Embattled chief with dogwoods and a fraise, gold and blue wavy bars and a fleur-de-lys.")
    art = rect(0, 0, 1000, 170, G) + "".join(p(f"M{x} 169l15 36l15-36Z", G) for x in range(0, 991, 30))
    arms = p("M0 0H240V95L208 64L183 103L157 73L120 28L83 73L57 103L32 64L0 95Z", B)
    arms += at(maple(V, K), 120, 137, 0.68) + waves(0, 226, 240, 2, 33, 2, 5, B, 13)
    arms += "".join(at(flower(), 65 + i * 22, 199 - abs(2.5 - i) * 4, 0.135) for i in range(6))
    save(
        21,
        B,
        art + border(1000, 585, 32, 6, 3, B, G, True, False) + shield(arms, 349, 117, 302, 375, G),
        "Dancetty chief, maple shield and alternating border on three sides.",
        h=585,
    )
    green = "#052f22"
    art = line("M124 300H876M500 125V475", green, 96)
    for x, y, rot in [(500, 102, 0), (500, 498, 180), (112, 300, -90), (888, 300, 90)]:
        art += at(fir(green), x, y, 0.97, rot)
        art += at(
            p("M-22 0L0-28L22 0V66H-22Z", N, G, 10),
            x + sin(radians(-rot)) * 34,
            y + cos(radians(rot)) * 34,
            1,
            rot,
        )
    art += line("M160 300H840M500 139V461", G, 52) + line("M160 300H840M500 139V461", green, 32)
    save(22, W, art, "Fir-tipped mission cross with a voided gold cross.")
    d = "M-20 245L125 100L250 225L375 100L500 225L625 100L750 225L875 100L1020 245"
    art = "".join(at(waves(0, 0, 290, 1, 0, 1, 15, W, 45), x, 200, 1, 90) for x in [250, 500, 750])
    art += (
        p(d + "V-10H-20Z", D)
        + line(d, W, 28)
        + p(wave(-125, 486, 1250, 5, 15) + "V650H-125Z", D)
        + waves(-125, 527, 1250, 2, 57, 5, 15, W, 19)
    )
    save(23, "#003e32", art, "Three wavy white divisions, a pointed chief and four alternating waves.", h=616)
    sky = p(
        "M0 239L43 237Q19 215 27 180Q43 205 80 185L27 134L113 158Q75 114 92 75L160 139L144 36L216 111Q223 79 193 63Q151 46 175 6Q176 42 212 37Q248 41 250 86L275 17L307 93Q319 69 347 60Q379 54 360 16Q399 39 368 73Q323 101 358 146L436 57L410 169L475 124L447 183Q510 158 512 205L477 227L530 263V500H0Z",
        G,
        S,
        3,
    )
    boat = p(
        "M153 386L377 374L350 408H184ZM269 361L273 168Q357 274 375 352ZM254 214L245 354L162 371Q225 294 254 214Z",
        A,
        D,
        4,
    ) + line("M262 149V388M141 388L266 168L380 369", D, 4)
    sky += boat + waves(-20, 414, 560, 2, 53, 5, 11, "#4ea0cc", 32)
    save(
        24,
        G,
        at(clip("coast", rect(0, 0, 520, 520, K), rect(0, 0, 520, 520, "#4ea0cc") + sky), 240, 0),
        "Canadian pale with radiating sky and a sloop under full sail.",
        h=520,
    )
    axe = (
        p("M-9-82C-8-10-7 63 10 79L27 74Q9 51 8-82Z", G, S, 3)
        + p("M-38-85Q-48-59-38-39Q-3-54 38-39Q48-62 38-85Q1-71-38-85Z", G, S, 3)
        + rect(-9, -91, 18, 46, Y, S, 2)
    )
    salmon = (
        p("M-99 21C-80-29-21-57 39-12Q62 7 69 3Q87-13 98-4Q84 0 78 12L68 30Q65 12 48 9Q-25-25-59 12Z", R, K)
        + p("M-15-31Q12-46 35-22L18-22M-39 1L-8 12L-19-4Z", R, K)
        + line("M-65-12Q-49-5-60 10M-96 14L-82 11", K, 2)
        + circle(-78, 2, 3, K)
    )
    art = p("M0 0L1000 520V0L0 520Z", R, S, 3) + at(salmon, 500, 113, 1.88) + at(salmon, 500, 398, 1.88)
    save(
        25,
        G,
        art + at(axe, 139, 272, 1.6) + at(axe, 861, 272, -1.6, 0, 1.6),
        "Two leaping salmon and two double-bitted axes, counterchanged.",
        h=520,
    )
    badge = circle(0, 0, 93, G, K, 5) + repeat(at(maple(B, K), 0, -52, 0.39), 6) + circle(0, 0, 18, G, K)
    save(
        26,
        A,
        at(griffin(G, True), 536, 300, 2.3) + at(badge, 235, 198, 1.04),
        "Griffin with a floral collar and circular leaf badge. Feathering and badge details are approximations.",
    )
    flames = "".join(p(f"M{x} 358q18-22 2-39t2-45q-5 21 11 41t7 43Z", G, S, 3) for x in range(0, 1000, 44))
    art = (
        flames
        + rect(0, 354, 1000, 306, G)
        + "".join(p(f"M{x} 376l63 110l-63 110l-63-110Z") for x in [269, 500, 731])
    )
    save(
        27,
        R,
        art + at(elk(), 500, 188, 2.45, 0, 1.35) + border(1000, 660, 22, 6, 3, G, R, True, False),
        "Elk, flame division and three black lozenges within an alternating border.",
        h=660,
    )
    arms = at(fish(W, K), 120, 59, 0.92, 0, 1.1)
    for x in [49, 191, 120]:
        arms += (
            line(f"M{x-94} 287L{x} 123L{x+94} 287", K, 24)
            + line(f"M{x-94} 287L{x} 123L{x+94} 287", G, 19)
            + at(fir(G), x, 134, 0.39)
        )
    save(
        28,
        B,
        rect(250, 0, 500, 500, G) + shield(arms, 343, 51, 314, 399, B),
        "Steelhead and three interlaced tree-tipped chevronels.",
        h=500,
    )
    save(
        29,
        B,
        waves(-25, 300, 1050, 1, 1, 6, 10, G, 86)
        + circle(500, 300, 235, G)
        + circle(500, 300, 186, B)
        + at(sun(G, S, True), 500, 300, 1.69),
        "Sun in a blue roundel on a gold disc and wavy bar.",
    )
    arms = (
        rect(0, 0, 240, 83, D)
        + at(fish(G, S), 120, 45, 0.5)
        + at(fir(G), 29, 43, 0.31, 180)
        + at(fir(G), 210, 43, 0.31, 180)
        + at(ship(), 120, 151, 0.84)
        + waves(-5, 220, 250, 3, 32, 3, 6, D, 16)
    )
    save(
        30,
        W,
        shield(arms, 363, 38, 274, 331, G, D) + waves(-100, 398, 1200, 2, 94, 6, 21, "#101886", 52),
        "Sidney shield with a sailing vessel and two blue wavy bars.",
    )
    art = (
        rect(0, 0, 500, 300, V)
        + rect(500, 300, 500, 300, V)
        + at(dogwood(), 212, 119, 1.15)
        + at(dogwood(), 788, 481, 1.15)
    )
    art += waves(551, 48, 449, 3, 70, 3, 10, A, 33) + waves(0, 408, 449, 3, 70, 3, 10, A, 33)
    art += p("M0 239H439V0H500V300H0ZM500 300H1000V361H561V600H500Z", W) + p(
        "M500 0H561V239H1000V300H500ZM0 300H500V600H439V361H0Z", V
    )
    save(31, W, art, "Counterchanged cross with dogwoods and blue bars in opposite quarters.")


def wing(c, edge):
    art = ""
    for i in range(8):
        art += group(
            p("M0 0Q11-30 92-92Q64-32 0 0Z", c, edge, 1.7) + line("M9-9L72-69", edge, 0.85),
            f"rotate({i*7}) scale({1-i*.055})",
        )
    return art + p("M-4 3Q-10-44 44-56L29-38L45-45L31-27L42-26L22-11L26-7L11 2Z", c, edge, 1.5)


def griffin(c, collar=False):
    edge = "#42291f" if c == G else "#3a4355"
    tail = line("M18 15C111 37 76-30 99-34Q79-29 79-57", edge, 8) + line(
        "M18 15C111 37 76-30 99-34Q79-29 79-57", c, 5
    )
    tail += p("M91-27Q92-53 114-61Q113-41 91-27", c, edge, 2)
    if collar:
        tail = line("M22 12C74 49 87-6 61 1C39 9 65 27 64 13", edge, 13) + line(
            "M22 12C74 49 87-6 61 1C39 9 65 27 64 13", c, 9
        )
    body = p(
        "M-12-49Q-3-4 36 7Q62 16 48 37L58 72L51 73L58 89L35 96Q9 103 13 89L35 83L36 74L28 68L34 65L20 46L7 26L-22 27L-51 45L-82 28L-67 20L-51 29L-35 11L-43 9L-34 1L-54-19L-82-13L-91-26L-49-37L-17-23L-37-55L-69-48L-77-60L-29-74Z",
        c,
        edge,
        2,
    )
    body += p(
        "M-1-7L-19-33L-33-31L-29-42L-48-37L-37-51L-57-46L-46-64L-61-68Q-58-91-28-91L-15-102L-14-90L1-96L-8-70L3-53L0-41L12-30Z",
        c,
        edge,
        2,
    )
    body += (
        p("M-38-81Q-73-91-68-66L-61-71L-44-68Z", c, edge, 2)
        + circle(-36, -83, 3, edge)
        + line("M-42-87L-29-82L-23-85M-46-69L-33-68L-28-73M31 15Q16 26 22 49M32 21L29 37", edge, 2)
    )
    claws = p("M4-6Q-16-19-15-9L-6-5Q-22-6-19 4L-7 1Q-18 10-8 13L5 6Z", c, edge, 1.6)
    body += "".join(at(claws, x, y, 0.83) for x, y in [(-75, -55), (-85, -19), (-72, 25), (23, 91)])
    if collar:
        body += "".join(at(dogwood(), x, y, 0.09) for x, y in [(-31, -39), (-24, -42), (-16, -45), (-8, -50)])
    return tail + body + at(wing(c, edge), -3, -13, 0.95, -7)


def tree(c):
    return p(
        "M-8 36H8Q3 61 53 77Q23 73 11 69L34 96L4 74L0 105L-8 74L-35 95L-15 64L-59 79Q-16 55-8 36Z", c
    ) + "".join(at(fir(c), 0, y, z, 0, 0.47) for y, z in [(-53, 0.47), (-33, 0.68), (-12, 0.92), (9, 1.03)])


def villages():
    house = (
        p("M-72-22L0-70L72-22H56V61H-56V-22Z", G, K, 3) + rect(-13, 16, 26, 45, G, S, 4) + line("M-63-24H63", S, 3)
    )
    house += "".join(rect(x, y, 21, 20, G, S, 3) for x in [-43, -10, 23] for y in [-12, 20] if x or y < 0)
    link = rect(-33, -218, 66, 36, G, K, 3) + rect(-21, -208, 42, 16, B, K, 2)
    art = (
        repeat(link, 20)
        + repeat(at(rect(-21, -205, 42, 10, G, K, 2), 0, 0, 1, 9), 20)
        + repeat(at(house, 0, -118, 1, 180), 5)
    )
    art = at(art, 500, 340, 1.18, 180) + "".join(at(flower(), x, y, 0.81) for x in [102, 898] for y in [103, 577])
    save(32, B, art, "Five linked municipal houses within a chain and four white blossoms.", h=680)
    mound = p("M246 600L500 55L762 600Z", B)
    art = (
        mound
        + clip("summit", mound, waves(208, 162, 600, 5, 111, 2, 11, W, 41))
        + at(tree(V), 148, 290, 1.95, 0, 2.25)
    )
    figure = p(
        "M748 115Q783 84 824 122Q866 96 970 94L861 201L882 328Q933 299 905 241L927 203Q965 311 896 354L880 436L945 421L972 486L944 451L863 489L835 390L781 407L812 483L745 493L776 467L739 397L829 365L774 324L727 300L756 263L801 287L822 216Z",
        B,
    )
    figure += line(
        "M767 130L835 178L929 113M839 203L856 356L811 331M852 365L862 462L932 435M798 475L759 404L822 380M835 304L734 244",
        W,
        14,
    ) + line(
        "M783 125L836 153L920 113M845 242L859 336L768 301M785 470L751 393L834 375M872 367L864 466L940 440", V, 9
    )
    figure += p("M756 134L806 151L820 183L795 171L755 149L774 151Z", W, B, 4) + line(
        "M881 153L933 105L882 118M781 188L826 220", V, 5
    )
    for x, y, t in [
        (733, 238, 52),
        (858, 360, 33),
        (851, 229, 18),
        (756, 403, 21),
        (865, 472, 19),
        (950, 438, 16),
        (785, 301, 17),
        (801, 134, 14),
        (867, 139, 14),
        (785, 477, 14),
    ]:
        figure += circle(x, y, t, W, B, 6) + circle(x, y, t * 0.71, V) + circle(x, y, t * 0.39, B, W, 2)
    figure += line("M734 240L786 303", B, 12) + line("M733 236L781 295", V, 5)
    save(
        33, W, art + figure, "Belcarra tree, wavy mountain and figure. The interior figure markings are schematic."
    )
    canton = (
        rect(0, 0, 490, 253, G, B, 32)
        + p("M38 21L137 207L232 21ZM257 21L354 207L451 21Z", V)
        + p("M161 220L246 39L329 220Z", B)
    )
    canton += clip("peak", p("M161 220L246 39L329 220Z"), waves(139, 101, 216, 3, 54, 1, 12, W, 25))
    cat = p("M-48-7L-51-47L-28-38Q0-48 28-38L51-47L48-7L27 27L0 45L-27 27Z", G, K, 2) + line(
        "M-29-22L-12-10L-24-9M29-22L12-10L24-9M-12-14L-9 4H9L12-14M-20 13L0 8L20 13M-9 24H9", S, 4
    )
    canton += (
        at(cat, 136, 94)
        + at(cat, 354, 94)
        + "".join(circle(x, y, 7, W) for x in range(21, 481, 53) for y in [6, 247])
        + "".join(circle(x, y, 7, W) for x in [6, 484] for y in [56, 124, 192])
    )
    eagle = (
        at(wing("#704323", K), 751, 310, -1.98, 4, 1.44)
        + p("M730 309L794 325L873 419L764 386Z", W, K, 3)
        + ellipse(766, 310, 61, 49, "#784727", K, 3)
    )
    eagle += (
        at(wing("#704323", K), 746, 305, 2.3, -5)
        + p("M753 259L735 278L753 282L737 292L745 313L711 304L670 322L679 288Q697 261 753 259Z", W, K, 3)
        + circle(698, 291, 5, K)
        + p("M681 290L653 312L660 324L697 305Z", G, K)
    )
    eagle += line("M722 341L696 382L676 384M695 382L700 395M753 353L731 396L708 398M734 396L740 410", S, 9)
    save(
        34,
        W,
        canton + eagle,
        "Canton with two gold animal faces and a wavy peak. Bald eagle in flight. Fine details are interpreted.",
        h=510,
    )
    arms = rect(0, 0, 240, 85, D) + at(fish(W, K), 120, 46, 0.98) + at(orca(), 115, 194, 0.97, -14)
    arms += "".join(at(fir(B), x, 106, 0.25) for x in [20, 70, 120, 170, 220])
    save(
        35,
        D,
        rect(250, 0, 500, 500, W) + shield(arms, 359, 71, 282, 374, G),
        "Sayward shield, salmon, five blue trees and killer whale.",
        h=500,
    )


def municipalities():
    art = p("M0 0H1000V18C650 14 481 169 0 236Z", "#339e4b") + p(
        "M1000 33Q831 19 435 157Q801 292 1000 277Z", "#d9dc51"
    )
    art += p("M0 126Q177 130 325 172Q143 215 0 218Z", A) + p(
        "M0 230Q184 231 402 173Q770 309 1000 313V500H0Z", "#50b4cf"
    )
    for choose, box, dest in [
        ([4], (145.4, 7.4, 136.21, 14.31), (64, 263, 435, 46)),
        ([5], (145.3, 26.68, 71.6, 14.22), (64, 325, 229, 45)),
        ([3, *range(6, 25)], (144.8, 47.4, 190, 28), (64, 390, 606, 78)),
    ]:
        art += re.sub("fill: #[0-9a-f]+", "fill: #ffffff", native(5, dest, box, choose))
    save(36, W, art, "Four curved fields with original district lettering reversed to white.", h=500, parts=[5])
    art = (
        rect(190, 0, 620, 500, W)
        + text("CITY OF KAMLOOPS", 500, 63, 813, 51, K, HEAVY, 254, 7)
        + native(2, (351, 76, 298, 396))
    )
    save(
        37,
        "#f70713",
        art,
        "Red bars, curved outlined lettering and the archived community drawing of the civic arms.",
        h=500,
        parts=[2],
    )
    green = "#023933"
    leaves = p("M-86-35Q-21-17-7 50Q-66 6-86 10ZM-86 17Q-35 22-12 57Q-67 30-86 31Z", green)
    art = at(leaves + at(leaves, 0, 0, -1, 0, 1) + p("M0-62L40-19L0 31L-40-19Z", "#c79a00"), 500, 155, 0.89)
    art += (
        text("DISTRICT OF", 500, 257, 287, 27, green, BOLD, tracking=6)
        + text("KENT", 500, 380, 362, 109, green, HEAVY, tracking=-11)
        + text("AGASSIZ", 500, 417, 260, 22, "#c29800", BOLD, tracking=16)
    )
    save(
        38,
        W,
        art,
        "Constructed diamond and leaves with outlined replacement type for the Kent / Agassiz signature.",
        h=500,
    )
    lion = p(
        "M-91 2Q-71-41-18-9L16-15L16-39L10-52L37-51L52-36L71-28L65-13L43-15L51 13L90 22L94 34L52 34L28 23L10 37L-93 37L-99 25L-77 11Z",
        W,
        K,
        3,
    )
    lion += line(
        "M-81 19C-20-29-111-59-99-22M-61-7Q-25-10-33 25L-6 26M21-32L13-9L23 11L39-3M55-18L65-17", K, 3
    ) + circle(48, -36, 3, K)
    pyramid = p("M0 600L300 177L600 600Z", G)
    save(
        39,
        B,
        pyramid
        + clip("mountain", pyramid, waves(-68, 236, 736, 4, 112, 5, 12, B, 52))
        + at(lion, 155, 99, 1.25)
        + at(lion, 445, 99, -1.25, 0, 1.25),
        "Square mountain banner with two white lions and four rippled bars.",
        w=600,
    )
    red = "#d7301d"
    art = (
        rect(245, 0, 510, 500, W)
        + circle(500, 250, 161, red, G, 9)
        + circle(500, 250, 116, W, G, 5)
        + at(maple(red), 500, 246, 1.01)
        + at(fir(G), 500, 258, 0.87)
    )
    art += text("PORT CLEMENTS", 500, 124, 336, 26, G, SANS, 126, 1) + at(
        text("CANADA BC VILLAGE OF", 0, -126, 438, 24, G, SANS, 126, 2), 500, 250, 1, 180
    )
    save(40, red, art, "Canadian pale and an outlined interpretation of the village maple-leaf seal.", h=500)


def civic():
    deer = p(
        "M-89-42L-47-13L-26-45L-19-105L-36-127L-32-137L-12-133L0-151L27-123L51-112L42-100L18-107L9-53L23-16L-13 47L12 93L23 151L12 151L-9 104L-39 65L-63 113L-67 148L-80 144L-78 104L-61 37L-64-3L-104-23L-109-46L-97-48Z",
        "#943f25",
        K,
        3,
    )
    deer += line(
        "M-21-133L-55-142L-81-192M-59-146L-91-155L-106-183M-29-133L-49-187M-49-170L-23-190", S, 6
    ) + circle(7, -126, 4, K)
    deer += p(
        "M-31-60L-1-67L-16-29L40-68L47-63L20-20L-6 5L-35-4ZM-33 3L35 20L48 12L54 20L36 39L-22 30Z", "#943f25", K, 3
    )
    deer += line("M-10-86L2-98L13-91M-29-1L-32 35L-26 54M-59 41L-46 21M22 149H10M-65 144H-81", K, 3)
    deer += p("M-59-6Q-79 36-117-28Q-106 13-80 28Q-128 18-111 82L-88 106Q-109 57-86 62Q-62 72-59-6", G, K, 3)
    wheel = (
        circle(0, 0, 70, W, G, 6)
        + repeat(line("M0 0V-65", D, 8), 10)
        + circle(0, 0, 43, D, G, 5)
        + circle(0, 0, 18, W)
    )
    arms = (
        rect(0, 0, 240, 102, G)
        + "".join(at(fir(V), x, 52, 0.46) for x in [28, 73, 118, 163, 208])
        + at(wheel, 120, 186)
    )
    art = (
        rect(220, 0, 560, 600, W)
        + at(deer, 354, 239, 0.98)
        + at(
            deer.replace("#943f25", "#783d2e").replace(
                line("M-21-133L-55-142L-81-192M-59-146L-91-155L-106-183M-29-133L-49-187M-49-170L-23-190", S, 6),
                p("M-22-136Q-62-137-47-89L-39-43L-14-108Z"),
            ),
            646,
            239,
            -0.98,
            0,
            0.98,
        )
    )
    mantle = p(
        "M-2 0C-35 9-92-50-143-58Q-124-22-83 8Q-133-24-164-9L-140 13L-175 24Q-103 30-77 63L-18 92Z", G, K, 3
    )
    helm = p("M448 114L532 112L521 144L550 168L514 197L459 170L438 128Z", "#bcc8ca", K, 4) + line(
        "M448 130H519M461 134L477 162M476 133L490 168M491 133L502 168", K, 5
    )
    art += at(mantle, 500, 105, 0.55) + at(mantle.replace(G, V), 500, 105, -0.55, 0, 0.55) + helm
    art += shield(arms, 393, 180, 214, 229, D) + at(crown(), 500, 114, 0.78) + at(fir(), 500, 51, 0.42, 28)
    art += p("M361 402H639L653 449H347Z", W, K, 3) + text("ORA SOLIS", 500, 436, 245, 23, K, tracking=4)
    save(
        41,
        D,
        art + text("City of Powell River", 500, 525, 524, 46, K, BOLD),
        "Estimate from the fabric photograph. Arms, animal supporters, motto, lettering and proportions are interpretive.",
    )
    prince_rupert()
    quesnel()
    beaver = p(
        "M-62 5Q-112-38-56-43L-39-34Q13-85 47-19L56 4Q98-27 116-12Q115 16 31 15L-12 19L-51 9L-83 18Z", Y, K, 3
    )
    beaver += circle(-69, -25, 4, K) + line(
        "M-53-32Q-33-34-40-12L-57-1M-78 0L-65-3M-30-33Q-2-20 1 0L-15 6M35-14Q4-28 8 0L26 12M65 2L95-11L111-6L87 5L74-2L87-11L100-2",
        K,
        2,
    )
    arch = (
        p("M81 253H159V244H153V194H161L120 170L79 194H87V244H81Z", G, K, 2)
        + rect(102, 201, 36, 54, "#049500", K, 2)
        + line("M81 194H159M91 191L120 178L149 191ZM95 203V239M145 203V239", K, 2)
    )
    arms = (
        "".join(star(x, 30, 21, Y, 5, 0.39, K) for x in range(27, 221, 46))
        + waves(-8, 57, 256, 2, 26, 3, 5, W, 13)
        + waves(-8, 157, 256, 2, 26, 3, 5, W, 13)
        + at(beaver, 113, 127, 0.81)
        + arch
    )
    save(
        44,
        W,
        waves(-40, 98, 1080, 2, 39, 10, 6, "#0914cd", 17)
        + waves(-40, 258, 1080, 2, 39, 10, 6, "#0914cd", 17)
        + shield(arms, 333, 24, 334, 449, "#049500"),
        "Surrey shield with five stars, beaver and Peace Arch. Wavy bars extend across the white field.",
        h=500,
    )
    victoria()
    bird = p(
        "M-90-23L-60-33Q-56-73-11-49Q11-44 17-21L63-49L54-13L90-25L62 3L86 56L28 35L26 65L-5 40L-39 58L-29 27Q-73 4-52-17Z",
        "#225994",
        D,
        5,
    )
    bird += (
        p("M-14 21Q-22-21 71-62L49-27L67-33Q36 19-14 21Z", A, D, 5)
        + circle(-35, -34, 6, W, D, 3)
        + line("M-7 12L49-35M-3 17L43-12", D, 4)
    )
    gallery = p("M-109 0L-74-7Q-39 54 43 29L72-9L108-7L75 41L49 63H-52L-85 31Z", G, K, 4) + line(
        "M-83 4Q0 95 79 6M-75-33V9M75-33V8M0-91V32", D, 5
    )
    gallery += p("M-44-72H44Q27-39 48 6Q0-9-46 6Q-20-24-44-72Z", D, G, 5) + line(
        "M-37-67L36-67L-14-88L-37-71M-85-31L-61-29L-75-19M85-31L61-29L75-19", G, 7
    )
    gallery += "".join(circle(x, 44 - abs(x) * 0.32, 4, D) for x in range(-60, 65, 20))
    banner = (
        "".join(at(bird, x, 91, 0.8) for x in [127, 300, 473])
        + p("M0 308L300 166L600 308V405L300 266L0 405Z", D)
        + line("M0 293L300 151L600 293", "#497ca3", 9)
        + at(gallery, 300, 422, 1.41)
        + waves(-80, 521, 760, 3, 30, 6, 5, D, 13)
    )
    save(46, W, banner, "Square banner with three martlets, a blue chevron and a galley on waves.", w=600)
    save(
        47,
        "#00477b",
        rect(0, 0, 500, 300, W) + clip("canton", rect(0, 0, 500, 300, K), at(banner, 0, 0, 5 / 6, 0, 0.5)),
        "Rectangular blue flag with the compressed banner of arms in the canton.",
    )
    save(
        48,
        "#404195",
        p("M0 667L500 334L1000 667Z", "#00a752") + line("M0 0L1000 667M0 667L1000 0", W, 39),
        "White saltire dividing purple and green triangles.",
        h=667,
    )
    green = "#006c57"
    art = rect(0, 81, 1000, 338, W) + p("M50 337L194 149L338 337Z", green)
    art += "".join(p(f"M{x} 324l126-183l18 6Z", W) for x in range(110, 296, 45))
    art += text("Regional District of", 641, 247, 544, 54, K, SANS) + text(
        "Kitimat-Stikine", 647, 337, 582, 50, K, HEAVY
    )
    save(
        49,
        green,
        art,
        "Striped mountain and two outlined lines of type between green bands. Type is approximate.",
        h=500,
    )


def prince_rupert():
    # The flag has three concentric arches. Only the outside one occurs
    # on the city logo. Give the two smaller bands their own radii and cuts.
    sea = "#01c6b4"
    art = native("rupert-arch", (638, 517, 886, 374), (3.98, 0.48, 138.5, 58.62), [23])
    for radius, colour in [(362, "#f8d700"), (276, sea)]:
        inner = radius - 75
        ring = p(f"M{-radius} 0A{radius} {radius} 0 0 1 {radius} 0H{inner}A{inner} {inner} 0 0 0 {-inner} 0Z", colour)
        cut = p(f"M-30 {-radius-2}H30Q4 {-radius} 4 {-radius+27}V{-inner-10}H-4V{-radius+27}Q-4 {-radius} -30 {-radius-2}Z", W)
        art += at(ring + "".join(at(cut, 0, 0, 1, angle) for angle in (-45, 0, 45)), 1081, 965)
    art += p("M0 385L230 619L366 520L950 884H1214L1804 520L1936 620L2160 391V970H0Z", "#004f5c")
    art += rect(0, 884, 2160, 306, sea)
    art += native(19, (355, 260, 690, 98), (3.15, 9.93, 105.1, 15.51), range(8, 14))
    art += native(19, (1095, 256, 734, 99), (0.5, 27.16, 112, 15.3), range(2, 8))
    save(
        42,
        W,
        art,
        "The city logo supplies the red arch and the wordmark supplies the letters, rearranged on one line. "
        "The two inner arches, mountains, water and spacing follow the published flag image.",
        w=2160,
        h=1190,
        parts=["rupert-arch", 19],
    )


def pin_artwork(pin):
    # Only the painted design belongs on the flag. Exclude stock, hardware and die clipping.
    return master(pin).find(".//*[@data-part='Artwork']")


def quesnel():
    emblem = pin_artwork("quesnel")
    assert {e.get("data-part") for e in emblem.iter()} >= {
        "Waterwheel",
        "Gold pan",
        "GOLDPAN CITY",
        "Logs",
        "Scroll",
        "QUESNEL",
    }
    # The cloth depiction has a more steeply sloping scroll and brighter colours.
    # The second flower is yellow in the flat drawing and white on the brooch.
    flower = emblem.find("./*[@transform='translate(82 154) scale(0.65 0.65)']")
    drawing = xml(emblem).replace(xml(flower), xml(flower).replace("#fffdf2", "#ffda25"))
    drawing = drawing.replace("#fffdf2", W).replace("#fff9e7", W)
    for old, new in [
        ("#648c34", "#00805a"),
        ("#5094bd", "#7bbbf5"),
        ("#d6581b", "#c50c28"),
        ("#d1510c", "#eee7dc"),
        ("#3193b1", "#ca0930"),
    ]:
        drawing = drawing.replace(old, new)
    art = group(drawing, "translate(503 300) rotate(11) scale(2.48 2.64) translate(-115 -86)")
    save(
        43,
        "#fff51e",
        art,
        "The Goldpan City emblem shares the Quesnel pin’s waterwheel, mountains, pan, logs and hand-drawn lettering. Colours and angle follow the flag reference. Small details differ between the two depictions.",
        parts=["quesnel"],
    )


def victoria():
    angel = (
        at(wing(G, S), -16, -56, -0.63, 0, 0.8)
        + p("M-6-145Q-45-141-36-106L-62-65L-16-80L18-108L23-140Z", G, S, 3)
        + ellipse(0, -121, 19, 26, "#ffd1a5", S, 2)
    )
    angel += p(
        "M-8-101Q-31-104-36-60L-21-40Q-48 26-36 94L-53 131Q-20 145 35 129L18 82Q34 9 11-43L24-85Z", W, K, 3
    ) + line("M-13-85L-58-22L-74-11M16-82L41-43L57-61", "#efb383", 11)
    angel += line("M-25 122Q-38 75-6-14M9-33Q-16 54 19 120M-31-60L18-57M-26-77L-6-56", B, 3) + circle(
        8, -124, 2, K
    )
    field = p("M0 0H240L120 216Z", W) + p("M22 0H218L120 187Z", R) + at(crown(), 120, 70, 0.68)
    angel += line("M-24-119Q-19-155 4-138L19-125M-29-86Q-48-124-18-131", S, 4)
    angel += line(
        "M10-119L15-115L9-113M6-109L12-109M-30-36Q-15-2-34 44M10 2Q32 37 17 84M-8 63Q-19 88-11 125", B, 1.7
    )
    laurel = line("M-111-87Q-142 90-12 102", V, 6)
    for k in range(9):
        laurel += at(
            p("M0 0Q-24-4-23-36Q-2-27 0 0Q-4-28 14-40Q23-9 0 0Z", V, G, 1.7),
            -114 + 1.16 * k * k,
            -64 + 21 * k,
            0.82,
            -k * 6,
        )
    art = at(laurel, 500, 310) + at(laurel, 500, 310, -1, 0, 1)
    art += at(angel, 385, 296, 0.96) + at(angel, 615, 296, -0.96, 0, 0.96) + shield(field, 415, 230, 170, 183, D)
    art += (
        at(wing(R, G), 490, 211, -0.65, 0, 0.4)
        + at(wing(R, G), 510, 211, 0.65, 0, 0.4)
        + at(crown(), 500, 184, 0.51)
    )
    dove = p(
        "M-42-2L-32-5Q-25-20-14-9L-3-7L-15-38L0-27L0-39L17-10L38-19L24 3L35 14Q-2 17-21 0Z", W, D, 1
    ) + circle(-25, -7, 2, K)
    art += p("M474 202H530L524 220L511 235L490 229L471 215Z", D, K, 2) + line("M479 209H520L485 219L493 228", W, 3)
    art += (
        p("M451 141L500 49L549 141Z", N, G, 6)
        + p("M488 74L500 52L513 74Z", R, G, 3)
        + "".join(line(f"M500 73L{x} 139", G, 2) for x in range(458, 546, 10))
        + at(dove, 500, 135, 1.09)
        + waves(345, 424, 310, 2, 11, 6, 4, W, 8, D)
    )
    art += line("M374 441Q500 490 626 441", G, 32) + text("SEMPER LIBER", 500, 475, 231, 18, R, BOLD, -300, 3)
    save(
        45,
        "#56b4df",
        art,
        "Victoria arms and motto. The two angels, crest and ornament are simplified from the published illustration.",
        h=500,
    )


def college_piece(i, dest):
    from college import PIECES

    n, box, paths = PIECES[i]
    return native(n, dest, box, paths)


def universities():
    art = "".join(
        college_piece(i, dest)
        for i, dest in enumerate(
            [
                (343, 170, 326, 329),
                (98, 11, 177, 273),
                (400, 30, 200, 130),
                (744, 10, 174, 276),
                (111, 280, 163, 254),
                (696, 269, 230, 260),
            ]
        )
    )
    save(
        50,
        "#4937db",
        art,
        "The Spirit of Kwantlen emblem, book and beasts are re-set from the university arms. Emblem by Brandon Gabriel.",
        h=545,
        parts=[3],
    )
    arms = (
        p("M0 75L240 237V75L0 237Z", W)
        + line("M-10 64L250 250M250 64L-10 250", W, 27)
        + rect(0, 0, 240, 77, G)
        + at(book(), 120, 39, 0.35)
        + at(dogwood(), 39, 39, 0.32)
        + at(dogwood(), 201, 39, 0.32)
    )
    # Counterchange the portions of the saltire that cross the white flanks.
    arms += p("M0 88L101 156L0 223V192L54 156L0 120ZM240 88L139 156L240 223V192L186 156L240 120Z", V)
    save(
        51,
        "#075913",
        rect(250, 0, 500, 500, W) + shield(arms, 342, 48, 316, 401, "#075913"),
        "Langara shield with a counterchanged saltire, book and flowers.",
        h=500,
    )

    def split(w, h, c):
        return rect(0, 0, w * 0.5, h, c) + "".join(
            rect(w / 2 - 1, h * i / 24, w / 34 + 1, h / 24, c) for i in range(1, 24, 2)
        )

    arms = split(240, 293, W)
    inner = (
        split(240, 293, A)
        + rect(0, 0, 240, 92, R)
        + circle(39, 46, 25, Y)
        + at(repeat(rect(-6, -35, 12, 14, Y), 12) + circle(0, 0, 26, Y) + circle(0, 0, 9, R), 120, 45)
        + line("M201 15V78M187 28Q190 7 211 21T197 43Q173 51 198 57T208 72", G, 6)
    )
    arms += shield(inner, 39, 35, 162, 204, W, K, "inner")
    for i, (x, y, rot) in enumerate([(20, 35, 0), (220, 35, 0), (51, 195, -38), (189, 195, 38)]):
        c = A if i % 2 == 0 else W
        arms += at(
            rect(-9, -23, 18, 46, c) + "".join(rect(-14, y, 28, 6, c) for y in [-23, -10, 3, 17]), x, y, 1, rot
        )
    save(
        52,
        W,
        split(1000, 590, A) + shield(arms, 329, 104, 342, 396, A),
        "BCIT embattled divisions and nested shield. The chief’s small tools and devices are simplified.",
        h=590,
    )
    cross = p(
        "M-6-55H6V-47H19V-36H6V-17H22V-30H33V-17H44V-5H33V7H22V-5H6V46L0 63L-6 46V-5H-22V7H-33V-5H-44V-17H-33V-30H-22V-17H-6V-36H-19V-47H-6Z",
        R,
        K,
        3,
    )
    save(
        54,
        "#003e9a",
        at(sun("#ffdf75", K) + at(cross, 0, 0, 0.79), 500, 300, 2.63),
        "College of New Caledonia sun charged with a red cross crosslet fitchée.",
    )
    # Perspective grid formed by two intersecting fans of lines.
    ends = [(0, 600), (158, 600), (500, 600), (840, 600), (1000, 482), (1000, 343), (1000, 234), (1000, 0)]

    def intersection(i, j):
        a, b = ends[i]
        x, y = ends[j]
        if not b and not y:
            return (500, 0)
        if not b:
            return (1000, 0)
        if not y:
            return (0, 0)
        return (1000 * a * y / (a * y + b * x), 1000 * b * y / (a * y + b * x))

    art = ""
    for i in range(7):
        for j in range(7):
            if i == j == 0:
                continue
            pts = [intersection(k, m) for k, m in [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]]
            art += p("M" + " ".join(f"{x:.2f},{y:.2f}" for x, y in pts) + "Z", W if (i + j) % 2 == 0 else A, K, 4)
    save(
        57,
        A,
        clip("field", rect(0, 0, 1000, 600, K), art),
        "Emily Carr perspective check constructed from two converging fans.",
    )
    save(
        58,
        D,
        circle(500, 300, 234, N, W, 9) + at(griffin(W), 477, 301, 1.89),
        "A silver griffin standing inside the Justice Institute ring.",
    )
    art = (
        rect(0, 0, 600, 224, G)
        + college_piece(6, (32, 21, 146, 180))
        + college_piece(7, (173, 31, 248, 178))
        + college_piece(8, (412, 21, 146, 180))
    )
    art += college_piece(9, (193, 224, 210, 347)).replace("#ffffff", G)
    art += border(600, 630, 34, 7, 7, V, G, True)
    save(
        64,
        "#004b31",
        art,
        "Book, ravens and tree from the university’s monochrome arms with gold added to the tree and chief.",
        600,
        630,
        [4],
    )
    leaf = p(
        "M49 51Q-31 130 26 251L34 212C44 361 201 349 249 480C227 321 58 325 43 217L95 272C106 182 30 159 49 51ZM142 307Q339 388 279 549Q290 407 142 307Z",
        "#309d43",
        K,
        5,
    )
    bird = p(
        "M-166-136L-54-155Q-10-171 37-103Q145-233 146-177Q141-152 96-126Q209-193 224-172Q232-139 196-129Q227-116 181-90Q202-67 152-51Q157-27 114-19Q111 3 78 6L59 3Q72 129 31 217Q8 246 14 185Q-12 193 8 139Q-14 152 8 96Q-12 100 20 65Q-28 15-43-65L-71-115Z",
        Y,
        S,
        5,
    )
    bird += (
        line(
            "M36-97L92-129M70-50Q117-98 204-142M90-58L189-99M90-31L156-58M20 61L48 82M8 150L35 114M7 189L34 161",
            S,
            4,
        )
        + circle(-33, -138, 10, W, K, 2)
        + circle(-33, -138, 4, K)
    )
    save(
        65,
        W,
        p("M157 0H843L500 553Z", "#07a93e", K, 4) + leaf + at(leaf, 1000, 0, -1, 0, 1) + at(bird, 450, 241, 1.01),
        "A hovering gold hummingbird on the green wedge, with mirrored leafy vines.",
    )
    pts = []
    for a in range(360):
        r = 225 + 5 * cos(radians(16 * a))
        pts.append(f"{500+r*sin(radians(a)):.2f} {312-r*cos(radians(a)):.2f}")
    save(
        68,
        "#233bb9",
        line("M" + " ".join(pts) + "Z", W, 24) + at(sun(W, "#303e66"), 500, 312, 1.92),
        "Thompson Rivers sun within a sixteen-lobed silver ring.",
        h=624,
    )
    art = rect(245, 0, 510, 500, G) + "".join(
        at(book(), x, y, 0.66, 0, 0.93) for x in [121, 878] for y in [136, 362]
    )
    art += clip("rays", rect(316, 13, 368, 140, K), at(sun(G, R), 500, 152, 1.23)) + p(
        "M374 123Q500 181 626 123L572 185H428Z", G, R, 6
    )
    art += at(ship().replace(S, D).replace(K, R), 500, 330, 1.26, 0, 1.42)
    save(69, D, art, "Corvette, setting sun and four books. Sail rigging is simplified.", h=500)


def sheriff():
    wreath = ""
    for i in [-1, 1]:
        side = line("M0 134Q-171 81-91-98", S, 10)
        for j in range(8):
            x, y = -116 * sin(radians(21 + 15 * j)), 128 * cos(radians(21 + 15 * j))
            side += at(maple(G, "#80511c"), x, y, 0.38, -62 + j * 12)
        wreath += at(side, 0, 0, i, 0, 1)
    ring = circle(0, 0, 103, W, G, 6) + circle(0, 0, 78, D, G, 3)
    ring += text("HONOUR INTEGRITY COMMITMENT", 0, -83, 462, 14, D, BOLD, 83, 1.5)
    ring += line("M-46-55L46 52M46-55L-46 52", G, 6) + line("M-30-38L30 37M30-38L-30 37", W, 10)
    ring += native(20, (-32, -34, 64, 78), (0, 0, 197.8199, 248.40688)) + at(dogwood(), 0, 122, 0.39)
    cap = (
        ellipse(0, -128, 57, 34, "#aa1722", G, 7)
        + line("M0-109V-169M-12-157H12", G, 7)
        + at(crown(), 0, -106, 0.54)
    )
    save(
        53,
        "#243593",
        at(wreath + ring + cap, 500, 310, 1.52),
        "Sheriff badge built from a wreath, motto, crossed warrants, provincial shield and crown. Badge details simplified.",
        parts=[20],
    )
    save(
        55,
        "#0750a1",
        rect(68, 68, 864, 464, N, W, 19) + native(20, (375, 124, 250, 338), (0, 0, 197.8199, 248.40688)),
        "A white orle around the archived BC shield with the crowned Union flag, waves and setting sun.",
        parts=[20],
    )


def corners(n, h):
    sprig = at(maple(G, S), -32, 25, 0.4, -124) + at(maple(G, S), 25, -32, 0.4, 29)
    if n == 56:
        sprig = "".join(
            at(line("M0 0L136 0", S, 5) + rect(30, -6, 75, 12, G, S, 3), 0, 0, 1, rot) for rot in [0, 9, 80, 90]
        )
    if n in (56, 67):
        sprig += at(dogwood(), 0, 0, 0.4)
    if n in (61, 66):
        sprig += at(maple(G, S), 27, 31, 0.48, 140)
    return "".join(
        at(sprig, x, y, dx, 0, dy) for x, dx in [(106, 1), (894, -1)] for y, dy in [(104, 1), (h - 104, -1)]
    )


def police():
    for n, part, h, bg, border_colors, dest in [
        (56, 13, 631, "#101753", ("#86632d", D), (316, 79, 368, 477)),
        (61, 16, 707, D, (G, B), (285, 66, 430, 554)),
        (66, 17, 840, A, (W, R), (264, 151, 472, 515)),
        (67, 18, 703, "#0b1d60", (W, D), (233, 43, 534, 610)),
    ]:
        edge = border(
            1000,
            h,
            33 if n != 66 else 47,
            12 if n == 67 else 6,
            7 if n == 67 else 4,
            *border_colors,
            all_sides=False,
        )
        if n == 56:
            edge = rect(0, 0, 1000, 22, S) + rect(0, h - 22, 1000, 22, S) + rect(977, 0, 23, h, S)
            edge += "".join(line(f"M{x} 0l-9 22M{x} {h-22}l-9 22", D, 8) for x in range(5, 1015, 17)) + "".join(
                line(f"M977 {y}l23 8", D, 8) for y in range(14, h, 17)
            )
        badge = (
            native(part, dest) if n != 66 else clip("badge", rect(*dest, K), native(17, dest, (176, 12, 87, 92)))
        )
        save(
            n,
            bg,
            edge + corners(n, h) + badge,
            "Constructed border and corner sprays with the archived department badge. Badge version, edge trim and foliage may differ from the register illustration.",
            h=h,
            parts=[part],
        )
    canton = rect(0, 0, 331, 289, W, K, 4) + p("M0 109L54 19L109 109L165 19L221 109L277 19L331 109V281H0Z", V)
    canton += waves(-20, 220, 371, 1, 0, 4, 6, W, 68) + at(crown(), 166, 127, 0.53) + at(fish(), 166, 223, 0.79)
    art = native(14, (209, 62, 866, 490)) + clip("nelson", rect(0, 0, 331, 289, K), canton)
    save(
        59,
        A,
        art,
        "Nelson civic canton with three peaks, crown and salmon. Department crest from the archived website drawing.",
        h=615,
        parts=[14],
    )
    canton = rect(0, 0, 442, 340, W, K, 3) + rect(0, 140, 442, 59, K) + rect(0, 166, 442, 8, G)
    canton += "".join(rect(x, 127, 22, 86, K) for x in range(0, 440, 42)) + rect(0, 166, 442, 8, G)
    canton += "".join(at(fir("#225237"), x, 63, 0.51) for x in [83, 221, 359]) + at(
        ship().replace(W, B), 220, 276, 0.97, 0, 0.63
    )
    save(
        60,
        "#1656a3",
        canton + native(15, (544, 152, 378, 420)),
        "Port Moody civic canton and the department’s colour crest. Ship and trees are simplified.",
        h=684,
        parts=[15],
    )
    art = rect(131, 129, 738, 560, "#25509a", K, 5)
    for pos in [411, 500, 589]:
        art += rect(pos - 20, 129, 40, 560, W, K, 3)
    for pos in [320, 409, 498]:
        art += rect(131, pos - 20, 738, 40, W, K, 3)
    for x, y in [(411, 320), (589, 320), (500, 409), (411, 498), (589, 498)]:
        art += rect(x - 20, y - 29, 40, 58, W) + line(f"M{x-20} {y-30}v60M{x+20} {y-30}v60", K, 3)
    art += "".join(
        circle(x, y, 39, N, B, 19) for x in [65, 500, 935] for y in [65, 409, 753] if (x, y) != (500, 409)
    )
    save(62, "#e7c681", art, "Transit Police fretted triple cross with eight rings on its border.", h=818)
    gold = "#ffdb70"
    eye = p(
        "M-300 0Q-165-6-102-63Q-202 0-102 63Q-165 6-300 0ZM-24-65Q-187 0-24 65Q-110 51-122 0Q-110-51-24-65Z", gold
    )
    art = at(eye + at(eye, 0, 0, -1, 0, 1) + circle(0, 0, 42, N, gold, 11), 500, 119)
    art += rect(0, 217, 1000, 171, gold) + rect(0, 231, 1000, 142, D)
    art += "".join(
        rect(x * 1000 / 23, 231 + y * 142 / 3, 1000 / 23, 142 / 3, W)
        for y in range(3)
        for x in range(23)
        if (x + y) % 2 == 0
    )
    art += "".join(star(x, 485, 53, gold) for x in range(110, 899, 156))
    save(
        63,
        D,
        art,
        "Surrey Police checked band and six stars. The eye is an approximation of the illustrated Semiahmoo design.",
        h=585,
    )


def tourism():
    word = native(9, (44, 44, 912, 407)).replace("#004b8d", W)
    save(
        70,
        "#112b55",
        word,
        "BC150 anniversary mark reversed against an estimated blue field. Letter colours, scale and location are inferred from a folded, backlit flag.",
        h=500,
        parts=[9],
    )
    letter = line("M-48-146A78 78 0 1 0 48-146", "#fff000", 11)
    save(
        71,
        "#000473",
        at(repeat(letter, 3), 500, 263) + at(repeat(at(fir(V), 0, -54, 0.48), 5) + flower(), 500, 263, 0.41),
        "Three gold C forms and dogwood rebuilt from the reported centennial design.",
        h=500,
    )
    green = "#07545c"
    gold = "#e7aa66"
    scene = circle(0, 0, 132, "#a3dfea", gold, 4)
    scene += clip(
        "sky",
        circle(0, 0, 130, K),
        at(repeat(p("M0 0L-12-245H24Z", gold), 9) + circle(0, 0, 13, gold), -16, -56)
        + p("M-145 36L-106 10L-64 25L-31 6L-12 10L27-6L82 20L106 14L135 29V43H-145Z", green)
        + rect(-150, 45, 300, 100, "#a3dfea")
        + waves(-137, 90, 274, 2, 19, 5, 5, W, 7),
    )
    scene += p("M-28 86L76 60L35 91L-15 97ZM43-51L-2 74L76 51Q84 0 43-51Z", green, gold, 2) + line(
        "M40-44L-6 78M43-46L80-43", gold, 3
    )
    art = (
        circle(0, 0, 179, green, gold, 5)
        + scene
        + text("HARRISON HOT SPRINGS • BRITISH COLUMBIA", 0, -141, 734, 23, gold, SANS, 141, 1.4)
    )
    art += p(
        "M-199 124H-79V152Q0 163 79 152V124H199L194 157L199 187H92V201Q0 239-92 201V187H-199L-194 157Z",
        green,
        gold,
        4,
    )
    art += (
        text("1949", -143, 168, 81, 24, gold)
        + text("2009", 143, 168, 81, 24, gold)
        + text("60", -29, 200, 61, 37, gold)
        + text("YEARS", 32, 189, 58, 15, gold)
    )
    save(
        72,
        W,
        at(art, 500, 228, 0.99),
        "Anniversary seal, sailboat and dated scroll. Reconstructed outlines and approximate type.",
        h=500,
    )
    design = pin_artwork("spirit")
    symbol = design[1]
    assert len(symbol.findall(".//{*}ellipse")) == 4
    art = fit(xml(symbol), (66, 16, 68, 73), (110, 146, 195, 195))
    for old, new in [
        ("#c72030", "#d40708"),
        ("#188336", "#029b08"),
        ("#ecac18", "#f9cb00"),
        ("#174490", "#0801df"),
    ]:
        art = art.replace(old, new)
    words = "".join(xml(design.find(f"./*[@data-part='{name}']")) for name in ("Spirit", "of", "BC"))
    for n in [73, 74]:
        lettering = fit(words.replace("#13255c", K), (27, 110, 147, 33), (332, 149 if n == 73 else 190, 570, 134))
        if n == 73:
            lettering += line("M334 301H895", K, 4) + text(
                "COMMUNITY COMMITTEES", 614, 342, 566, 23, K, BOLD, tracking=9
            )
        save(
            n,
            W,
            art + lettering,
            "The people symbol and lettering use the Spirit of BC pin artwork, rearranged horizontally and recoloured for the flag."
            + (" Includes the committee subtitle." if n == 73 else ""),
            h=500,
            parts=["spirit"],
        )
    travel()


def travel():
    # Letter widths, slant and the three folded stripes are independent of the
    # placement on the photographed white field.
    letters = {
        "T": (48, p("M0 0H48V13H32V54H16V13H0Z")),
        "R": (
            51,
            p("M0 0H33Q51 0 51 14Q51 26 41 28Q48 30 48 40V54H32V42Q32 35 25 35H16V54H0Z")
            + p("M16 12H28Q35 12 35 18Q35 24 28 24H16Z", W),
        ),
        "A": (56, p("M0 54L18 0H38L56 54H39L36 45H18L16 54Z") + p("M21 33L27 14L33 33Z", W)),
        "V": (54, p("M0 0H17L27 38L37 0H54L38 54H16Z")),
        "E": (47, p("M0 0H47V12H16V20H43V32H16V42H47V54H0Z")),
        "L": (43, p("M0 0H16V41H43V54H0Z")),
        "I": (16, rect(0, 0, 16, 54, K)),
        "N": (53, p("M0 0H17L38 30V0H53V54H36L15 24V54H0Z")),
        "F": (46, p("M0 0H46V12H16V22H42V34H16V54H0Z")),
        "O": (56, ellipse(28, 27, 28, 28, K) + ellipse(28, 27, 11, 16, W)),
        "C": (56, ellipse(28, 27, 28, 28, K) + ellipse(28, 27, 11, 16, W) + rect(28, 20, 29, 12, W)),
    }

    def word(label, x, y, w):
        result = ""
        advance = 0
        for char in label:
            width, art = letters[char]
            result += at(art, advance, 0)
            advance += width + 2
        return group(result, f"translate({x} {y}) skewX(-14) scale({w/(advance-2)} 1)")

    art = word("TRAVEL", 70, 19, 284) + word("INFOCENTRE", 45, 180, 489)
    # A white sun opens into the negative space of the waving provincial flag.
    art += p(
        "M372 72L377 44Q416 42 434 54Q404 57 372 72ZM378 39Q379 27 391 29Q441 32 445 58Q425 38 378 39ZM400 19Q430 1 450 10Q456 13 449 34L468 28L464 54L458 62L454 54L449 71Q444 26 400 19Z"
    )
    art += p(
        "M473 51L478 23L502 8L496 45L491 33L479 51ZM507 45L513 4Q516-4 529 2Q533 6 528 18Q525 34 554 15L516 51L519 40Z"
    )
    art += p("M522 63L572 9L586 5L532 63ZM546 60L588 17L584 48Q561 52 546 60Z")
    for i in range(3):
        art += at(p("M0 84H370Q445 46 443 73L441 87Q439 70 365 110H0Z"), 0, i * 28.5)
        art += at(p("M441 102C440 132 521 53 518 86L516 101C508 83 435 151 439 119Z"), -i * 2.7, i * 22)
        art += at(p("M522 81Q562 62 582 58L579 79Q553 84 518 102Z"), -i * 3, i * 24)
    save(
        75,
        W,
        at(art, 64, 74, 1.48),
        "Hand-built letterforms and three folded bands from the journal mark. White field, colours, margins and proportions estimated from the Mr. PG photograph.",
        h=500,
    )


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    cities()
    districts()
    villages()
    municipalities()
    civic()
    universities()
    sheriff()
    police()
    tourism()
    assert sorted(records) == sorted(IDS.values())
    (DATA / "rebuilt.json").write_text(json.dumps(records, ensure_ascii=False, indent=2, sort_keys=True) + "\n")
    print(f"Built {len(records)} flag reconstructions.")


if __name__ == "__main__":
    main()
