"""Write source-register.json from extraction.json and the account of each design below."""
import hashlib
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
extraction = json.loads((HERE / 'extraction.json').read_text())
compared = json.loads((HERE / 'comparison.json').read_text())
HANDLE = 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/'
CONTENT = 'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/{}/content'
HANDLES = {'1996': 274318, '1997': 274325, '1999': 274322, '2000': 274319, '2001': 274326, '2002': 274330, '2003': 274323, '2004': 274320}
SEEN = 'The report is for {}; its printing day is not given. This is a sighting, not the design’s adoption.'


def also(year, where):
    return {'date': year, 'source': f'{HANDLE}{HANDLES[year]}', 'label': f'{year} annual report, {where}'}


# design id: (design label, notes, other sightings, [(asset id, version label, where on the page)])
DESIGNS = {
    'bc-rail-2001-blue': (
        'BC Rail wordmark', 'BC RAIL in wide, forward-leaning capitals, over a rule. The leg of the R runs down through the rule.',
        [also('2000', 'white on orange, PDF page 3')],
        [('bc-rail-2001-blue', 'Blue · 2001 report', 'PDF page 4, top centre'),
         ('bc-rail-1996-white', 'White · 1996 report', 'PDF page 2, second in the row at the foot'),
         ('bc-rail-1997-grey', 'Grey · 1997 report', 'PDF page 5, first in the row of subsidiaries')]),
    'bcr-group-2001-blue': (
        'BCR Group of Companies', 'BCR in wide, forward-leaning capitals over a rule, with GROUP OF COMPANIES in light capitals below.',
        [also('1999', 'white on the cover, PDF page 2'), also('2000', 'blue on the cover, PDF page 2')],
        [('bcr-group-2001-blue', 'Blue · 2001 report', 'Front cover, PDF page 2, lower right'),
         ('bcr-group-1997-black', 'Black · 1997 report', 'Front cover, PDF page 2, upper left'),
         ('bcr-group-1996-white', 'White · 1996 report', 'Front cover, PDF page 2, centre')]),
    'bcrc-2002-blue': (
        'BCRC initials', 'BCRC in wide, forward-leaning blue capitals, with no rule or name.', [],
        [('bcrc-2002-blue', None, 'Front cover, PDF page 2, above the report title')]),
    'bcrc-2003-full-name': (
        'BCRC with the company’s name', 'BCRC in wide, forward-leaning blue capitals over a rule, with BRITISH COLUMBIA RAILWAY COMPANY in full below.', [],
        [('bcrc-2003-full-name', None, 'Front cover, PDF page 2, lower centre')]),
    'bcrc-2004-cover-white': (
        'BCRC stepped wordmark', 'The four words of the name stepped down to the right in Verdana Bold Italic, each with a larger initial, in white. The 2024 report’s letterhead has the same arrangement with red initials.', [],
        [('bcrc-2004-cover-white', 'White · 2004 report cover', 'Front cover, PDF page 2, upper right')]),
    'british-columbia-railway-1996-white': (
        'British Columbia Railway, three lines', 'BRITISH COLUMBIA RAILWAY in three forward-leaning lines, with a rule after each of the first two.', [],
        [('british-columbia-railway-1996-white', 'White · 1996 report', 'Front cover, PDF page 2, first in the row at the foot'),
         ('british-columbia-railway-1997-grey', 'Grey · 1997 report', 'Front cover, PDF page 2, first in the row at the foot')]),
    'bcr-marine-2001-blue': (
        'BCR Marine', 'BCR MARINE on one forward-leaning line over a rule. BCR Marine ran the group’s stevedoring and terminal companies.', [],
        [('bcr-marine-2001-blue', 'Blue · 2001 report', 'PDF page 4, top right'),
         ('bcr-marine-2000-white', 'White · 2000 report', 'PDF page 3, right of the row at the foot')]),
    'bcr-ventures-1996-white': (
        'BCR Ventures', 'BCR over a rule, with VENTURES in heavy, forward-leaning capitals below. BCR Ventures Inc. managed the group’s joint ventures.', [],
        [('bcr-ventures-1996-white', 'White · 1996 report', 'Front cover, PDF page 2, last in the row at the foot'),
         ('bcr-ventures-1997-grey', 'Grey · 1997 report', 'Front cover, PDF page 2, last in the row at the foot')]),
    'westel-1996-white': (
        'WesTel', 'WESTEL with fine crossing lines inside the W and a raised T, over TELECOMMUNICATIONS LTD. Westel Telecommunications Ltd. was the group’s telephone company.', [],
        [('westel-1996-white', 'White · 1996 report', 'Front cover, PDF page 2, third in the row at the foot'),
         ('westel-1997-grey', 'Grey · 1997 report', 'PDF page 5, last in the row of subsidiaries')]),
    'vancouver-wharves-1996-white': (
        'Vancouver Wharves', 'A five-sided shield with a triangle cut from it, beside VANCOUVER WHARVES in two lines of Roman capitals. Vancouver Wharves Ltd. was the group’s bulk terminal in North Vancouver.', [],
        [('vancouver-wharves-1996-white', 'White · 1996 report', 'Front cover, PDF page 2, fifth in the row at the foot'),
         ('vancouver-wharves-1997-grey', 'Grey · 1997 report', 'PDF page 5, second in the row of subsidiaries')]),
    'bcr-properties-1996-white': (
        'BCR Properties', 'BCR over a rule, with PROPERTIES in heavy, forward-leaning capitals below.', [],
        [('bcr-properties-1996-white', 'White · 1996 report', 'Front cover, PDF page 2, fourth in the row at the foot'),
         ('bcr-properties-1997-grey', 'Grey · 1997 report', 'PDF page 5, third in the row of subsidiaries')]),
}

# Companies of the group with no record of their own in the atlas: shown in the railway company's
# collection, but never as its own logo (src/gallery/markRoles.js).
COMPANIES = {'bcr-marine-2001-blue', 'bcr-ventures-1996-white', 'westel-1996-white', 'vancouver-wharves-1996-white'}

assets = []
for design, (label, notes, seen, files) in DESIGNS.items():
    for asset_id, version, where in files:
        e = extraction[asset_id]
        year = e['report']
        white = asset_id.endswith('-white')
        assets.append({
            'bodyId': e['bodyId'], 'id': asset_id, 'label': label, 'designLabel': label,
            **({'versionLabel': version} if version else {}),
            **({'variantOf': design} if asset_id != design else {}),
            # The same stepped wordmark the gallery already holds from the 2024 letterhead.
            **({'variantOf': 'bcrc-2024-letterhead'} if asset_id == 'bcrc-2004-cover-white' else {}),
            **({'markRole': 'company'} if design in COMPANIES else {}),
            'file': e['file'], 'format': 'svg', 'isVector': True, 'supplied': False, 'reconstruction': False,
            'publisher': 'British Columbia Railway Company',
            'sourcePage': f'{HANDLE}{e["handle"]}', 'sourceUrl': CONTENT.format(e['bitstream']),
            'sourceLocator': where, 'sourceFile': f'{year} annual report',
            'sourceDate': year, 'dateNote': SEEN.format(year), 'observedDate': '2026-12-27',
            'evidenceType': 'native-pdf-vector-extraction',
            'notes': notes,
            'fidelityNote': (f'{e["counts"]["paths"]} filled paths' if e['counts']['paths'] else f'The {e["counts"]["glyphs"]} letters’ own outlines, from the font embedded in the file,') + f' taken from the report’s own page, in its colour ({compared[asset_id]["fills"][0]}) with the page behind left out. '
                            f'Nothing is traced or redrawn. Drawn over the page, the two overlap by {compared[asset_id]["overlap"]:.0%}.'
                            + (' The small marks in this row have slightly uneven outlines in the report itself; they are kept as they are.' if e['bodyId'] != 'bc-railway-company' or design in ('bcr-ventures-1996-white', 'westel-1996-white', 'british-columbia-railway-1996-white', 'vancouver-wharves-1996-white') else ''),
            'extraction': {'method': 'scripts/pdf_vector_region.py', 'pdfPage': e['page'], 'pdfBounds': e['pdfBounds'], 'pdfSha256': e['pdfSha256']},
            'sha256': e['sha256'], 'bytes': e['bytes'], 'darkBackground': white,
            **({'alsoSeen': seen} if asset_id == design and seen else {}),
            'verification': {'genuineVectorVerified': True, 'embeddedImages': 0, 'textElements': 0, 'externalResources': [], 'paths': e['counts']['paths'], 'glyphs': e['counts']['glyphs']},
        })


def file_record(path):
    data = (ROOT / 'public' / path).read_bytes()
    return {'file': path, 'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data)}


PLAN = 'https://www.bcbudget.gov.bc.ca/2003/sp/crowncorps/bcrail.pdf'
RFP = {'handle': f'{HANDLE}302672', 'file': CONTENT.format('378d86cd-2717-4648-9a31-4ede899413f5')}
FOLDER = 'identity-collected/bc-railway-company/'
IMAGE = {'format': 'png', 'isVector': False, 'containsRaster': True, 'supplied': False, 'reconstruction': False,
         'observedDate': '2026-12-27', 'evidenceType': 'official-pdf-raster-extraction', 'darkBackground': False}
RAILWAY = {'bodyId': 'bc-railway-company', 'publisher': 'British Columbia Railway Company'}
COLOURS = 'BC in red, and RAIL and the rule in blue, as on the railway’s locomotives.'
assets += [{
    **RAILWAY, 'id': 'bc-rail-2003-red-blue', 'label': 'BC Rail wordmark in red and blue',
    'versionLabel': 'Red and blue · 2003 colours', 'variantOf': 'bc-rail-2001-blue',
    **file_record(FOLDER + 'bc-rail-2003-red-blue.svg'),
    'format': 'svg', 'isVector': True, 'supplied': False, 'reconstruction': False,
    'sourcePage': RFP['handle'], 'sourceUrl': RFP['file'], 'sourceFile': 'Request for Proposals, 2003',
    'sourceLocator': 'Colours: PDF page 2, top. Shapes: 2001 annual report, PDF page 4', 'sourceDate': '2003',
    'dateNote': 'BC Rail’s request for proposals of 2003 prints these colours. This is a sighting, not their first use.',
    'observedDate': '2026-12-27', 'evidenceType': 'publication-colours-on-source-vector',
    'derivedFrom': 'bc-rail-2001-blue', 'colourReferenceUrl': RFP['handle'],
    'notes': COLOURS,
    'fidelityNote': 'The shapes are the 2001 report’s own five paths, unchanged. The report prints them in one blue; the red (#e23231) and blue (#353c91) here are read from the small image of the logo in BC Rail’s 2003 request for proposals. No vector that BC Rail published in both colours has been found.',
    'extraction': {'method': 'research/identity/bc-rail-group-2026-12-27/crop_images.py', 'pdfPage': 4, 'pdfBounds': extraction['bc-rail-2001-blue']['pdfBounds']},
    'darkBackground': False,
    'verification': {'genuineVectorVerified': True, 'embeddedImages': 0, 'textElements': 0, 'externalResources': [], 'paths': 5},
}, {
    **RAILWAY, 'id': 'bc-rail-2003-request-for-proposals', 'label': 'BC Rail wordmark in red and blue, request for proposals',
    'versionLabel': 'Red and blue · 2003 request for proposals (image)', 'variantOf': 'bc-rail-2001-blue',
    **file_record(FOLDER + 'bc-rail-2003-request-for-proposals.png'), **IMAGE,
    'sourcePage': RFP['handle'], 'sourceUrl': RFP['file'], 'sourceFile': 'Request for Proposals, 2003', 'sourceLocator': 'PDF page 2, top',
    'sourceDate': '2003', 'dateNote': 'The Legislative Library dates the document 2003. This is a sighting, not the colours’ first use.',
    'notes': COLOURS,
    'fidelityNote': 'The document’s own bitmap, 136 × 28 pixels, unchanged. It is the source of the colours in the vector version.',
    'previewWidth': 136, 'previewHeight': 28,
}, {
    **RAILWAY, 'id': 'bc-rail-2003-service-plan-red-blue', 'label': 'BC Rail wordmark in red and blue, service plan',
    'versionLabel': 'Red and blue · 2003 service plan (image)', 'variantOf': 'bc-rail-2001-blue',
    **file_record(FOLDER + 'bc-rail-2003-service-plan-red-blue.png'), **IMAGE,
    'sourcePage': PLAN, 'sourceUrl': PLAN, 'sourceFile': 'Three Year Service Plan 2003–2005',
    'sourceLocator': 'Front cover, PDF page 1, under the drawing of a locomotive',
    'sourceDate': '2003-02-18', 'dateNote': 'The cover is dated February 18, 2003. This is a sighting, not the colours’ first use.',
    'notes': COLOURS,
    'fidelityNote': 'A crop of the cover’s own bitmap at its own pixels. The image has only 16 colours, so its dark red and navy are not the railway’s exact inks.',
    'previewWidth': 612, 'previewHeight': 133,
}, {
    **RAILWAY, 'id': 'bcr-group-2003-news-release', 'label': 'BCR Group of Companies in blue and red, with a shadow',
    'versionLabel': 'Blue and red · January 2003 website (image)', 'variantOf': 'bcr-group-2001-blue',
    **file_record(FOLDER + 'bcr-group-2003-news-release.png'), **IMAGE,
    'sourcePage': f'{HANDLE}300962', 'sourceUrl': CONTENT.format('ce00513a-8d3e-4975-8598-531b3cd691fe'),
    'sourceFile': 'News release on the sale of Casco Terminals and Canadian Stevedoring', 'sourceLocator': 'PDF page 2, upper left',
    'sourceDate': '2003-01-29', 'dateNote': 'The release is dated January 20, 2003. The copy was printed from bcrail.com on January 29. This is a sighting, not the colours’ first use.',
    'notes': 'BCR and the rule in blue and GROUP OF COMPANIES in red, over a soft grey shadow, from the company’s website.',
    'fidelityNote': 'The page’s own bitmap, 210 × 98 pixels, as the page places it. No vector with these colours has been found.',
}, {
    **RAILWAY, 'id': 'bcr-dogwood-1984-offering-memorandum', 'label': 'British Columbia Railway dogwood and name, in colour',
    'versionLabel': 'Colour · 1984 offering memorandum (image)', 'variantOf': 'bcr-dogwood-white',
    **file_record(FOLDER + 'bcr-dogwood-1984-offering-memorandum.png'), **IMAGE,
    'evidenceType': 'official-publication-scan-crop',
    'sourcePage': f'{HANDLE}62838', 'sourceUrl': CONTENT.format('a06e448c-87f3-4811-8910-5e2f7cbe6d86'),
    'sourceFile': 'BC Rail Ltd. offering memorandum', 'sourceLocator': 'Front cover, PDF page 2, below the company’s name',
    'sourceDate': '1984-05-30', 'dateNote': 'The memorandum is dated May 30, 1984. This is a sighting, not the design’s adoption.',
    'notes': 'A white dogwood with green leaves on a gold disc, beside BRITISH COLUMBIA RAILWAY in black on three lines, in the railway’s own print.',
    'fidelityNote': 'A crop of the Legislative Library’s 300-dpi colour scan, unretouched. The mark is printed on the paper, so its colours are the scan’s.',
}]

register = {
    'reviewed': '2026-12-27',
    'bodies': [{
        'id': 'sub-bcr-properties', 'name': 'BCR Properties Ltd.', 'shortName': 'BCR Properties', 'kind': 'crown-corporation',
        'from': 1984, 'to': None, 'current': True, 'status': 'asset-collected', 'observedDate': '2026-12-27',
        'notes': 'The British Columbia Railway Company’s property subsidiary, incorporated on 18 May 1984. Its mark is from the group’s 1996 and 1997 annual reports; no later one has been found.',
        'assets': [],
    }],
    # The lockup is on a wood-chip car in Canadian Rail for September 1972, under a caption that calls
    # the dogwood the railway's new corporate symbol.
    'designUpdates': {'bcr-dogwood-white': {'alsoSeen': [{
        'date': '1972-09', 'source': 'https://exporail.org/canrail/canadian_rail_1962_1989/canadian-rail-248-1972.pdf',
        'label': 'Canadian Rail 248, September 1972: photograph of a wood-chip car, PDF page 19, and its caption, PDF page 18'}]}},
    'assets': assets,
}
(HERE / 'source-register.json').write_text(json.dumps(register, indent=2, ensure_ascii=False) + '\n')
print(len(assets), 'files,', len(DESIGNS), 'designs')
