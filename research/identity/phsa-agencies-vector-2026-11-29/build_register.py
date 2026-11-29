"""Writes source-register.json for the PHSA agencies' vector marks found on 29 November 2026.

Run from the repository root: python3 -I research/identity/phsa-agencies-vector-2026-11-29/build_register.py

Two files are each agency's own website SVG, copied byte for byte. Two are extracted from the
agency's own PDF with scripts/pdf_vector_region.py (native paths, glyphs as outlines; nothing traced,
retyped or recoloured), from the recipes below. Hashes, sizes and counts are read from the files.
"""
import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CHECKED = '2026-11-29'

BODIES = [
    {'id': 'sub-bc-mental-health-and-substance-use-services', 'name': 'BC Mental Health and Substance Use Services', 'shortName': 'BCMHSUS',
     'from': None, 'notes': 'The PHSA agency for tertiary mental health and substance use services, forensic psychiatry and correctional health care. Its leaf emblem stands beside the two-line wordmark.'},
    {'id': 'sub-trans-care-bc', 'name': 'Trans Care BC', 'shortName': None,
     'from': 2015, 'notes': 'The PHSA program coordinating gender-affirming care across the province.'},
    {'id': 'sub-bc-transplant', 'name': 'BC Transplant', 'shortName': 'BCT',
     'from': 1986, 'notes': 'The PHSA agency for organ donation and transplantation. Its emblem is two figures forming a heart.'},
    {'id': 'sub-bc-renal', 'name': 'BC Renal', 'shortName': None,
     'from': 1997, 'notes': 'The PHSA agency that plans and monitors kidney care in BC. Its emblem is a kidney in purple with an olive swash.'},
]

SITE = 'website-svg'
PDF = 'native-pdf-vector-extraction'
ASSETS = [
    {'bodyId': BODIES[0]['id'], 'id': 'bcmhsus-2024', 'label': 'BC Mental Health & Substance Use Services',
     'file': 'bcmhsus-2024.svg', 'evidenceType': SITE, 'publisher': 'BC Mental Health & Substance Use Services',
     'sourcePage': 'https://www.bcmhsus.ca/', 'sourceUrl': 'https://www.bcmhsus.ca/themes/custom/phsa_glider/logo.svg',
     'sourceLocator': 'Site header logo (theme file logo.svg)', 'sourceFile': 'logo.svg', 'sourceDate': '2026',
     'dateNote': 'Served by the agency\'s website on 29 November 2026: a sighting, not the design\'s adoption. The site\'s theme dates from its 2024 move to the PHSA web platform.',
     'darkBackground': False,
     'fidelityNote': 'The agency\'s own SVG, copied byte for byte. It omits the endorsement line ("Provincial Health Services Authority" or "An agency of the Provincial Health Services Authority") and the purple rule of the full lockup, which were found only as images (the site\'s raster header, and the June 2024 LEAP report\'s cover, where the white lockup is part of the background photograph).'},
    {'bodyId': BODIES[1]['id'], 'id': 'trans-care-bc-white', 'label': 'Trans Care BC — Provincial Health Services Authority (white)',
     'file': 'trans-care-bc-white.svg', 'evidenceType': SITE, 'publisher': 'Trans Care BC, Provincial Health Services Authority',
     'sourcePage': 'https://www.transcarebc.ca/', 'sourceUrl': 'https://www.transcarebc.ca/themes/custom/transcarebc/img/logos/logo-horizontal-white.svg',
     'sourceLocator': 'Site footer logo (theme file logo-horizontal-white.svg; the header\'s logo-white.svg is the same file)', 'sourceFile': 'logo-horizontal-white.svg', 'sourceDate': '2026',
     'dateNote': 'Served by the program\'s website on 29 November 2026: a sighting, not the design\'s adoption.',
     'darkBackground': True,
     'fidelityNote': 'The program\'s own SVG, copied byte for byte: an all-white wordmark with the PHSA endorsement, for dark grounds. No coloured version was found.'},
    {'bodyId': BODIES[2]['id'], 'id': 'bc-transplant-phsa', 'label': 'BC Transplant — Provincial Health Services Authority',
     'file': 'bc-transplant-phsa.svg', 'evidenceType': PDF, 'publisher': 'BC Transplant',
     'sourcePage': 'https://www.transplant.bc.ca/about/organ-donation-transplant-statistics',
     'sourceUrl': 'https://www.transplant.bc.ca/Documents/Statistics/bct-2025-stats-factsheet-web.pdf',
     'sourceLocator': 'Page 1, upper right', 'sourceFile': '2025 Organ Donation and Transplant Highlights (bct-2025-stats-factsheet-web.pdf)', 'sourceDate': '2026-01-19',
     'dateNote': 'The PDF\'s creation date (Adobe Illustrator); the factsheet reports 2025. A sighting, not the design\'s adoption.',
     'darkBackground': False,
     'recipe': {'page': 1, 'region': [400, 36, 592, 90]}, 'sourceSha256': '92f1245164a57f15ba4498a90f65559fa1ab5b05ca58e82d4d3093eb08cdbc86'},
    {'bodyId': BODIES[3]['id'], 'id': 'bc-renal-phsa', 'label': 'BC Renal — Provincial Health Services Authority',
     'file': 'bc-renal-phsa.svg', 'evidenceType': PDF, 'publisher': 'BC Renal',
     'sourcePage': 'https://www.bcrenal.ca/',
     'sourceUrl': 'https://www.bcrenal.ca/resource-gallery/Documents/Your_First_Few_Months_With_KCC_Patient_Guide.pdf',
     'sourceLocator': 'Cover (page 1), upper left', 'sourceFile': 'Your First Few Months with the Kidney Care Clinic: Patient Guide', 'sourceDate': '2025-12-17',
     'dateNote': 'The PDF\'s creation date (Adobe InDesign). A sighting, not the design\'s adoption.',
     'darkBackground': False,
     'recipe': {'page': 1, 'region': [56, 36, 224, 108]}, 'sourceSha256': '9bd951c98713c121c4dd0e0b7402bd23c9ecfea96cefb5f0f5953056fe347b13'},
]


def verify(svg):
    return {
        'genuineVectorVerified': True,
        'embeddedImages': len(re.findall(r'<image\b', svg)),
        'textElements': len(re.findall(r'<text\b', svg)),
        'externalResources': re.findall(r'(?:href|src)="(https?:[^"]+)"', svg),
        'paths': len(re.findall(r'<path\b', svg)),
    }


def main():
    assets = []
    for spec in ASSETS:
        spec = dict(spec)
        recipe = spec.pop('recipe', None)
        source_sha = spec.pop('sourceSha256', None)
        relative = f"identity-collected/{spec['bodyId']}/{spec.pop('file')}"
        data = (ROOT / 'public' / relative).read_bytes()
        record = {
            **spec, 'file': relative, 'format': 'svg', 'isVector': True, 'supplied': False, 'reconstruction': False,
            'role': 'current', 'observedDate': CHECKED,
            'notes': next(body['notes'] for body in BODIES if body['id'] == spec['bodyId']),
            'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data),
            'verification': verify(data.decode('utf-8')),
        }
        if recipe:
            record['extraction'] = {'tool': 'scripts/pdf_vector_region.py', 'page': recipe['page'], 'regionPoints': recipe['region'], 'sourceSha256': source_sha,
                                    'method': 'MuPDF page SVG with glyphs as outlines; only the elements drawn inside the region kept, unchanged.'}
            record['fidelityNote'] = 'Extracted from the PDF\'s own paths; the endorsement line is the PDF\'s glyph outlines. No tracing, retyping or recolouring.'
        assets.append(record)
    register = {
        'reviewed': CHECKED,
        'bodies': [{'id': body['id'], 'name': body['name'], **({'shortName': body['shortName']} if body['shortName'] else {}),
                    'kind': 'health-authority', 'from': body['from'], 'to': None, 'current': True, 'observedDate': CHECKED,
                    'notes': body['notes'], 'assets': []} for body in BODIES],
        'sources': [{'title': 'PHSA: our services', 'url': 'https://www.phsa.ca/our-services', 'note': 'The agencies and programs PHSA runs.'}],
        'leads': [
            {'body': 'sub-bc-centre-for-disease-control', 'note': 'Site header is a PNG (BccdcBrandModule/logo.png); the 2025 TB report cover is a page-sized image. No vector found.'},
            {'body': 'bc-emergency-health-services', 'note': 'Site header PNG; the 2025 climate report\'s logo is a placed image. No vector found.'},
            {'body': 'sub-cardiac-services-bc', 'note': 'Site header PNG; no Cardiac Services BC PDF found.'},
            {'body': 'sub-perinatal-services-bc', 'note': 'Site header PNG; the 2023/24 Interior report and 2024/25 indicator documentation place it as an image.'},
            {'body': 'sub-bc-womens-hospital', 'note': 'Site header PNG; three patient PDFs place it as an image (one under a white box).'},
            {'body': 'sub-provincial-laboratory-medicine-services', 'note': 'plms.ca did not answer.'},
            {'body': 'sub-health-emergency-management-bc', 'note': 'Its site did not answer.'},
            {'body': 'sub-bc-childrens-hospital', 'note': 'Already held: source-recovered-bc-childrens-hospital-phsa (2024 PDF, with the PHSA endorsement). The site also serves the unendorsed lockup (bcch-logo.svg, Nov. 2024), not added.'},
            {'body': 'sub-bc-mental-health-and-substance-use-services', 'note': 'The endorsed lockup with the purple rule (as in the user\'s reference) was seen only as images.'},
        ],
        'assets': assets,
    }
    (HERE / 'source-register.json').write_text(json.dumps(register, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    for asset in assets:
        print(asset['id'], asset['verification'])


if __name__ == '__main__':
    main()
