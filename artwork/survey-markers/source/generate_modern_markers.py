#!/usr/bin/env python3
"""Rebuild explicitly labelled, path-only BC survey-marker reconstructions.

Requires Python >=3.10 and fontTools. Fonts are Liberation Sans Regular/Bold
(SIL OFL 1.1); use --font-dir for a local copy. No original photograph is
embedded or algorithmically traced. The crowns are manually constructed
from observed specimen features. Letterforms are deliberate approximations.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

import fontTools
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.misc.transform import Transform
from fontTools.ttLib import TTFont


HERE = Path(__file__).resolve().parent
SVG_NS = "http://www.w3.org/2000/svg"
BUILD_DATE = "2026-12-06"


def num(v):
    return f"{v:.3f}".rstrip("0").rstrip(".") or "0"


def attrs(**values):
    return " ".join(f"{key.replace('_','-')}={quoteattr(str(value))}"
                    for key, value in values.items() if value is not None)


def path(d, **kw):
    return f"<path {attrs(d=d, **kw)}/>"


def circle(cx, cy, r, **kw):
    return path(f"M{num(cx-r)} {num(cy)}a{num(r)} {num(r)} 0 1 0 {num(r*2)} 0"
                f"a{num(r)} {num(r)} 0 1 0 {num(-r*2)} 0Z", **kw)


def group(identifier, label, content, **kw):
    return f"<g {attrs(id=identifier, data_part=label, **kw)}>{content}</g>"


class OutlinedFont:
    def __init__(self, source):
        self.source = Path(source)
        self.font = TTFont(self.source)
        self.glyphs = self.font.getGlyphSet()
        self.cmap = self.font.getBestCmap()
        self.upem = self.font["head"].unitsPerEm

    def advance(self, ch):
        return self.font["hmtx"].metrics[self.cmap[ord(ch)]][0]

    def glyph(self, ch, transform):
        pen = SVGPathPen(self.glyphs, ntos=num)
        self.glyphs[self.cmap[ord(ch)]].draw(TransformPen(pen, transform))
        d = pen.getCommands()
        return path(d) if d else ""

    def text(self, text, cx, baseline, size, width=None, tracking=0, rotation=0):
        sy = size / self.upem
        unscaled = sum(self.advance(c) for c in text)
        natural = unscaled * sy + max(0, len(text)-1) * tracking
        sx = sy if width is None else (width-max(0,len(text)-1)*tracking)/unscaled
        width = natural if width is None else width
        cursor = -width / 2
        result = []
        for ch in text:
            t = (Transform().translate(cx, baseline).rotate(math.radians(rotation))
                 .translate(cursor, 0).scale(sx, -sy))
            result.append(self.glyph(ch, t))
            cursor += self.advance(ch) * sx + tracking
        return "".join(result)

    def arc(self, text, centre_angle, spread, radius, size, lower=False):
        # Word width is fit to the specified angular interval. The glyphs retain
        # their individually outlined shapes and stand normal to the circle.
        word_width = math.radians(spread) * radius
        sy = size / self.upem
        tracking = size * .11
        raw_width = sum(self.advance(c) for c in text)
        sx = (word_width - (len(text)-1)*tracking) / raw_width
        cursor = -word_width / 2
        result = []
        direction = -1 if lower else 1
        for ch in text:
            advance = self.advance(ch) * sx
            midpoint = cursor + advance / 2
            angle = centre_angle + direction * math.degrees(midpoint / radius)
            theta = math.radians(angle)
            x, y = 500 + radius * math.cos(theta), 500 + radius * math.sin(theta)
            tangent = angle - 90 if lower else angle + 90
            t = (Transform().translate(x, y).rotate(math.radians(tangent))
                 .scale(sx, -sy).translate(-self.advance(ch)/2, 0))
            result.append(self.glyph(ch, t))
            cursor += advance + tracking
        return "".join(result)

    def metadata(self):
        return {
            "family": self.font["name"].getDebugName(1),
            "style": self.font["name"].getDebugName(2),
            "version": self.font["name"].getDebugName(5),
            "file": self.source.name,
            "sha256": hashlib.sha256(self.source.read_bytes()).hexdigest(),
            "license": "SIL Open Font License 1.1",
            "source": "https://github.com/liberationfonts/liberation-fonts",
            "use": "Outlined, condensed and spaced approximation; not a font identification."
        }


# The three crown designs below are separate manual drawings. They are not
# substitutions from a generic heraldry library. Dimensions are analytical,
# approximate proportions of photographs, not official manufacturing drawings.
def crown_loop():
    """Loop/window crown on the modern legal cap. Local viewBox 0 0 240 180."""
    outline = (
        "M16 54Q23 45 35 44Q48 30 62 34Q75 23 91 27L109 23"
        "L119 8L135 22Q151 21 163 29Q179 26 191 37Q207 33 217 45"
        "Q229 45 228 57Q226 64 218 66L205 116Q214 121 214 131"
        "L214 157Q121 176 29 157L28 132Q28 123 39 118L24 68"
        "Q12 66 16 54Z"
        # Open windows and narrow end openings.
        "M35 66L45 61L58 109L48 111Z"
        "M61 58Q70 51 82 50L91 94Q91 105 81 109Q71 111 67 103Z"
        "M103 48Q116 43 129 47L130 96Q127 110 114 108Q104 108 103 97Z"
        "M149 49Q163 50 174 57L166 101Q163 111 151 110Q141 108 141 99Z"
        "M193 61L205 66L192 112L181 108Z"
        # Horizontal channel separating body and the two studded bands.
        "M43 121Q119 134 199 120L198 126Q120 140 43 127Z"
    )
    # Carefully spaced inset studs. The metal remains visible through these
    # negative spaces, in monochrome as well as in the material interpretation.
    holes = []
    for i in range(7):
        x = 38 + i*24
        y = 136 + (3 if 1 <= i <= 5 else 0)
        holes.append(f"M{x} {y}h17v9h-17Z")
    for i in range(6):
        x = 50 + i*24
        y = 151 + (2 if 1 <= i <= 4 else 0)
        holes.append(f"M{x} {y}h13v6h-13Z")
    beads = []
    for x,y,r in [(24,55,4),(43,45,4),(64,36,4),(88,30,4),
                  (116,29,5),(143,29,4),(168,34,4),(193,42,4),(217,53,4)]:
        beads.append(f"M{x-r} {y}a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 {-2*r} 0Z")
    return path(outline+"".join(holes+beads), fill_rule="evenodd")


def crown_round_control():
    """Angular, plain-band crown from the 2001 / 92H0888 control specimen."""
    outer=("M17 50L28 45L34 58L44 51L46 34L57 30L65 46L74 39"
           "L81 23L93 24L99 39L111 28L120 10L134 22L144 37"
           "L154 40L161 24L174 26L180 44L190 47L199 33L212 38"
           "L213 54L225 47L230 60L211 121L214 137L210 157L29 157"
           "L25 137L28 120Z")
    # Thin empty channels preserve the observed distinct band and body.
    openings=("M39 63L51 64L64 105L81 111L93 106L103 72L113 96"
              "L122 104L132 96L142 70L152 105L163 112L179 108"
              "L192 64L208 63L194 120H50Z"
              "M39 136H200V146H39Z"
              # Three upright leaf-like spaces between the uprights.
              "M61 68Q64 58 74 54L84 65L83 86L74 98L65 86Z"
              "M108 62L120 43L134 62L128 83L120 92L112 82Z"
              "M161 65L172 55L183 66L178 88L170 99L160 85Z")
    return path(outer+openings, fill_rule="evenodd")


def crown_linear():
    """Simplified linear crown visible on the manufacturer's square tablet."""
    return path("M120 12V35M12 60Q64 58 120 34Q176 58 228 60"
                "L189 135H51ZM51 83L71 133M40 92L64 84"
                "M120 77V133M104 94H136"
                "M190 83L169 133M177 84L202 92",
                fill="none", stroke="currentColor", stroke_width=7,
                stroke_linecap="round", stroke_linejoin="round")


CROWNS = {
    "modern-legal-loop": crown_loop,
    "round-control-angular": crown_round_control,
    "square-control-linear": crown_linear,
}


def placed_crown(kind, x=382, y=40, width=236, height=177):
    return f'<g transform="translate({num(x)} {num(y)}) scale({num(width/240)} {num(height/180)})">{CROWNS[kind]()}</g>'


def round_legend(font, control=False):
    if control:
        return (font.arc("BRITISH",-149,62,390,105)+
                font.arc("COLUMBIA",-31,67,390,105)+
                font.arc("CONTROL",131,66,459,105,True)+
                font.arc("SURVEY",47,60,459,105,True))
    return (font.arc("BRITISH",-149,55,395,86)+
            font.arc("COLUMBIA",-42,62,395,86)+
            font.arc("LEGAL",141,49,450,87,True)+
            font.arc("SURVEY",29,55,450,87,True))


SOURCES = {
    "user-modern": {
        "title":"User-supplied photograph of modern legal cap, marked 2000 / SRW / 586",
        "localReference":"486150976_10233260182959826_6737217627393475211_n.jpg",
        "referenceOnly": True,
        "dateMeaning":"2000 is the visible specimen date, not a design-adoption date."
    },
    "harrington": {
        "title":"Harrington Industries, survey products; circular legal caps and square control tablet",
        "url":"https://harringtonindustries.com/survey.php",
        "imageUrl":"https://harringtonindustries.com/images/brasscaps2.jpg",
        "referenceOnly": True,
        "dateMeaning":"Undated manufacturer illustration, consulted 2026-12-06."
    },
    "control-2001": {
        "title":"Round British Columbia Control Survey specimen, 92H0888 / 2001",
        "url":"https://commons.wikimedia.org/wiki/File:British_Columbia_Control_Survey_marker.jpg",
        "imageUrl":"https://live.staticflickr.com/6177/6179647348_4048b8f73b_o.jpg",
        "credit":"waferboard",
        "photoDate":"2011-09-01",
        "license":"CC BY 2.0",
        "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
        "localReference":"control-commons.jpg",
        "referenceOnly":True,
        "dateMeaning":"92H0888 is the identifier and 2001 is a separate visible stamp. An installation date is not assigned without the station record."
    },
    "blue-river": {
        "title":"Blue River legal cap photograph, marked 2016 / BLK B / 3279 / 878",
        "url":"https://www.waymarking.com/waymarks/wm12K6A_British_Columbia_Legal_Survey_Marker_878_Blue_River_BC",
        "imageUrl":"https://s3.amazonaws.com/gs-waymarking-images/004d8e51-e483-4a80-830d-4241c110a932_d.jpg",
        "credit":"ScroogieII",
        "postedDate":"2020-06-08",
        "localReference":"blueriver2016.jpg",
        "referenceOnly":True,
        "dateMeaning":"2016 is the visible specimen date, not a design-adoption date."
    }
}


VARIANTS = [
    {"id":"legal-2000-srw", "file":"bc-legal-survey-modern-2000-srw-reconstruction",
     "title":"Modern BC legal survey cap — 2000 / SRW / 586",
     "family":"modern-circular-legal", "shape":"round-open", "crown":"modern-legal-loop",
     "sources":["user-modern"], "body":"#AD8B74", "ink":"#292725", "stamp":"#665246",
     "collar":"#955E45", "year":"2000", "limitations":[
         "The number is transcribed as 586 from the rotated supplied photograph; confirm against the survey plan before assigning a surveyor.",
         "Crown contours, letterforms, ray lengths and cap dimensions are reconstructed from a perspective photograph.",
         "The material palette is an interpretation of the photograph, not a specified official colour.",
         "The mounting shank is unseen. This face reconstruction does not establish the physical post type."
     ]},
    {"id":"legal-modern-solid", "file":"bc-legal-survey-modern-solid-reconstruction",
     "title":"Modern BC legal survey cap — solid-face master",
     "family":"modern-circular-legal", "shape":"round-solid", "crown":"modern-legal-loop",
     "sources":["harrington","user-modern"], "body":"#D8B47A", "ink":"#63503B", "stamp":"#63503B",
     "year":"20", "limitations":[
         "Clean master reconstructed from the manufacturer's low-resolution product image; the prefix 20 is visible, and no complete year is invented.",
         "The larger user photograph supplies the approximate modern loop-crown treatment; exact correspondence of the manufacturer's crown die remains unverified.",
         "The obscured lower part of the manufacturer's solid cap is inferred from its circular face family."
     ]},
    {"id":"control-round-2001", "file":"bc-control-survey-round-2001-92h0888-reconstruction",
     "title":"Round BC control survey cap — 92H0888 / separate 2001 stamp",
     "family":"circular-provincial-control", "shape":"round-solid", "crown":"round-control-angular",
     "sources":["control-2001"], "body":"#AA8A68", "ink":"#292623", "stamp":"#352B24",
     "year":"2001", "limitations":[
         "The angular crown is drawn separately from the modern legal-cap crown; its small internal contours remain approximate.",
         "92H0888 is the observed station identifier and 2001 is a separate stamp. The normal identifier pattern would indicate 1992, but its relationship to 2001 is unresolved; no installation date is assigned without the station record.",
         "The circle and lettering are normalized from the angled photograph; small die and hand-stamp irregularities are not exact."
     ]},
    {"id":"control-square", "file":"bc-control-survey-square-reconstruction",
     "title":"Rounded-square BC control survey tablet — blank master",
     "family":"rounded-square-provincial-control", "shape":"square", "crown":"square-control-linear",
     "sources":["harrington"], "body":"#DDB97D", "ink":"#5D4931", "stamp":"#5D4931",
     "year":None, "limitations":[
         "The rounded-square profile and simplified linear crown are reconstructed from a small manufacturer photograph.",
         "No year or station identifier is added to this blank master.",
         "Corner radius, crown strokes and lettering proportions are approximate, not factory dimensions."
     ]},
    {"id":"legal-2016-blue-river", "file":"bc-legal-survey-modern-2016-blue-river-reconstruction",
     "title":"Modern BC legal survey cap — Blue River, 2016",
     "family":"modern-circular-legal", "shape":"round-open", "crown":"modern-legal-loop",
     "sources":["blue-river"], "body":"#D5C5A3", "ink":"#64685C", "stamp":"#655644",
     "collar":"#AB611C", "year":"2016", "limitations":[
         "Visible stamps 1, BLK B, 3279, R and 878 are retained; their legal significance is not inferred beyond the source.",
         "Ray geometry and the faint hand-stamp contours are approximations of the photograph.",
         "2016 records this specimen's stamp, not the adoption of the shared face design."
     ]}
]


def render_variant(v, fonts, mono=False, identity=False):
    slug = v["id"] + ("-monochrome" if mono else "") + ("-identity" if identity else "")
    body = "#FFFFFF" if mono else v["body"]
    ink = "#000000" if mono else v["ink"]
    stamp = "#000000" if mono else v["stamp"]
    out, parts = [], []

    def add(part, label, content, box, fill=ink, **kw):
        identifier = f"{slug}-{part}"
        content = content.replace("currentColor", fill)
        out.append(group(identifier, part, content, fill=fill, color=fill, **kw))
        parts.append({"id":part, "svgId":identifier,"label":label,"bounds":box})

    if not identity:
        if v["shape"] == "square":
            d="M210 65H790Q935 65 935 210V790Q935 935 790 935H210Q65 935 65 790V210Q65 65 210 65Z"
            add("body","Tablet body",path(d,stroke="#000000" if mono else "#A68153",stroke_width=3),[65,65,870,870],body)
        else:
            add("body","Circular cap body",circle(500,500,488,stroke="#000000" if mono else "#806044",stroke_width=3),[10,10,980,980],body)

    if v["shape"] == "square":
        add("crown","Linear crown",placed_crown(v["crown"],320,145,360,270),[330,150,340,220])
        labels=fonts["bold"].text("BC CONTROL",500,774,110,width=735,tracking=6)
        labels+=fonts["bold"].text("SURVEY",500,875,122,width=483,tracking=11)
        add("outer-name","BC CONTROL SURVEY lettering",labels,[126,695,748,184])
        if not identity:
            add("center","Survey point",circle(500,530,7),[489,519,22,22],stamp)
    else:
        control=v["family"]=="circular-provincial-control"
        facefont=fonts["regular"] if control else fonts["bold"]
        add("outer-name","Provincial and survey lettering",round_legend(facefont,control),[32,40,936,925])
        add("crown","Angular control crown" if control else "Loop crown",
            placed_crown(v["crown"],348,42,230,173) if control else placed_crown(v["crown"],348,42,220,165),
            [358,48,214 if control else 204,161 if control else 154])
        if v["family"]=="modern-circular-legal":
            # Small factory separator dots are visible in the supplied modern
            # cap. They are kept separate from specimen stamps.
            dots=circle(73,522,3.5)+circle(927,500,3.5)
            add("separators","Legend separator dots",dots,[66,493,868,36])
        if not identity:
            if v["shape"]=="round-open":
                collar="#FFFFFF" if mono else v["collar"]
                ring=(circle(500,500,113,stroke=ink if mono else "#764A32",stroke_width=3)+
                      circle(500,500,48,fill="#000000" if mono else "#281B16"))
                add("center","Open centre and collar",ring,[385,385,230,230],collar)
            elif control:
                add("center","Punched survey point",circle(500,500,20),[480,480,40,40],ink)

    if not identity and v["year"]:
        yr=v["year"]
        width=240 if len(yr)==4 else 122
        x=500 if len(yr)==4 else 440
        if len(yr)==4:
            date_content = group(f"{slug}-date-prefix", "date-prefix",
                fonts["bold"].text(yr[:2],440,295,116,width=116,tracking=3),fill=ink)
            date_content += group(f"{slug}-date-suffix", "date-suffix",
                fonts["regular"].text(yr[2:],562,295,116,width=116,tracking=3),fill=stamp)
        else:
            date_content = fonts["bold"].text(yr,x,295,116,width=width,tracking=3)
        add("date","Year prefix 20" if yr=="20" else f"Date stamp: {yr}",
            date_content,
            [x-width/2-3,211,width+6,87],stamp)

    if not identity and v["id"]=="legal-2000-srw":
        ray=path("M425 587L291 755M598 555L810 687M299 732L337 680M313 737L349 688",
                 fill="none",stroke=stamp,stroke_width=3.5,stroke_linecap="round")
        add("boundary-lines","Boundary-direction marks",ray,[284,548,535,215],stamp)
        add("stamp-srw","SRW stamp",fonts["regular"].text("SRW",550,752,121,width=222,tracking=18),[434,665,232,93],stamp)
        add("stamp-commission","586 stamp",fonts["regular"].text("586",545,889,137,width=252,tracking=6),[413,790,264,103],stamp)
    elif not identity and v["id"]=="control-round-2001":
        add("stamp-identifier","Station identifier: 92H0888",fonts["regular"].text("92H0888",500,625,133,width=520,tracking=5),[235,528,530,102],stamp)
    elif not identity and v["id"]=="legal-2016-blue-river":
        ray=path("M152 500H387M613 500H831M500 387V248",fill="none",stroke=stamp,stroke_width=3)
        add("boundary-lines","Boundary-direction marks",ray,[148,246,690,260],stamp)
        add("stamp-one","1 stamp",fonts["regular"].text("1",304,434,91,width=41),[280,366,48,72],stamp)
        add("stamp-block","BLK B stamp",fonts["regular"].text("BLK B",696,394,79,width=254,tracking=12),[566,335,260,64],stamp)
        add("stamp-parcel","3279 stamp",fonts["regular"].text("3279",745,482,93,width=242,tracking=6),[620,412,250,75],stamp)
        add("stamp-r","R stamp",fonts["regular"].text("R",535,776,81,width=53),[506,716,59,65],stamp)
        add("stamp-commission","878 stamp",fonts["regular"].text("878",504,923,110,width=222,tracking=14),[388,842,232,84],stamp)

    meta={"title":v["title"],"status":"reconstruction","artifactType":"survey-marker-face",
          "designFamily":v["family"],"specimenDate":v.get("year") if v.get("year")!="20" and v["id"]!="control-round-2001" else None,
          "observedYearStamp":v.get("year") if v.get("year")!="20" else None,
          "installationDate":None,
          "yearPrefix":"20" if v.get("year")=="20" else None,"adoptionDate":None,
          "created":BUILD_DATE,"colourway":"monochrome" if mono else "interpreted material",
          "method":"Manual geometric reconstruction with outlined font approximations; no embedded raster and no automatic image trace.",
          "sources":[SOURCES[k] for k in v["sources"]],"limitations":v["limitations"],
          "fonts":[fonts[k].metadata() for k in ["regular","bold"]]}
    if identity:
        meta["title"] += " — reusable identity-only master"
        meta["specimenDate"]=None
        meta["method"] += " This derivative omits the body, mounting centre, date and specimen stamps."
    title=meta["title"] + (" — monochrome" if mono and not identity else "")
    svg=(f'<svg xmlns="{SVG_NS}" viewBox="0 0 1000 1000" width="1000" height="1000" '
         f'role="img" aria-labelledby="{slug}-title {slug}-description">\n'
         f'<title id="{slug}-title">{escape(title)}</title>\n'
         f'<desc id="{slug}-description">Historical artwork reconstruction, not an original source vector. '
         'Fonts and material colours are approximations. Dates describe a specimen and do not assert design adoption.</desc>\n'
         f'<metadata id="{slug}-provenance">{escape(json.dumps(meta,ensure_ascii=False,sort_keys=True))}</metadata>\n'
         +"\n".join(out)+"\n</svg>\n")
    return svg, parts, meta


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--font-dir",type=Path,default=HERE/"source-fonts")
    parser.add_argument("--output",type=Path,default=HERE/"svg")
    parser.add_argument("--manifest",type=Path)
    args=parser.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    fonts={"regular":OutlinedFont(args.font_dir/"LiberationSans-Regular.ttf"),
           "bold":OutlinedFont(args.font_dir/"LiberationSans-Bold.ttf")}
    manifest={"status":"reconstructions","created":BUILD_DATE,"viewBox":[0,0,1000,1000],
              "boundsFormat":"[x, y, width, height] in SVG viewBox units; deliberately padded selection bounds",
              "dependencies":{"python":">=3.10","fontTools":fontTools.__version__},
              "fonts":[fonts[k].metadata() for k in ["regular","bold"]],"artworks":[]}
    for v in VARIANTS:
        entry={"id":v["id"],"title":v["title"],"designFamily":v["family"],"viewBox":[0,0,1000,1000],
               "crownVariant":v["crown"],"variants":{},"limitations":v["limitations"],
               "sources":[SOURCES[k] for k in v["sources"]]}
        for mono in [False,True]:
            svg,parts,meta=render_variant(v,fonts,mono)
            filename=v["file"]+("-monochrome" if mono else "")+".svg"
            (args.output/filename).write_text(svg,encoding="utf-8")
            entry["variants"]["monochrome" if mono else "material"]={"file":filename,"parts":parts}
        manifest["artworks"].append(entry)

    for ident in ["legal-modern-solid","control-round-2001","control-square"]:
        v=next(v for v in VARIANTS if v["id"]==ident)
        svg,parts,meta=render_variant(v,fonts,True,True)
        filename=f"bc-survey-{v['family']}-identity-reconstruction.svg"
        (args.output/filename).write_text(svg,encoding="utf-8")
        manifest["artworks"].append({"id":ident+"-identity","title":meta["title"],"designFamily":v["family"],
                                     "viewBox":[0,0,1000,1000],"file":filename,"parts":parts,"derivative":True})
    for kind,fn in CROWNS.items():
        filename=f"bc-survey-{kind}-crown-reconstruction.svg"
        desc="Manually reconstructed crown from a photographed British Columbia survey marker; contours approximate, not a verified original vector."
        source_keys = {"modern-legal-loop":["user-modern","blue-river"],
                       "round-control-angular":["control-2001"],
                       "square-control-linear":["harrington"]}[kind]
        crown_metadata = {"status":"reconstruction", "created":BUILD_DATE,
                          "method":"Manual geometric reconstruction; no automatic image trace or embedded raster.",
                          "sources":[SOURCES[k] for k in source_keys],
                          "limitations":[desc],"adoptionDate":None}
        svg=(f'<svg xmlns="{SVG_NS}" viewBox="0 0 240 180" width="240" height="180" role="img">'
             f'<title>{escape(kind.replace("-"," "))} crown reconstruction</title><desc>{desc}</desc>'
             f'<metadata>{escape(json.dumps(crown_metadata,ensure_ascii=False,sort_keys=True))}</metadata>'
             f'<g id="{kind}-crown" fill="#000000" color="#000000">{fn()}</g></svg>\n')
        (args.output/filename).write_text(svg,encoding="utf-8")
        manifest["artworks"].append({"id":kind+"-crown","file":filename,"viewBox":[0,0,240,180],
                                     "parts":[{"id":"crown","svgId":kind+"-crown","label":"Reconstructed crown","bounds":[10,5,222,170]}],
                                     "derivative":True,"limitations":[desc],
                                     "sources":[SOURCES[k] for k in source_keys]})
    (args.manifest or args.output/"manifest.json").write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    print(f"Built {len(list(args.output.glob('*.svg')))} SVGs in {args.output}")


if __name__=="__main__":
    main()
