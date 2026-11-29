#!/usr/bin/env python3
"""Rebuild the four supplied Conservation Officer card studies.

Text is set from held open fonts; arms reuse existing PofBC paths; handwriting
uses the authored cubic curves below. No bitmap contour tracing is performed.
The supplied reference coordinate system is immutable across review passes.
Requires Python 3, fontTools and Pillow. --proof additionally needs Inkscape,
NumPy and SciPy. All input fonts and scans are held in the repository.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import io
import json
import re
import shutil
import subprocess
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from html import escape

from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/identification"
RESEARCH = ROOT / "research/identification/conservation-officer-cards"
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)
INK = "#252a21"
MUSEUM_STROKE_GAIN = 0.9  # native 230×205 artwork units, applied to nonzero strokes only

FONT_SPECS = {
    "sans": ("PofBC Card Sans", "src/fonts/stand-in/texgyreheros-regular.ttf"),
    "bold": ("PofBC Card Sans Bold", "src/fonts/stand-in/texgyreheros-bold.ttf"),
    "italic": ("PofBC Card Sans Italic", "brandkit/shared/fonts/texgyreheros-italic.otf"),
    "bolditalic": ("PofBC Card Sans Bold Italic", "brandkit/shared/fonts/texgyreheros-bolditalic.otf"),
    "serif": ("PofBC Card Serif", "artwork/posters/super-natural-spring/source/fonts/texgyretermes-regular.otf"),
    "serifbold": ("PofBC Card Serif Bold", "artwork/signs/super-natural-bordered/texgyretermes-bold.otf"),
    "serifitalic": ("PofBC Card Serif Italic", "artwork/posters/super-natural-spring/source/fonts/texgyretermes-italic.otf"),
    "mono": ("PofBC Card Typewriter", "public/identification/fonts/upstream/CourierPrime-Regular.ttf"),
    "monobold": ("PofBC Card Typewriter Bold", "public/identification/fonts/upstream/CourierPrime-Bold.ttf"),
    "blackletter": ("PofBC Card Blackletter", "public/identification/fonts/upstream/UnifrakturCook-Bold.ttf"),
    "blackletterstudy": ("PofBC Card Blackletter Study", "src/documentArms/fonts/unifrakturmaguntia/UnifrakturMaguntia-Book.ttf"),
}
FONTS = {}


def n(value):
    return str(round(float(value), 4)).rstrip("0").rstrip(".") if value else "0"


def digest(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def prepare_fonts(write=True):
    target = OUT / "fonts"
    target.mkdir(parents=True, exist_ok=True)
    manifest = []
    for key, (family, source) in FONT_SPECS.items():
        source_path = ROOT / source
        dest = target / f"{key}{source_path.suffix}"
        if write:
            shutil.copy2(source_path, dest)
        data = source_path.read_bytes()
        font = TTFont(io.BytesIO(data))
        FONTS[key] = {"font": font, "glyphs": font.getGlyphSet(), "cmap": font.getBestCmap(),
                      "family": family, "bytes": data, "ext": source_path.suffix[1:]}
        manifest.append({"family": family, "path": f"identification/fonts/{dest.name}",
                         "source": source, "sha256": hashlib.sha256(data).hexdigest()})
    if write:
        shutil.copy2(ROOT / "src/fonts/stand-in/GUST-FONT-LICENSE.txt", target / "GUST-FONT-LICENSE.txt")
        shutil.copy2(target / "upstream/UnifrakturCook-OFL.txt", target / "UnifrakturCook-OFL.txt")
        shutil.copy2(target / "upstream/CourierPrime-OFL.txt", target / "CourierPrime-OFL.txt")
        shutil.copy2(ROOT / "src/documentArms/fonts/unifrakturmaguntia/OFL.txt", target / "UnifrakturMaguntia-OFL.txt")
        (target / "NOTICE.md").write_text(
            "# Identification study fonts\n\nUnmodified open fonts copied from the existing PofBC holdings. "
            "CSS aliases distinguish regular, bold and italic faces during portable template import. "
            "These are reconstruction choices, not identifications of the historical types. "
            "TeX Gyre uses the GUST Font License; UnifrakturCook and Courier Prime use the SIL Open Font License. "
            "Additional unmodified source files were retrieved from google/fonts (see upstream/provenance.json).\n"
        )
    return manifest


def run_geometry(text, key):
    entry = FONTS[key]
    glyphset = entry["glyphs"]
    pen = SVGPathPen(glyphset)
    bounds = BoundsPen(glyphset)
    cursor = 0
    for character in text:
        glyph_name = entry["cmap"].get(ord(character))
        if glyph_name is None:
            raise ValueError(f"Missing glyph {character!r} in {key}")
        transform = (1, 0, 0, 1, cursor, 0)
        glyphset[glyph_name].draw(TransformPen(pen, transform))
        glyphset[glyph_name].draw(TransformPen(bounds, transform))
        cursor += entry["font"]["hmtx"].metrics[glyph_name][0]
    return pen.getCommands(), bounds.bounds, cursor, entry["font"]["head"].unitsPerEm


def line(id, text, key, box, field=None, label=None):
    return {"id": id, "text": text, "font": key, "box": box, "field": field, "label": label}


# Positions are ink boxes in the supplied scan, not assumed physical measurements.
CARDS = [
    {"id": "leighton", "title": "Fish and Game Branch · identification card", "holder": "R.K. Leighton", "number": "34",
     "issuer": "Department of Recreation and Conservation", "file": "page-4-selection-2.png",
     "size": (675, 491), "insert": (26, 27, 608, 425), "radius": 48, "paper": "#f3e7b6",
     "description": "The supplied R.K. Leighton card: a wide engraved coat of arms, blackletter heading, Game Act wording and two ink signatures inside a clear rounded pouch.",
     "arms": ("museum", (287, 49, 88, 75)),
     "lines": [
        line("issuer-1", "Province of British Columbia", "bold", (66,61,162,12)),
        line("issuer-2", "Department of Recreation", "bold", (74,77,145,12)),
        line("issuer-3", "and Conservation", "bold", (97,93,97,11)),
        line("number-label", "No.", "bold", (461,81,28,13)),
        line("number", "34.", "monobold", (519,71,42,22), "number", "Card number"),
        line("title", "Identification Card", "blackletterstudy", (201,133,253,25)),
        line("certification", "THIS IS TO CERTIFY that, by virtue of the Game Act,", "bold", (97,179,497,15)),
        line("name", "LEIGHTON, R.K.", "monobold", (198,221,230,23), "name", "Name as printed"),
        line("is-a", "is a", "bold", (563,232,29,13)),
        line("role", "CONSERVATION OFFICER", "bold", (215,257,221,13), "role", "Appointment"),
        line("body-1", "whose signature appears below, is employed by the Fish and", "bold", (66,289,527,15)),
        line("body-2", "Game Branch, and is ex officio a constable of the Provincial", "bold", (66,305,529,15)),
        line("body-3", "police force within the meaning of the Police and Prisons", "bold", (66,321,526,15)),
        line("body-4", "Regulation Act.", "bold", (66,337,132,15)),
        line("director-caption", "Director, Fish and Game Branch.", "bold", (313,406,263,15)),
     ],
     "rules": [(66,244,594,244),(491,93,594,93),(65,400,309,400),(316,400,597,400)],
     "regions": {"issuer": (63,58,170,50), "title": (195,129,265,35), "certification": (93,176,506,21),
                 "name": (195,216,239,29), "role": (211,254,233,22), "body-1": (62,285,538,20),
                 "body-2": (62,303,538,18), "body-3": (62,319,538,18), "body-4": (62,335,140,20),
                 "arms": (283,45,95,82), "director-caption": (310,403,271,23)},
     "occlusions": [(495,403,93,20)],
    },
    {"id":"sinclair", "title":"Fish and Wildlife Branch · portrait card", "holder":"R.W. Sinclair", "number":"108",
     "issuer":"Department of Recreation and Conservation", "file":"page-7-selection-3.png",
     "size":(416,264), "insert":(0,0,416,264), "radius":0, "paper":"#f6efcd",
     "description":"The supplied R.W. Sinclair card adds a mounted portrait and Wildlife Act wording while retaining a blackletter identification heading.",
     "arms":("museum",(333,21,61,54)), "photo":(20,19,113,131),
     "lines":[
        line("issuer-1","PROVINCE OF BRITISH COLUMBIA","serif",(144,19,175,9)),
        line("issuer-2","DEPARTMENT OF RECREATION","serif",(146,30,169,9)),
        line("issuer-3","AND CONSERVATION","serif",(175,41,111,9)),
        line("title","Identification Card","blackletterstudy",(140,56,180,19)),
        line("certification","THIS IS TO CERTIFY that, by virtue of the","serifbold",(150,77,244,11)),
        line("act","Wildlife Act,","serifitalic",(137,101,77,11)),
        line("name","R.W.Sinclair","mono",(228,97,128,13),"name","Name as printed"),
        line("is-a","is a","serif",(373,102,21,9)),
        line("role","CONSERVATION OFFICER","serifbold",(165,116,204,11),"role","Appointment"),
        line("number-label","No.","serif",(20,169,20,10)),
        line("number","108","monobold",(60,157,31,16),"number","Card number"),
        line("body-1","employed by the Fish and Wildlife Branch","serif",(138,157,256,12)),
        line("body-2","and is ex officio a constable of the Provin-","serif",(138,169,257,11)),
        line("body-3","cial police force.","serif",(138,181,99,11)),
        line("employee-caption","(Signature of employee.)","serif",(39,234,137,11)),
        line("director-caption-1","Director, Fish and","serifitalic",(281,234,111,11)),
        line("director-caption-2","Wildlife Branch.","serifitalic",(298,246,94,11)),
     ],
     "rules":[(20,178,125,178),(137,153,395,153),(21,231,202,231),(217,231,395,231)],
     "regions":{"issuer":(140,16,181,37),"title":(138,53,184,24),"role":(162,114,212,18),"body":(135,154,263,40),"arms":(331,18,66,61)},
    },
    {"id":"lenfesty", "title":"Ministry of Recreation and Conservation · overprinted portrait card", "holder":"J.N. Lenfesty", "number":"1317",
     "issuer":"Ministry of Recreation and Conservation", "file":"page-11-selection-5.png",
     "size":(589,379), "insert":(18,14,556,351), "radius":26, "paper":"#d6d8bf",
     "description":"The supplied J.N. Lenfesty card has an arms-and-government-caption overprint crossing the portrait boundary. A separate film layer is offered as an explicitly unconfirmed construction hypothesis.",
     "arms":("museum",(219,49,92,68)), "photo":(19,14,245,242), "film":True,
     "lines":[
        line("issuer-1","PROVINCE OF","serif",(336,16,103,12)),
        line("issuer-2","BRITISH COLUMBIA","serif",(314,30,148,12)),
        line("issuer-3","MINISTRY OF RECREATION","serif",(270,51,237,15)),
        line("issuer-4","AND CONSERVATION","serif",(308,71,192,15)),
        line("name","J.N. Lenfesty","mono",(290,108,155,17),"name","Name as printed"),
        line("body-1","is employed by the","serif",(322,143,146,16)),
        line("body-2","Fish and Wildlife Branch.","serif",(298,161,212,16)),
        line("role","Conservation Officer.","mono",(302,201,237,17),"role","Appointment"),
        line("signature-caption","(Signature)","serifitalic",(430,269,80,15)),
        line("number","1317","monobold",(93,308,73,29),"number","Card number"),
     ],
     "rules":[(272,129,528,129),(273,219,538,219),(269,263,528,263)],
     "regions":{"issuer":(270,14,242,73),"name":(287,104,161,24),"employment":(294,138,221,41),"role":(297,197,247,24)},
     "occlusions": [(270,48,42,43),(287,104,25,20)],
    },
    {"id":"fowkes", "title":"Ministry of Environment · enclosed-mark card", "holder":"W.H. Fowkes", "number":"39",
     "issuer":"Ministry of Environment", "file":"page-12-selection-6(1).png",
     "size":(607,342), "insert":(0,0,607,342), "radius":0, "paper":"#f6f5e9",
     "description":"The supplied W.H. Fowkes card uses the Province’s enclosed mark with bold sans-serif wording, a portrait and two signature areas.",
     "arms":("enclosed",(287,26,73,73)), "photo":(20,16,175,197),
     "lines":[
        line("issuer-1","Province of","bold",(392,28,109,17)),
        line("issuer-2","British Columbia","bold",(392,48,149,17)),
        line("issuer-3","Ministry of","sans",(392,77,103,17)),
        line("issuer-4","Environment","sans",(392,97,121,17)),
        line("certification","THIS IS TO CERTIFY THAT,","bold",(267,141,253,17)),
        line("name","W.H. Fowkes","mono",(270,157,157,18),"name","Name as printed"),
        line("appointed","is appointed","bolditalic",(458,168,113,16)),
        line("role","a CONSERVATION OFFICER","bolditalic",(266,192,267,17),"role","Appointment"),
        line("act","by authority of the Wildlife Act.","bolditalic",(269,217,296,17)),
        line("number","39","monobold",(145,228,29,32),"number","Card number"),
        line("employee-caption","SIGNATURE OF EMPLOYEE","bold",(68,304,211,14)),
        line("minister-caption","MINISTER OF ENVIRONMENT","bold",(312,304,231,14)),
     ],
     "rules":[(270,181,447,181),(69,300,280,300),(314,300,548,300)],
     "frame":(22,18,567,313),
     "regions":{"issuer":(388,24,160,94),"certification":(264,138,262,24),"name":(266,155,183,27),"role":(263,189,276,24),"act":(265,213,306,25),"arms":(282,22,82,82)},
     "occlusions": [(440,225,125,13)],
    },
]

# Word ink bounds measured from the reference's intensity projections and
# visually checked. Only positions/sizes are measured: letter shapes continue
# to come from legitimate font geometry, never extracted bitmap contours.
REFERENCE_WORD_BOXES = {
 'issuer-1': [['Province',67,61,45,12],['of',118,62,10,10],['British',135,61,34,11],['Columbia',176,61,51,11]],
 'issuer-2': [['Department',75,77,63,12],['of',144,77,11,11],['Recreation',161,77,57,11]],
 'issuer-3': [['and',98,93,19,10],['Conservation',124,93,70,11]],
 'certification': [['THIS',97,179,39,12],['IS',150,179,13,12],['TO',175,179,23,12],['CERTIFY',210,179,72,13],['that,',295,180,38,14],['by',345,180,18,14],['virtue',376,180,47,12],['of',436,180,15,12],['the',464,180,25,12],['Game',501,180,44,12],['Act,',558,180,32,13]],
 'body-1': [['whose',67,289,48,12],['signature',126,289,75,14],['appears',211,292,62,11],['below,',284,289,50,14],['is',346,289,11,12],['employed',367,289,77,14],['by',456,289,18,15],['the',484,289,26,12],['Fish',521,289,30,12],['and',562,289,28,12]],
 'body-2': [['Game',67,305,44,11],['Branch,',123,305,59,14],['and',193,305,28,12],['is',232,305,11,12],['ex',252,308,18,9],['officio',280,305,53,12],['a',343,308,8,9],['constable',361,305,76,12],['of',448,305,16,12],['the',474,305,25,12],['Provincial',511,305,79,12]],
 'body-3': [['police',67,321,46,13],['force',126,321,41,12],['within',180,321,49,12],['the',242,321,26,12],['meaning',281,321,69,14],['of',363,321,16,12],['the',392,321,25,12],['Police',432,321,47,12],['and',492,321,28,12],['Prisons',535,321,55,12]],
 'body-4': [['Regulation',67,337,85,14],['Act.',160,337,32,11]],
}


# Authored centre-line curves interpreted from the supplied strokes, not extracted contours.
# They are deliberately separately switchable and excluded from fidelity scores.
SIGNATURES = {
 "leighton": [
  ("employee-signature", "#246b82", 2.25, [
   "M45 367 C51 368 51 387 55 406 M56 381 C55 370 68 366 77 372 C88 378 75 390 65 392 M64 392 C72 391 70 399 74 404",
   "M87 399 L88 402 M96 371 C99 381 98 395 101 404 M97 389 L126 370 M106 384 L127 405 M133 402 L135 404",
   "M140 364 C144 361 149 395 151 411 L157 398 C160 393 160 403 164 405 C169 404 172 397 174 397 C176 405 177 410 183 403 L190 398 L190 404 L198 399 L200 404 C210 399 212 400 222 401",
   "M205 372 L206 373 M224 402 C231 402 233 396 237 401 C240 405 231 432 229 433 C231 419 235 407 239 400 M236 365 C242 371 242 386 245 400 C249 405 247 390 250 394 C253 403 278 397 307 400",
  ]),
  ("director-signature", "#2b6b82", 2.1, [
   "M351 378 C374 360 399 348 438 341 M353 379 L373 360 M350 391 C361 391 377 378 398 366 M367 393 L395 365 C401 360 403 357 411 356 C429 346 427 359 411 369 L398 380 M386 382 C395 378 395 391 401 400 M377 401 L390 379 M425 390 L430 393",
   "M432 394 C451 378 474 349 487 341 C506 332 497 350 481 359 L450 398 M450 398 C458 400 467 398 476 394",
   "M486 383 C480 391 476 398 480 400 C486 403 492 396 498 386 M494 387 C487 397 491 401 498 398 L515 385 M511 390 C518 378 526 369 532 367 C523 374 518 385 514 395 C513 401 522 399 535 392",
   "M512 376 L540 373 M528 394 C536 384 550 368 555 365 C549 379 538 385 534 393 C532 401 544 398 550 393 M553 394 C552 389 558 380 561 382 C565 389 554 393 558 398 C563 400 572 391 579 378",
   "M571 392 L588 369 C581 386 578 398 584 397 C593 393 601 374 609 353 M609 351 C612 354 614 354 619 355 M563 406 C549 410 531 414 502 419",
  ])
 ],
 "sinclair":[
  ("employee-signature","#405db1",1.55,[
   "M17 227 C47 224 95 203 97 193 C91 181 58 192 43 204 C35 211 31 220 34 229 M42 217 C55 215 65 222 68 227",
   "M70 226 L85 207 L80 226 L95 215 L96 224 L110 209 C106 224 117 219 125 213 M112 211 L116 209 M126 221 C142 214 150 203 151 196 C142 199 140 218 144 223 L156 216 L156 224 L168 218 L168 224 L184 218 L184 224 L199 220 M24 230 L202 229",
  ]),
  ("director-signature","#65565b",1.5,[
   "M248 246 C267 216 288 181 277 183 C261 186 253 216 263 223 C269 227 279 224 281 221 M268 209 L267 244 C269 256 279 230 287 217",
   "M284 225 L297 207 L294 229 L306 214 L306 229 L321 219 C328 216 323 228 326 229 L340 220 L339 228 L351 217 L350 228 L362 218 L365 226 L377 218",
   "M288 207 L386 202",
  ])
 ],
 "lenfesty":[
  ("employee-signature","#32574a",2.35,[
   "M248 248 C263 232 289 219 305 220 C304 230 285 234 267 237 M271 237 C289 230 288 247 277 257 M252 281 C265 266 287 247 305 226 M281 264 C299 248 310 237 310 233 C303 241 306 257 310 261 L326 248",
   "M306 256 C322 236 335 220 340 217 M316 253 L333 240 L328 255 L343 244 C337 256 341 261 349 255 C355 252 361 246 362 240 C352 249 354 260 364 254 L379 240 C373 253 374 260 383 255 L398 245 M397 245 C397 257 401 263 410 256 C417 251 429 232 429 227",
   "M395 238 C426 230 451 224 472 226 M420 251 C425 263 435 263 443 254 L460 240 M444 253 C455 247 466 239 469 232 C466 252 475 263 482 259 L499 248",
  ]),
  ("secondary-signature","#7d8979",0.85,[
   "M364 353 L370 319 C374 305 384 308 384 318 C384 333 372 335 370 330 M380 348 C390 325 397 302 414 303 C438 301 422 325 394 328 C407 326 413 338 417 351",
   "M391 353 L391 329 M425 340 L435 331 L436 344 L445 340 L450 344 L459 339 L466 345 L476 340 L479 346 L491 342 C496 334 497 341 497 350 L506 344 L514 348 L518 336",
   "M414 323 C445 306 491 315 511 328 C535 344 518 363 500 357",
  ])
 ],
 "fowkes":[
  ("employee-signature","#a3a18b",1.55,[
   "M29 306 C53 288 90 263 119 257 L89 289 L124 267 L125 291 C140 277 155 260 170 256 C186 254 166 272 151 279 M121 285 C159 282 201 278 222 271",
   "M172 290 C193 278 216 254 223 246 C232 237 235 245 225 255 L206 291 M218 282 C235 265 250 273 242 283 L253 275 L252 287 L265 278 L263 288 L278 282 C288 274 291 278 291 287",
  ]),
  ("minister-signature","#4f4f4b",2.4,[
   "M332 301 C346 275 352 251 357 241 C369 232 359 267 347 289 C343 298 354 296 366 287 L380 275 M365 296 C374 284 383 263 384 255 C388 264 381 282 377 295 L393 283 L393 295 L409 284 L405 298 L425 291",
   "M435 297 C447 268 471 232 486 226 M450 268 C466 248 498 230 507 228 M455 275 C458 287 466 296 471 298 L478 282 C489 276 491 285 486 293 L499 287 L505 294 L516 285 C521 276 528 284 523 292 L540 283 C556 279 571 280 584 277",
  ])
 ]
}


def blackletter_heading(spec):
    # The scan's broken-stroke lettering does not match either modern face as a
    # whole word. Fit individual open-font glyphs to measured ink boxes, with a
    # separately authored structural capital I. These are typography studies,
    # not bitmap contour conversions or an attribution of the original font.
    boxes=[('I',201,133,11,25),('d',216,134,13,24),('e',231,142,11,16),
           ('n',244,142,14,16),('t',260,138,9,20),('i',271,138,7,20),
           ('f',280,135,10,23),('i',291,138,8,20),('c',300,142,11,16),
           ('a',313,142,13,16),('t',328,138,9,20),('i',339,138,6,20),
           ('o',347,142,14,16),('n',363,143,14,15),('C',390,134,21,24),
           ('a',412,142,13,16),('r',427,142,12,16),('d',441,135,13,23)]
    x,y,w,h=spec['box']
    parts=[f'<g id="{spec["id"]}" aria-label="Identification Card" data-reconstruction="individually-fitted-open-font-glyphs-and-authored-capital-I" transform="translate({n(x)} {n(y)}) scale({n(w/253)} {n(h/25)})">']
    for index,(char,gx,gy,gw,gh) in enumerate(boxes):
        gx-=201;gy-=133
        if char=='I':
            parts.append('<g id="title-capital-I" transform="translate(0 0)"><path d="M0 0.7 L2.7 1.4 L5.1 0.4 L7.1 1.2 L11 0 L10.4 2 L8.6 2.8 L8.6 21.4 L10.8 22.7 L10.7 24 L7.4 23.6 L5.2 24.7 L2.9 24.2 L0 25 L0.4 23.3 L3.2 22.1 L3.2 4 L1.4 2.5 Z M4.5 3.4 L4.5 22.4 L5.6 22 L5.6 3.4 Z" fill-rule="evenodd"/><path d="M0.7 12.4 L3.6 10.4 L4.1 12 L4.1 14.5 L1 15.2 Z M9.6 4 L10.3 3.4 L10.3 20.2 L9.6 21 Z"/></g>')
        else:
            glyph=line(f'title-glyph-{index}',char,'blackletterstudy',(gx,gy,gw,gh))
            parts.append(text_markup(glyph,True))
    return ''.join(parts)+'</g>'


def text_markup(spec, outlined=False):
    if spec['id']=='title' and spec['text']=='Identification Card':
        return blackletter_heading(spec)
    path, bounds, advance, upem = run_geometry(spec["text"], spec["font"])
    left, bottom, right, top = bounds
    x, y, w, h = spec["box"]
    sx, sy = w / (right-left), h / (top-bottom)
    tx, ty = x-left*sx, y+top*sy
    entry = FONTS[spec["font"]]
    node_id='pofbc-field-'+spec['field'] if spec.get('field') else spec['id']
    common = f'id="{node_id}" aria-label="{escape(spec["text"], quote=True)}"'
    if outlined or not spec.get("field"):
        return f'<g {common} data-source-font="{escape(entry["family"])}"><path transform="matrix({n(sx)} 0 0 {n(-sy)} {n(tx)} {n(ty)})" d="{path}"/></g>'
    metadata = f'data-field-id="{spec["field"]}" data-field-type="text" data-field-source="{spec["field"]}" data-field-label="{escape(spec["label"] or spec["field"])}"'
    return f'<text {common} {metadata} x="{n(tx)}" y="{n(ty)}" font-family="{entry["family"]}" font-size="{n(upem*sy)}" font-weight="400" font-kerning="none" font-variant-ligatures="none" textLength="{n(advance*sx)}" lengthAdjust="spacingAndGlyphs" fill="{INK}">{escape(spec["text"])}</text>'


def font_style(keys):
    faces = []
    for key in sorted(keys):
        font = FONTS[key]
        data = base64.b64encode(font["bytes"]).decode()
        faces.append(f'@font-face{{font-family:"{font["family"]}";src:url(data:font/{font["ext"]};base64,{data});font-weight:400;font-style:normal;}}')
    return '<defs><style>' + ''.join(faces) + '</style></defs>' if faces else ''


def museum_arms(box, paper=None):
    source = ROOT / "artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg"
    svg = ET.fromstring(source.read_text())
    # The held SVG has a 230×205 viewport; its ink occupies approximately 207×176.
    # Keep one scale for both axes; never distort supporters to fit a card.
    ax, ay, aw, ah = 11, 14, 207, 176
    x, y, w, h = box
    scale = min(w/aw, h/ah)
    tx, ty = x+(w-aw*scale)/2-ax*scale, y+(h-ah*scale)/2-ay*scale
    children = []
    for child in svg:
        if child.tag.split('}')[-1] in ('title','desc','metadata'):
            continue
        raw = ET.tostring(child, encoding='unicode')
        # Preserve white knockout anatomy; replace the single brown engraving ink.
        raw = raw.replace('#6b4939', '#ffffff' if paper is None else INK)
        raw = raw.replace('#fffdf7', '#000000' if paper is None else paper)
        raw = re.sub(r'stroke-width="([.\d]+)"', lambda m: f'stroke-width="{n(float(m[1])+MUSEUM_STROKE_GAIN if float(m[1])>0 else 0)}"', raw)
        children.append(raw)
    inner=''.join(children)
    if paper is None:
        # True transparent holes for the hypothetical overprint on clear film.
        inner='<defs><mask id="arms-ink-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="230" height="205">'+inner+'</mask></defs>'+f'<rect width="230" height="205" fill="{INK}" mask="url(#arms-ink-mask)"/>'
    return f'<g id="coat-of-arms" data-source="{source.relative_to(ROOT)}" data-native-stroke-gain="{MUSEUM_STROKE_GAIN}" transform="translate({n(tx)} {n(ty)}) scale({n(scale)})">'+inner+'</g>'


def enclosed_arms(box):
    # The generated module is simple trusted repository data; obtain it through Node.
    raw = subprocess.check_output(['node','--input-type=module','-e',
        "import {PROVINCIAL_MARK} from './src/assets/markup.js'; process.stdout.write(JSON.stringify(PROVINCIAL_MARK))"],cwd=ROOT,text=True)
    mark = json.loads(raw)
    x,y,w,h = box
    scale = min(w/mark['viewBox']['width'],h/mark['viewBox']['height'])
    return f'<g id="coat-of-arms" data-source="src/assets/markup.js" transform="translate({n(x)} {n(y)}) scale({n(scale)})" fill="{INK}">{mark["inner"]}</g>'


def signatures(card):
    groups = []
    for id, color, width, paths in SIGNATURES[card['id']]:
        groups.append(f'<g id="{id}" data-reconstruction="authored-handwriting-approximation" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round">'+''.join(f'<path d="{p}"/>' for p in paths)+'</g>')
    return '<g id="signatures">'+''.join(groups)+'</g>'


def photo_markup(card):
    if not card.get('photo'):
        return ''
    x,y,w,h = card['photo']
    photo = OUT/card['id']/'portrait.png'
    raw = base64.b64encode(photo.read_bytes()).decode()
    image = f'<image id="photo" data-field-id="photo" data-field-type="image" data-field-source="photo" data-field-label="Portrait" data-source="supplied-reference-crop" x="{x}" y="{y}" width="{w}" height="{h}" href="data:image/png;base64,{raw}" preserveAspectRatio="xMidYMid slice"/>'
    if card.get('film'):
        # The source overprint crosses a plain background area. A separately named
        # flat fill conceals its left half so the reconstructed film is not doubled.
        # No recovered or invented facial pixels are claimed.
        image += '<rect id="photo-background-reconstruction" data-reconstruction="unconfirmed-flat-background-under-overprint" x="219" y="48" width="45" height="91" fill="#928044"/>'
    return '<g id="portrait">'+image+'</g>'


def make_svg(card, outlined=False, blank=False, film=False):
    ix,iy,iw,ih = card['insert']
    widthmm = 90
    heightmm = 90*ih/iw
    title = card['title'] + (' · separate film-layer hypothesis' if film else ' · reconstruction study')
    metadata = {'id':card['id'],'status':'historical-layout-reconstruction','physicalSize':'assumed 90 mm width; not measured',
                'reference':f'identification/references/{card["id"]}.png','referenceInsert':dict(zip(('x','y','width','height'),card['insert'])),
                'fontIdentification':'modern open-font stand-ins; exact historical faces unverified',
                'handwriting':'manually authored approximations, not recovered signature masters',
                'filmLayer':'unconfirmed placement hypothesis' if card.get('film') else 'not evidenced as separately printed'}
    parts = [f'<svg xmlns="{NS}" width="90mm" height="{n(heightmm)}mm" viewBox="0 0 {iw} {ih}" data-card-id="{card["id"]}" data-reconstruction="historical-study">',
             f'<title>{escape(title)}</title>',
             '<desc>Reconstructed historical layout from the supplied scan, using existing PofBC vector arms. Fonts, fine engraving and handwriting are interpretations. This file is a study, not an authenticated original.</desc>',
             '<metadata>'+escape(json.dumps(metadata))+'</metadata>']
    if not outlined and not blank and not film:
        parts.append(font_style({s['font'] for s in card['lines'] if s.get('field')}))
    clip='' if film else ' clip-path="url(#card-insert-clip)"'
    if not film:
        parts.append(f'<defs><clipPath id="card-insert-clip"><rect x="{ix}" y="{iy}" width="{iw}" height="{ih}" rx="{card["radius"]}"/></clipPath></defs>')
    parts.append(f'<g id="source-coordinate-plane" transform="translate({-ix} {-iy})" fill="{INK}"{clip}>')
    if film:
        parts.append(museum_arms(card['arms'][1]))
        parts.append(text_markup(line('government-caption-1','THE GOVERNMENT OF','bold',(239,121,50,5)),True))
        parts.append(text_markup(line('government-caption-2','THE PROVINCE OF BRITISH COLUMBIA','bold',(220,129,88,5)),True))
    else:
        parts.append(f'<rect id="paper" x="{ix}" y="{iy}" width="{iw}" height="{ih}" rx="{card["radius"]}" fill="{card["paper"]}"/>')
        if card.get('frame'):
            x,y,w,h=card['frame']
            parts.append(f'<rect id="printed-border" x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="{INK}" stroke-width="1.1"/>')
        if not blank:
            parts.append(photo_markup(card))
        if not card.get('film'):
            parts.append(museum_arms(card['arms'][1],card['paper']) if card['arms'][0]=='museum' else enclosed_arms(card['arms'][1]))
        parts.append('<g id="printed-rules" stroke="#69694e" stroke-width="0.6" stroke-dasharray="1.5 1.6" fill="none">')
        parts.extend(f'<path d="M{x1} {y1} L{x2} {y2}"/>' for x1,y1,x2,y2 in card['rules'])
        parts.append('</g><g id="printed-text">')
        for spec in card['lines']:
            if blank and spec.get('field') in ('name','number'):
                continue
            if card['id']=='leighton' and spec['id'] in REFERENCE_WORD_BOXES:
                parts.append(f'<g id="{spec["id"]}" aria-label="{escape(spec["text"],quote=True)}" data-reconstruction="font-outlines-fitted-to-word-ink-bounds">')
                for i,(text,x,y,w,h) in enumerate(REFERENCE_WORD_BOXES[spec['id']]):
                    parts.append(text_markup(line(spec['id']+'-word-'+str(i),text,spec['font'],(x,y,w,h)),True))
                parts.append('</g>')
            else:
                parts.append(text_markup(spec, outlined=outlined))
        parts.append('</g>')
        if not blank:
            parts.append(signatures(card))
    parts.append('</g></svg>')
    return '\n'.join(parts)+'\n'


def emit_catalogue(font_manifest):
    cards=[]
    for card in CARDS:
        ix,iy,iw,ih=card['insert']
        holder=card['holder']
        notes = [
            'Physical size is an editable 90 mm-wide working assumption. The scan contains no ruler; width, thickness and corner radius are not measured historical specifications.',
            'Historical issue and adoption dates are not established by these supplied crops.',
            'Typography uses licensed fonts from the PofBC holdings, fitted to observed line bounds; the original typefaces have not been identified.',
            'Signatures are manually authored path approximations and remain separate from printed text. They are excluded from overlap scores.',
        ]
        if card['arms'][0]=='museum':
            notes.append('Arms reuse the existing reconstructed 1960 Museum engraving. The source card has a related but not proven identical engraving; this reuse is explicitly a substitute, with uniform scaling. Existing nonzero strokes receive a uniform 0.9-unit width increment in the source 230×205 frame to represent small printed line weight; path coordinates are unchanged.')
        else:
            notes.append('The enclosed mark reuses PofBC’s source-derived provincial vector. The small scan cannot establish every detail of its printing impression.')
        if card.get('photo'):
            notes.append('The portrait is a raster crop from the supplied reference; the complete filled card is mixed media. Blank and printed-layout artwork remains vector.')
        if card.get('film'):
            notes.extend([
                'Arms and a two-line government caption visibly cross the photograph seam. Printing on laminate, an overprint, a transparent decal and an underlying print cannot be distinguished from this frontal scan.',
                'The separate laminate.svg is a placement hypothesis. The paper insert omits this mark; enable the film layer to see the combined reconstruction.',
                'A named flat ochre patch over the portrait’s plain right background suppresses the source’s existing ink when modeling a separate film. It reconstructs no facial detail and is not recovered original photography.',
                'The lower signature is visible, but its clipped caption is not reconstructed. No unseen reverse side is invented.',
            ])
        fields=[{'key':s['field'],'label':s['label'],'kind':'text','value':s['text']} for s in card['lines'] if s.get('field')]
        if card.get('photo'):
            fields.append({'key':'photo','label':'Portrait','kind':'image','value':f'identification/{card["id"]}/portrait.png'})
        item={'id':card['id'],'title':card['title'],'holder':holder,'number':card['number'],'issuer':card['issuer'],
              'description':card['description'],'widthMm':90,'heightMm':round(90*ih/iw,6),'cornerRadiusMm':round(card['radius']*90/iw,6),
              'reference':{'path':f'identification/references/{card["id"]}.png','width':card['size'][0],'height':card['size'][1],
                           'insert':dict(zip(('x','y','width','height'),card['insert']))},
              'frontPath':f'identification/{card["id"]}/front.svg','outlinedPath':f'identification/{card["id"]}/outlined.svg',
              'packagePath':f'identification/{card["id"]}/original.template-printer.zip',
              'blankPath':f'identification/{card["id"]}/blank.svg','fields':fields,
              'armsSource':{'path':'artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg' if card['arms'][0]=='museum' else 'src/assets/markup.js',
                            'status':'existing reconstruction; exact card engraving unverified' if card['arms'][0]=='museum' else 'existing source-derived provincial mark'},
              'notes':notes,'evidence':{'referenceFilename':card['file'],'referenceSha256':digest(OUT/'references'/f'{card["id"]}.png'),
                                      'sizeStatus':'assumed-unmeasured','issueDate':None,'laminatePlacement':'hypothesis' if card.get('film') else 'unconfirmed',
                                      'construction':'authored vector layout, existing PofBC arms, font outlines, manually authored handwriting',
                                      'portrait': 'supplied raster crop' if card.get('photo') else 'none',
                                      'reverse':'not supplied; no reverse artwork created'},
              'fonts':[f for f in font_manifest if f['family'] in {FONTS[s['font']]['family'] for s in card['lines'] if s.get('field')}],
              'groups':{'portrait':'portrait','signatures':'signatures','arms':'coat-of-arms','rules':'printed-rules','text':'printed-text'}}
        item['laminateDefaults']={
            'marginMm':3.1 if card['id']=='leighton' else 2 if card['id']=='lenfesty' else 1.5,
            'insertRadiusMm':item['cornerRadiusMm'],'insertThicknessMm':0.3,
            'pouchRadiusMm':item['cornerRadiusMm']+2,'filmThicknessMm':0.125,
            'opacity':0.12,'gloss':0.84,'tint':'#f1f4ec',
        }
        if card.get('film'):
            item['laminatePath']=f'identification/{card["id"]}/laminate.svg'
        cards.append(item)
    dest=ROOT/'src/identification/catalogue.js'
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text('// Generated by scripts/build-identification.py. Evidence and assumptions travel with each card.\n'
                    +'export const IDENTIFICATION_FONTS = '+json.dumps(font_manifest,indent=2)+'\n\n'
                    +'export const IDENTIFICATION_CARDS = '+json.dumps(cards,indent=2)+'\n')
    (OUT/'catalogue.json').write_text(json.dumps({'fonts':font_manifest,'cards':cards},indent=2)+'\n')
    return cards


def emit_packages(cards):
    """Portable SVG-template packages for the exact pinned printer package API."""
    for card,item in zip(CARDS,cards):
        ix,iy,iw,ih=card['insert']
        fields=[]
        for spec in card['lines']:
            if not spec.get('field'):
                continue
            _,bounds,advance,upem=run_geometry(spec['text'],spec['font'])
            left,bottom,right,top=bounds
            x,y,w,h=spec['box'];sx=w/(right-left);sy=h/(top-bottom)
            tx,ty=x-left*sx,y+top*sy
            fields.append({'id':spec['field'],'label':spec['label'],'type':'text','sourceId':'pofbc-field-'+spec['field'],
                           'dataSource':spec['field'],'auto':True,'x':(tx-ix)/iw*100,'y':(ty-iy)/ih*100,
                           'width':w/iw*100,'height':h/ih*100,'fontSize':upem*sy,'fontFamily':FONTS[spec['font']]['family'],
                           'fontWeight':400,'color':INK,'align':'left'})
        if card.get('photo'):
            x,y,w,h=card['photo']
            fields.append({'id':'photo','label':'Portrait','type':'image','sourceId':'photo','dataSource':'photo','auto':True,
                           'x':(x-ix)/iw*100,'y':(y-iy)/ih*100,'width':w/iw*100,'height':h/ih*100})
        fonts=[{'name':f['family'],'file':'fonts/'+Path(f['path']).name,'fileName':Path(f['path']).name,
                'mimeType':'font/'+Path(f['path']).suffix[1:]} for f in item['fonts']]
        laminate={'version':1,**item['laminateDefaults']}
        if card.get('film'):
            laminate['frontArtworkFile']='laminate/front.svg'
        manifest={'format':'template-printer-package','version':1,'createdAt':'2026-11-29T00:00:00.000Z',
                  'name':card['title']+' · '+card['holder'],'sides':{'front':{'file':'front.svg','name':card['title'],'fields':fields,'mappings':[]}},
                  'fonts':fonts,'sampleData':{s['field']:s['text'] for s in card['lines'] if s.get('field')},
                  'laminate':laminate,'missingFonts':[]}
        if card.get('photo'):
            manifest['sampleData']['photo']='data:image/png;base64,'+base64.b64encode((OUT/card['id']/'portrait.png').read_bytes()).decode()
        files={'manifest.json':json.dumps(manifest,indent=2).encode(),'front.svg':(OUT/card['id']/'front.svg').read_bytes(),
               'NOTICE.md':('# '+card['title']+'\n\n'+'\n\n'.join(item['notes'])+'\n').encode()}
        for descriptor,font in zip(fonts,item['fonts']):
            files[descriptor['file']]=(ROOT/'public'/font['path']).read_bytes()
        for filename in ['GUST-FONT-LICENSE.txt','CourierPrime-OFL.txt','UnifrakturMaguntia-OFL.txt']:
            files['fonts/'+filename]=(OUT/'fonts'/filename).read_bytes()
        if card.get('film'):
            files['laminate/front.svg']=(OUT/card['id']/'laminate.svg').read_bytes()
        with zipfile.ZipFile(OUT/card['id']/'original.template-printer.zip','w',compression=zipfile.ZIP_DEFLATED) as archive:
            for name,data in sorted(files.items()):
                info=zipfile.ZipInfo(name,(2026,11,29,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o644<<16
                archive.writestr(info,data)


def make_proof(card):
    import numpy as np
    from scipy.ndimage import binary_dilation
    folder=OUT/card['id']
    ix,iy,iw,ih=card['insert']
    proof=RESEARCH/'review'/card['id']
    proof.mkdir(parents=True,exist_ok=True)
    svg=folder/'outlined.svg'
    output=proof/'reconstruction.png'
    subprocess.run(['inkscape',str(svg),f'--export-width={iw}',f'--export-height={ih}',f'--export-filename={output}'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    vector=Image.open(output).convert('RGBA')
    if card.get('film'):
        film=proof/'film.png'
        subprocess.run(['inkscape',str(folder/'laminate.svg'),f'--export-width={iw}',f'--export-height={ih}',f'--export-filename={film}'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        vector.alpha_composite(Image.open(film).convert('RGBA'))
        vector.save(output)
    ref=Image.open(OUT/'references'/f'{card["id"]}.png').convert('RGB').crop((ix,iy,ix+iw,iy+ih))
    ref.save(proof/'registered-reference.png')
    rgb=np.array(vector.convert('RGB'))
    source=np.array(ref)
    # Dark-print masks, fixed coordinates: no fit to the candidate ink, no local
    # warping, no paper texture, signatures or portraits in the selected ROIs.
    source_mask=(source.mean(axis=2)<126)
    vector_mask=(rgb.mean(axis=2)<126)
    mask=np.zeros((ih,iw),dtype=bool)
    scores={}
    for key,(x,y,w,h) in card['regions'].items():
        local=np.zeros((ih,iw),dtype=bool)
        local[max(0,y-iy):min(ih,y+h-iy),max(0,x-ix):min(iw,x+w-ix)]=True
        for ox,oy,ow,oh in card.get('occlusions',[]):
            local[max(0,oy-iy):min(ih,oy+oh-iy),max(0,ox-ix):min(iw,ox+ow-ix)]=False
        mask|=local
        a,b=source_mask&local,vector_mask&local
        strict=float((a&b).sum()/max(1,(a|b).sum()))
        precision=float((b&binary_dilation(a,iterations=1)).sum()/max(1,b.sum()))
        recall=float((a&binary_dilation(b,iterations=1)).sum()/max(1,a.sum()))
        scores[key]={'referenceInkPixels':int(a.sum()),'reconstructionInkPixels':int(b.sum()),'strictInkIoU':round(strict,5),
                     'onePixelPrecision':round(precision,5),'onePixelRecall':round(recall,5),
                     'onePixelF1':round(2*precision*recall/max(1e-9,precision+recall),5)}
    overlay=np.full((ih,iw,3),255,dtype=np.uint8)
    a,b=source_mask&mask,vector_mask&mask
    overlay[a]=[0,183,204]
    overlay[b]=[222,0,158]
    overlay[a&b]=[47,44,82]
    Image.fromarray(overlay).save(proof/'printed-ink-overlay.png')
    Image.blend(ref,vector.convert('RGB'),0.5).save(proof/'half-opacity-overlay.png')
    # Three-up image contains the immutable source crop, reconstruction and ink overlay.
    contact=Image.new('RGB',(iw*3,ih),(242,242,242))
    contact.paste(ref,(0,0));contact.paste(vector.convert('RGB'),(iw,0));contact.paste(Image.fromarray(overlay),(iw*2,0))
    contact.save(proof/'comparison.png')
    report={'card':card['id'],'registration':{'method':'fixed source insert crop; no candidate-dependent fit','insert':card['insert']},
            'mask':'only declared printed-word and arms rectangles; dark pixels below mean RGB 126; portraits and handwriting excluded',
            'metrics':'Strict binary ink intersection-over-union and symmetric 1-pixel-tolerant F1. Diagnostics, not overall authenticity or accuracy percentages.',
            'sourceSha256':digest(OUT/'references'/f'{card["id"]}.png'),'svgSha256':digest(svg),
            'regions':scores,'regionBoxesInOriginalReference':card['regions'],'excludedOcclusions':card.get('occlusions',[])}
    (proof/'metrics.json').write_text(json.dumps(report,indent=2)+'\n')
    return report


def emit_review_summary(reports):
    latest={report['card']:report for report in reports}
    comparisons=[]
    selections=[('01-initial',['issuer','title','certification','name','role']),
                ('02-knockouts-and-type',['arms','body-1','body-2','body-3','body-4'])]
    for previous,regions in selections:
        path=RESEARCH/'passes'/previous/'leighton/metrics.json'
        if not path.exists():
            continue
        before=json.loads(path.read_text())
        for region in regions:
            if region not in before['regions']:
                continue
            comparisons.append({'card':'leighton','region':region,'beforePass':previous,
                                'before':before['regions'][region],
                                'after':latest['leighton']['regions'][region]})
    summary={'registration':'All retained pass comparisons use the same reference insert crop and declared region bounds.',
             'interpretation':'Ink diagnostics measure selected visible print. They are not authenticity or overall accuracy percentages.',
             'comparisons':comparisons,
             'remainingLimits':['Exact historical typefaces and engraving variants are unverified.',
                                'Handwriting remains manually authored approximation and is excluded from scores.',
                                'Sinclair, Lenfesty and Fowkes typography remains more provisional than the refined Leighton print.',
                                'Lenfesty separate film placement and the covered flat photo-background patch are explicitly unconfirmed.']}
    (RESEARCH/'review-summary.json').write_text(json.dumps(summary,indent=2)+'\n')


def emit_arms_gain_review():
    global MUSEUM_STROKE_GAIN
    import numpy as np
    from scipy.ndimage import binary_dilation
    card=CARDS[0];ix,iy,iw,ih=card['insert']
    x,y,w,h=card['regions']['arms']
    ref=Image.open(OUT/'references/leighton.png').convert('RGB').crop((x,y,x+w,y+h))
    refmask=np.asarray(ref).mean(2)<126
    folder=RESEARCH/'review/ink-gain';folder.mkdir(parents=True,exist_ok=True)
    saved=MUSEUM_STROKE_GAIN;images=[ref.resize((w*4,h*4))];rows=[]
    try:
        for gain in (0,0.6,0.9,1.2):
            MUSEUM_STROKE_GAIN=gain
            svg=folder/f'gain-{gain}.svg';png=folder/f'gain-{gain}.png'
            svg.write_text(make_svg(card,outlined=True))
            subprocess.run(['inkscape',str(svg),f'--export-width={iw}',f'--export-height={ih}',f'--export-filename={png}'],
                           check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            crop=Image.open(png).convert('RGB').crop((x-ix,y-iy,x+w-ix,y+h-iy))
            pixels=np.asarray(crop).mean(2)<126
            precision=float((pixels&binary_dilation(refmask,iterations=1)).sum()/max(1,pixels.sum()))
            recall=float((refmask&binary_dilation(pixels,iterations=1)).sum()/max(1,refmask.sum()))
            rows.append({'nativeStrokeWidthIncrement':gain,'referenceInkPixels':int(refmask.sum()),'reconstructionInkPixels':int(pixels.sum()),
                         'strictInkIoU':round(float((pixels&refmask).sum()/max(1,(pixels|refmask).sum())),5),
                         'onePixelF1':round(2*precision*recall/max(1e-9,precision+recall),5)})
            images.append(crop.resize((w*4,h*4)))
    finally:
        MUSEUM_STROKE_GAIN=saved
    contact=Image.new('RGB',(w*4*len(images),h*4),'white')
    for i,image in enumerate(images):contact.paste(image,(i*w*4,0))
    contact.save(folder/'comparison.png')
    (folder/'metrics.json').write_text(json.dumps({'order':'Reference; gain 0; gain 0.6; gain 0.9; gain 1.2',
        'selected':saved,'reason':'0.9 balances legible small-scale engraving against fine-detail closure; 1.2 is not selected simply for its higher overlap.',
        'pathCoordinates':'unchanged from the held Museum engraving','sourceSha256':digest(OUT/'references/leighton.png'),
        'referenceRegion':[x,y,w,h],'measurements':rows},indent=2)+'\n')


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--source-dir',type=Path,help='One-time original uploads directory; later runs use held references.')
    parser.add_argument('--proof',action='store_true')
    parser.add_argument('--metadata-only',action='store_true',help='Update catalogue and portable-package metadata without rewriting artwork or proofs.')
    args=parser.parse_args()
    (OUT/'references').mkdir(parents=True,exist_ok=True)
    RESEARCH.mkdir(parents=True,exist_ok=True)
    if args.metadata_only and (args.proof or args.source_dir):
        parser.error('--metadata-only cannot be combined with --proof or --source-dir')
    fonts=prepare_fonts(write=not args.metadata_only)
    if args.metadata_only:
        cards=emit_catalogue(fonts)
        emit_packages(cards)
        print('Updated catalogue and portable-package metadata; artwork and proofs unchanged.')
        return
    for card in CARDS:
        target=OUT/'references'/f'{card["id"]}.png'
        if args.source_dir:
            shutil.copy2(args.source_dir/card['file'],target)
        if not target.exists():
            raise FileNotFoundError(f'Provide --source-dir once to retain {card["file"]}')
        folder=OUT/card['id'];folder.mkdir(parents=True,exist_ok=True)
        if card.get('photo'):
            x,y,w,h=card['photo']
            Image.open(target).crop((x,y,x+w,y+h)).save(folder/'portrait.png')
        for name,flags in [('front.svg',{}),('outlined.svg',{'outlined':True}),('blank.svg',{'outlined':True,'blank':True})]:
            (folder/name).write_text(make_svg(card,**flags))
        if card.get('film'):
            (folder/'laminate.svg').write_text(make_svg(card,outlined=True,film=True))
    cards=emit_catalogue(fonts)
    emit_packages(cards)
    if args.proof:
        reports=[make_proof(c) for c in CARDS]
        (RESEARCH/'review/metrics.json').write_text(json.dumps(reports,indent=2)+'\n')
        emit_review_summary(reports)
        emit_arms_gain_review()
    print('Rebuilt four card studies, fixed-coordinate references, open fonts and catalogue.')


if __name__=='__main__':
    main()
