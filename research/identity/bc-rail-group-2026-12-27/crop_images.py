"""Cut the marks BC Rail's own papers hold only as bitmaps, and set its red and blue on its own paths.

    python3 …/crop_images.py PDF_DIR SERVICE_PLAN.pdf

PDF_DIR holds the Legislative Library files as <bitstream uuid>.pdf; the service plan is
https://www.bcbudget.gov.bc.ca/2003/sp/crowncorps/bcrail.pdf. Each crop keeps the bitmap's own
pixels: the page is drawn at the resolution the bitmap is placed at. Run after extract.py. The
red-and-blue SVG is the 2001 report's vector with B and C in the red, and the other letters and the
rule in the blue, that the 2003 request for proposals prints. Needs PyMuPDF and Pillow.
"""
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image

OUT = Path(__file__).resolve().parents[3] / 'public/identity-collected/bc-railway-company'
library = Path(sys.argv[1])
RED, BLUE = '#e23231', '#353c91'


def image(document, xref):
    pixels = pymupdf.Pixmap(pymupdf.csRGB, pymupdf.Pixmap(document, xref))
    return Image.frombytes('RGB', (pixels.width, pixels.height), pixels.samples)


# 2003–2005 service plan, page 1: a 640 × 480, 16-colour drawing of a locomotive over the wordmark.
plan = pymupdf.open(sys.argv[2])
image(plan, plan[0].get_images(full=True)[0][0]).crop((16, 292, 628, 425)).save(OUT / 'bc-rail-2003-service-plan-red-blue.png', optimize=True)

# 2003 request for proposals, page 2: the wordmark alone, 136 × 28.
proposals = pymupdf.open(library / '378d86cd-2717-4648-9a31-4ede899413f5.pdf')
mark = image(proposals, proposals[1].get_images(full=True)[0][0])
colours = {'#%02x%02x%02x' % mark.getpixel((x, y)) for x in range(mark.width) for y in range(mark.height)}
assert {RED, BLUE} <= colours, colours
mark.save(OUT / 'bc-rail-2003-request-for-proposals.png', optimize=True)

# January 2003 news release printed from bcrail.com, page 2: placed at 72 pixels to the inch.
release = pymupdf.open(library / 'ce00513a-8d3e-4975-8598-531b3cd691fe.pdf')
box = pymupdf.Rect(release[1].get_image_info()[0]['bbox'])
pixels = release[1].get_pixmap(dpi=72, clip=box)
Image.frombytes('RGB', (pixels.width, pixels.height), pixels.samples).save(OUT / 'bcr-group-2003-news-release.png', optimize=True)

# 30 May 1984 offering memorandum, page 2: a 300-dpi colour scan.
memorandum = pymupdf.open(library / 'a06e448c-87f3-4811-8910-5e2f7cbe6d86.pdf')
pixels = memorandum[1].get_pixmap(dpi=300, clip=pymupdf.Rect(172, 201, 370, 263))
Image.frombytes('RGB', (pixels.width, pixels.height), pixels.samples).save(OUT / 'bcr-dogwood-1984-offering-memorandum.png', optimize=True)

# The 2001 report draws five paths: RAI with the rule to its right, L, B, C, and the rule to the left.
source = (OUT / 'bc-rail-2001-blue.svg').read_text()
parts = re.split(r'fill="#2f4a9a"', source)
assert len(parts) == 6
inks = [BLUE, BLUE, RED, RED, BLUE]
(OUT / 'bc-rail-2003-red-blue.svg').write_text(''.join(part + (f'fill="{ink}"' if ink else '') for part, ink in zip(parts, inks + [None])))
