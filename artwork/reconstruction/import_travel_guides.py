"""Read the Northern BC travel guides' original drawings and outlined text.

Run at repository root with the 2012, 2013 and 2015 PDFs as arguments, in
that order. Source URLs, pages and comparison crops are in the catalogue.
"""
from hashlib import sha256
import json
import math
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

import fitz

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'scripts'))
from pdf_vector_region import TAG, select_artwork, drawn
from pdf_shadings import vector_page


CHECKSUMS = {
    '2012': 'a1772c62eae75597b570a938252e9459f739add27116d6b2698292e76e7e0fc6',
    '2013': '30dd11773dae736caaaa2ba77ae8fac4e4c363a17ea7d101b2b96e4d66f9ec2c',
    '2015': 'd46709e779fc4b0689e7745c3abd91257e1ca07d9c90c525da36344aeedd9138',
}
# Design, number of original paths, glyphs and shadings in the selection,
# and the detail that distinguishes this printing.
MARKS = {
    'nbcta-northeast-guide-2012': (9, 26, 0,
        'The yellow circle picks out the northeast on a red sheet. Compare the two other map panels from this guide.'),
    'nbcta-northwest-guide-2012': (9, 26, 0,
        'The red circle moves to the northwest. The guide uses a green sheet and a second green for the highlighted area.'),
    'nbcta-haida-gwaii-guide-2012': (9, 27, 0,
        'The guide uses a smaller circle around Haida Gwaii. The map, lettering and rules retain their published positions.'),
    'bc-canada-sunrise-reverse-2013': (49, 0, 13,
        'The cover places white lettering under the mountains. The thirteen radial shadings in the sun use the original clipping contours.'),
    'explore-bc-photo-collage-2015': (0, 10, 0,
        'The ten white glyphs of #ExploreBC come from the embedded typeface on page 3. The original page shows the photo mosaic behind them.'),
    'hellobc-guide-url-2013': (0, 15, 0,
        'The reservation information sets www.HelloBC.com in heavy type. All fifteen letters and punctuation marks come from the guide’s embedded typeface.'),
    'tourism-prince-george-moose-guide-2012': (35, 0, 23,
        'The moose and skyline retain the original colour transitions. The name appears in brown above a thin green rule.'),
    'pg-moose-geographic-2013': (55, 0, 11,
        'The white moose, city name and script line sit above and below a green skyline. Eleven axial shadings supply its changing greens.'),
    'pg-get-out-2013': (2, 0, 0,
        'The guide uses two original paths for GET and Out! The photograph and soft shadow are visible in the page detail.'),
    'fort-nelson-heritage-museum-2015': (0, 27, 0,
        'The museum name comes from the embedded typeface. The advertisement shows the lettering against vehicles and trees.'),
    'smithers-spread-masthead-2012': (0, 66, 0,
        'The large orange SMITHERS and the two colours in the small running headline use the guide’s embedded typefaces. The crop cuts into the repeating headline at each end.'),
    'stewart-cassiar-black-2012': (0, 43, 0,
        'The two shadowed lines and Discover British Columbia’s come from the two embedded fonts. The full C in Cassiar is present in the original printing.'),
    'chetwynd-destination-2015': (1, 8, 0,
        'The white surround follows a single original outline. The source extends below the old crop to include the entire descender of the green y.'),
    'fraser-lake-recreation-2015': (0, 49, 0,
        'Both lines of white type come from the guide. The photograph and its soft shadow stay in the page view.'),
    'kitimat-tourism-something-for-everyone-2013': (2, 0, 0,
        'The white script, including the three leading dots, and yellow words for everyone are separate paths. The names of activities belong to the background.'),
    'via-rail-the-canadian-2015': (11, 0, 0,
        'The eleven white letters come from the advertisement. THE runs down the left of CANADIAN. The page image shows them over a photograph.'),
    'prince-george-centennial-2015': (46, 0, 5,
        'The centennial 100, red ribbon and script are original outlines. The drawing includes the last few stars cut off by the earlier page crop.'),
    'vanderhoof-riverside-2013': (2, 0, 0,
        'The two gold lines read Riverside Park & Campground. The neighbouring circular caption and photograph remain in the page image.'),
    'hudsons-hope-dinosaurs-dams-2012': (12, 37, 0,
        'The name has an outlined edge and a second line reading LAND OF DINOSAURS & DAMS. The page image includes the photographic ground and shadow.'),
}

# The page crop sets the reference frame. Some details also need paths that
# extend outside that crop, including the rules and last few stars.
OMIT = {
    'smithers-spread-masthead-2012': ['none'],
    'stewart-cassiar-black-2012': ['#231f20', '#ffffff', '#006f45', '#ed1c24'],
    'fraser-lake-recreation-2015': ['#231f20'],
    'kitimat-tourism-something-for-everyone-2013': ['#1f2a30'],
}
REGIONS = {
    'pg-get-out-2013': [247, 515, 505, 633],
    'fort-nelson-heritage-museum-2015': [43, 640, 185, 661],
    'smithers-spread-masthead-2012': [117, 9, 428, 58],
    'stewart-cassiar-black-2012': [310, 395, 515, 480],
    'chetwynd-destination-2015': [26, 49, 388, 136],
    'fraser-lake-recreation-2015': [297, 642, 531, 678],
    'kitimat-tourism-something-for-everyone-2013': [224, 600, 550, 700],
    'prince-george-centennial-2015': [107, 42, 196, 86],
    'tourism-prince-george-moose-guide-2012': [89, 290, 221, 358],
}


def number(n):
    return f'{n:.6f}'.rstrip('0').rstrip('.')


def read_mark(asset, file, spec):
    source = asset['extraction']
    page = source['pdfPage']
    design = asset['id']
    rect = source['pdfBounds']
    width, height = source['width'], source['height']
    scale = round(width / (rect[2] - rect[0]))
    origin = [math.floor(n * scale + 1e-3) for n in rect[:2]]
    map_panel = design.startswith('nbcta-')
    area = REGIONS.get(design, rect)
    if map_panel:
        area = [40, rect[1], 530, rect[3]]
    with fitz.open(file) as doc:
        p = doc[page-1]
        has_fonts = all(doc.extract_font(font[0])[3] for font in p.get_fonts())
        if spec[1]:
            assert has_fonts, design
        full = vector_page(doc, page) if spec[2] else ET.fromstring(p.get_svg_image(text_as_path=True))
    exclude = [[182, 528, 218, 554]] if design == 'vanderhoof-riverside-2013' else []
    source_svg, box, counts = select_artwork(dict(page=page, id=design, region=area, excludeBoxes=exclude, excludeFills=OMIT.get(design, [])), full)
    root = ET.fromstring(source_svg)
    assert counts == dict(paths=spec[0], glyphs=spec[1], images=0, text=0), (design, counts)
    assert len(list(root.iter(TAG('radialGradient')))) + len(list(root.iter(TAG('linearGradient')))) == spec[2]
    if design == 'smithers-spread-masthead-2012':
        for node, _, colour in reversed(drawn(full)[106:108]):
            assert colour in ('#020406', '#f6991d')
            root.insert(1, node)
        box = [origin[0]/scale, origin[1]/scale, width/scale, height/scale]
    elif map_panel:
        field = drawn(full)[0][0]
        assert field.tag == TAG('path') and field.get('d') == 'M0 0H576V774H0Z'
        root.insert(1, field)
        box = [origin[0]/scale, origin[1]/scale, width/scale, height/scale]
    else:
        # Retain stroke width and italic overshoot outside the inferred box.
        x, y, w, h = box
        margin = .75
        box = [x-margin, y-margin, w+margin*2, h+margin*2]
    frame = [width, height, round(box[0]*scale-origin[0], 4), round(box[1]*scale-origin[1], 4),
             round(box[2]*scale, 4), round(box[3]*scale, 4)]
    assert not list(root.iter(TAG('image')))
    root.set('viewBox', ' '.join(map(number, box)))
    root.set('width', number(box[2] * scale))
    root.set('height', number(box[3] * scale))
    title = ET.Element(TAG('title'))
    title.text = asset['label']
    root.insert(0, title)
    ET.indent(root, space='  ')
    raw = ET.tostring(root, encoding='utf-8') + b'\n'
    info = 'Extracted the PDF paths with MuPDF.'
    if counts['glyphs']:
        info += ' Converted the embedded lettering to outlines.'
    if spec[2]:
        info += ' Retained the PDF clips and gradient transforms, sampling the original colour functions in sRGB.'
    if map_panel:
        info += ' Kept the page background and the two rules within the same crop.'
    return raw, area, frame, info


def build(files):
    sources = json.loads(Path('src/gallery/northernTravelGuideArtwork.json').read_text())
    index = Path('src/gallery/sharedArtwork.json')
    package = json.loads(index.read_text())
    digests = {year: sha256(path.read_bytes()).hexdigest() for year, path in files.items()}
    assert digests == CHECKSUMS, digests
    entries = {v['id']: (key, v) for key, group in sources.items() for v in group}
    for design, spec in MARKS.items():
        owner, asset = entries[design]
        year = asset['sourceFile'][-4:]
        raw, area, frame, method = read_mark(asset, files[year], spec)
        key = design + '-outlines'
        file = 'identity-recovered/northern-travel-guides/' + key + '.svg'
        path = Path('public', file)
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(raw)
        variant = {k: asset[k] for k in ('sourceUrl', 'sourcePage', 'sourceLocator', 'sourceFile',
                                          'specimenDate', 'publisher', 'label', 'role') if k in asset}
        dark = bool(asset.get('darkBackground') or asset.get('sourceGround') == 'dark' or design.startswith(('via-rail', 'pg-get-out-', 'fort-nelson-heritage-', 'explore-bc-', 'fraser-lake-', 'kitimat-tourism-')))
        variant.update(id=key, variantOf=design, file=file, sha256=sha256(raw).hexdigest(),
                       bytes=len(raw), versionLabel='Guide · original outlines', format='svg',
                       observedDate='2026-12-27', isVector=True, containsRaster=False, reconstruction=False,
                       sourceGround='dark' if dark else 'light', darkBackground=dark,
                       evidenceType='native-pdf-vector-extraction' + ('-with-converted-gradients' if spec[2] else ''),
                       extraction=dict(pdfPage=asset['extraction']['pdfPage'], pdfBounds=area, method=method,
                                       sourceSha256=digests[year], paths=spec[0], glyphs=spec[1], gradients=spec[2]),
                       comparedWith=design, comparisonFrame=frame, notes=spec[3], fidelityNote=method)
        additions = package['additions'].setdefault(owner, [])
        additions[:] = [v for v in additions if v['id'] != key] + [variant]
        package['assetPatches'].setdefault(design, {}).update(preferredVector=key,
            designLabel=asset['label'], versionLabel='Printed page detail')
        print(key, frame)
    package['assetPatches']['explore-bc-photo-collage-2015'].update(
        designLabel='#ExploreBC · lettering on the photo collage', versionLabel='Photo collage')
    package['assetPatches']['fort-nelson-heritage-museum-2015'].update(
        designLabel='Fort Nelson Heritage Museum · title in the advertisement', versionLabel='Complete advertisement')
    index.write_text(json.dumps(package, indent=2, ensure_ascii=False) + '\n')


if __name__ == '__main__':
    build(dict(zip(CHECKSUMS, map(Path, sys.argv[1:]), strict=True)))
