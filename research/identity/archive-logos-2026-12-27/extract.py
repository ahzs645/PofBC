"""Take the logos two searches of the Legislative Library's archive found, from the reports themselves.

    python3 research/identity/archive-logos-2026-12-27/extract.py PDF_DIR [--review DIR]

PDF_DIR holds the library's files as <bitstream uuid>.pdf. VECTORS are cut from their pages with
scripts/pdf_vector_region.py: the PDF's own paths and fills, nothing traced or recoloured. Where a
page shades part of a logo, the PDF's own axial shading becomes the same SVG gradient. IMAGES are the
page's own bitmaps, whole or cropped at their own pixels, or a page region drawn as the PDF draws it.
--review writes each page region as MuPDF renders it, with two points or so round it, for compare.py. Needs PyMuPDF and Pillow.
"""
import hashlib
import io
import json
import math
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))
from pdf_vector_region import produce  # noqa: E402

# id: (folder, bitstream, library handle, page, region in PDF points, recipe extras)
VECTORS = {
    'fpsc-2004-tagline': ('forensic-psychiatric-services-commission', 'b166388c-f1d3-4673-a5e6-ca69cdb639ad', 270852, 2, [263.4, 359.1, 511.6, 409.3], {}),
    'fpsc-2003-tagline-pale-blue': ('forensic-psychiatric-services-commission', 'f210cd9d-f346-4be7-b9b0-6f0b2e0aca18', 270841, 2, [65.8, 31, 438.3, 99], {}),
    'fpsc-2005-tagline-white': ('forensic-psychiatric-services-commission', '5c8be404-2da5-4f7d-87b7-65e26ccd20c3', 270849, 2, [142.4, 113.4, 462.6, 178.2], {}),
    'fpsc-2002-name': ('forensic-psychiatric-services-commission', 'a7830771-3b78-401a-a144-d16e9b23cf2a', 270846, 2, [36.1, 723.8, 291.9, 756.2], {}),
    'vccep-2004-blue': ('vancouver-convention-centre-expansion-project', '04d6e6ec-ec94-4080-8682-0fbc33996066', 312232, 2, [46.1, 38.2, 166.2, 100.9], {'shadings': True}),
    'vccep-2005-grey': ('vancouver-convention-centre-expansion-project', 'b187216d-1ebf-463f-94b8-cae7485527e9', 312816, 2, [312.7, 647.5, 479.5, 734.6], {'shadings': True}),
    'rtp2000-1999-white': ('rapid-transit-project-2000', '9be0c1f5-8474-4fbb-84f4-9149e1f040e0', 285211, 2, [36.9, 732.1, 139.4, 757.8], {}),
    'wcb-1999-colour': ('workers-compensation-board', '47a5772a-0556-4767-a02a-4631cddd947f', 275402, 2, [634.5, 520.6, 746.3, 549.2], {}),
    'wcb-1997-white': ('workers-compensation-board', 'cd8069e6-0ea8-48d5-af7e-b4e755050c65', 275380, 2, [38.1, 686.9, 172.6, 721.3], {}),
    'wcb-2001-stacked-black': ('workers-compensation-board', '8cd38b44-f7b2-4689-a1ba-26582b855824', 284902, 2, [459.5, 679.2, 554.8, 739.4], {}),
    'wcb-1998-stacked-white': ('workers-compensation-board', '1828dbaf-7e27-4c2f-84d7-2490e5edb96c', 275387, 2, [182.3, 686.5, 273.9, 743.1], {}),
    'icbc-1999-square-sans': ('icbc', 'b21f6004-e150-4406-9708-e5bba0a033d9', 275213, 51, [261.6, 255, 314.8, 307.7], {}),
    'bclc-2008-sun-colour': ('bclc', '776f7ebf-74a7-4dcb-a26a-304a5091f7ae', 274866, 2, [72, 72, 295.2, 113.3], {}),
    'bct-2000-flag-black': ('bc-transit', '79149708-abe9-4765-85cd-98566639e6fa', 272794, 2, [398.8, 751.5, 500, 772.3], {}),
    'rbcm-2003-one-line': ('royal-bc-museum', '24bc198e-69dc-4a26-b395-1ca4cf9f9188', 275184, 6, [47.3, 528.2, 298.6, 581.8], {}),
    'rbcm-2003-square': ('royal-bc-museum', '24bc198e-69dc-4a26-b395-1ca4cf9f9188', 275184, 2, [42.6, 39.2, 133.3, 130], {}),
    'preparedbc-2024-blue': ('preparedbc', 'c9eb6c67-4e8b-4c85-a692-1a73bc95cc68', 261571, 29, [57.1, 13.9, 210.2, 58.7], {}),
    'preparedbc-2024-green': ('preparedbc', 'c9eb6c67-4e8b-4c85-a692-1a73bc95cc68', 261571, 2, [37, 30.5, 183.5, 73.3], {}),
    'c2t2-2002-navy': ('c2t2', 'e8831008-2dfe-49d1-b208-881adab538ae', 289613, 28, [444.6, 469.1, 561.6, 518.9], {}),
    'hctf-2022-horizontal': ('habitat-conservation-trust-foundation', '9129e76f-a134-4892-b150-9bbab1e1d589', 255137, 2, [15.7, 592.9, 220.6, 653.4], {}),
    'hctf-2023-stacked-white': ('habitat-conservation-trust-foundation', 'eacabe54-0d76-42c7-9ce5-9536aeeee960', 255186, 2, [31.4, 9.4, 103.3, 71.5], {}),
    'pcc-2012-blue': ('provincial-capital-commission', 'cba201b2-a761-4848-a535-7778ebe34df3', 275199, 3, [220.5, 71.6, 562.5, 152.4], {}),
    'pcc-2011-dome-colour': ('provincial-capital-commission', '084c9ab3-2e4f-47f2-ad3d-3b6f064f39c7', 322741, 2, [502.5, 93, 592.5, 168], {}),
    'bcpc-2000-signature-black': ('bc-pension-corporation', '08ed5da3-41af-4bd1-a6c3-755d6588b722', 284484, 6, [42, 75.9, 210.4, 157.7], {}),
}

# id: (folder, bitstream, library handle, page, how). how: {'image': xref} is the page's own bitmap;
# with 'region' it is cropped there at its own pixels; {'region', 'dpi'} is the page as drawn.
IMAGES = {
    'rtp2000-2001-black': ('rapid-transit-project-2000', 'ad14412a-f422-4975-90b9-e75a64b45788', 283371, 3, {'image': 10}),
    'millennium-line-2005-rtp2000': ('millennium-line', '56af8f27-56a4-436a-9573-b09ddc27622b', 283366, 2, {'region': [339, 50, 474, 98], 'dpi': 600}),
    'shishalh-government-district-2024': ('shishalh-nation-government-district', '7d2bbaf6-4b1e-45f1-8297-b50a48596d51', 232994, 16, {'region': [200, 32, 418, 116], 'dpi': 400}),
    'shishalh-government-district-2024-emblem': ('shishalh-nation-government-district', '7d2bbaf6-4b1e-45f1-8297-b50a48596d51', 232994, 16, {'image': 3117}),
    'four-corners-2001': ('bc-community-financial-services-corporation', '0a9b6a3b-611b-4d70-8926-09ca2593457b', 273070, 2, {'image': 24, 'region': [262, 58, 328, 128]}),
    'lsc-1978-red': ('legal-services-commission', '4905f408-5356-4dcc-87d9-e25ae46951f5', 209583, 2, {'image': 192, 'region': [440, 30, 578, 96]}),
    'lsc-1977-black': ('legal-services-commission', '13bd1e80-bd4e-4d73-8f64-d0e1bff20fa6', 209594, 2, {'image': 227, 'region': [432, 26, 570, 91], 'turn': 90}),
    'mcc-2000-seal': ('motor-carrier-commission', 'f40598a3-aa7a-4f33-968d-4fbc47704516', 209494, 2, {'region': [230, 112, 398, 246], 'dpi': 600, 'grey': True}),
    'mcc-1994-seal': ('motor-carrier-commission', '5f2e6236-d030-4839-82bc-e1e0ebee9171', 209560, 2, {'image': 554, 'region': [218, 106, 390, 242]}),
    'mcc-2001-cover-signature': ('motor-carrier-commission', '70222852-66f1-46c8-9c78-a34ddc8ce541', 291456, 2, {'image': 213}),
    'bc-pork-2019': ('bc-hog-marketing-commission', '38486954-bc07-4a98-a5cb-8b4cdb3bd656', 234997, 2, {'image': 834}),
    'wcb-1968-hands': ('workers-compensation-board', 'ccd303c9-7a09-4229-a8c7-9db0dff10ba7', 275375, 52, {'image': 486}),
    'wcb-1969-calendar': ('workers-compensation-board', 'd7da6782-f125-471a-bdd9-6fba76fd670d', 280576, 81, {'image': 410, 'region': [470, 296, 546, 372]}),
}


def with_gradients(data, document, page, region):
    """Replace MuPDF's bitmap of each axial shading with the shading itself, as an SVG gradient.

    The page paints each as `… cm BX /ShN sh`: a unit square mapped by the matrix, coloured along its
    x axis (Coords 0 0 1 0) and extended at both ends. Colours are the shading's own, read at 33
    points from MuPDF's drawing of it. The clip path each is painted through is kept.
    """
    content = page.read_contents().decode('latin1')
    painted = [([float(v) for v in m[1].split()[-6:]], m[2]) for m in re.finditer(r'((?:[-\d.]+\s+){6})cm\s*BX\s*/(Sh\d+) sh', content)]
    height, (x0, y0, x1, y1) = page.rect.height, region
    painted = [(m, name) for m, name in painted if x0 <= m[4] <= x1 and y0 <= height - m[5] <= y1]
    text = data.decode()
    bitmaps = list(re.finditer(r'<image\b[^>]*?/>', text, re.S))
    if len(painted) != len(bitmaps):
        raise SystemExit(f'{len(painted)} shadings, {len(bitmaps)} bitmaps')
    colours, gradients = {}, []
    for (matrix, name), bitmap in zip(painted, bitmaps):
        if name not in colours:
            copy = pymupdf.open(stream=document.tobytes(), filetype='pdf')
            sheet = copy[page.number]
            copy.update_stream(sheet.get_contents()[0], b'q 330 0 0 20 100 400 cm BX /' + name.encode() + b' sh EX Q')
            for extra in sheet.get_contents()[1:]:
                copy.update_stream(extra, b' ')
            strip = sheet.get_pixmap(clip=pymupdf.Rect(100, height - 415, 430, height - 405))
            colours[name] = ['#%02x%02x%02x' % strip.pixel(min(329, i * 330 // 32), 4)[:3] for i in range(33)]
        a, b, c, d, e, f = matrix
        key = f'shade-{len(gradients) + 1}'
        x1, y1, x2, y2 = e, height - f, e + a, height - f - b
        stops = ''.join(f'\n   <stop offset="{i / 32:g}" stop-color="{colour}" />' for i, colour in enumerate(colours[name]))
        gradients.append(f'  <linearGradient id="{key}" gradientUnits="userSpaceOnUse" x1="{x1:.4f}" y1="{y1:.4f}" x2="{x2:.4f}" y2="{y2:.4f}">{stops}\n  </linearGradient>\n')
        at = {k: float(re.search(rf'\b{k}="([-\d.]+)"', bitmap[0])[1]) for k in ('x', 'y', 'width', 'height')}
        # MuPDF's bitmap covers whole points round the clip, so its box always holds the clip.
        text = text.replace(bitmap[0], f'<rect x="{at["x"]:g}" y="{at["y"]:g}" width="{at["width"]:g}" height="{at["height"]:g}" fill="url(#{key})" />', 1)
    return text.replace(' </defs>', ''.join(gradients) + ' </defs>', 1).encode(), len(gradients)


def bitmap(document, page, how):
    if 'image' not in how:
        shown = page.get_pixmap(dpi=how['dpi'], clip=pymupdf.Rect(how['region']), colorspace=pymupdf.csGRAY if how.get('grey') else pymupdf.csRGB)
        return Image.frombytes('L' if how.get('grey') else 'RGB', (shown.width, shown.height), shown.samples)
    held = document.extract_image(how['image'])
    image = Image.open(io.BytesIO(held['image']))
    if held['smask']:
        image = image.convert('RGB')
        image.putalpha(Image.open(io.BytesIO(document.extract_image(held['smask'])['image'])).convert('L').resize(image.size))
    if 'region' in how:
        placed = next(i for i in page.get_image_info(xrefs=True) if i['xref'] == how['image'])
        # The page may show the scan turned: work on the page as it is not turned, then turn the crop.
        region = pymupdf.Rect(how['region']) * page.derotation_matrix
        region.normalize()
        x0, y0, x1, y1 = placed['bbox']
        sx, sy = image.width / (x1 - x0), image.height / (y1 - y0)
        image = image.crop([round(v) for v in ((region.x0 - x0) * sx, (region.y0 - y0) * sy, (region.x1 - x0) * sx, (region.y1 - y0) * sy)])
        if how.get('turn'):
            image = image.rotate(-how['turn'], expand=True)
    return image


def main():
    pdfs = Path(sys.argv[1])
    review = Path(sys.argv[sys.argv.index('--review') + 1]) if '--review' in sys.argv else None
    documents, records = {}, {}

    def opened(bitstream):
        if bitstream not in documents:
            path = pdfs / f'{bitstream}.pdf'
            documents[bitstream] = (pymupdf.open(path), hashlib.sha256(path.read_bytes()).hexdigest())
        return documents[bitstream]

    def record(asset_id, folder, bitstream, handle, page, kind, data, extra):
        file = f'identity-collected/{folder}/{asset_id}.{kind}'
        (ROOT / 'public' / file).parent.mkdir(parents=True, exist_ok=True)
        (ROOT / 'public' / file).write_bytes(data)
        records[asset_id] = {'file': file, 'handle': handle, 'bitstream': bitstream, 'pdfSha256': opened(bitstream)[1], 'page': page, **extra,
                             'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data)}
        print(asset_id, {k: extra[k] for k in ('counts', 'pixels') if k in extra})

    for asset_id, (folder, bitstream, handle, number, region, extra) in VECTORS.items():
        document, _ = opened(bitstream)
        shaded = extra.get('shadings')
        data, box, counts = produce({'id': asset_id, 'page': number, 'region': region, 'keepImages': bool(shaded), **extra}, document)
        if shaded:
            data, counts['gradients'] = with_gradients(data, document, document[number - 1], region)
            counts['images'] = data.count(b'<image')
        if counts['images'] or counts['text']:
            raise SystemExit(f'{asset_id}: not pure vector {counts}')
        fills = sorted(set(re.findall(r'(?:fill|stroke|stop-color)="(#[0-9a-f]{6})"', data.decode())) if not shaded else set(re.findall(r'fill="(#[0-9a-f]{6})"', data.decode())))
        record(asset_id, folder, bitstream, handle, number, 'svg', data, {'pdfBounds': box, 'counts': counts, 'fills': fills})
        if review:
            review.mkdir(parents=True, exist_ok=True)
            x, y, w, h = box
            document[number - 1].get_pixmap(matrix=pymupdf.Matrix(8, 8), clip=pymupdf.Rect(math.floor(x) - 2, math.floor(y) - 2, math.ceil(x + w) + 2, math.ceil(y + h) + 2)).save(review / f'{asset_id}.page.png')

    for asset_id, (folder, bitstream, handle, number, how) in IMAGES.items():
        document, _ = opened(bitstream)
        image = bitmap(document, document[number - 1], how)
        out = io.BytesIO()
        image.save(out, 'PNG', optimize=True)
        record(asset_id, folder, bitstream, handle, number, 'png', out.getvalue(), {'crop': how, 'pixels': list(image.size), 'mode': image.mode})
    (HERE / 'extraction.json').write_text(json.dumps(records, indent=2) + '\n')


main()
